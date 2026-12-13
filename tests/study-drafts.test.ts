import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const helpers = ['plugins/skilldock-english/skills/skilldock-english', 'skills/skilldock-learning']
  .map(folder => new URL('../' + folder + '/scripts/study-drafts.ts', import.meta.url).pathname);

for (const [i, writer] of helpers.entries()) {
  test('offline study draft and two-checkout retry from ' + writer.split('/').at(-3), t => {
    const root = mkdtempSync(join(tmpdir(), 'study-drafts-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const env = { ...process.env, SKILLDOCK_HOME: root };
    const first = join(root, 'first'), second = join(root, 'second');
    const git = (cwd: string, ...args: string[]) => execFileSync('git', ['-C', cwd,
      '-c', 'user.name=Fixture', '-c', 'user.email=test@example.org', ...args], { encoding: 'utf8' }).trim();
    const run = (script: string, args: string[], input = '') => JSON.parse(execFileSync(process.execPath,
      [script, ...args], { input, env, encoding:'utf8', stdio: ['pipe', 'pipe', 'pipe'] }));
    const draft = { repository:'example/private', repositoryId:'12', topicId:'grammar', date:'2024-02-29',
      base: null, markdown:i ? '句子 🏡\n' : '句子 🏡' };
    const save = (values: object) => run(writer, ['save'], JSON.stringify(values));
    assert.throws(() => save({ ...draft, date:'2025-02-29' }));
    assert.throws(() => save({ ...draft, topicId:'../escape' }));
    const saved = save(draft);
    assert.equal(saved.status, 'pending');
    const original = readFileSync(saved.file);
    const session = 'sessions/grammar/' + draft.date + '-' + saved.id + '.md';
    const index = 'sessions/grammar/index.md';
    const link = '- [Lesson](' + session.split('/').at(-1) + ')\n';
    git(root, 'init', '-q', first);
    git(first, 'remote', 'add', 'origin', 'https://github.com/example/private.git');
    mkdirSync(join(first, 'sessions/grammar'), {recursive:true});
    const commit = (path: string, text: string) => {
      writeFileSync(join(first, path), text);
      git(first, 'add', path);
      git(first, 'commit', '-qm', 'change');
      return git(first, 'rev-parse', 'HEAD');
    };
    const base = commit(index, '# Grammar\n');
    const inspect = (sha: string, cwd = first, file = saved.file, id = '12') =>
      run(helpers[1-i], ['inspect', file, cwd, sha, id]).status;
    assert.throws(() => inspect(base, first, saved.file, '13'), /identity/);
    assert.throws(() => inspect(base, first, save({...draft, repository:null, repositoryId:null}).file), /identity/);
    assert.equal(inspect(base), 'pending');
    assert.equal(inspect(commit(session, draft.markdown)), 'repair-index');
    assert.equal(inspect(commit(index, link + link)), 'review-index');
    const good = commit(index, link);
    assert.equal(inspect(good), 'matched');
    git(root, 'clone', '-q', first, second);
    git(second, 'remote', 'set-url', 'origin', 'git@github.com:example/private.git');
    assert.equal(inspect(good, second), 'matched');
    if (!draft.markdown.endsWith('\n')) {
      assert.equal(inspect(commit(session, draft.markdown + '\n')), 'matched');
    }
    assert.equal(inspect(commit(session, '句子 🏡\n\n')), 'conflict');
    assert.equal(inspect(commit(session, 'other device')), 'conflict');
    assert.equal(inspect(good), 'matched');
    assert.ok(existsSync(saved.file));
    assert.deepEqual(readFileSync(saved.file), original);
  });
}
