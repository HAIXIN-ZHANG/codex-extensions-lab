import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { run } from '../plugins/skilldock-english/skills/skilldock-english/scripts/learning.ts';
import { bundle, importBundle, load, progress, save, summary } from '../plugins/skilldock-english/skills/skilldock-english/scripts/store.ts';

async function temporary(t: TestContext) {
  const dir = await mkdtemp(join(tmpdir(), 'english-evidence-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}
const id = 'questions';
const lesson = { id, kind: 'grammar', title: 'Questions', markdown: 'Where is it?' };
const update = (expectedRevision: number, status: string) => ({ id, expectedRevision, status });

test('English records only the named evidence and keeps the review flag independent', async t => {
  const root = await temporary(t);
  const current = async () => (await run('status', {}, root) as ReturnType<typeof summary>).documents[0];
  await run('save', { ...lesson, expectedRevision: 0 }, root);
  const generated = await current();
  assert.equal((await load(root)).schemaVersion, 1);
  assert.equal(generated.generatedAt, generated.updatedAt);
  assert.equal(generated.needsReview, false);
  assert.equal(generated.readAt, null);
  assert.equal(generated.attemptedAt, null);
  assert.equal(generated.reviewedAt, null);
  await run('read', { id }, root);
  assert.deepEqual(await current(), generated);
  await run('progress', { ...update(1, 'attempted'), needsReview: true }, root);
  const attempted = await current();
  assert.equal(attempted.attemptedAt, attempted.updatedAt);
  assert.equal(attempted.readAt, null);
  assert.equal(attempted.reviewedAt, null);
  assert.equal(attempted.needsReview, true);
  await run('progress', update(2, 'read'), root);
  const read = await current();
  assert.equal(read.readAt, read.updatedAt);
  assert.equal(read.needsReview, true);
  await run('progress', update(3, 'reviewed'), root);
  const reviewed = await current();
  assert.equal(reviewed.reviewedAt, reviewed.updatedAt);
  assert.equal(reviewed.needsReview, true);
  await run('progress', { id, expectedRevision: 4, needsReview: false }, root);
  const unflagged = await current();
  assert.deepEqual(unflagged, {
    ...reviewed, status: 'reviewed', generatedAt: generated.generatedAt, readAt: read.readAt,
    attemptedAt: attempted.attemptedAt, needsReview: false, revision: 5, updatedAt: unflagged.updatedAt,
  });
});

test('English saves preserve evidence for the same lesson and reset it for revised material', async t => {
  const root = await temporary(t);
  const first = (await save(root, { ...lesson, ...update(0, 'reviewed'), needsReview: true })).documents[id];
  assert.equal(first.reviewedAt, first.updatedAt);
  assert.equal(first.attemptedAt, null);
  assert.equal(first.readAt, null);
  const same = (await save(root, { ...lesson, expectedRevision: 1 })).documents[id];
  assert.equal(same.reviewedAt, first.reviewedAt);
  assert.equal(same.needsReview, true);
  const revised = (await save(root, { ...lesson, expectedRevision: 2, speechText: 'Where is it?' })).documents[id];
  assert.equal(revised.status, 'generated');
  assert.equal(revised.generatedAt, revised.updatedAt);
  assert.equal(revised.reviewedAt, null);
  assert.equal(revised.needsReview, false);
  assert.equal(revised.history[1].reviewedAt, first.reviewedAt);
  const latest = (await save(root, { ...lesson, ...update(3, 'attempted'), markdown: 'When is it?' })).documents[id];
  assert.equal(latest.attemptedAt, latest.updatedAt);
  assert.equal(latest.reviewedAt, null);
  assert.equal(latest.readAt, null);
});

test('English legacy review labels do not prove a review, even in history or after transfer', async t => {
  const root = await temporary(t);
  const path = join(root, 'state.json');
  const legacy = { ...lesson, speechText: '', vocabulary: [], grammarUnit: '', sources: [], status: 'review',
    updatedAt: '2025-01-01T00:00:00.000Z', revision: 1 };
  const raw = JSON.stringify({ schemaVersion: 1, revision: 2, documents: {
    [id]: { ...legacy, revision: 2, history: [legacy], audio: [] },
  } });
  await writeFile(path, raw);
  const previous = (await load(root)).documents[id];
  assert.equal(previous.status, 'review');
  assert.equal(previous.needsReview, null);
  const identical = await importBundle(root, { expectedRevision: 2, bundle: {
    format: 'english-learning-v1', state: JSON.parse(raw), audio: {},
  } });
  assert.equal(identical.revision, 2);
  assert.equal(previous.reviewedAt, null);
  assert.equal(previous.generatedAt, null);
  assert.equal(previous.history[0].reviewedAt, null);
  assert.equal(await readFile(path, 'utf8'), raw);
  const changed = (await progress(root, update(2, 'attempted'))).documents[id];
  assert.equal(changed.reviewedAt, null);
  assert.equal(changed.needsReview, null);
  assert.equal(changed.history[1].status, 'review');
  assert.equal(await readFile(join(root, 'state.previous.json'), 'utf8'), raw);
  const destination = join(root, 'copy');
  const output = join(await temporary(t), 'snapshot');
  await run('export', { output }, root);
  await run('import', { file: output + '.json', expectedRevision: 0 }, destination);
  assert.deepEqual((await load(destination)).documents[id], changed);
});

test('English stale or malformed progress and divergent evidence cannot overwrite the archive', async t => {
  const root = await temporary(t);
  await save(root, { ...lesson, expectedRevision: 0 });
  await progress(root, update(1, 'attempted'));
  const path = join(root, 'state.json');
  const before = await readFile(path, 'utf8');
  await assert.rejects(progress(root, update(1, 'reviewed')), /Revision conflict/);
  await assert.rejects(progress(root, update(2, 'review')), /reviewed.*needsReview/);
  await assert.rejects(progress(root, { id, expectedRevision: 2 }), /status|needsReview/);
  await assert.rejects(progress(root, { ...update(2, 'reviewed'), needsReview: 'yes' }), /needsReview/);
  await assert.rejects(save(root, { ...lesson, expectedRevision: 2, reviewedAt: '2026-01-01T00:00:00.000Z' }), /reviewedAt/);
  const archive = await bundle(root);
  const incoming = archive.evidence.documents[id];
  incoming[2].needsReview = true;
  await assert.rejects(importBundle(root, { expectedRevision: 2, bundle: archive }), /Import conflict/);
  incoming[1].readAt = 'not-a-date';
  await assert.rejects(importBundle(root, { expectedRevision: 2, bundle: archive }), /readAt/);
  assert.equal(await readFile(path, 'utf8'), before);
});

test('English metadata edits keep progress while new vocabulary clears prior evidence', async t => {
  const root = await temporary(t);
  const first = (await save(root, { ...lesson, ...update(0, 'read') })).documents[id];
  const metadata = { ...lesson, title: 'Where questions', sources: [
    { title: 'Reference', url: 'https://example.com/lesson', checkedAt: '2026-01-01' },
  ] };
  const edited = (await save(root, { ...metadata, expectedRevision: 1 })).documents[id];
  assert.equal(edited.readAt, first.readAt);
  assert.equal(edited.generatedAt, first.generatedAt);
  const revised = (await save(root, { ...metadata, expectedRevision: 2, vocabulary: ['where'] })).documents[id];
  assert.equal(revised.readAt, null);
  assert.equal(revised.status, 'generated');
  assert.equal(revised.history[1].readAt, first.readAt);
});

test('interrupted evidence-first replacement keeps the prior state readable through a retry', async t => {
  const root = await temporary(t);
  const first = await save(root, { ...lesson, expectedRevision: 0, status: 'attempted' });
  const path = join(root, 'state.json');
  const raw = await readFile(path);
  await progress(root, update(1, 'reviewed'));
  await writeFile(path, raw);
  assert.deepEqual(await load(root), first);
  await save(root, { ...lesson, expectedRevision: 1, markdown: 'Another revision' });
  const current = (await load(root)).documents[id];
  assert.equal(current.reviewedAt, null);
  assert.equal(current.history[0].attemptedAt, first.documents[id].attemptedAt);
});

test('invalid English JSON leaves the original untouched until a successful mutation', async t => {
  const root = await temporary(t);
  await save(root, { ...lesson, ...update(0, 'attempted') });
  const path = join(root, 'evidence.json');
  const broken = Buffer.from('{"revision":1,');
  await writeFile(path, broken);
  const status = await run('status', {}, root) as { warning: string };
  assert.match(status.warning, /evidence\.json is unreadable.*unknown/);
  assert.equal((await run('read', { id }, root) as { warning: string }).warning, status.warning);
  assert.equal((await load(root)).documents[id].attemptedAt, null);
  assert.equal((await bundle(root)).evidence.documents[id][1].needsReview, null);
  await assert.rejects(progress(root, update(0, 'reviewed')), /Revision conflict/);
  assert.deepEqual(await readFile(path), broken);
  assert.deepEqual((await readdir(root)).sort(), ['evidence.json', 'state.json']);
  await progress(root, update(1, 'read'));
  const backups = (await readdir(root)).filter(name => /^evidence\.corrupt-\d+\.json$/.test(name));
  assert.equal(backups.length, 1);
  assert.deepEqual(await readFile(join(root, backups[0])), broken);
  assert.ok((await load(root)).documents[id].readAt);
  assert.equal(Object.hasOwn(await run('status', {}, root) as object, 'warning'), false);
});

test('English fallback restores only matching snapshots from previous evidence', async t => {
  const root = await temporary(t);
  await save(root, { ...lesson, ...update(0, 'attempted') });
  await progress(root, update(1, 'reviewed'));
  await progress(root, update(2, 'read'));
  const prev = join(root, 'evidence.previous.json');
  const index = JSON.parse(await readFile(prev, 'utf8'));
  index.documents[id][2].digest = '0'.repeat(64);
  const bytes = JSON.stringify(index);
  await writeFile(prev, bytes);
  await writeFile(join(root, 'evidence.json'), 'bad');
  assert.match((await run('status', {}, root) as { warning: string }).warning, /matching snapshots.*previous/);
  const doc = (await load(root)).documents[id];
  assert.ok(doc.history[0].attemptedAt);
  assert.equal(doc.history[1].reviewedAt, null);
  assert.equal(doc.readAt, null);
  await progress(root, update(3, 'attempted'));
  assert.equal(await readFile(prev, 'utf8'), bytes);
  assert.deepEqual((await load(root)).documents[id].history[0], doc.history[0]);
});

test('two damaged English indexes never leak partially validated evidence', async t => {
  const root = await temporary(t);
  await save(root, { ...lesson, ...update(0, 'attempted') });
  const path = join(root, 'evidence.json');
  const index = JSON.parse(await readFile(path, 'utf8'));
  index.documents[id][2] = null;
  await writeFile(path, JSON.stringify(index));
  const prev = join(root, 'evidence.previous.json');
  await writeFile(prev, '{');
  assert.match((await run('status', {}, root) as { warning: string }).warning, /No usable.*unknown/);
  assert.equal((await load(root)).documents[id].attemptedAt, null);
  await progress(root, update(1, 'reviewed'));
  assert.equal(await readFile(prev, 'utf8'), '{');
  const doc = (await load(root)).documents[id];
  assert.equal(doc.history[0].attemptedAt, null);
  assert.ok(doc.reviewedAt);
  const repaired = await readFile(path);
  await progress(root, update(2, 'read'));
  const files = (await readdir(root)).filter(name => name.startsWith('evidence.previous.corrupt-'));
  assert.equal(files.length, 1);
  assert.equal(await readFile(join(root, files[0]), 'utf8'), '{');
  assert.deepEqual(await readFile(prev), repaired);
});

test('English preserves damaged previous evidence byte for byte before rotating a healthy primary', async t => {
  const root = await temporary(t);
  await save(root, { ...lesson, ...update(0, 'attempted') });
  await progress(root, update(1, 'reviewed'));
  const primary = await readFile(join(root, 'evidence.json'));
  const previous = join(root, 'evidence.previous.json');
  const damaged = Buffer.from([0xff, 0x7b, 0x00]);
  await writeFile(previous, damaged);
  const backups = async () => (await readdir(root)).filter(name => /^evidence\.previous\.corrupt-\d+\.json$/.test(name));
  assert.ok((await load(root)).documents[id].reviewedAt);
  await assert.rejects(progress(root, update(1, 'read')), /Revision conflict/);
  assert.deepEqual(await backups(), []);
  assert.deepEqual(await readFile(previous), damaged);
  await progress(root, update(2, 'read'));
  const files = await backups();
  assert.equal(files.length, 1);
  assert.deepEqual(await readFile(join(root, files[0])), damaged);
  assert.deepEqual(await readFile(previous), primary);
  await progress(root, update(3, 'attempted'));
  assert.deepEqual(await backups(), files);
  assert.ok((await load(root)).documents[id].history[1].reviewedAt);
});

test('English read and status distinguish inconsistent progress from unreadable JSON', async t => {
  const root = await temporary(t);
  await save(root, { ...lesson, ...update(0, 'attempted') });
  await progress(root, update(1, 'reviewed'));
  const path = join(root, 'evidence.json');
  const index = JSON.parse(await readFile(path, 'utf8'));
  // The archived label is generated. A read label with the same digest is inconsistent.
  index.documents[id][2].status = 'read';
  const invalid = JSON.stringify(index);
  await writeFile(path, invalid);
  const status = await run('status', {}, root) as { warning: string };
  const doc = await run('read', { id }, root);
  assert.ok('history' in doc && 'warning' in doc);
  assert.match(status.warning, /evidence\.json is invalid.*matching snapshots/);
  assert.doesNotMatch(status.warning, /unreadable/);
  assert.equal(doc.warning, status.warning);
  assert.ok(doc.history[0].attemptedAt);
  assert.equal(doc.reviewedAt, null);
  assert.equal(await readFile(path, 'utf8'), invalid);
  await progress(root, update(2, 'read'));
  assert.equal(Object.hasOwn(await run('read', { id }, root) as object, 'warning'), false);
  assert.equal((await readFile(join(root, 'state.json'), 'utf8')).includes('"warning"'), false);
});
