import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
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
