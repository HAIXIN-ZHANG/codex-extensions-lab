import { DatabaseSync } from 'node:sqlite';
import { createHash } from 'node:crypto';
import { chmodSync, linkSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { fail, number, validateSnapshot, listingIdentity } from './snapshot.ts';
export { validateSnapshot } from './snapshot.ts';

export function openDatabase(path: string): DatabaseSync {
  const db = new DatabaseSync(path);
  db.exec(`PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS snapshots (id INTEGER PRIMARY KEY, observed_at TEXT NOT NULL, sha256 TEXT NOT NULL UNIQUE, raw_json TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS observations (id INTEGER PRIMARY KEY, snapshot_id INTEGER NOT NULL REFERENCES snapshots(id), kind TEXT NOT NULL, key TEXT NOT NULL, observed_at TEXT NOT NULL, raw_json TEXT NOT NULL, UNIQUE(kind, key, observed_at));
    CREATE INDEX IF NOT EXISTS observations_identity ON observations(kind, key, observed_at);
    CREATE TRIGGER IF NOT EXISTS no_snapshot_update BEFORE UPDATE ON snapshots BEGIN SELECT RAISE(ABORT, 'snapshots are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS no_snapshot_delete BEFORE DELETE ON snapshots BEGIN SELECT RAISE(ABORT, 'snapshots are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS no_observation_update BEFORE UPDATE ON observations BEGIN SELECT RAISE(ABORT, 'observations are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS no_observation_delete BEFORE DELETE ON observations BEGIN SELECT RAISE(ABORT, 'observations are immutable'); END;`);
  return db;
}
export function importSnapshot(db: DatabaseSync, raw: string): number {
  const snapshot = validateSnapshot(JSON.parse(raw));
  const timestamp = new Date(snapshot.observed_at).toISOString();
  const digest = createHash('sha256').update(raw).digest('hex');
  db.exec('BEGIN IMMEDIATE');
  try {
    const keys = new Map<string, string>(), properties = new Map<string, string>(), streams = new Map<string, string>();
    if (snapshot.observations.some(o => o.listing_id !== undefined)) {
      for (const row of db.prepare("SELECT raw_json FROM observations WHERE json_extract(raw_json, '$.listing_id') IS NOT NULL").all()) {
        listingIdentity(JSON.parse(String(row.raw_json)), keys, properties, streams);
      }
    }
    for (const o of snapshot.observations) {
      listingIdentity(o, keys, properties, streams);
      const latest = db.prepare('SELECT observed_at FROM observations WHERE kind = ? AND key = ? ORDER BY observed_at DESC LIMIT 1').get(o.kind, o.key);
      if (latest && timestamp <= String(latest.observed_at)) fail(`Stale or conflicting observation: ${o.kind}/${o.key}`);
    }
    const row = db.prepare('INSERT INTO snapshots (observed_at, sha256, raw_json) VALUES (?, ?, ?)').run(timestamp, digest, raw);
    const insert = db.prepare('INSERT INTO observations (snapshot_id, kind, key, observed_at, raw_json) VALUES (?, ?, ?, ?, ?)');
    for (const o of snapshot.observations) insert.run(row.lastInsertRowid, o.kind, o.key, timestamp, JSON.stringify(o));
    db.exec('COMMIT');
    return snapshot.observations.length;
  } catch (error) { db.exec('ROLLBACK'); throw error; }
}

export function exportSnapshots(source: string, output: string): number {
  const db = new DatabaseSync(source, { readOnly: true });
  try {
    const rows = db.prepare('SELECT raw_json, sha256 FROM snapshots ORDER BY observed_at, sha256').all();
    const snapshots = rows.map(({ raw_json, sha256 }) => {
      if (typeof raw_json !== 'string' || createHash('sha256').update(raw_json).digest('hex') !== sha256) {
        fail('Snapshot has a mismatched checksum');
      }
      validateSnapshot(JSON.parse(raw_json));
      return raw_json;
    });
    writeFileSync(output, JSON.stringify({ schema: 1, snapshots }, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
    return snapshots.length;
  } finally {
    db.close();
  }
}

export function rebuildDatabase(output: string, archives: string[]): number {
  const snapshots = new Map<string, string>();
  for (const file of archives) {
    const value = JSON.parse(readFileSync(file, 'utf8'));
    if (value?.schema !== 1 || !Array.isArray(value.snapshots)) fail('Invalid snapshot archive');
    for (const raw of value.snapshots) {
      if (typeof raw !== 'string') fail('Invalid raw snapshot');
      const snapshot = validateSnapshot(JSON.parse(raw));
      snapshots.set(raw, new Date(snapshot.observed_at).toISOString());
    }
  }
  const ordered = [...snapshots].sort((a, b) => a[1].localeCompare(b[1]));
  // A temporary sibling keeps the final publish on the same volume.
  const staging = mkdtempSync(join(dirname(output), '.property-rebuild-'));
  const stagedDb = join(staging, 'research.sqlite');
  let count = 0;
  try {
    const db = openDatabase(stagedDb);
    try {
      for (const [raw] of ordered) count += importSnapshot(db, raw);
    } finally {
      db.close();
    }
    chmodSync(stagedDb, 0o600);
    // A hard link publishes the completed database without replacing any existing file.
    linkSync(stagedDb, output);
    return count;
  } finally {
    rmSync(staging, { force: true, recursive: true });
  }
}
export function model(input: unknown): object {
  if (!input || typeof input !== 'object' || Array.isArray(input)) fail('Model must be an object');
  const data = input as Record<string, unknown>;
  const gross = number(data.sale_gross, 'sale_gross');
  const saleCosts = number(data.sale_costs, 'sale_costs');
  const mortgage = number(data.mortgage_balance, 'mortgage_balance');
  if (!Array.isArray(data.plans) || data.plans.length === 0) fail('plans must be a non-empty array');
  const plans = data.plans.map((p: unknown) => {
    if (!p || typeof p !== 'object' || Array.isArray(p)) fail('Invalid plan');
    const plan = p as Record<string, unknown>;
    const name = plan.name;
    if (typeof name !== 'string' || !name.trim()) fail('plan name is required');
    if (!Object.hasOwn(plan, 'purchase')) fail('purchase is required');
    let total = 0;
    for (const [key, value] of Object.entries(plan)) if (key !== 'name') total += number(value, key);
    return { name, total_cost: total, upgrade_gap: total - (gross - saleCosts), cash_required_after_debt: total - (gross - saleCosts - mortgage) };
  });
  return { sale_net_before_mortgage: gross - saleCosts, sale_net_after_mortgage: gross - saleCosts - mortgage, plans };
}
function main(args: string[]): void {
  const [command, file, input] = args;
  if (command === 'model' && file && !input) { console.log(JSON.stringify(model(JSON.parse(readFileSync(file, 'utf8'))), null, 2)); return; }
  if (command === 'export' && file && input && args.length === 3) {
    console.log(`Exported ${exportSnapshots(file, input)} snapshots.`);
    return;
  }
  if (command === 'rebuild' && file && input) {
    console.log(`Restored ${rebuildDatabase(file, args.slice(2))} observations.`);
    return;
  }
  if (!file || !['import', 'latest', 'history'].includes(command)) {
    fail('Use import DB SNAPSHOT | latest DB | history DB KEY | model INPUT | export DB NEW_ARCHIVE | rebuild NEW_DB ARCHIVE...');
  }
  if ((command === 'import' || command === 'history') && !input) fail(`${command} requires an input`);
  const db = openDatabase(file);
  try {
    if (command === 'import') console.log(`Imported ${importSnapshot(db, readFileSync(input, 'utf8'))} observations.`);
    else if (command === 'history') console.log(JSON.stringify(db.prepare('SELECT kind, key, observed_at, raw_json FROM observations WHERE key = ? ORDER BY observed_at').all(input), null, 2));
    else console.log(JSON.stringify(db.prepare('SELECT o.kind, o.key, o.observed_at, o.raw_json FROM observations o WHERE NOT EXISTS (SELECT 1 FROM observations n WHERE n.kind=o.kind AND n.key=o.key AND n.observed_at>o.observed_at) ORDER BY o.kind, o.key').all(), null, 2));
  } finally { db.close(); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error instanceof Error ? error.message : error); process.exitCode = 1; }
}
