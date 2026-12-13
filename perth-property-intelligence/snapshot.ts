export type Observation = { kind: string; key: string; source_url: string; source_date: string; status: string; price_aud?: number; area_sqm?: number; [key: string]: unknown };
export type Snapshot = { observed_at: string; observations: Observation[] };

export function fail(message: string): never { throw new Error(message); }
function validDate(value: unknown): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}
function validTimestamp(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?Z$/.test(value) && validDate(value.slice(0, 10)) && !Number.isNaN(Date.parse(value));
}
export function number(value: unknown, label: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) fail(`${label} must be a finite non-negative number`);
  return value;
}
function text(value: unknown, label: string): string {
  if (typeof value !== 'string' || !value.trim()) fail(`${label} is required`);
  return value;
}
// Older writers treated both ID fields as arbitrary source metadata.
function listingIssue(row: Observation): string | undefined {
  for (const field of ['property_id', 'listing_id']) {
    const value = row[field];
    if (value !== undefined && (typeof value !== 'string' || !/^[a-z0-9][a-z0-9:_-]+$/i.test(value))) return 'Invalid ' + field;
  }
  if (row.property_id !== undefined && row.listing_id === undefined) return 'A property link requires a listing ID';
}

export function validateSnapshot(value: unknown): Snapshot {
  const snapshot = validateStoredSnapshot(value);
  for (const row of snapshot.observations) {
    const issue = listingIssue(row);
    if (issue) fail(issue);
  }
  return snapshot;
}

export function legacyIdRows(snapshot: Snapshot): number[] {
  return snapshot.observations.flatMap((row, index) => listingIssue(row) ? [index] : []);
}

export function validateStoredSnapshot(value: unknown): Snapshot {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('Snapshot must be an object');
  const snapshot = value as Snapshot;
  if (!validTimestamp(snapshot.observed_at)) fail('observed_at must be a UTC ISO timestamp');
  if (!Array.isArray(snapshot.observations) || snapshot.observations.length === 0) fail('observations must be a non-empty array');
  const identities = new Set<string>();
  for (const o of snapshot.observations) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) fail('Invalid observation');
    if (!['market', 'lot'].includes(o.kind)) fail('kind must be market or lot');
    text(o.key, 'key');
    const identity = JSON.stringify([o.kind, o.key]);
    if (identities.has(identity)) fail('Duplicate observation identity');
    identities.add(identity);
    try { const url = new URL(text(o.source_url, 'source_url')); if (!['http:', 'https:'].includes(url.protocol)) fail('source_url must be HTTP(S)'); } catch { fail('source_url must be HTTP(S)'); }
    if (!validDate(o.source_date)) fail('source_date must be a valid date');
    if (o.source_date > snapshot.observed_at.slice(0, 10)) fail('source_date is later than observed_at');
    if (!['available', 'reserved', 'under_offer', 'sold', 'withdrawn', 'unknown'].includes(o.status)) fail('Invalid status');
    for (const field of ['price_aud', 'area_sqm', 'frontage_m', 'depth_m']) if (o[field] !== undefined) number(o[field], field);
    if (o.value !== undefined && (typeof o.value !== 'number' || !Number.isFinite(o.value))) fail('value must be a finite number');
  }
  return snapshot;
}
// An older snapshot may lack listing metadata. Once assigned, the mapping must remain stable.
export function listingIdentity(row: Observation, keys: Map<string, string>, properties: Map<string, string>, streams: Map<string, string>) {
  if (typeof row.listing_id !== 'string' || listingIssue(row)) return;
  const listing = row.listing_id;
  const key = JSON.stringify([row.kind, row.key]);
  if (keys.has(listing) && keys.get(listing) !== key) fail('Conflicting observation key for listing');
  if (streams.has(key) && streams.get(key) !== listing) fail('Conflicting listing ID for observation key');
  keys.set(listing, key);
  streams.set(key, listing);
  if (typeof row.property_id !== 'string') return;
  if (properties.has(listing) && properties.get(listing) !== row.property_id) fail('Conflicting property for listing');
  properties.set(listing, row.property_id);
}
