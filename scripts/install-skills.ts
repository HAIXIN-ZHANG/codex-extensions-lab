import { isMain } from '../runtime/paths.ts';
import { mkdir, readFile, cp, rename, lstat, rmdir, rm, mkdtemp } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { materializeSkill } from './artifacts.ts';
import { inferManagedTarget, resolveTargets, validateTargets, type Target } from './targets.ts';
import { randomUUID } from 'node:crypto';
import { skills, repoRoot } from './catalog.ts';
import { hashTree, readReceipts, atomicJSON, newer } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/protocol.ts';
import { pluginInventory } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/plugin-inventory.ts';

async function exists(path: string) {
  try {
    await lstat(path);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
    throw error;
  }
}
async function installUnlocked(destination: string, names: string[], update: boolean, dryRun: boolean, migrateLegacy: boolean, managedOnly: boolean) {
  const receipts = await readReceipts(destination);
  const version = JSON.parse(await readFile(join(repoRoot, 'package.json'), 'utf8')).version;
  const selected = names.length ? skills.filter(s => names.includes(s.name)) : skills;
  const unknown = names.find(n => !skills.some(s => s.name === n));
  if (unknown) throw new Error(`Unknown skill name: ${JSON.stringify(unknown)}`);
  const preparedRoot = await mkdtemp(join(tmpdir(), 'skilldock-install-'));
  try {
    const prepared = new Map<string, string>();
    const sourceHashes = new Map<string, string>();
    for (const skill of selected) {
      const path = join(preparedRoot, skill.name);
      await materializeSkill(skill, path);
      prepared.set(skill.name, path);
      sourceHashes.set(skill.name, await hashTree(skill.path));
    }
    const tasks: { name: string; source: string; target: string; action: string; legacyTarget?: string }[] = [];
    // Preflight every target before mutating any skill.
    if (await exists(destination) && (await lstat(destination)).isSymbolicLink()) throw new Error('Destination must not be a symlink');
    for (const skill of selected) {
      const target = join(destination, skill.name);
      const has = await exists(target);
      if (has && (await lstat(target)).isSymbolicLink()) throw new Error(`Refusing symlinked skill ${skill.name}`);
      const currentHash = has ? await hashTree(target) : undefined;
      const equal = currentHash !== undefined && currentHash === await hashTree(prepared.get(skill.name)!);
      if (managedOnly) {
        const prefix = `--managed-only cannot update ${skill.name} at ${destination}:`;
        const receipt = receipts[skill.name];
        if (!has) throw new Error(`${prefix} skill is not installed. Preview a separate explicit install if wanted.`);
        if (!receipt) throw new Error(`${prefix} missing installation receipt. Review the existing copy and the documented migration steps.`);
        if (currentHash !== receipt.hash) throw new Error(`${prefix} installed files differ from the receipt. Review local changes before retrying.`);
        if (newer(receipt.version, version)) throw new Error(`${prefix} installed version ${receipt.version} is newer than source ${version}. Use a current release checkout.`);
      }
      if (has && !equal && !update) throw new Error(`${skill.name} already differs; inspect it and use --update to back it up before replacing`);
      const legacyTarget = join(destination, skill.legacyName);
      const migrate = migrateLegacy && legacyTarget !== target && await exists(legacyTarget);
      if (migrate && (await lstat(legacyTarget)).isSymbolicLink()) throw new Error(`Refusing symlinked legacy skill ${skill.legacyName}`);
      tasks.push({ name: skill.name, source: skill.path, target, action: equal ? 'unchanged' : has ? 'update-with-backup' : 'install', ...(migrate ? { legacyTarget } : {}) });
    }
    if (dryRun) return tasks;
    await mkdir(destination, { recursive: true, mode: 0o700 });
    async function record(task: typeof tasks[number]) {
      const hash = await hashTree(task.target);
      const previous = receipts[task.name];
      if (previous?.hash === hash && previous.version === version && previous.sourceHash === sourceHashes.get(task.name)) return;
      receipts[task.name] = {
        hash,
        version,
        sourceHash: sourceHashes.get(task.name),
        history: previous ? [...previous.history, { hash: previous.hash, version: previous.version }] : [],
      };
      await atomicJSON(destination + '.skilldock-state/receipts.json', receipts);
    }
    for (const task of tasks) {
      if (task.action === 'unchanged') {
        await record(task);
        continue;
      }
      const staged = `${destination}.stage-${task.name}-${randomUUID()}`;
      let backup: string | undefined;
      try {
        await cp(prepared.get(task.name)!, staged, { recursive: true, errorOnExist: true, force: false });
        if (task.action === 'update-with-backup') {
          const backups = destination + '.backups';
          await mkdir(backups, { recursive: true, mode: 0o700 });
          backup = join(backups, `${task.name}-${Date.now()}-${randomUUID()}`);
          await rename(task.target, backup);
        }
        try {
          await rename(staged, task.target);
        } catch (error) {
          if (backup) await rename(backup, task.target);
          throw error;
        }
        try {
          await record(task);
        } catch (e) {
          // Restore files to the baseline still described by the receipt.
          await rename(task.target, staged);
          if (backup) await rename(backup, task.target);
          throw e;
        }
      } finally {
        // This UUID path was created by this invocation, never a user directory.
        await rm(staged, { recursive: true, force: true });
      }
    }
    // Retire old discovery entries only after every selected new skill is installed.
    // Originals are recoverable; private profile/data keys are deliberately stable.
    for (const task of tasks) if (task.legacyTarget) {
      const backups = destination + '.backups';
      await mkdir(backups, { recursive: true, mode: 0o700 });
      const legacyName = skills.find(s => s.name === task.name)!.legacyName;
      await rename(task.legacyTarget, join(backups, `${legacyName}-renamed-${Date.now()}-${randomUUID()}`));
    }
    return tasks;
  } finally {
    await rm(preparedRoot, { recursive: true, force: true });
  }
}
export async function install(destination: string, names: string[], update = false, dryRun = false, migrateLegacy = false, managedOnly = false) {
  destination = resolve(destination);
  if (dryRun) return installUnlocked(destination, names, update, true, migrateLegacy, managedOnly);
  await mkdir(dirname(destination), { recursive: true, mode: 0o700 });
  const lock = destination + '.install-lock';
  try {
    await mkdir(lock);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'EEXIST') throw new Error('Skill installer is busy; wait for the other update to finish');
    throw e;
  }
  try {
    return await installUnlocked(destination, names, update, false, migrateLegacy, managedOnly);
  } finally {
    await rmdir(lock);
  }
}
export async function installTargets(targets: Target[], names: string[], update = false, dryRun = false, migrateLegacy = false, managedOnly = false) {
  await validateTargets(targets);
  const selections = await Promise.all(targets.map(async target => {
    const updateProvided = !names.length && (await pluginInventory(target.host, homedir()))
      .some(entry => entry.skill === 'skilldock-update' && entry.plugin === 'skilldock-updates');
    return {
      target,
      names: updateProvided ? skills.filter(skill => skill.name !== 'skilldock-update').map(skill => skill.name) : names,
      skipped: updateProvided ? [{ name: 'skilldock-update', reason: 'Provided by the configured SkillDock Updates plugin.' }] : [],
    };
  }));
  async function run(selection: typeof selections[number], preview: boolean) {
    const { target, names, skipped } = selection;
    const tasks = await installUnlocked(target.destination, names, update, preview, migrateLegacy, managedOnly);
    return { ...target, tasks, ...(skipped.length ? { skipped } : {}) };
  }
  if (dryRun) {
    const result = [];
    for (const selection of selections) result.push(await run(selection, true));
    return result;
  }
  const locks: string[] = [];
  const completed: string[] = [];
  try {
    for (const target of [...targets].sort((a, b) => a.destination.localeCompare(b.destination))) {
      await mkdir(dirname(target.destination), { recursive: true, mode: 0o700 });
      const lock = target.destination + '.install-lock';
      try {
        await mkdir(lock);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'EEXIST') throw new Error('Skill installer is busy');
        throw error;
      }
      locks.push(lock);
    }
    for (const selection of selections) await run(selection, true);
    const result = [];
    for (const selection of selections) {
      result.push(await run(selection, false));
      completed.push(selection.target.host);
    }
    return result;
  } catch (error) {
    throw new Error(`${(error as Error).message}; completed targets: ${completed.join(', ') || 'none'}`, { cause: error });
  } finally {
    for (const lock of locks.reverse()) await rmdir(lock);
  }
}
if (await isMain(import.meta.url)) {
  try {
    const originalArgs = process.argv.slice(2);
    const args = [...originalArgs];
    function option(flag: string) {
      const index = args.indexOf(flag);
      if (index < 0) return undefined;
      if (!args[index + 1] || args[index + 1].startsWith('--')) {
        throw new Error(flag + ' needs a value');
      }
      const value = args.splice(index, 2)[1];
      if (args.includes(flag)) throw new Error('Duplicate ' + flag);
      return value;
    }

    const target = option('--target');
    const dest = option('--dest');
    const codexDest = option('--codex-dest');
    const claudeDest = option('--claude-dest');
    if (args.some(arg => arg.startsWith('--') && !['--update', '--dry-run', '--migrate-legacy', '--managed-only'].includes(arg))) {
      throw new Error('Unknown option');
    }
    const managedOnly = args.includes('--managed-only');
    let selectedTarget = target;
    if (!selectedTarget && dest && managedOnly && !codexDest && !claudeDest) {
      selectedTarget = await inferManagedTarget(dest);
      if (!selectedTarget) {
        const quote = (value: string) => /^[a-zA-Z0-9_./:-]+$/.test(value)
          ? value
          : "'" + value.replaceAll("'", "'\"'\"'") + "'";
        const command = ['node', 'scripts/install-skills.ts', ...originalArgs].map(quote).join(' ');
        throw new Error('Cannot infer the host for this destination. Retry from the checkout with the matching client:\n' +
          command + ' --target codex\n' + command + ' --target claude');
      }
    }
    const targets = await resolveTargets({ target: selectedTarget, dest, codexDest, claudeDest });
    const names = args.filter(arg => !arg.startsWith('--'));
    const result = await installTargets(
      targets, names, args.includes('--update'), args.includes('--dry-run'),
      args.includes('--migrate-legacy'), managedOnly,
    );
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
