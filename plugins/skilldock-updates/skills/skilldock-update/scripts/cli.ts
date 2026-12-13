import { homedir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dataHome, legacyHome, discovery, absolute, hasSkillDock, type Host } from './_shared/paths.ts';
import { atomicJSON, readJSON } from './protocol.ts';
import { check, diagnose, hookRecord, verifyCheckout } from './engine.ts';
import { pluginInventory } from './plugin-inventory.ts';
import { hookOutput } from './adapters.ts';

export async function context(args: string[], env: NodeJS.ProcessEnv = process.env, home = homedir()) {
  const values = [...args];
  function option(flag: string) {
    const index = values.indexOf(flag);
    if (index < 0) return undefined;
    if (!values[index + 1] || values[index + 1].startsWith('--')) {
      throw new Error(flag + ' needs a value');
    }
    const value = values.splice(index, 2)[1];
    if (values.includes(flag)) throw new Error('Duplicate ' + flag);
    return value;
  }

  const explicitHost = option('--host');
  const dest = option('--dest');
  if (explicitHost && !['codex', 'claude'].includes(explicitHost)) throw new Error('Unknown host');
  const host = (explicitHost || 'codex') as Host;
  const data = join(dataHome(env, home), 'extension-data/skilldock-updates');
  const config = await readJSON(join(data, 'config.json'), {});
  if (!config || Array.isArray(config) || typeof config !== 'object') {
    throw new Error('Invalid update configuration');
  }
  const configured = dest || config.destinations?.[host] || (host === 'codex' ? config.destination : undefined);
  let destination: string;
  if (configured) destination = absolute(configured, 'destination');
  else if (host === 'claude') destination = discovery(host, env, home);
  else destination = join(legacyHome(env, home), 'skills');

  if (!configured && explicitHost === 'codex') {
    const native = discovery(host, env, home);
    const old = await hasSkillDock(destination);
    const current = await hasSkillDock(native);
    if (old && current && native !== destination) {
      throw new Error('Ambiguous Codex discovery paths; configure a destination');
    }
    if (!old) destination = native;
  }
  return { host, data, destination, args: values };
}

export async function runCLI() {
  const hookMode = process.argv[2] === 'hook';
  let record: string | undefined;

  async function trace(status: string, notice = false) {
    if (record) {
      await atomicJSON(record, { at: new Date().toISOString(), status, notice }).catch(() => {});
    }
  }

  try {
    const [command = 'check', ...args] = process.argv.slice(2);
    const resolved = await context(args);
    const candidate = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
    const metadata = resolved.host === 'claude' ? '.claude-plugin/plugin.json' : 'plugin.json';
    const plugin = await readJSON(join(candidate, metadata), null);
    const pluginRoot = plugin?.name === 'skilldock-updates' ? candidate : undefined;

    if (command === 'doctor' && resolved.args.length === 0) {
      const result = await diagnose({ ...resolved, pluginRoot, plugins: await pluginInventory(resolved.host, homedir()) });
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    if (command === 'verify-checkout' && resolved.args.length === 1) {
      const cache = await readJSON(join(resolved.data, 'check.json'), null);
      if (!cache || cache.unavailable) throw new Error('No checked release available');
      console.log(JSON.stringify(await verifyCheckout(resolved.args[0], cache)));
      return;
    }
    if (!['check', 'hook'].includes(command) || resolved.args.some(arg => arg !== '--force')) {
      throw new Error('Use check [--force], doctor, hook or verify-checkout <path>; optional --host codex|claude --dest <absolute-path>');
    }

    let session: string | undefined;
    if (command === 'hook') {
      let input = '';
      for await (const chunk of process.stdin) {
        input += chunk;
        if (input.length > 100_000) return;
      }
      const value = JSON.parse(input || '{}');
      if (typeof value.session_id === 'string' && value.session_id.length < 500) session = value.session_id;
      if (!session) return;
      record = hookRecord(resolved.data, resolved.host, resolved.destination);
    }

    const plugins = await pluginInventory(resolved.host, homedir());
    const result = await check({ ...resolved, plugins, session, force: resolved.args.includes('--force'), pluginRoot });
    await trace(result.status, result.status === 'ok' && !!result.notify);
    if (command === 'check') {
      console.log(JSON.stringify(result, null, 2));
    } else if (result.status === 'ok' && result.notify) {
      console.log(JSON.stringify(hookOutput(resolved.host, result)));
    }
  } catch (error) {
    await trace('error');
    if (!hookMode) {
      console.error((error as Error).message);
      process.exitCode = 1;
    }
  }
}
