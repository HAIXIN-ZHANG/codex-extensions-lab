import { readFileSync, writeFileSync } from 'node:fs'
import { isMain } from './_shared/paths.ts'

function object(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Expected a tracker object')
  }
  return value as Record<string, unknown>
}

function identifier(value: unknown, field: string): string {
  if (typeof value !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9:_-]{0,159}$/.test(value)) {
    throw new Error('Invalid ' + field)
  }
  return value
}

function date(value: unknown, field: string): string {
  if (typeof value === 'string' &&
      /^\d{4}-\d{2}-\d{2}(?:T(?:[01]\d|2[0-3]):[0-5]\d(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value) &&
      Number.isFinite(Date.parse(value))) {
    const day = value.slice(0, 10)
    if (new Date(day + 'T00:00:00Z').toISOString().startsWith(day + 'T')) return value
  }
  throw new Error('Invalid ' + field)
}

function label(value: unknown, field: string): string {
  if (typeof value === 'string' && value.trim() && value.length <= 200 && !/[\r\n\t]/.test(value)) return value
  throw new Error('Invalid ' + field)
}

export function makeTrackerSnapshot(input: unknown) {
  const tracker = object(input)
  if (tracker.schema_version !== 1 || !Array.isArray(tracker.roles)) {
    throw new Error('Expected a version 1 tracker with a roles array')
  }
  const ids = new Set<string>()
  const roles = tracker.roles.map((entry: unknown) => {
    const role = object(entry)
    const id = identifier(role.role_id, 'role ID')
    if (ids.has(id)) throw new Error('Duplicate role ID')
    ids.add(id)
    if (!Array.isArray(role.events)) throw new Error('Expected a role events array')
    const status = identifier(object(role.lifecycle).application_status, 'application status')
    const events = role.events.map((entry: unknown) => {
      const event = object(entry)
      return { at: date(event.at, 'event date'), type: identifier(event.type, 'event type') }
    })
    return {
      role_id: id,
      company: label(role.company, 'company'),
      title: label(role.title, 'role title'),
      submitted_at: role.submitted_at == null || role.submitted_at === '' ? null : date(role.submitted_at, 'submission date'),
      application_status: status,
      events,
    }
  })
  return { schema: 1, kind: 'career-summary', source_updated_at: date(tracker.updated_at, 'tracker update date'), roles }
}

export function inventory(snapshot: ReturnType<typeof makeTrackerSnapshot>) {
  const applications: Record<string, number> = Object.create(null)
  let datedSubmissions = 0
  let eventCount = 0
  for (const role of snapshot.roles) {
    if (role.submitted_at) datedSubmissions++
    eventCount += role.events.length
    const status = role.application_status
    applications[status] = (applications[status] ?? 0) + 1
  }
  return { roles: snapshot.roles.length, datedSubmissions, events: eventCount, applicationStatuses: applications }
}

function main(args: string[]) {
  const [action, source, destination] = args
  if (!source || args.length > 3 || !(action === 'inventory' && !destination || action === 'export' && destination)) {
    throw new Error('Use inventory TRACKER or export TRACKER NEW_SUMMARY')
  }
  const snapshot = makeTrackerSnapshot(JSON.parse(readFileSync(source, 'utf8')))
  if (destination) writeFileSync(destination, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx', mode: 0o600 })
  console.log(JSON.stringify(inventory(snapshot), null, 2))
}

if (await isMain(import.meta.url)) {
  try {
    main(process.argv.slice(2))
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
