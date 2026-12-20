import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { hookOutput } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/adapters.ts';
import { check, diagnose, plan } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/engine.ts';
import { pluginInventory } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/plugin-inventory.ts';
import { atomicJSON, hashTree, readReceipts, repository, validateManifest } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/protocol.ts';
import { skills } from '../scripts/catalog.ts';
import { install } from '../scripts/install-skills.ts';

const english = 'skilldock-english';
const update = 'skilldock-update';
const marketplace = '@codex-extensions-lab';
const temporary = () => mkdtemp(join(tmpdir(), 'skilldock-ownership-'));

test('a full install skips each enabled plugin per host and explicit names stay scoped', async t => {
  const root = await temporary();
  t.after(() => rm(root, { recursive: true, force: true }));
  const codex = join(root, '.codex'), claude = join(root, '.claude');
  await mkdir(codex);
  await writeFile(join(codex, 'config.toml'), '[plugins]\n"skilldock-english@codex-extensions-lab" = { enabled = true }\n"skilldock-updates@codex-extensions-lab" = { enabled = false }\n');
  await atomicJSON(join(claude, 'settings.json'), { enabledPlugins: {
    [english + marketplace]: true, ['skilldock-updates' + marketplace]: true,
  } });
  const env = { ...process.env, HOME: root, CODEX_HOME: codex, CLAUDE_CONFIG_DIR: claude };
  function run(...args: string[]) {
    return JSON.parse(execFileSync(process.execPath, ['scripts/install-skills.ts', ...args], { env, encoding: 'utf8', stdio: 'pipe' }));
  }
  const names = (entries: { name: string }[]) => entries.map(e => e.name);
  const missing = run('--target', 'all', '--dry-run');
  for (const host of ['codex', 'claude']) {
    assert.ok(names(missing.find((e: {host: string}) => e.host === host).tasks).includes(english));
    const inspect = (...args: string[]) => JSON.parse(execFileSync(process.execPath,
      [...args, '--host', host], { env, encoding:'utf8', stdio:'pipe' }));
    const report = inspect('scripts/health.ts').clients[host];
    assert.equal(report.total, 0);
    assert.ok(report.attention.some((e: {status: string}) => e.status === 'configured-missing'));
    const local = inspect('plugins/skilldock-updates/skills/skilldock-update/scripts/updates.ts', 'doctor');
    assert.equal(local.plugins[0].status, 'configured-missing');
    const home = host === 'codex' ? codex : claude;
    const registry: Record<string, unknown> = {};
    for (const plugin of [english, 'skilldock-updates']) {
      registry[plugin + marketplace] = [];
      for (const version of ['1.0.0', '2.0.0']) {
        (registry[plugin + marketplace] as object[]).push({ scope:'user', version });
        const folder = join(home, 'plugins/cache/codex-extensions-lab', plugin, version);
        await atomicJSON(join(folder, host === 'codex' ? 'plugin.json' : '.claude-plugin/plugin.json'), { name:plugin, version });
        const skill = join(folder, 'skills', plugin === english ? english : update);
        await mkdir(skill, { recursive:true });
        await writeFile(join(skill, 'SKILL.md'), 'test');
      }
    }
    if (host === 'claude') await atomicJSON(join(home, 'plugins/installed_plugins.json'), { plugins:registry });
    assert.equal(inspect('scripts/health.ts').clients[host].installed[0].status, 'plugin-unverified');
  }
  const [a, b] = run('--target', 'all', '--dry-run');
  assert.deepEqual(names(a.skipped ?? []), [english]);
  assert.deepEqual(names(b.skipped), [english, update]);
  assert.ok(names(a.tasks).includes(update));
  assert.ok(!names(a.tasks).includes(english));
  assert.deepEqual(await readdir(claude), ['plugins', 'settings.json']);
  run('--target', 'all');
  for (const preview of [a, b]) {
    assert.deepEqual((await readdir(preview.destination)).sort(), names(preview.tasks).sort());
    assert.deepEqual(Object.keys(await readReceipts(preview.destination)).sort(), names(preview.tasks).sort());
  }
  const [explicit] = run(english, '--target', 'claude', '--dry-run');
  assert.deepEqual(names(explicit.tasks), [english]);
  assert.throws(() => run(english, '--target', 'claude', '--update', '--managed-only', '--dry-run'), /not installed/);
});

for (const [name, plugin] of [[english, english], [update, 'skilldock-updates']] as const) {
  test(name + ' reports duplicate copies independently and notifies once per skill', async t => {
    const root = await temporary();
    t.after(() => rm(root, { recursive: true, force: true }));
    const destination = join(root, 'skills'), data = join(root, 'data');
    await install(destination, [name]);
    const target = join(destination, name);
    const hash = await hashTree(target);
    const base = join(root, '.codex');
    const folder = join(base, 'plugins/cache/codex-extensions-lab', plugin, '0.1.0');
    await atomicJSON(join(folder, 'plugin.json'), { name: plugin, version: '0.1.0' });
    await writeFile(join(base, 'config.toml'), '[plugins."' + plugin + marketplace + '"]\nenabled = true\n');
    const other = 'a'.repeat(64);
    const manifest = validateManifest({ schema: 1, version: '9.0.0', repository, updaterHash: other,
      skills: [{ name, path: 'plugins/' + plugin + '/skills/' + name, hash }],
      plugins: { [plugin]: { version: '8.0.0', hash: other, artifacts: { codex: other, claude: other } } },
    });
    const inventory = () => pluginInventory('codex', root, {});
    const inspect = async () => plan(destination, manifest, 'codex', await inventory());
    const unknown = await inspect();
    assert.deepEqual(unknown.map(e => e.status), ['current', 'configured-missing']);
    assert.ok(unknown.every(e => !('duplicate' in e)));
    await mkdir(join(folder, 'skills', name), { recursive: true });
    await writeFile(join(folder, 'skills', name, 'SKILL.md'), 'old');
    const outdated = await inspect();
    assert.deepEqual(outdated.map(e => e.status), ['current', 'plugin-review']);
    assert.equal(outdated[1].latestVersion, '8.0.0');
    manifest.skills[0].hash = other;
    const options = { destination, data, host: 'codex' as const, session: 'same', plugins: await inventory(),
      pluginRoot: name === update ? folder : undefined, fetcher: async () => ({ manifest, commit: 'a'.repeat(40) }) };
    const result = await check(options);
    assert.deepEqual(result.entries?.map(e => e.status), ['update', 'plugin-review']);
    assert.deepEqual(result.noticeEntries?.map(e => e.name), [name]);
    assert.equal((await check(options)).notify, false);
    const sameVersion = { ...options.plugins[0], version: '8.0.0' };
    const duplicate = await check({ ...options, session: 'duplicate', pluginRoot: undefined, plugins: [sameVersion] });
    assert.deepEqual(duplicate.entries?.map(e => e.status), ['update', 'plugin-mismatch']);
    assert.deepEqual(duplicate.noticeEntries?.map(e => e.status), ['plugin-mismatch']);
    if (name === update) {
      const ambiguous = [{ skill: update, plugin }] as const;
      const hook = await check({ ...options, session: 'multiple-caches', plugins: [...ambiguous] });
      assert.deepEqual(hook.entries?.map(e => e.status), ['update', 'plugin-review']);
      const manual = await check({ ...options, session: undefined, plugins: [...ambiguous] });
      assert.deepEqual(manual.entries?.map(e => e.status), ['update', 'plugin-unverified']);
      const legacy = { ...manifest, plugins: undefined };
      const older = await check({ ...options, session: 'legacy', force: true,
        fetcher: async () => ({ manifest: legacy, commit: 'b'.repeat(40) }) });
      assert.deepEqual(older.entries?.map(e => e.status), ['update', 'plugin-review']);
      assert.equal(older.noticeEntries?.length, 1);
    }
    await writeFile(join(target, 'SKILL.md'), 'local edits');
    const conflict = await check({ ...options, session: 'next', force: true });
    assert.deepEqual(conflict.entries?.map(e => e.status), ['local-changes', 'plugin-review']);
    assert.deepEqual(conflict.noticeEntries?.map(e => e.status), ['plugin-review']);
    assert.deepEqual((await plan(destination, manifest, 'claude')).map(e => e.status), ['local-changes']);
  });
}

test('offline inventory counts only installed copies and scopes explicit checks to one host', async t => {
  const root = await temporary();
  t.after(() => rm(root, { recursive: true, force: true }));
  const env = { ...process.env, SKILLDOCK_HOME: root, CLAUDE_CONFIG_DIR: join(root, 'claude') };
  const destination = join(root, 'claude/skills');
  await install(destination, ['skilldock-learning']);
  const inspect = () => JSON.parse(execFileSync(process.execPath,
    ['scripts/health.ts', '--host', 'claude'], { env, encoding: 'utf8', stdio: 'pipe' }));
  const doctor = JSON.parse(execFileSync(process.execPath,
    ['plugins/skilldock-updates/skills/skilldock-update/scripts/updates.ts','doctor','--host','claude'],
    { env, encoding:'utf8', stdio:'pipe' }));
  assert.deepEqual(doctor.standaloneSkills, ['skilldock-learning']);
  const result = inspect();
  assert.deepEqual(Object.keys(result.clients), ['claude']);
  assert.deepEqual(result.repositories, {});
  const client = result.clients.claude;
  assert.equal(client.matching, 1);
  assert.equal(client.total, 1);
  const optional = skills.map(skill => skill.name).filter(name => name !== 'skilldock-learning');
  assert.deepEqual([...client.available].sort(), optional.sort());
  assert.ok(client.available.includes('skilldock-meeting'));
  assert.equal(client.installed[0].name, 'skilldock-learning');
  assert.deepEqual(client.attention, []);
  await writeFile(join(destination, 'skilldock-learning/SKILL.md'), 'changed');
  assert.equal(inspect().clients.claude.attention[0].status, 'local-changes');
});

for (const marker of ['file', 'directory'] as const) {
  test('Claude cache ignores only a root .in_use ' + marker, async t => {
    const root = await temporary();
    t.after(() => rm(root, { recursive: true, force: true }));
    const plugin = 'skilldock-updates', version = '1.0.0', base = join(root, '.claude');
    const folder = join(base, 'plugins/cache/codex-extensions-lab', plugin, version);
    const skill = join(folder, 'skills', update);
    await atomicJSON(join(base, 'settings.json'), { enabledPlugins: { [plugin + marketplace]: true } });
    await atomicJSON(join(base, 'plugins/installed_plugins.json'), { plugins: { [plugin + marketplace]: [{ scope: 'user', version }] } });
    await atomicJSON(join(folder, '.claude-plugin/plugin.json'), { name: plugin, version });
    await mkdir(skill, { recursive: true });
    await writeFile(join(skill, 'SKILL.md'), 'release');
    const hash = await hashTree(folder);
    const manifest = validateManifest({ schema: 1, version, repository, updaterHash: hash,
      skills: [{ name: update, path: 'plugins/' + plugin + '/skills/' + update, hash: await hashTree(skill) }],
      plugins: { [plugin]: { version, hash, artifacts: { codex: hash, claude: hash } } },
    });
    const path = join(folder, '.in_use');
    if (marker === 'file') await writeFile(path, 'host');
    else {
      await mkdir(path);
      await writeFile(join(path, '1234'), '');
      await writeFile(join(path, '5678'), '');
    }
    const inventory = await pluginInventory('claude', root, {});
    const status = async () => (await plan(join(base, 'skills'), manifest, 'claude', inventory))[0].status;
    assert.equal(await status(), 'plugin-current');
    assert.notEqual(await hashTree(folder), hash);
    assert.notEqual(await hashTree(folder, { pluginCacheHost: 'codex' }), hash);
    const nested = join(skill, '.in_use');
    if (marker === 'file') await writeFile(nested, 'skill content');
    else {
      await mkdir(nested);
      await writeFile(join(nested, '1234'), '');
    }
    assert.equal(await status(), 'plugin-mismatch');
    await rm(nested, { recursive: true });
    await writeFile(join(folder, '.in_use.bak'), 'other');
    assert.equal(await status(), 'plugin-mismatch');
    await rm(join(folder, '.in_use.bak'));
    assert.equal(await status(), 'plugin-current');
    await writeFile(join(skill, 'SKILL.md'), 'edited');
    assert.equal(await status(), 'plugin-mismatch');
  });
}

test('a Claude cache root .in_use symlink is rejected', async t => {
  const root = await temporary();
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'target'));
  await symlink('target', join(root, '.in_use'));
  await assert.rejects(hashTree(root, { pluginCacheHost: 'claude' }), /Unsupported entry in skill: \.in_use/);
});

for (const host of ['codex', 'claude'] as const) {
  test(host + ' same-version plugin differences reach the checker, offline doctor and hook', async t => {
    const root = await temporary();
    t.after(() => rm(root, { recursive: true, force: true }));
    const destination = join(root, 'skills'), data = join(root, 'data'), folder = join(root, 'cache');
    const plugin = host === 'codex' ? english : 'skilldock-updates';
    const skill = host === 'codex' ? english : update;
    const version = '1.2.3';
    await atomicJSON(join(folder, host === 'codex' ? 'plugin.json' : '.claude-plugin/plugin.json'), { name: plugin, version });
    await mkdir(join(folder, 'skills', skill), { recursive: true });
    const file = join(folder, 'skills', skill, 'SKILL.md');
    await writeFile(file, 'published');
    const hash = await hashTree(folder);
    const manifest = validateManifest({ schema: 1, version: '2.0.0', repository, updaterHash: hash,
      skills: [{ name: skill, path: 'plugins/' + plugin + '/skills/' + skill, hash }],
      plugins: { [plugin]: { version, hash, artifacts: { codex: hash, claude: hash } } },
    });
    const owner = { skill, plugin, version, folder } as const;
    const options = { host, destination, data, plugins: [owner], session: 'first',
      fetcher: async () => ({ manifest, commit: 'b'.repeat(40) }) };
    function assertRefresh(text = '') {
      const id = plugin + marketplace;
      if (host === 'codex') {
        assert.match(text, /checkout on main/);
        assert.ok(text.includes('codex plugin add ' + id));
        return;
      }
      const uninstall = text.indexOf('claude plugin uninstall ' + id);
      const install = text.indexOf('claude plugin install ' + id);
      assert.ok(uninstall >= 0 && install > uninstall, text);
      assert.match(text.slice(0, uninstall), /after approval/i);
      assert.match(text, /hooks.*trust/i);
      assert.match(text, /restart/i);
      assert.doesNotMatch(text, /claude plugin update/);
    }
    if (host === 'claude') {
      await mkdir(join(folder, '.in_use'));
      await writeFile(join(folder, '.in_use', '1234'), '');
    }
    await writeFile(file, 'from development branch');
    assert.equal((await diagnose(options)).plugins[0].status, 'cached');
    const result = await check(options);
    const entry = result.entries?.[0];
    assert.equal(entry?.status, 'plugin-mismatch');
    assertRefresh(entry?.guidance);
    assert.equal(result.notify, true);
    assert.deepEqual(result.noticeEntries, [entry]);
    const notice = hookOutput(host, result).hookSpecificOutput.additionalContext;
    assert.match(notice, /plugin-mismatch/);
    assertRefresh(notice);
    assert.ok(notice.includes(plugin) && notice.includes(result.commit) && notice.length <= 450);
    assert.equal((await check(options)).notify, false);
    const before = await hashTree(root);
    const doctor = await diagnose(options);
    assert.equal(doctor.plugins[0].status, 'plugin-mismatch');
    assertRefresh(doctor.plugins[0].guidance);
    assertRefresh(doctor.needsAttention.find(line => line.includes('plugin-mismatch')));
    assert.equal(await hashTree(root), before);
    assert.equal((await plan(destination, manifest, host, [{ ...owner, version: '3.0.0' }]))[0].status, 'plugin-unverified');
    if (host === 'claude') {
      const legacy = await check({ ...options, session: 'legacy', plugins: [], pluginRoot: folder });
      assert.equal(legacy.noticeEntries?.[0].status, 'plugin-mismatch');
    }
    await writeFile(file, 'published');
    const restored = await check({ ...options, session: 'second' });
    assert.equal(restored.entries?.[0].status, 'plugin-current');
    assert.equal(restored.notify, false);
    assert.equal((await diagnose(options)).plugins[0].status, 'plugin-current');
    assert.deepEqual((await diagnose(options)).needsAttention, []);
  });
}
