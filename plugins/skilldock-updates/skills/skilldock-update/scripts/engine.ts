import { claudeMismatchGuidance } from './adapters.ts';
import type { PluginInventory } from './plugin-inventory.ts';
import { readdir, mkdir, lstat, realpath } from 'node:fs/promises';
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
async function assessPlugin(owner: PluginInventory[number], manifest: Manifest, host: 'codex' | 'claude', name: string = owner.skill) {
  const published = manifest.plugins?.[owner.plugin] ?? (owner.plugin === 'skilldock-updates'
    ? { hash: manifest.updaterHash, version: manifest.version, artifacts: undefined }
    : undefined);
  const hash = owner.folder ? await hashTree(owner.folder, { pluginCacheHost: host }) : null;
  const current = hash && published && [published.hash, published.artifacts?.[host]].includes(hash);
  const mismatch = hash && published && owner.version === published.version && !current;
  const upgrade = published && owner.version && newer(published.version, owner.version);
  const id = owner.plugin + '@codex-extensions-lab';
  const guidance = host === 'codex'
    ? 'With the local marketplace checkout on main, run codex plugin add ' + id
    : claudeMismatchGuidance(id) + '.';
  return {
    name, plugin: owner.plugin,
    status: current ? 'plugin-current' : mismatch ? 'plugin-mismatch' : upgrade ? 'plugin-review' : 'plugin-unverified',
    installedVersion: owner.version ?? null, latestVersion: published?.version ?? manifest.version,
    guidance: mismatch ? 'Same version, different content. Review before refreshing. ' + guidance
      : 'Use the host plugin controls to inspect or refresh this skill.',
  };
}

export async function plan(destination: string, manifest: Manifest, host: 'codex' | 'claude' = 'codex', plugins: PluginInventory = []) {
  validateManifest(manifest);
  const receipts = await readReceipts(destination);
  const entries = [];
  for (const e of manifest.skills) {
    const target = join(destination, e.name);
    const configured = plugins.find(plugin => plugin.skill === e.name);
    const owner = configured?.status === 'configured-missing' ? undefined : configured;
    let standalone = true;
    try { await lstat(target); } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'ENOENT') throw err;
      standalone = false;
    }
    if (standalone) {
      const hash = await hashTree(target), receipt = receipts[e.name];
      const status = !receipt ? 'unmanaged' : hash !== receipt.hash ? 'local-changes' : hash === (e.artifacts?.[host] ?? e.hash) ? 'current' : newer(manifest.version, receipt.version) ? 'update' : 'not-newer';
      entries.push({
        name: e.name, status, ...(owner && { duplicate: true }), installedVersion: receipt?.version ?? null, latestVersion: manifest.version,
        ...(status === 'unmanaged' ? {
          guidance: 'No installation receipt exists. Review local differences against the selected release, ' +
            'then explicitly migrate through the source installer with --update. Identical files receive a baseline receipt; ' +
            'differing files are backed up before replacement.',
        } : {}),
      });
    } else if (!owner) {
      entries.push({ name: e.name, status: 'available', installedVersion: null, latestVersion: manifest.version,
        guidance: 'Not installed. An addition requires a separate explicit request and a reviewed source install.' });
    }
    if (configured?.status === 'configured-missing') {
      entries.push({ name: e.name, plugin: configured.plugin, status: configured.status,
        installedVersion: null, latestVersion: manifest.version, guidance: 'Enabled but no valid cache found. Check plugin installation.' });
    }
    if (owner) {
      entries.push({ ...await assessPlugin(owner, manifest, host), ...(standalone && { duplicate: true }) });
    }
  }
  return entries;
}
export async function diagnose(options: { destination: string; data: string; host: 'codex' | 'claude'; pluginRoot?: string; plugins?: PluginInventory; now?: number }) {
  const cache = await readJSON(join(options.data, 'check.json'), null);
  const receipts = await readReceipts(options.destination);
  const definition = options.pluginRoot ? await readJSON(join(options.pluginRoot, 'hooks', options.host + '.json'), null) : null;
  const checkedAt = Number.isFinite(cache?.checkedAt) ? cache.checkedAt : null;
  const now = options.now ?? Date.now();
  const nextCheckAt = checkedAt === null ? null : checkedAt > now ? now : checkedAt + (cache.unavailable ? retryDelay : day);
  const lastInvocation = await readJSON(hookRecord(options.data, options.host, options.destination), null);
  const supported = Number(process.versions.node.split('.')[0]) >= 24;
  const definitionFound = Boolean(definition?.hooks?.SessionStart);
  const information = ['Ran offline using local files and cached release data.'];
  if (definitionFound) information.push('Bundled SessionStart definition found. Client activation is unverified.');
  if (lastInvocation) information.push('A local hook command result is recorded. It does not prove session delivery.');
  const needsAttention: string[] = [];
  const folders = await readdir(options.destination, { withFileTypes: true }).catch(error => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const standaloneSkills: string[] = [];
  for (const folder of folders) {
    if (!folder.isDirectory() || !/^skilldock-[a-z0-9-]+$/.test(folder.name)) continue;
    const file = await lstat(join(options.destination, folder.name, 'SKILL.md')).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (file?.isFile()) standaloneSkills.push(folder.name);
  }
  standaloneSkills.sort();
  let cached: Manifest | undefined;
  if (cache?.manifest && !cache.unavailable) {
    try { cached = validateManifest(cache.manifest); }
    catch { needsAttention.push('Invalid cached release manifest. Run a fresh check.'); }
  }
  const plugins = [];
  for (const owner of options.plugins ?? []) {
    const comparison = cached && !owner.status ? await assessPlugin(owner, cached, options.host) : undefined;
    const status = owner.status ?? comparison?.status ?? (owner.version ? 'cached' : 'plugin-unverified');
    plugins.push({ name: owner.skill, plugin: owner.plugin, version: owner.version ?? null, status,
      ...(comparison && { guidance: comparison.guidance, cachedVersion: comparison.latestVersion }) });
    if (status === 'configured-missing') needsAttention.push(owner.plugin + ' is enabled without a valid cache.');
    else if (standaloneSkills.includes(owner.skill)) needsAttention.push(owner.skill + ' has duplicate copies.');
    if (comparison?.status === 'plugin-mismatch') {
      needsAttention.push(owner.plugin + ' plugin-mismatch against cached release ' + comparison.latestVersion + '. ' + comparison.guidance);
    }
  }
  if (!supported) needsAttention.push('Node.js 24 or later is required.');
  if (cache?.unavailable) needsAttention.push('The previous release check failed. Review the retry time or explicitly run a fresh check.');
  if (options.pluginRoot && !definitionFound) needsAttention.push('The plugin package has no SessionStart definition for this host.');
  return {
    status: 'diagnostic', host: options.host, destination: options.destination,
    offline: true, standaloneSkills, plugins, information, needsAttention,
    runtime: { node: process.version, supported },
    managedSkills: Object.keys(receipts).sort(),
    check: { status: !cache ? 'not-checked' : cache.unavailable ? 'unavailable' : 'cached-release', checkedAt, nextCheckAt,
      retryDue: nextCheckAt === null || now >= nextCheckAt,
      failure: cache?.unavailable ? cache.failure ?? { code: 'previous-check-failed', message: 'Run check --force for a fresh result.' } : null,
      version: cache?.manifest?.version ?? null },
    hook: { lastInvocation, packageMetadataFound: !!options.pluginRoot, definitionFound,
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
    // A hook knows which package actually ran even when several versions are cached.
    // A manual check from source cannot establish which version the host loaded.
    const plugins = [...(options.plugins ?? [])];
    const updater = plugins.findIndex(p => p.skill === 'skilldock-update');
    if (session && options.pluginRoot && updater >= 0) {
      const metadata = options.host === 'claude' ? '.claude-plugin/plugin.json' : 'plugin.json';
      const active = await readJSON(join(options.pluginRoot, metadata), null);
      if (active?.name === 'skilldock-updates' && typeof active.version === 'string') {
        plugins[updater] = { ...plugins[updater], version: active.version, folder: options.pluginRoot, status: undefined };
      }
    }
    const entries = (await plan(destination, cache.manifest, options.host, plugins))
      .filter(e => !(options.pluginRoot && e.name === 'skilldock-update' && e.status === 'available'));
    const sessionKey = options.host && session ? JSON.stringify([options.host, destination, session]) : session;
    // Older manifests may omit the Update skill. Keep the legacy hook review
    // only when the selected host's inventory has not already assessed it.
    if (options.pluginRoot && !entries.some(e => e.name === 'skilldock-update' && e.status.startsWith('plugin-'))) {
      const plugin = await readJSON(join(options.pluginRoot, options.host === 'claude' ? '.claude-plugin/plugin.json' : 'plugin.json'), null);
      if (plugin?.name === 'skilldock-updates' && typeof plugin.version === 'string') {
        const active = await assessPlugin({ skill: 'skilldock-update', plugin: plugin.name, version: plugin.version,
          folder: options.pluginRoot }, cache.manifest, options.host ?? 'codex', 'skilldock-updates');
        // A manual invocation from a source checkout alone cannot prove a cache mismatch.
        if (active.status === 'plugin-review' || (session && active.status === 'plugin-mismatch')) {
          entries.push(active);
        }
      }
    }
    // Mention each skill once. Preserve a cache warning even alongside a standalone update.
    const notices = new Map<string, typeof entries[number]>();
    for (const entry of entries) {
      if (!['update', 'plugin-review', 'plugin-mismatch'].includes(entry.status)) continue;
      const skill = entry.name === 'skilldock-updates' ? 'skilldock-update' : entry.name;
      if (!notices.has(skill) || entry.status === 'plugin-mismatch') notices.set(skill, entry);
    }
    const updates = [...notices.values()];
    const notify = !!session && !!updates.length && !cache.notified.includes(sessionKey);
    if (notify) {
      cache.notified = [...cache.notified, sessionKey].slice(-100);
      await atomicJSON(cacheFile, cache);
    }
    return { status: 'ok', commit: cache.commit, version: cache.manifest.version, entries, notify,
      noticeEntries: notify ? updates : [], diagnostics };
  } finally { await releaseLock(); }
}
