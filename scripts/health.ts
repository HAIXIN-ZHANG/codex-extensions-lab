import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { dataHome } from '../runtime/paths.ts';
import { repoRoot } from './catalog.ts';
import { context } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/cli.ts';
import { plan, hookRecord } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/engine.ts';
import { pluginInventory } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/plugin-inventory.ts';
import { readJSON } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/protocol.ts';

function git(path: string, ...args: string[]) {
  return execFileSync('git', ['--no-optional-locks', '-C', path, ...args], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 15_000,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  }).trim();
}

function repository(path: string, online: boolean, expected?: string) {
  const gitRoot = git(path, 'rev-parse', '--show-toplevel');
  const branch = git(gitRoot, 'branch', '--show-current');
  const head = git(gitRoot, 'rev-parse', 'HEAD');
  const changes = git(gitRoot, 'status', '--porcelain');
  if (expected) {
    const origin = git(gitRoot, 'remote', 'get-url', 'origin');
    const name = origin.replace(/^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)/, '').replace(/\.git$/, '');
    if (name.toLowerCase() !== expected.toLowerCase()) return { branch, head, status: 'origin-mismatch' };
  }
  let remoteHead: string | null = null;
  const comparison = online ? 'live-origin' : 'local-remote-tracking-ref';
  try {
    if (online) {
      const remote = git(gitRoot, 'ls-remote', '--symref', 'origin', 'HEAD');
      remoteHead = remote.split('\n').find(row => /^[a-f0-9]{40}\s+HEAD$/.test(row))?.split(/\s+/)[0] ?? null;
    } else {
      const trackingRef = git(gitRoot, 'symbolic-ref', '--quiet', 'refs/remotes/origin/HEAD');
      remoteHead = git(gitRoot, 'rev-parse', trackingRef);
    }
  } catch {
    if (!online && branch) {
      try { remoteHead = git(gitRoot, 'rev-parse', '--verify', '@{upstream}'); } catch { /* No remote tracking ref. */ }
    }
  }
  return { branch, head, remoteHead, comparison, dirty: !!changes,
    status: remoteHead ? (head === remoteHead ? 'matching' : 'different') : 'unverified' };
}

async function main(args: string[]) {
  const selected = args[0] === '--host' ? args[1] : undefined;
  const scoped = args.length === 2 && (selected === 'codex' || selected === 'claude');
  if (!scoped && args.length && !(args.length === 1 && args[0] === '--online')) {
    throw new Error('Use health.ts [--online | --host codex|claude]');
  }
  const online = args.includes('--online');
  const manifest = await readJSON(join(repoRoot, 'updates/manifest.json'), null);
  const data = join(dataHome(), 'extension-data');
  const repositories: Record<string, unknown> = {};
  if (!scoped) {
    repositories.skilldock = repository(repoRoot, online);
    for (const [name, file] of [
      ['learning', 'learning/config.json'],
      ['career', 'job-opportunity-search/hub.json'],
      ['property', 'property-opportunity-search/hub.json'],
    ]) {
      try {
        const binding = await readJSON(join(data, file), null);
        repositories[name] = typeof binding?.localPath === 'string' && typeof binding.repository === 'string'
          ? repository(binding.localPath, online, binding.repository)
          : { status: binding ? 'no-local-checkout' : 'unconfigured' };
      } catch { repositories[name] = { status: 'unverified' }; }
    }
  }
  const clients: Record<string, unknown> = {};
  for (const host of ['codex', 'claude'] as const) {
    if (selected && host !== selected) continue;
    try {
      const { destination, data: updateData } = await context(['--host', host]);
      const plugins = await pluginInventory(host, homedir());
      const entries = await plan(destination, manifest, host, plugins);
      const installed = entries.filter(entry => entry.status !== 'available' && entry.status !== 'configured-missing');
      const available = entries.filter(entry => entry.status === 'available').map(entry => entry.name);
      const duplicate = installed.filter(e => 'duplicate' in e && e.duplicate && e.status.startsWith('plugin-'));
      clients[host] = {
        destination, pluginRuntime: 'requires-client-session-check',
        updatePluginConfigured: plugins.some(p => p.plugin === 'skilldock-updates'),
        lastHookInvocation: await readJSON(hookRecord(updateData, host, destination), null),
        installed, available,
        matching: installed.filter(e => ['current', 'plugin-current'].includes(e.status)).length,
        total: installed.length,
        attention: entries.filter(e => !['available', 'current', 'plugin-current'].includes(e.status)).map(e => ({ name: e.name, status: e.status })),
        possibleDuplicates: duplicate.map(e => e.name),
      };
    } catch { clients[host] = { status: 'unverified' }; }
  }
  console.log(JSON.stringify({ release: manifest.version, repositories, clients }, null, 2));
}

main(process.argv.slice(2)).catch(error => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
