import { test, type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const scripts = 'plugins/skilldock-english/skills/skilldock-english/scripts';
const lesson = { id: 'lesson', markdown: 'Hello', kind: 'note', title: 'Test' };
const read = (dir: string, name: string) => JSON.parse(readFileSync(join(dir, name), 'utf8'));

const old = 'tests/fixtures/english-0.8.1';

test('the generated 0.8.1 English helpers match the recorded SHA-256 hashes', () => {
  const manifest = read(old, 'provenance.json');
  assert.equal(manifest.generatedFrom, '55876daae06c94986f3ce34c123d0b1d2071bb20');
  assert.equal(manifest.source, scripts);
  for (const path of ['learning.ts', 'store.ts', 'audio.ts', '_shared/paths.ts']) {
    const hash = createHash('sha256').update(readFileSync(join(old, path))).digest('hex');
    assert.equal(hash, manifest.sha256[path], path);
  }
});

function fixture(t: TestContext) {
  const temp = realpathSync(mkdtempSync(join(tmpdir(), 'english-old-cli-')));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const root = join(temp, 'shared');
  const cli = (source: string) => (command: string, data = {}, home = root) =>
    JSON.parse(execFileSync(process.execPath, [join(source, 'learning.ts'), command], {
      env: { ...process.env, ENGLISH_LEARNING_HOME: home }, encoding:'utf8', stdio:'pipe', input: JSON.stringify(data),
    }));
  return { temp, root, legacy: cli(old), current: cli(scripts) };
}

test('0.8.1 and current English CLIs can alternate writes without misapplying evidence', t => {
  const { root, legacy, current } = fixture(t);
  current('save', { ...lesson, expectedRevision:0, status:'attempted', needsReview:true });
  current('progress', { id:'lesson', expectedRevision:1, status:'reviewed' });
  assert.equal(legacy('status').revision, 2);
  const disk = read(root, 'state.json');
  assert.equal(disk.schemaVersion, 1);
  assert.ok(!('needsReview' in disk.documents.lesson));
  assert.equal(legacy('read', {id:'lesson'}).history.length, 1);
  const evidence = read(root, 'evidence.json');
  assert.equal(read(root, 'evidence.previous.json').revision, 1);
  legacy('save', { ...lesson, markdown:'Changed', expectedRevision:2 });
  assert.equal(legacy('read', {id:'lesson'}).markdown, 'Changed');
  assert.throws(() => current('progress', {id:'lesson', expectedRevision:2, status:'read'}), /Revision conflict/);
  assert.deepEqual(read(root, 'evidence.json'), evidence);
  const changed = current('read', { id:'lesson' });
  assert.equal(changed.needsReview, null);
  assert.equal(changed.attemptedAt, null);
  assert.equal(changed.reviewedAt, null);
  assert.equal(changed.history[1].status, 'reviewed');
  assert.ok(changed.history[0].attemptedAt);
  current('progress', {id:'lesson', expectedRevision:3, needsReview:true});
  assert.equal(legacy('status').revision, 4);
  assert.deepEqual(read(root, 'evidence.previous.json'), evidence);
  const { history, audio, ...snapshot } = changed;
  assert.deepEqual(current('read', {id:'lesson'}).history[2], snapshot);
});

test('candidate schema 2 is read without mutation and downgraded on the next write', t => {
  const { root, legacy, current } = fixture(t);
  const date = '2026-12-12T00:00:00.000Z';
  const candidate = { schemaVersion:2, revision:1, documents:{ lesson:{
    ...lesson, revision:1, speechText:'', vocabulary:[], sources:[], grammarUnit:'', history:[], audio:[],
    updatedAt:date, status:'reviewed', generatedAt:date, reviewedAt:date, readAt:null, attemptedAt:null, needsReview:true,
  } } };
  mkdirSync(root);
  writeFileSync(join(root,'state.json'), JSON.stringify(candidate));
  assert.equal(current('status').documents[0].reviewedAt, date);
  assert.deepEqual(read(root, 'state.json'), candidate);
  current('progress', {id:'lesson', expectedRevision:1, needsReview:false});
  assert.deepEqual(read(root,'state.previous.json'), candidate);
  assert.equal(legacy('status').schemaVersion, 1);
  const doc = current('read', {id:'lesson'});
  assert.equal(doc.reviewedAt, date);
  assert.equal(doc.history[0].needsReview, true);
  assert.equal(doc.needsReview, false);
  const altered = read(root,'state.json');
  altered.documents.lesson.markdown = 'Different material with the same revision';
  writeFileSync(join(root,'state.json'), JSON.stringify(altered));
  assert.equal(current('read', {id:'lesson'}).reviewedAt, null);
});

test('0.8.1 and current CLIs import each other’s v1 exports and current round trips preserve evidence', t => {
  const { temp, root, legacy, current } = fixture(t);
  const oldTarget = join(temp, 'old-target'), newTarget = join(temp, 'new-target');
  current('save', { ...lesson, status:'attempted', expectedRevision:0 });
  current('progress', { id:'lesson', status:'reviewed', needsReview:true, expectedRevision:1 });
  current('export', { output:join(temp,'new') });
  const file = join(temp,'new.json');
  const data = read(temp,'new.json');
  assert.equal(data.format, 'english-learning-v1');
  assert.equal(data.state.schemaVersion, 1);
  legacy('import', { file, expectedRevision:0 }, oldTarget);
  assert.equal(legacy('read', {id:'lesson'}, oldTarget).history.length, 1);
  legacy('export', { output:join(temp,'legacy') }, oldTarget);
  current('import', {file:join(temp,'legacy.json'), expectedRevision:0}, newTarget);
  const legacyCopy = current('read', {id:'lesson'}, newTarget);
  assert.equal(legacyCopy.markdown, lesson.markdown);
  assert.equal(legacyCopy.reviewedAt, null);
  const copy = join(temp,'full');
  current('import', {file, expectedRevision:0}, copy);
  assert.deepEqual(current('read', {id:'lesson'}, copy), current('read', {id:'lesson'}, root));
  data.state.documents.lesson.markdown = 'wrong';
  writeFileSync(file, JSON.stringify(data));
  assert.throws(() => current('import', {file, expectedRevision:0}, join(temp,'invalid')), /Evidence does not match/);
});
