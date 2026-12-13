import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { capture, compare, verify } from '../runtime/hub-sync.ts';

test('Hub baseline permits an unrelated commit and detects changed selected bytes before publication', () => {
  const root = mkdtempSync(join(tmpdir(), 'skilldock-hub-test-'));
  const git = (...args: string[]) => execFileSync('git', ['-C', root, '-c', 'user.name=Fixture', '-c', 'user.email=test@example.org', ...args], { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
  const commit = (path: string, content: string) => {
    writeFileSync(join(root, path), content);
    git('add', '--', path);
    git('commit', '-qm', 'Fixture update');
    return git('rev-parse', 'HEAD');
  };
  try {
    git('init', '-q');
    git('remote', 'add', 'origin', 'git@github.com:example/private-hub.git');
    const base = commit('index.md', 'first\n');
    const state = capture(root, base, '887', ['index.md', 'draft.md']);
    assert.equal(state.files['draft.md'], null);
    const unrelated = commit('README.md', 'unrelated\n');
    assert.equal(compare(root, unrelated, state, '887').status, 'unchanged');
    assert.throws(() => compare(root, unrelated, state, '888'), /repository/);
    const second = commit('index.md', 'second\n');
    assert.deepEqual(compare(root, second, state, '887').changed, ['index.md']);
    const final = commit('draft.md', 'original\n');
    assert.throws(() => verify(root, final, state, '887', { 'index.md': Buffer.from('second\n') }), /do not match/);
    const verified = verify(root, final, state, '887', { 'index.md': Buffer.from('second\n'), 'draft.md': Buffer.from('original\n') });
    assert.equal(verified.commit, final);
    assert.deepEqual(compare(root, final, verified, '887').changed, []);
    assert.throws(() => capture(root, base, '887', ['../index.md']), /relative/);
    symlinkSync('index.md', join(root, 'link.md'));
    git('add', '--', 'link.md');
    git('commit', '-qm', 'Fixture link');
    assert.throws(() => capture(root, git('rev-parse', 'HEAD'), '887', ['link.md']), /regular/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('Hub capture, compare and verify accept non-ASCII repository paths', () => {
  const root = mkdtempSync(join(tmpdir(), 'skilldock-hub-unicode-'));
  const git = (...args: string[]) => execFileSync('git', [
    '-C', root, '-c', 'user.name=Fixture', '-c', 'user.email=test@example.org', ...args,
  ], { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
  const name = '学习 笔记 📘.md';
  try {
    git('init', '-q');
    git('remote', 'add', 'origin', 'git@github.com:example/private-hub.git');
    writeFileSync(join(root, name), '第一节\n');
    git('add', '--', name);
    git('commit', '-qm', 'Unicode fixture');
    const base = git('rev-parse', 'HEAD');
    const state = capture(root, base, '887', [name]);
    assert.deepEqual(compare(root, base, state, '887').changed, []);
    assert.deepEqual(Object.keys(verify(root, base, state, '887', { [name]: Buffer.from('第一节\n') }).files), [name]);
    assert.throws(() => capture(root, base, '887', ['../' + name]), /relative/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('CLI checks run through an aliased checkout and report actual conflicts', t => {
  const root = mkdtempSync(join(tmpdir(), 'sd-alias-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const alias = join(root, 'alias');
  symlinkSync(process.cwd(), alias, 'dir');
  const git = (...args: string[]) => execFileSync('git', ['-C', root, '-c', 'user.name=Fixture',
    '-c', 'user.email=test@example.org', ...args], { encoding: 'utf8' }).trim();
  git('init', '-q');
  git('remote', 'add', 'origin', 'git@github.com:example/private.git');
  const baseline = join(root, 'base.json');
  const hub = join(alias, 'skills/skilldock-learning/scripts/hub-sync.ts');
  const commit = (value: string) => {
    writeFileSync(join(root, 'index.md'), value);
    git('add', 'index.md');
    git('commit', '-qm', 'Fixture');
    return git('rev-parse', 'HEAD');
  };
  const original = commit('original');
  const args = [root, original, baseline, '13'];
  const captureOutput = execFileSync(process.execPath, [hub, 'capture', ...args, 'index.md']);
  assert.match(captureOutput.toString(), /captured/);
  args[1] = commit('other machine');
  const run = (...argv: string[]) => spawnSync(process.execPath, argv, { encoding: 'utf8' });
  const changed = run(hub, 'compare', ...args);
  assert.equal(changed.status, 2);
  assert.deepEqual(JSON.parse(changed.stdout).changed, ['index.md']);
  assert.equal(run(hub, 'verify', ...args, 'index.md', baseline).status, 1);
  const tracker = run(join(alias, 'skills/skilldock-job-search/scripts/tracker-snapshot.ts'), 'inventory', baseline);
  assert.equal(tracker.status, 1);
  assert.match(tracker.stderr, /Expected a version 1 tracker with a roles array/);
  const property = run(join(alias, 'perth-property-intelligence/cli.ts'), 'export', join(root, 'absent'), baseline);
  assert.equal(property.status, 1);
  assert.match(property.stderr, /unable to open database file/i);
});
