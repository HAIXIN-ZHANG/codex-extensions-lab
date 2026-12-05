import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { importSnapshot, openDatabase } from '../cli.ts';

const source = { kind: 'lot', source_date: '2026-01-01', source_url: 'https://example.org/listing', status: 'available' };
function snapshot(day: number, row: object) {
  return JSON.stringify({ observed_at: `2026-01-0${day}T00:00:00Z`, observations: [{ ...source, ...row }] });
}
test('legacy observations can gain IDs and a relisting keeps its own history', () => {
  const db = openDatabase(':memory:');
  try {
    importSnapshot(db, snapshot(2, { key: 'original' }));
    importSnapshot(db, snapshot(3, { key: 'original', listing_id: 'listing:1', property_id: 'property:1' }));
    importSnapshot(db, snapshot(4, { key: 'relisted', listing_id: 'listing:2', property_id: 'property:1' }));
    assert.throws(() => importSnapshot(db, snapshot(5, { key: 'original', listing_id: 'listing:1', property_id: 'property:2' })), /Conflicting property/);
    assert.throws(() => importSnapshot(db, snapshot(5, { key: 'original', listing_id: 'listing:2', property_id: 'property:1' })), /Conflicting observation key/);
    assert.throws(() => importSnapshot(db, snapshot(5, { key: 'original', listing_id: 'listing:3', property_id: 'property:1' })), /Conflicting listing ID/);
    assert.throws(() => importSnapshot(db, snapshot(5, { key: 'original', source_date: '2026-12-01' })), /later than observed/);
    assert.equal(db.prepare('SELECT count(*) AS total FROM observations').get()?.total, 3);
  } finally {
    db.close();
  }
});
