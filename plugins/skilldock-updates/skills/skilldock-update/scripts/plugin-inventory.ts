import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { legacyHome, discovery, type Host } from './_shared/paths.ts';
import { readJSON } from './protocol.ts';

const marketplace = 'codex-extensions-lab';
const owners = { 'skilldock-english': 'skilldock-english', 'skilldock-update': 'skilldock-updates' } as const;
export type PluginInventory = { skill: keyof typeof owners; plugin: string; status?: 'configured-missing'; folder?: string; version?: string }[];

async function optionalText(path: string) {
  try { return await readFile(path, 'utf8'); }
  catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; return ''; }
}

export async function pluginInventory(host: Host, home: string, env: NodeJS.ProcessEnv = process.env): Promise<PluginInventory> {
  const base = host === 'codex' ? legacyHome(env, home) : dirname(discovery(host, env, home));
  const config = host === 'codex' ? await optionalText(join(base, 'config.toml')) : '';
  const settings = host === 'claude' ? await readJSON(join(base, 'settings.json'), {}) : {};
  const registry = host === 'claude' ? await readJSON(join(base, 'plugins/installed_plugins.json'), {}) : {};
  const found: PluginInventory = [];
  for (const [skill, plugin] of Object.entries(owners) as [keyof typeof owners, string][]) {
    const id = plugin + '@' + marketplace;
    const section = config.split(/(?=^\s*\[)/m).find(s => s.trimStart().startsWith(`[plugins."${id}"]`));
    const inline = config.split(/(?=^\s*\[)/m).find(s => s.trimStart().startsWith('[plugins]'));
    const enabled = host === 'codex'
      ? /^\s*enabled\s*=\s*true\s*(?:#.*)?$/m.test(section ?? '') ||
        (inline ?? '').split('\n').some(line => line.trim().startsWith(`"${id}"`) && /\benabled\s*=\s*true\b/.test(line))
      : settings?.enabledPlugins?.[id] === true;
    if (!enabled) continue;
    const cache = join(base, 'plugins', 'cache', marketplace, plugin);
    const versions = host === 'claude'
      ? (Array.isArray(registry?.plugins?.[id]) ? registry.plugins[id].filter((row: { scope?: string }) => row.scope === 'user').map((row: { version?: string }) => row.version) : [])
      : await readdir(cache).catch(error => { if (error.code !== 'ENOENT') throw error; return []; });
    const installed = [];
    for (const version of new Set(versions)) {
      if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) continue;
      const folder = join(cache, version);
      const metadata = await readJSON(join(folder, host === 'claude' ? '.claude-plugin/plugin.json' : 'plugin.json'), null);
      if (metadata?.name !== plugin || metadata.version !== version) continue;
      const skillFile = join(folder, 'skills', skill, 'SKILL.md');
      if (!await stat(skillFile).then(s => s.isFile(), () => false)) continue;
      installed.push({ skill, plugin, folder, version });
    }
    // Multiple configured caches indicate plugin ownership, but leave the active version unverified.
    if (!installed.length) found.push({ skill, plugin, status: 'configured-missing' });
    else found.push(installed.length === 1 ? installed[0] : { skill, plugin });
  }
  return found;
}
