import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { inventory, makeTrackerSnapshot } from '../skills/skilldock-job-search/scripts/tracker-snapshot.ts'
import { test } from 'node:test'

const at = '2026-01-02T10:00:00Z'
const role = {
  role_id: 'role:1', company: 'Example', title: 'Backend Engineer', submitted_at: at,
  lifecycle: { application_status: 'rejected', listing_status: 'open' },
  official: { url: 'https://example.test/private' },
  events: [
    { at, type: 'application_submitted', message_id: 'private-mail-id' },
    { at, type: 'phone_screening_completed', booking_url: 'private-token' },
    { at, type: 'rejected', note: 'private-note' },
  ],
}
const tracker = { schema_version: 1, updated_at: at, owner: 'private-owner', roles: [
  role, { ...role, role_id: 'role:2', submitted_at: null, lifecycle: { application_status: 'not_applied' }, events: [] },
] }

test('career snapshots project only reviewed fields and preserve events and submission counts', () => {
  const snapshot = makeTrackerSnapshot(tracker)
  const item = snapshot.roles[0]
  assert.deepEqual(Object.keys(item), ['role_id', 'company', 'title', 'submitted_at', 'application_status', 'events'])
  assert.deepEqual(item.events, role.events.map(({ at, type }) => ({ at, type })))
  assert.equal(JSON.stringify(snapshot).includes('private'), false)
  assert.equal(inventory(snapshot).datedSubmissions, 1)
  assert.equal(inventory(snapshot).roles, 2)
  assert.equal(inventory(snapshot).events, 3)
  assert.throws(() => makeTrackerSnapshot({ ...tracker, roles: [role, role] }), /Duplicate/)
})

test('export is deterministic and refuses replacement of an existing file', () => {
  const root = mkdtempSync(join(tmpdir(), 'career-snapshot-'))
  const source = join(root, 'source.json')
  const dest = join(root, 'summary.json')
  const script = fileURLToPath(new URL('../skills/skilldock-job-search/scripts/tracker-snapshot.ts', import.meta.url))
  const run = () => spawnSync(process.execPath, [script, 'export', source, dest], { encoding: 'utf8' })
  try {
    const original = JSON.stringify(tracker)
    writeFileSync(source, original)
    assert.equal(run().status, 0)
    const saved = readFileSync(dest, 'utf8')
    assert.deepEqual(JSON.parse(saved), makeTrackerSnapshot(tracker))
    assert.notEqual(run().status, 0)
    assert.equal(readFileSync(dest, 'utf8'), saved)
    assert.equal(readFileSync(source, 'utf8'), original)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('rejects normalized dates in every field and retains the original local leap day', () => {
  assert.throws(() => makeTrackerSnapshot({ ...tracker, updated_at: '2026-02-31' }), /update date/)
  for (const submitted_at of ['2026-04-31T02:12:00+08:00', '2026-01-01T24:00Z']) {
    assert.throws(() => makeTrackerSnapshot({ ...tracker, roles: [{ ...role, submitted_at }] }), /submission date/)
  }
  const event = { ...role.events[0], at: '2025-02-29' }
  assert.throws(() => makeTrackerSnapshot({ ...tracker, roles: [{ ...role, events: [event] }] }), /event date/)
  const updated_at = '2024-02-29T00:30:00+08:00'
  assert.equal(makeTrackerSnapshot({ ...tracker, updated_at }).source_updated_at, updated_at)
})
