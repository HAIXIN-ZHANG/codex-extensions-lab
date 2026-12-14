import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, mkdir, readFile, symlink, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { check, plan } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/updates.ts';
import { repository, validateManifest, hashTree, readReceipts, atomicJSON } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/protocol.ts';
import { install } from '../scripts/install-skills.ts';
import { diagnose, fetchRelease } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/engine.ts';
import { hookOutput } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/adapters.ts';
async function fixture() {
  const root = await mkdtemp(join(tmpdir(), 'skilldock-updates-'));
  const dest = join(root, 'skills'), data = join(root, 'data');
  await install(dest, ['skilldock-polish']);
  const manifest = validateManifest({ schema: 1, repository, updaterHash: 'c'.repeat(64), version: '9.0.0', skills: [{ name: 'skilldock-polish', path: 'skills/skilldock-polish', hash: 'a'.repeat(64) }] });
  let calls = 0;
  const fetcher = async () => { calls++; return { manifest, commit: 'b'.repeat(40) }; };
  return { root, dest, data, manifest, fetcher, calls: () => calls };
}
test('release validation rejects foreign sources, traversal and duplicate entries', () => {
  const m = { schema: 1, repository, updaterHash: 'c'.repeat(64), version: '0.1.3', skills: [{ name: 'skilldock-polish', path: 'skills/skilldock-polish', hash: 'a'.repeat(64) }] };
  assert.ok(validateManifest(m));
  assert.throws(() => validateManifest({ ...m, repository: 'other/repo' }));
  assert.throws(() => validateManifest({ ...m, skills: [{ ...m.skills[0], path: '../private' }] }));
  assert.throws(() => validateManifest({ ...m, skills: [...m.skills, ...m.skills] }));
});
test('checks cache for 24h, deduplicate per session and do not install', async () => {
  const f = await fixture(), before = await hashTree(join(f.dest, 'skilldock-polish'));
  const base = { destination: f.dest, data: f.data, fetcher: f.fetcher, now: 1000 };
  assert.equal((await check({ ...base, session: 'one' })).notify, true);
  assert.equal((await check({ ...base, session: 'one' })).notify, false);
  assert.equal((await check({ ...base, session: 'two' })).notify, true);
  assert.equal(f.calls(), 1);
  await check({ ...base, now: 1000 + 86_400_000 }); assert.equal(f.calls(), 2);
  await check({ ...base, force: true, now: 1000 + 86_400_001 }); assert.equal(f.calls(), 3);
  assert.equal(await hashTree(join(f.dest, 'skilldock-polish')), before);
});
test('the repository release offers Job Search to an older managed 0.2.2 installation', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'skilldock-job-search-update-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const destination = join(root, 'skills');
  const name = 'skilldock-job-search';
  const installed = join(destination, name);
  await mkdir(installed, { recursive: true });
  await writeFile(join(installed, 'SKILL.md'), 'Fixture for an older Job Search artifact');
  const hash = await hashTree(installed);
  await atomicJSON(destination + '.skilldock-state/receipts.json', {
    [name]: { hash, version: '0.2.2', history: [] },
  });

  const manifest = validateManifest(JSON.parse(await readFile(new URL('../updates/manifest.json', import.meta.url), 'utf8')));
  const result = await check({
    destination,
    data: join(root, 'data'),
    host: 'codex',
    session: 'job-search-update',
    fetcher: async () => ({ manifest, commit: 'b'.repeat(40) }),
  });
  assert.deepEqual(result.entries?.find(entry => entry.name === name), {
    name, status: 'update', installedVersion: '0.2.2', latestVersion: manifest.version,
  });
  assert.ok(result.noticeEntries?.some(entry => entry.name === name && entry.status === 'update'));
  assert.equal(await hashTree(installed), hash);
});
test('failed and concurrent checks stay bounded and are not reported current', async () => {
  const f = await fixture(); let calls = 0;
  const opts = { destination: f.dest, data: f.data, now: 1000, fetcher: async () => { calls++; throw new Error('offline'); } };
  assert.equal((await check(opts)).status, 'unavailable');
  assert.equal((await check(opts)).status, 'unavailable'); assert.equal(calls, 1);
  await mkdir(join(f.data, '.check-lock'));
  assert.equal((await check(opts)).status, 'busy');
});
test('local edits, missing receipts and older releases are never eligible', async () => {
  const f = await fixture();
  assert.equal((await plan(f.dest, f.manifest))[0].status, 'update');
  f.manifest.version = '0.0.1'; assert.equal((await plan(f.dest, f.manifest))[0].status, 'not-newer');
  await writeFile(join(f.dest, 'skilldock-polish/SKILL.md'), 'local edit');
  assert.equal((await plan(f.dest, f.manifest))[0].status, 'local-changes');
  await atomicJSON(f.dest + '.skilldock-state/receipts.json', {});
  const unmanaged = (await plan(f.dest, f.manifest))[0];
  assert.equal(unmanaged.status, 'unmanaged');
  assert.match(unmanaged.guidance!, /No installation receipt.*Review local differences.*explicitly migrate/);
  assert.equal(await readFile(join(f.dest, 'skilldock-polish/SKILL.md'), 'utf8'), 'local edit');
  assert.deepEqual(await readReceipts(f.dest), {});
});
test('installer rejects edits after preview and preserves baseline history', async () => {
  const f = await fixture();
  const original = await readFile(join(f.dest, 'skilldock-polish/SKILL.md'));
  await install(f.dest, ['skilldock-polish'], true, true, false, true);
  await writeFile(join(f.dest, 'skilldock-polish/SKILL.md'), 'changed after preview');
  await assert.rejects(install(f.dest, ['skilldock-polish'], true, false, false, true), /installed files differ from the receipt/);
  assert.equal(await readFile(join(f.dest, 'skilldock-polish/SKILL.md'), 'utf8'), 'changed after preview');
  await writeFile(join(f.dest, 'skilldock-polish/SKILL.md'), original);
  const receipts = await readReceipts(f.dest), old = receipts['skilldock-polish'];
  old.version = '0.0.1'; await atomicJSON(f.dest + '.skilldock-state/receipts.json', receipts);
  await install(f.dest, ['skilldock-polish'], true, false, false, true);
  const after = await readReceipts(f.dest);
  assert.deepEqual(after['skilldock-polish'].history, [{ hash: old.hash, version: '0.0.1' }]);
  await install(f.dest, ['skilldock-polish'], true, false, false, true);
  assert.equal((await readReceipts(f.dest))['skilldock-polish'].history.length, 1);
});
test('same-version local installs cannot disguise a downgrade or unmanaged update', async () => {
  const f = await fixture(), receipts = await readReceipts(f.dest);
  receipts['skilldock-polish'].version = '99.0.0';
  await atomicJSON(f.dest + '.skilldock-state/receipts.json', receipts);
  await assert.rejects(install(f.dest, ['skilldock-polish'], true, false, false, true), /installed version 99\.0\.0 is newer/);
  await atomicJSON(f.dest + '.skilldock-state/receipts.json', {});
  await assert.rejects(install(f.dest, ['skilldock-polish'], true, false, false, true), /missing installation receipt/);
});
test('corrupt receipts are preserved and symlinked skill contents are rejected', async () => {
  const f = await fixture(), file = f.dest + '.skilldock-state/receipts.json';
  await writeFile(file, '{broken');
  await assert.rejects(install(f.dest, ['skilldock-polish'], true));
  assert.equal(await readFile(file, 'utf8'), '{broken');
  const dir = join(f.root, 'unsafe'); await mkdir(dir); await symlink(file, join(dir, 'state'));
  await assert.rejects(hashTree(dir), /Unsupported/);
});
test('the real hook CLI emits context once and handles malformed input quietly', async () => {
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const f = await fixture();
  const home = join(f.root, 'home'), data = join(home, 'extension-data/skilldock-updates');
  await atomicJSON(join(data, 'config.json'), { destination: f.dest });
  await check({ destination: f.dest, data, fetcher: f.fetcher });
  const script = fileURLToPath(new URL('../plugins/skilldock-updates/skills/skilldock-update/scripts/updates.ts', import.meta.url));
  const run = (input: string) => spawnSync(process.execPath, [script, 'hook'], { input, encoding: 'utf8', env: { ...process.env, SKILLDOCK_HOME: '', CODEX_HOME: home } });
  const first = run(JSON.stringify({ session_id: 'real-session' }));
  assert.equal(first.status, 0);
  assert.match(JSON.parse(first.stdout).hookSpecificOutput.additionalContext, /skilldock-polish/);
  assert.equal(run(JSON.stringify({ session_id: 'real-session' })).stdout, '');
  assert.equal(run('{broken').stdout, '');
  assert.equal(run('{broken').status, 0);
});
test('README-only commit changes do not repeat an existing session notice', async () => {
  const f = await fixture(), opts = { destination: f.dest, data: f.data, fetcher: f.fetcher, session: 'same', now: 1000 };
  assert.equal((await check(opts)).notify, true);
  const next = await check({ ...opts, force: true, fetcher: async () => ({ manifest: f.manifest, commit: 'd'.repeat(40) }) });
  assert.equal(next.notify, false);
});
test('the optional plugin is reviewed separately from standalone skill installs', async () => {
  const f = await fixture(), pluginRoot = join(f.root, 'plugin');
  await mkdir(pluginRoot); await writeFile(join(pluginRoot, 'plugin.json'), JSON.stringify({ name: 'skilldock-updates', version: '0.1.3' }));
  const result = await check({ destination: f.dest, data: f.data, fetcher: f.fetcher, pluginRoot, session: 'plugin-review' });
  assert.equal(result.entries?.find(e => e.name === 'skilldock-updates')?.status, 'plugin-review');
  assert.equal(result.notify, true);
});
test('release verification pins commit and hashes without executing checkout code', async () => {
  const { execFileSync } = await import('node:child_process');
  const { verifyCheckout } = await import('../plugins/skilldock-updates/skills/skilldock-update/scripts/updates.ts');
  const root = await mkdtemp(join(tmpdir(), 'skilldock-release-'));
  const skill = join(root, 'skills/skilldock-polish'), plugin = join(root, 'plugins/skilldock-updates');
  await mkdir(skill, { recursive: true }); await mkdir(plugin, { recursive: true }); await mkdir(join(root, 'updates'));
  await writeFile(join(skill, 'SKILL.md'), 'release content'); await writeFile(join(plugin, 'plugin.json'), '{}');
  const manifest = validateManifest({ schema: 1, repository, version: '0.1.3', updaterHash: await hashTree(plugin), skills: [{ name: 'skilldock-polish', path: 'skills/skilldock-polish', hash: await hashTree(skill) }] });
  await writeFile(join(root, 'updates/manifest.json'), JSON.stringify(manifest));
  const git = (...args: string[]) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git('init'); git('add', '.'); git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-m', 'fixture');
  const release = { commit: git('rev-parse', 'HEAD'), manifest };
  assert.equal((await verifyCheckout(root, release)).status, 'verified');
  await assert.rejects(verifyCheckout(root, { ...release, commit: 'a'.repeat(40) }), /commit/);
  await mkdir(join(root, 'scripts'));
  await writeFile(join(root, 'scripts/install-skills.ts'), 'unreviewed installer');
  await assert.rejects(verifyCheckout(root, release), /working tree/);
});

test('an offline interval does not forget an already notified session', async () => {
  const f = await fixture();
  const opts = { destination: f.dest, data: f.data, fetcher: f.fetcher, session: 'long-session' };
  assert.equal((await check({ ...opts, now: 1000 })).notify, true);
  assert.equal((await check({ ...opts, now: 1000 + 86_400_000, fetcher: async () => { throw new Error('offline'); } })).status, 'unavailable');
  assert.equal((await check({ ...opts, now: 1000 + 2 * 86_400_000 })).notify, false);
});
test('remote checks use a lightweight branch ref and pin the manifest to its commit', async () => {
  const { fetchRelease } = await import('../plugins/skilldock-updates/skills/skilldock-update/scripts/updates.ts');
  const f = await fixture(), calls: string[] = [];
  const fetcher = (async (url: string | URL | Request, options?: RequestInit) => {
    const value = String(url); calls.push(value);
    assert.equal(options?.redirect, 'error');
    if (value === `https://api.github.com/repos/${repository}/git/ref/heads/main`) return new Response(JSON.stringify({ object: { type: 'commit', sha: 'b'.repeat(40) } }));
    assert.equal(value, `https://raw.githubusercontent.com/${repository}/${'b'.repeat(40)}/updates/manifest.json`);
    return new Response(JSON.stringify(f.manifest));
  }) as typeof fetch;
  const release = await fetchRelease(fetcher);
  assert.equal(release.commit, 'b'.repeat(40)); assert.equal(calls.length, 2);
  await assert.rejects(fetchRelease((async () => new Response('not found', { status: 404 })) as typeof fetch), /HTTP 404/);
});

test('missing skills remain in an explicit inventory but never trigger a session notice', async () => {
  const f = await fixture();
  f.manifest.skills.push({ name: 'skilldock-agent-handoff', path: 'skills/skilldock-agent-handoff', hash: 'd'.repeat(64) });
  f.manifest.skills[0].hash = await hashTree(join(f.dest, 'skilldock-polish'));
  const before = await readdir(f.dest);
  const opts = { destination: f.dest, data: f.data, host: 'codex' as const, fetcher: f.fetcher, now: 1000 };
  const inventory = await check(opts);
  assert.equal(inventory.entries?.find(e => e.name === 'skilldock-agent-handoff')?.status, 'available');
  const first = await check({ ...opts, session: 'one' });
  assert.equal(first.notify, false);
  assert.deepEqual(first.noticeEntries, []);
  assert.equal((await check({ ...opts, host: 'claude', session: 'two' })).notify, false);
  assert.deepEqual(await readdir(f.dest), before);
});

test('failed requests expose safe diagnostics, retry after ten minutes and clear failure on recovery', async () => {
  const f = await fixture(); let calls = 0;
  const broken = () => fetchRelease((async () => { calls++; throw new Error('secret-token-and-private-url'); }) as typeof fetch);
  const opts = { destination: f.dest, data: f.data, fetcher: broken, now: 1000 };
  const first = await check(opts);
  assert.equal(first.status, 'unavailable');
  assert.equal(first.failure?.code, 'network');
  assert.equal(first.diagnostics?.nextCheckAt, 601000);
  assert.doesNotMatch(JSON.stringify(first), /secret-token/);
  assert.equal((await check({ ...opts, now: 600999 })).status, 'unavailable');
  assert.equal(calls, 1);
  await check({ ...opts, now: 601000 }); assert.equal(calls, 2);
  const recovered = await check({ ...opts, now: 601001, force: true, fetcher: f.fetcher });
  assert.equal(recovered.status, 'ok');
  const cache = JSON.parse(await readFile(join(f.data, 'check.json'), 'utf8'));
  assert.equal(cache.failure, undefined); assert.equal(cache.unavailable, undefined);
  assert.doesNotMatch(JSON.stringify(cache), /secret-token/);
});

test('HTTP, timeout and invalid release failures have bounded diagnostic codes', async () => {
  const f = await fixture();
  await assert.rejects(fetchRelease((async () => new Response('', { status: 429 })) as typeof fetch), (e: any) => e.code === 'http-429');
  await assert.rejects(fetchRelease((async () => { throw new DOMException('hidden', 'TimeoutError'); }) as typeof fetch), (e: any) => e.code === 'timeout');
  await assert.rejects(fetchRelease((async () => new Response('broken')) as typeof fetch), (e: any) => e.code === 'invalid-json');
  await assert.rejects(fetchRelease((async () => new Response('null')) as typeof fetch), (e: any) => e.code === 'invalid-ref');
  let call = 0;
  await assert.rejects(fetchRelease((async () => new Response(JSON.stringify(++call === 1 ? { object: { type: 'commit', sha: 'b'.repeat(40) } } : {}))) as typeof fetch), (e: any) => e.code === 'invalid-manifest');
  const cache = { checkedAt: 1000, unavailable: true, ...await f.fetcher(), notified: [] };
  await atomicJSON(join(f.data, 'check.json'), cache);
  const legacy = await check({ destination: f.dest, data: f.data, now: 1001 });
  assert.equal(legacy.failure?.code, 'previous-check-failed');
  const diagnostic = await diagnose({ host: 'codex', destination: f.dest, data: f.data, now: 1001 });
  assert.match(diagnostic.needsAttention.join(' '), /previous release check/i);
});

test('doctor is offline and read-only and never infers hook activation from package metadata', async () => {
  const f = await fixture(), pluginRoot = join(f.root, 'plugin');
  await mkdir(join(pluginRoot, 'hooks'), { recursive: true });
  await atomicJSON(join(pluginRoot, 'hooks/codex.json'), { hooks: { SessionStart: [] } });
  const before = await readdir(f.root);
  const result = await diagnose({ host: 'codex', destination: f.dest, data: f.data, pluginRoot });
  assert.equal(result.check.status, 'not-checked');
  assert.equal(result.hook.definitionFound, true);
  assert.equal(result.hook.activation, 'not-verified');
  assert.deepEqual(await readdir(f.root), before);
  const { execFileSync } = await import('node:child_process');
  const script = new URL('../plugins/skilldock-updates/skills/skilldock-update/scripts/updates.ts', import.meta.url);
  const output = JSON.parse(execFileSync(process.execPath, [script.pathname, 'doctor', '--host', 'codex', '--dest', f.dest], { env: { ...process.env, SKILLDOCK_HOME: join(f.root, 'empty-home') }, encoding: 'utf8' }));
  assert.equal(output.hook.activation, 'not-verified');
  assert.equal(output.check.status, 'not-checked');
  assert.equal(output.offline, true);
  assert.ok(output.information.some((entry: string) => /offline/i.test(entry)));
  assert.deepEqual(output.needsAttention, []);
  assert.deepEqual(await readdir(f.root), before);
});

test('a plugin-owned update skill is not offered as a duplicate standalone addition', async () => {
  const f = await fixture(), pluginRoot = join(f.root, 'plugin');
  await mkdir(pluginRoot); await atomicJSON(join(pluginRoot, 'plugin.json'), { name: 'skilldock-updates', version: '9.0.0' });
  f.manifest.skills.push({ name: 'skilldock-update', path: 'plugins/skilldock-updates/skills/skilldock-update', hash: 'f'.repeat(64) });
  const result = await check({ destination: f.dest, data: f.data, pluginRoot, fetcher: f.fetcher });
  assert.equal(result.entries?.some(e => e.name === 'skilldock-update' && e.status === 'available'), false);
});

test('hook notices retain consent and the pinned commit within the host context limit', () => {
  for (const host of ['codex', 'claude'] as const) {
    const result = { version: '0.2.2', commit: 'b'.repeat(40), entries: ['update', 'available'].flatMap(status =>
      Array.from({ length: 10 }, () => ({ status, name: 'skilldock-' + 'x'.repeat(53) }))) };
    const text = hookOutput(host, result).hookSpecificOutput.additionalContext;
    assert.ok(text.length <= 450, `${host}: ${text.length}`);
    assert.match(text, /Consent is required/);
    assert.ok(text.includes(result.commit));
    assert.match(text, /\+9 more/);
    assert.doesNotMatch(text, /available to add/);
    const mixed = hookOutput(host, { ...result, entries: [...result.entries,
      ...['skilldock-english', 'skilldock-updates'].map(plugin => ({ plugin, status: 'plugin-mismatch' })),
    ] }).hookSpecificOutput.additionalContext;
    assert.match(mixed, /plugin-mismatch.*skilldock-english, skilldock-updates/);
    assert.ok(mixed.length <= 450 && mixed.includes(result.commit), mixed);
    if (host === 'claude') {
      assert.match(mixed, /claude plugin uninstall <plugin>@codex-extensions-lab.*claude plugin install <plugin>@codex-extensions-lab/);
      assert.match(mixed, /Consent is required/);
    }
  }
});

test('configured English plugins are classified separately from absent standalone skills', async (t) => {
  const f = await fixture();
  t.after(() => rm(f.root, { recursive: true, force: true }));
  const { pluginInventory } = await import('../plugins/skilldock-updates/skills/skilldock-update/scripts/plugin-inventory.ts');
  const base = join(f.root, '.codex');
  const folder = join(base, 'plugins/cache/codex-extensions-lab/skilldock-english/9.0.0');
  const skill = join(folder, 'skills/skilldock-english');
  const manifest = await readFile('updates/manifest.json', 'utf8').then(JSON.parse);
  await mkdir(skill, { recursive: true });
  await writeFile(join(skill, 'SKILL.md'), 'English fixture');
  await writeFile(join(folder, 'plugin.json'), JSON.stringify({ name: 'skilldock-english', version: '9.0.0' }));
  const hash = await hashTree(folder);
  manifest.plugins['skilldock-english'] = { ...manifest.plugins['skilldock-english'], hash };
  const config = join(base, 'config.toml');
  const detect = async () => (await plan(f.dest, manifest, 'codex', await pluginInventory('codex', f.root, {}))).find(e => e.name === 'skilldock-english')?.status;
  assert.equal(await detect(), 'available');
  const header = '[plugins."skilldock-english@codex-extensions-lab"]\n';
  await writeFile(config, header + 'enabled = false\n');
  assert.equal(await detect(), 'available');
  await writeFile(config, header + 'enabled = true\n');
  assert.equal(await detect(), 'plugin-current');
  await writeFile(join(skill, 'SKILL.md'), 'Modified fixture');
  assert.equal(await detect(), 'plugin-unverified');
});

test('standalone packages carry SkillDock terms alongside preserved upstream terms', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'skilldock-license-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await install(root + '/skills', ['skilldock-learning', 'skilldock-prompt-rewrite']);
  const terms = await readFile('LICENSE', 'utf8');
  assert.equal(await readFile(root + '/skills/skilldock-learning/LICENSE', 'utf8'), terms);
  assert.equal(await readFile(root + '/skills/skilldock-prompt-rewrite/SKILLDOCK-LICENSE', 'utf8'), terms);
  assert.equal(await readFile(root + '/skills/skilldock-prompt-rewrite/LICENSE', 'utf8'), await readFile('skills/skilldock-prompt-rewrite/LICENSE', 'utf8'));
});

test('simultaneous startup hooks share one fetch and each host gets its own notice', async () => {
  const f = await fixture();
  const fetcher = async () => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return f.fetcher();
  };
  const results = await Promise.all((['codex', 'claude'] as const).map(host =>
    check({ data: f.data, destination: f.dest, session: 'shared', host, fetcher })));
  assert.deepEqual(results.map(r => r.notify), [true, true]);
  assert.equal(f.calls(), 1);
});

test('abandoned locks recover, but a live or unrecognized owner stays protected', async () => {
  const { utimes } = await import('node:fs/promises');
  const f = await fixture(), lock = join(f.data, '.check-lock');
  const opts = { destination: f.dest, data: f.data, fetcher: f.fetcher };
  for (const owner of ['', '2147483647-12345678-1234-1234-1234-123456789abc', process.pid + '-12345678-1234-1234-1234-123456789abc', 'unexpected']) {
    await mkdir(join(lock, owner), { recursive: true });
    await utimes(lock, new Date(0), new Date(0));
    assert.equal((await check(opts)).status, !owner || owner.startsWith('2147483647-') ? 'ok' : 'busy');
    await rm(lock, { recursive: true, force: true });
  }
});

test('a future cache timestamp is due immediately in both doctor and check', async () => {
  const f = await fixture();
  const opts = { destination: f.dest, data: f.data, fetcher: f.fetcher };
  await check({ ...opts, now: 5000 });
  const report = await diagnose({ ...opts, host: 'codex', now: 1000 });
  assert.equal(report.check.retryDue, true);
  await check({ ...opts, now: 1000 });
  assert.equal(f.calls(), 2);
});
