import type { PluginInventory } from './plugin-inventory.ts';
import { mkdir, lstat, realpath } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, sep } from 'node:path';
import { repository, validateManifest, hashTree, readJSON, atomicJSON, readReceipts, newer, type Manifest } from './protocol.ts';
import { acquireCheckLock } from './check-lock.ts';
import { createHash } from 'node:crypto';

export function hookRecord(data: string, host: 'codex' | 'claude', destination: string) {
  const id = createHash('sha256').update(destination).digest('hex').slice(0, 16);
  return join(data, 'hook-' + host + '-' + id + '.json');
}

const day = 86_400_000;
const retryDelay = 600_000;
type Failure = { code: string; message: string };
class ReleaseError extends Error {
  readonly code: string;
  constructor(code: string, message: string) { super(message); this.code = code; }
}
function failure(error: unknown): Failure {
  return error instanceof ReleaseError ? { code: error.code, message: error.message }
    : { code: 'check-failed', message: 'Release check failed. Run a fresh check to retry; no installed files were changed.' };
}
export async function verifyCheckout(checkout: string, release: { commit: string; manifest: Manifest }) {
  validateManifest(release.manifest);
  if (!/^[a-f0-9]{40}$/.test(release.commit)) throw new Error('Invalid release commit');
  const root = await realpath(checkout);
  const head = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (head !== release.commit) throw new Error('Checkout commit does not match reviewed release');
  const dirty = execFileSync('git', ['-C', root, 'status', '--porcelain', '--untracked-files=all', '--ignored'], { encoding: 'utf8' }).trim();
  if (dirty) throw new Error('Checkout working tree must be clean, including untracked and ignored files');
  const manifest = validateManifest(await readJSON(join(root, 'updates/manifest.json'), null));
  if (JSON.stringify(manifest) !== JSON.stringify(release.manifest)) throw new Error('Checkout manifest does not match checked release');
  for (const entry of [...manifest.skills, { name: 'skilldock-updates', path: 'plugins/skilldock-updates', hash: manifest.updaterHash }]) {
    const path = join(root, entry.path);
    if (!(await realpath(path)).startsWith(root + sep) || await hashTree(path) !== (entry.sourceHash ?? entry.hash)) throw new Error('Release content mismatch: ' + entry.name);
  }
  return { status: 'verified', commit: head, version: manifest.version };
}
export async function fetchRelease(fetcher: typeof fetch = fetch): Promise<{ commit: string; manifest: Manifest }> {
  async function json(url: string) {
    let response: Response, text: string;
    try {
      response = await fetcher(url, { signal: AbortSignal.timeout(2500), redirect: 'error', headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new ReleaseError('http-' + response.status, 'Release check unavailable: HTTP ' + response.status);
      text = await response.text();
    } catch (error) {
      if (error instanceof ReleaseError) throw error;
      if (error instanceof Error && ['TimeoutError', 'AbortError'].includes(error.name)) throw new ReleaseError('timeout', 'Release request timed out.');
      throw new ReleaseError('network', 'Could not reach the public release source. Check network access and retry.');
    }
    if (text.length > 150_000) throw new ReleaseError('response-too-large', 'Release response exceeds the size limit.');
    try { return JSON.parse(text); } catch { throw new ReleaseError('invalid-json', 'Release source returned invalid JSON.'); }
  }
  const ref = await json(`https://api.github.com/repos/${repository}/git/ref/heads/main`);
  const commit = ref?.object?.sha;
  if (ref?.object?.type !== 'commit' || !/^[a-f0-9]{40}$/.test(commit)) throw new ReleaseError('invalid-ref', 'Release source returned an invalid commit reference.');
  const raw = await json(`https://raw.githubusercontent.com/${repository}/${commit}/updates/manifest.json`);
  let manifest: Manifest;
  try { manifest = validateManifest(raw); } catch { throw new ReleaseError('invalid-manifest', 'Release manifest failed validation.'); }
  return { commit, manifest };
}
export async function plan(destination: string, manifest: Manifest, host: 'codex' | 'claude' = 'codex', plugins: PluginInventory = []) {
  validateManifest(manifest);
  const receipts = await readReceipts(destination);
  const entries = [];
  for (const e of manifest.skills) {
    const target = join(destination, e.name);
    try { await lstat(target); } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'ENOENT') throw err;
      const owner = plugins.find(plugin => plugin.skill === e.name);
      if (owner) {
        const published = manifest.plugins?.[owner.plugin];
        const hash = owner.folder ? await hashTree(owner.folder) : null;
        const current = hash && published && [published.hash, published.artifacts?.[host]].includes(hash);
        const upgrade = published && owner.version && newer(published.version, owner.version);
        entries.push({ name: e.name, status: current ? 'plugin-current' : upgrade ? 'plugin-review' : 'plugin-unverified',
          installedVersion: owner.version ?? null, latestVersion: manifest.version, plugin: owner.plugin,
          guidance: 'Use the host plugin controls to inspect or refresh this skill.' });
        continue;
      }
      entries.push({ name: e.name, status: 'available', installedVersion: null, latestVersion: manifest.version,
        guidance: 'Not installed. Offer this skill separately; adding it requires an explicit request and a reviewed source install.' });
      continue;
    }
    const hash = await hashTree(target), receipt = receipts[e.name];
    const status = !receipt ? 'unmanaged' : hash !== receipt.hash ? 'local-changes' : hash === (e.artifacts?.[host] ?? e.hash) ? 'current' : newer(manifest.version, receipt.version) ? 'update' : 'not-newer';
    entries.push({
      name: e.name, status, installedVersion: receipt?.version ?? null, latestVersion: manifest.version,
      ...(status === 'unmanaged' ? {
        guidance: 'No installation receipt exists. Review local differences against the selected release, ' +
          'then explicitly migrate through the source installer with --update. Identical files receive a baseline receipt; ' +
          'differing files are backed up before replacement.',
      } : {}),
    });
  }
  return entries;
}
export async function diagnose(options: { destination: string; data: string; host: 'codex' | 'claude'; pluginRoot?: string; now?: number }) {
  const cache = await readJSON(join(options.data, 'check.json'), null);
  const receipts = await readReceipts(options.destination);
  const definition = options.pluginRoot ? await readJSON(join(options.pluginRoot, 'hooks', options.host + '.json'), null) : null;
  const checkedAt = Number.isFinite(cache?.checkedAt) ? cache.checkedAt : null;
  const now = options.now ?? Date.now();
  const nextCheckAt = checkedAt === null ? null : checkedAt > now ? now : checkedAt + (cache.unavailable ? retryDelay : day);
  const lastInvocation = await readJSON(hookRecord(options.data, options.host, options.destination), null);
  return {
    status: 'diagnostic', host: options.host, destination: options.destination,
    runtime: { node: process.version, supported: Number(process.versions.node.split('.')[0]) >= 24 },
    managedSkills: Object.keys(receipts).sort(),
    check: { status: !cache ? 'not-checked' : cache.unavailable ? 'unavailable' : 'cached-release', checkedAt, nextCheckAt,
      retryDue: nextCheckAt === null || now >= nextCheckAt,
      failure: cache?.unavailable ? cache.failure ?? { code: 'previous-check-failed', message: 'Run check --force for a fresh result.' } : null,
      version: cache?.manifest?.version ?? null },
    hook: { lastInvocation, packageMetadataFound: !!options.pluginRoot, definitionFound: !!definition?.hooks?.SessionStart,
      activation: 'not-verified', guidance: 'Package files do not prove host registration, hook trust or execution. Inspect the plugin and hooks in this client; ordinary chat skill uploads do not register a Claude Code hook.' },
  };
}
export async function check(options: { destination: string; data: string; session?: string; force?: boolean; now?: number; fetcher?: typeof fetchRelease; pluginRoot?: string; plugins?: PluginInventory; host?: 'codex' | 'claude' }) {
  const { destination, data, session, force } = options;
  await mkdir(data, { recursive: true, mode: 0o700 });
  const releaseLock = await acquireCheckLock(data, !!session);
  if (!releaseLock) return { status: 'busy' };
  try {
    const now = options.now ?? Date.now();
    const cacheFile = join(data, 'check.json');
    let cache = await readJSON(cacheFile, {});
    if (!cache || typeof cache !== 'object' || Array.isArray(cache)) throw new Error('Invalid update cache');
    const interval = cache.unavailable ? retryDelay : day;
    const fresh = Number.isFinite(cache.checkedAt) && now >= cache.checkedAt && now - cache.checkedAt < interval;
    if (force || !fresh) {
      try {
        const release = await (options.fetcher ?? fetchRelease)();
        validateManifest(release.manifest);
        if (!/^[a-f0-9]{40}$/.test(release.commit)) throw new Error('Invalid release commit');
        cache = { checkedAt: now, ...release, notified: JSON.stringify(cache.manifest) === JSON.stringify(release.manifest) ? cache.notified ?? [] : [], availableNotified: cache.availableNotified ?? [] };
      } catch (error) {
        // Do not turn a failed check into a claim that installed skills are current.
        cache = { ...cache, checkedAt: now, unavailable: true, failure: failure(error) };
      }
      await atomicJSON(cacheFile, cache);
    }
    const diagnostics = { host: options.host ?? 'codex', destination, checkedAt: cache.checkedAt, cached: !force && fresh, nextCheckAt: cache.checkedAt + (cache.unavailable ? retryDelay : day) };
    if (cache.unavailable) return { status: 'unavailable', diagnostics, failure: cache.failure ?? { code: 'previous-check-failed', message: 'The previous release check failed; run check --force to retry.' } };
    validateManifest(cache.manifest);
    if (!/^[a-f0-9]{40}$/.test(cache.commit) || !Array.isArray(cache.notified) || cache.notified.some((s: unknown) => typeof s !== 'string')) throw new Error('Invalid update cache');
    const entries = (await plan(destination, cache.manifest, options.host, options.plugins))
      .filter(e => !(options.pluginRoot && e.name === 'skilldock-update' && e.status === 'available'));
    const sessionKey = options.host && session ? JSON.stringify([options.host, destination, session]) : session;
    if (options.pluginRoot) {
      const plugin = await readJSON(join(options.pluginRoot, options.host === 'claude' ? '.claude-plugin/plugin.json' : 'plugin.json'), null);
      const published = cache.manifest.plugins?.['skilldock-updates'];
      const version = published?.version ?? cache.manifest.version;
      const expectedHash = published?.artifacts?.[options.host ?? 'codex'] ?? cache.manifest.updaterHash;
      if (!entries.some(e => e.name === 'skilldock-update' && e.status === 'plugin-review') && plugin?.name === 'skilldock-updates' && newer(version, plugin.version) && await hashTree(options.pluginRoot) !== expectedHash) entries.push({ name: 'skilldock-updates', status: 'plugin-review', installedVersion: plugin.version, latestVersion: version });
    }
    const updates = entries.filter(e => ['update', 'plugin-review'].includes(e.status));
    const available = entries.filter(e => e.status === 'available');
    if (cache.availableNotified !== undefined && (!Array.isArray(cache.availableNotified) || cache.availableNotified.some((s: unknown) => typeof s !== 'string'))) throw new Error('Invalid discovery notice cache');
    const availableKey = JSON.stringify([options.host ?? 'codex', destination, cache.manifest.version, cache.manifest.skills.map((e: any) => e.name).sort()]);
    const notifyUpdates = !!session && !!updates.length && !cache.notified.includes(sessionKey);
    const notifyAvailable = !!session && !!available.length && !(cache.availableNotified ?? []).includes(availableKey);
    const notify = notifyUpdates || notifyAvailable;
    if (notify) {
      if (notifyUpdates) cache.notified = [...cache.notified, sessionKey].slice(-100);
      if (notifyAvailable) cache.availableNotified = [...cache.availableNotified ?? [], availableKey].slice(-100);
      await atomicJSON(cacheFile, cache);
    }
    return { status: 'ok', commit: cache.commit, version: cache.manifest.version, entries, notify,
      noticeEntries: [...notifyUpdates ? updates : [], ...notifyAvailable ? available : []], diagnostics };
  } finally { await releaseLock(); }
}
