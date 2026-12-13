import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test, type TestContext } from 'node:test';
import { exportSnapshots, importSnapshot, openDatabase, rebuildDatabase } from '../cli.ts';

function directory(t: TestContext) {
  const path = mkdtempSync(join(tmpdir(), 'property-legacy-'));
  t.after(() => rmSync(path, { recursive: true, force: true }));
  return path;
}

const source = { kind: 'lot', source_date: '2026-01-01', source_url: 'https://example.org/lot', status: 'available' };
const legacy = [
  { key: 'number', listing_id: 123 },
  { key: 'short', listing_id: 'x' },
  { key: 'alone', property_id: 'property:1' },
  { key: 'opaque', listing_id: 'listing:1', property_id: { note: 'not verified' } },
];
const modern = { key: 'verified', listing_id: 'listing:1', property_id: 'property:1' };
function snapshot(day: number, ...rows: object[]) {
  return JSON.stringify({
    observed_at: `2026-01-0${day}T00:00:00Z`,
    observations: rows.map(row => ({ ...source, ...row })),
  }, null, 2) + '\n';
}
const mixed = snapshot(2, ...legacy, modern);

// The original importer persisted optional ID fields as arbitrary JSON.
function seed(path: string, raw: string, digest = createHash('sha256').update(raw).digest('hex')) {
  const db = openDatabase(path);
  try {
    const snapshot = JSON.parse(raw);
    const time = new Date(snapshot.observed_at).toISOString();
    db.prepare('INSERT INTO snapshots (observed_at, sha256, raw_json) VALUES (?, ?, ?)').run(time, digest, raw);
    for (const row of snapshot.observations) {
      db.prepare('INSERT INTO observations (snapshot_id, kind, key, observed_at, raw_json) VALUES (1, ?, ?, ?, ?)')
        .run(row.kind, row.key, time, JSON.stringify(row));
    }
  } finally { db.close(); }
}

test('old optional fields survive export, rebuild and queries without binding listing identities', t => {
  const dir = directory(t), original = join(dir, 'original.db'), file = join(dir, 'archive.json'), rebuilt = join(dir, 'rebuilt.db');
  seed(original, mixed);
  assert.equal(exportSnapshots(original, file), 1);
  const archive = JSON.parse(readFileSync(file, 'utf8'));
  assert.deepEqual(archive.snapshots, [mixed]);
  const duplicate = join(dir, 'older.json');
  writeFileSync(duplicate, JSON.stringify({ schema: 1, snapshots: [mixed] }));
  assert.equal(rebuildDatabase(rebuilt, [file, duplicate]), 5);
  const repeated = join(dir, 'repeated.json');
  exportSnapshots(rebuilt, repeated);
  assert.equal(readFileSync(repeated, 'utf8'), readFileSync(file, 'utf8'));
  for (const path of [original, rebuilt]) {
    const db = openDatabase(path);
    try {
      assert.equal(db.prepare('SELECT raw_json FROM snapshots').get()?.raw_json, mixed);
      const rows = db.prepare('SELECT raw_json FROM observations ORDER BY id').all();
      assert.deepEqual(rows.map(row => JSON.parse(String(row.raw_json))), JSON.parse(mixed).observations);
      for (const row of legacy) assert.throws(() => importSnapshot(db, snapshot(3, row)), /Invalid|requires/);
      assert.throws(() => importSnapshot(db, snapshot(2, { key: 'number' })), /Stale/);
      assert.equal(importSnapshot(db, snapshot(3, { key: 'short', listing_id: 'listing:2' }, { key: 'opaque', listing_id: 'listing:3' })), 2);
      assert.throws(() => importSnapshot(db, snapshot(4, { ...modern, property_id: 'property:2' })), /Conflicting property/);
    } finally { db.close(); }
  }
});

test('mixed archives keep conflicts and core data errors fatal, even across files', t => {
  const dir = directory(t), base = join(dir, 'base.json'), extra = join(dir, 'extra.json'), output = join(dir, 'out.db');
  writeFileSync(base, JSON.stringify({ schema: 1, snapshots: [mixed] }));
  for (const [raw, expected] of [
    [snapshot(3, { ...modern, key: 'other' }), /Conflicting observation key/],
    [snapshot(3, { ...modern, listing_id: 'listing:2' }), /Conflicting listing ID/],
    [snapshot(3, { ...modern, property_id: 'property:2' }), /Conflicting property/],
    [snapshot(2, { key: 'short', status: 'sold' }), /Stale/],
    [snapshot(3, { ...legacy[0], status: 'missing' }), /Invalid status/],
  ] as const) {
    writeFileSync(extra, JSON.stringify({ schema: 1, snapshots: [raw] }));
    assert.throws(() => rebuildDatabase(output, [base, extra]), expected);
    assert.equal(existsSync(output), false);
  }
  assert.equal(rebuildDatabase(output, [base]), 5);
});

test('legacy compatibility never bypasses snapshot checksums', t => {
  const dir = directory(t), original = join(dir, 'original.db'), file = join(dir, 'archive.json');
  seed(original, mixed, 'incorrect');
  assert.throws(() => exportSnapshots(original, file), /checksum/);
  assert.equal(existsSync(file), false);
});

test('mixed exports stay on schema 1 and candidate schema 2 metadata is still checked', t => {
  const dir = directory(t), original = join(dir, 'original.db'), file = join(dir, 'archive.json'), output = join(dir, 'out.db');
  seed(original, mixed);
  exportSnapshots(original, file);
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')), { schema: 1, snapshots: [mixed] });
  const digest = createHash('sha256').update(mixed).digest('hex');
  const archive = { schema: 2, snapshots: [mixed], legacy_id_rows: { [digest]: [0, 1, 2, 3] } };
  writeFileSync(file, JSON.stringify(archive));
  assert.equal(rebuildDatabase(join(dir, 'candidate.db'), [file]), 5);
  const conflict = join(dir, 'conflict.json');
  writeFileSync(conflict, JSON.stringify({ schema: 1, snapshots: [snapshot(3, { ...modern, key: 'other' })] }));
  assert.throws(() => rebuildDatabase(output, [file, conflict]), /Conflicting observation key/);
  assert.equal(existsSync(output), false);
  for (const edited of [
    { ...archive, snapshots: [mixed + ' '] },
    { ...archive, legacy_id_rows: { [digest]: [0, 1, 2, 3, 4] } },
    { ...archive, legacy_id_rows: {} },
    { ...archive, schema: 1 },
  ]) {
    writeFileSync(file, JSON.stringify(edited));
    assert.throws(() => rebuildDatabase(output, [file]), /archive|legacy/i);
    assert.equal(existsSync(output), false);
  }
});

test('exports without legacy ID fields retain schema 1', t => {
  const dir = directory(t), original = join(dir, 'original.db'), file = join(dir, 'archive.json');
  const raw = snapshot(2, modern);
  seed(original, raw);
  exportSnapshots(original, file);
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')), { schema: 1, snapshots: [raw] });
});
