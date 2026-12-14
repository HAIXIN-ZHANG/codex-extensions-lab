import { mkdir, readFile, writeFile, rename, unlink, rmdir, lstat } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash, randomUUID } from 'node:crypto';

export type Status = 'generated' | 'read' | 'attempted' | 'reviewed' | 'review';
type Evidence = {
  status: Status; needsReview: boolean | null;
  generatedAt: string | null; readAt: string | null; attemptedAt: string | null; reviewedAt: string | null;
};
export type Source = { title: string; url: string; checkedAt: string };
export type Audio = { filename: string; voice: string; rate: number; textHash: string };
export type Snapshot = Evidence & {
  id: string; kind: 'grammar' | 'scenario' | 'plan' | 'note'; title: string;
  markdown: string; speechText: string; vocabulary: string[]; sources: Source[];
  grammarUnit: string; revision: number; updatedAt: string;
};
export type Document = Snapshot & { history: Snapshot[]; audio: Audio[] };
export type State = { schemaVersion: 1 | 2; revision: number; documents: Record<string, Document> };
export type Bundle = ReturnType<typeof separate> & { format: 'english-learning-v1'; audio: Record<string, string> };
export const MAX_ARCHIVE_BYTES = 40_000_000;
export const MAX_AUDIO_BASE64_LENGTH = 32_000_000;
export const hash = (data: string | Buffer) => createHash('sha256').update(data).digest('hex');
export function validateWav(bytes: Buffer) {
  requireValue(bytes.length > 44 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WAVE', 'Invalid WAV header');
  let data: Buffer | undefined;
  let pcm16 = false;
  for (let offset = 12; offset + 8 <= bytes.length;) {
    const length = bytes.readUInt32LE(offset + 4);
    requireValue(offset + 8 + length <= bytes.length, 'Truncated WAV chunk');
    const tag = bytes.toString('ascii', offset, offset + 4);
    if (tag === 'fmt ' && length >= 16) pcm16 = bytes.readUInt16LE(offset + 8) === 1 && bytes.readUInt16LE(offset + 22) === 16;
    if (tag === 'data') data = bytes.subarray(offset + 8, offset + 8 + length);
    offset += 8 + length + (length % 2);
  }
  requireValue(pcm16 && data && data.length >= 2 && data.some(sample => sample !== 0), 'Speech engine produced empty or silent audio; no listening sample was created');
}
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
export function requireValue(ok: unknown, message: string): asserts ok { if (!ok) throw new Error(message); }
export function text(v: unknown, label: string, max = 100_000): string {
  requireValue(typeof v === 'string' && v.length <= max, `Invalid ${label}`); return v;
}
function id(v: unknown): string {
  requireValue(typeof v === 'string' && /^[a-z0-9][a-z0-9-]{0,79}$/.test(v) && !['constructor', 'prototype'].includes(v), 'Invalid document id'); return v;
}
function strings(v: unknown): string[] {
  requireValue(Array.isArray(v) && v.length <= 200, 'Invalid vocabulary');
  return v.map(x => text(x, 'vocabulary entry', 500));
}
function sources(v: unknown): Source[] {
  requireValue(Array.isArray(v) && v.length <= 50, 'Invalid sources');
  return v.map(s => {
    requireValue(object(s), 'Invalid source');
    const url = text(s.url, 'source URL', 4000);
    requireValue(/^https?:\/\//.test(url) && ['http:', 'https:'].includes(new URL(url).protocol), 'Source URL must be HTTP(S)');
    const checkedAt = text(s.checkedAt, 'source date', 40);
    requireValue(Number.isFinite(Date.parse(checkedAt)), 'Invalid source date');
    return { title: text(s.title, 'source title', 500), url, checkedAt };
  });
}
function status(v: unknown): Status {
  requireValue(['generated', 'read', 'attempted', 'reviewed', 'review'].includes(v as string), 'Invalid status');
  return v as Status;
}
function flag(v: unknown): boolean {
  requireValue(typeof v === 'boolean', 'Invalid needsReview');
  return v;
}
function timestamp(v: unknown, field: string): string | null {
  if (v === null) return null;
  requireValue(typeof v === 'string' && Number.isFinite(Date.parse(v)) && new Date(v).toISOString() === v, `Invalid ${field}`);
  return v;
}
const times = ['generatedAt', 'readAt', 'attemptedAt', 'reviewedAt'] as const;
function evidence(v: Record<string, unknown>): Evidence {
  const label = status(v.status);
  // Legacy updatedAt also changed for audio and edits. It cannot date learner activity.
  if (!Object.hasOwn(v, 'needsReview') && times.every(key => !Object.hasOwn(v, key))) {
    requireValue(label !== 'attempted' && label !== 'reviewed', 'Missing progress evidence');
    return { status: label, needsReview: null, generatedAt: null, readAt: null, attemptedAt: null, reviewedAt: null };
  }
  const result = {
    status: label, needsReview: v.needsReview === null ? null : flag(v.needsReview),
    generatedAt: timestamp(v.generatedAt, 'generatedAt'), readAt: timestamp(v.readAt, 'readAt'),
    attemptedAt: timestamp(v.attemptedAt, 'attemptedAt'), reviewedAt: timestamp(v.reviewedAt, 'reviewedAt'),
  };
  if (label === 'attempted') requireValue(result.attemptedAt, 'Missing attemptedAt');
  if (label === 'reviewed') requireValue(result.reviewedAt, 'Missing reviewedAt');
  return result;
}
function record(input: Record<string, unknown>, now: string, previous?: Evidence): Evidence {
  for (const key of times) requireValue(!Object.hasOwn(input, key), `${key} is set by the archive`);
  const event = input.status === undefined ? undefined : status(input.status);
  requireValue(event !== 'review', 'Ambiguous legacy status: use reviewed for completed review or needsReview for the flag');
  return {
    status: event ?? previous?.status ?? 'generated',
    needsReview: input.needsReview !== undefined ? flag(input.needsReview) : previous ? previous.needsReview : false,
    generatedAt: !previous || event === 'generated' ? now : previous.generatedAt,
    readAt: event === 'read' ? now : previous?.readAt ?? null,
    attemptedAt: event === 'attempted' ? now : previous?.attemptedAt ?? null,
    reviewedAt: event === 'reviewed' ? now : previous?.reviewedAt ?? null,
  };
}
function content(v: Record<string, unknown>) {
  requireValue(['grammar', 'scenario', 'plan', 'note'].includes(v.kind as string), 'Invalid kind');
  return {
    id: id(v.id), kind: v.kind as Snapshot['kind'], title: text(v.title, 'title', 500),
    markdown: text(v.markdown, 'markdown'), speechText: text(v.speechText, 'speech text', 12000),
    vocabulary: strings(v.vocabulary), sources: sources(v.sources), grammarUnit: text(v.grammarUnit, 'grammar unit', 80),
  };
}
function snapshot(v: unknown): Snapshot {
  requireValue(object(v), 'Invalid document');
  requireValue(Number.isSafeInteger(v.revision) && Number(v.revision) > 0, 'Invalid document revision');
  requireValue(Number.isFinite(Date.parse(String(v.updatedAt))), 'Invalid update date');
  return { ...content(v), ...evidence(v), revision: Number(v.revision), updatedAt: String(v.updatedAt) };
}
export function validateState(v: unknown): State {
  requireValue(object(v) && (v.schemaVersion === 1 || v.schemaVersion === 2) && Number.isSafeInteger(v.revision) && Number(v.revision) >= 0, 'Invalid state version/revision');
  requireValue(object(v.documents) && Object.keys(v.documents).length <= 10000, 'Invalid documents');
  const documents: Record<string, Document> = {};
  for (const [key, value] of Object.entries(v.documents)) {
    const s = snapshot(value);
    requireValue(key === s.id && object(value) && Array.isArray(value.history) && Array.isArray(value.audio), 'Invalid document history/audio');
    const history = value.history.map(snapshot);
    requireValue(history.every((h, i) => h.id === key && h.revision === i + 1) && history.length === s.revision - 1, 'Non-contiguous document history');
    const audio = value.audio.map(a => {
      requireValue(object(a) && typeof a.filename === 'string' && /^[a-f0-9]{64}\.wav$/.test(a.filename), 'Invalid audio filename');
      requireValue(typeof a.textHash === 'string' && a.textHash === hash(s.speechText), 'Stale audio reference');
      requireValue(Number.isInteger(a.rate) && Number(a.rate) >= 80 && Number(a.rate) <= 240, 'Invalid audio rate');
      return { filename: a.filename, voice: text(a.voice, 'voice', 100), rate: Number(a.rate), textHash: a.textHash };
    });
    documents[key] = { ...s, history, audio };
  }
  return { schemaVersion: v.schemaVersion, revision: Number(v.revision), documents };
}
export const empty = (): State => ({ schemaVersion: 1, revision: 0, documents: {} });
async function noSymlink(path: string) {
  try { requireValue(!(await lstat(path)).isSymbolicLink(), `Refusing symlink: ${path}`); }
  catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e; }
}
type ProgressIndex = {
  revision: number;
  documents: Record<string, Record<string, Evidence & { digest: string }>>;
};

// The 0.8.1 validator accepts only generated/read/review, including in history.
function legacySnapshot(s: Snapshot) {
  const label = s.status === 'attempted' || s.status === 'reviewed' ? (s.readAt ? 'read' : 'generated') : s.status;
  return { ...content(s), status: label, revision: s.revision, updatedAt: s.updatedAt };
}

function separate(state: State) {
  const index: ProgressIndex = { revision: state.revision, documents: {} };
  const documents = Object.fromEntries(Object.values(state.documents).map(doc => {
    const entries: ProgressIndex['documents'][string] = {};
    index.documents[doc.id] = entries;
    function project(s: Snapshot) {
      const core = legacySnapshot(s);
      entries[s.revision] = { ...evidence(s), digest: hash(JSON.stringify(core)) };
      return core;
    }
    return [doc.id, { ...project(doc), history: doc.history.map(project), audio: doc.audio }];
  }));
  return { state: { schemaVersion: 1 as const, revision: state.revision, documents }, evidence: index };
}

function mergeEvidence(state: State, index: unknown, strict = false) {
  requireValue(object(index) && Number.isSafeInteger(index.revision) && Number(index.revision) >= 0 &&
    object(index.documents), 'Invalid evidence index');
  if (strict) requireValue(index.revision === state.revision, 'Evidence revision mismatch');
  const matches: [Snapshot, Evidence][] = [];
  for (const [key, entries] of Object.entries(index.documents)) {
    requireValue(object(entries), 'Invalid document evidence');
    const doc = Object.hasOwn(state.documents, key) ? state.documents[key] : undefined;
    for (const [rev, saved] of Object.entries(entries)) {
      requireValue(object(saved) && /^[1-9][0-9]*$/.test(rev) && typeof saved.digest === 'string', 'Invalid evidence revision');
      const item = doc?.revision === Number(rev) ? doc : doc?.history[Number(rev) - 1];
      if (!item || saved.digest !== hash(JSON.stringify(legacySnapshot(item)))) {
        requireValue(!strict, 'Evidence does not match the archived document');
        continue;
      }
      const detail = evidence(saved);
      requireValue(legacySnapshot({ ...item, ...detail }).status === item.status, 'Inconsistent evidence status');
      matches.push([item, detail]);
    }
  }
  // A malformed later entry must not leave a partially applied index.
  for (const [item, detail] of matches) Object.assign(item, detail);
  return state;
}

async function optional(path: string) {
  await noSymlink(path);
  try { return await readFile(path, 'utf8'); }
  catch (e) { if ((e as NodeJS.ErrnoException).code === 'ENOENT') return undefined; throw e; }
}

type Archive = { state: State; primary?: Buffer; damaged?: boolean; warning?: string };

type EvidenceFile = { bytes?: Buffer; damaged?: 'invalid' | 'unreadable' };

async function readEvidence(path: string, state: State): Promise<EvidenceFile | undefined> {
  await noSymlink(path);
  let bytes: Buffer | undefined;
  let index: unknown;
  try {
    bytes = await readFile(path);
    index = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    return { bytes, damaged: 'unreadable' };
  }
  try {
    // Candidate schema 2 already includes its own evidence.
    mergeEvidence(state.schemaVersion === 2 ? empty() : state, index);
    return { bytes };
  } catch {
    return { bytes, damaged: 'invalid' };
  }
}

async function readArchive(root: string): Promise<Archive> {
  await noSymlink(root);
  const raw = await optional(join(root, 'state.json'));
  const state = raw === undefined ? empty() : validateState(JSON.parse(raw));
  const primary = await readEvidence(join(root, 'evidence.json'), state);
  if (primary && !primary.damaged) return { state, primary: primary.bytes };
  const previous = await readEvidence(join(root, 'evidence.previous.json'), state);
  if (!primary && !previous) return { state };
  const reason = 'evidence.json is ' + (primary?.damaged ?? 'missing') + '.';
  const recovery = state.schemaVersion === 2 ? 'Using evidence embedded in state.json.'
    : previous && !previous.damaged ? 'Only matching snapshots from evidence.previous.json are used. Other evidence is unknown.'
    : 'No usable evidence.previous.json (' + (previous?.damaged ?? 'missing') + '). Progress evidence is unknown.';
  return { state, primary: primary?.bytes, damaged: !!primary?.damaged, warning: reason + ' ' + recovery };
}

export async function load(root: string): Promise<State> {
  return (await readArchive(root)).state;
}

export async function archiveStatus(root: string) {
  const { state, warning } = await readArchive(root);
  return { ...summary(state), ...(warning ? { warning } : {}) };
}

export async function archiveDocument(root: string, id: string) {
  const { state, warning } = await readArchive(root);
  const doc = Object.hasOwn(state.documents, id) ? state.documents[id] : undefined;
  requireValue(doc, 'read.id: Document not found');
  return warning ? { ...doc, warning } : doc;
}

export async function atomic(path: string, data: string | Buffer) {
  const temp = `${path}.${randomUUID()}.tmp`;
  try { await writeFile(temp, data, { mode: 0o600, flag: 'wx' }); await rename(temp, path); }
  finally { await unlink(temp).catch(() => {}); }
}
async function preserveDamaged(root: string, name: 'evidence' | 'evidence.previous', bytes?: Buffer) {
  requireValue(bytes, 'Cannot preserve unreadable ' + name + '.json. Restore read access before writing.');
  // Keep even invalid UTF-8 intact. Never replace an earlier backup.
  await writeFile(join(root, name + '.corrupt-' + Date.now() + '.json'), bytes, { mode: 0o600, flag: 'wx' });
}

export async function mutate(
  root: string,
  expected: unknown,
  update: (s: State) => Promise<void | false> | void | false,
): Promise<State> {
  requireValue(Number.isSafeInteger(expected) && Number(expected) >= 0, 'expectedRevision from status is required');
  await noSymlink(root); await mkdir(root, { recursive: true, mode: 0o700 });
  const lock = join(root, '.write-lock');
  try { await mkdir(lock); } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'EEXIST') throw new Error('Learning archive is busy; retry after the writer finishes. Do not delete a live lock.');
    throw e;
  }
  try {
    const { state, primary, damaged } = await readArchive(root);
    requireValue(state.revision === expected, 'Revision conflict: reread status before updating');
    if (await update(state) === false) return state;
    state.schemaVersion = 1;
    state.revision++;
    const clean = validateState(state);
    const split = separate(clean);
    const previous = await optional(join(root, 'state.json'));
    if (damaged) {
      await preserveDamaged(root, 'evidence', primary);
    } else if (primary !== undefined) {
      const path = join(root, 'evidence.previous.json');
      // Validate against the pre-write snapshots without applying old progress to the new state.
      const prior = await readEvidence(path, previous === undefined ? empty() : validateState(JSON.parse(previous)));
      if (prior?.damaged) await preserveDamaged(root, 'evidence.previous', prior.bytes);
      await atomic(path, primary);
    }
    if (previous !== undefined) await atomic(join(root, 'state.previous.json'), previous);
    // Publish evidence first under the shared lock. It includes all prior revisions,
    // so an interrupted write still resolves the previous state's exact snapshots.
    await atomic(join(root, 'evidence.json'), JSON.stringify(split.evidence, null, 2) + '\n');
    await atomic(join(root, 'state.json'), JSON.stringify(split.state, null, 2) + '\n');
    return clean;
  } finally { await rmdir(lock); }
}
function evolve(previous: Document, values: Partial<Snapshot>): Document {
  const { history, audio, ...old } = previous;
  const next = { ...previous, ...values, revision: previous.revision + 1, updatedAt: values.updatedAt ?? new Date().toISOString(), history: [...history, old] };
  if (next.speechText !== previous.speechText) next.audio = [];
  return next;
}
export async function save(root: string, input: Record<string, unknown>) {
  const lesson = content({ ...input, speechText: input.speechText ?? '', vocabulary: input.vocabulary ?? [],
    sources: input.sources ?? [], grammarUnit: input.grammarUnit ?? '' });
  return mutate(root, input.expectedRevision, state => {
    const old = state.documents[lesson.id];
    const same = old && old.kind === lesson.kind && old.grammarUnit === lesson.grammarUnit &&
      old.markdown === lesson.markdown && old.speechText === lesson.speechText &&
      JSON.stringify(old.vocabulary) === JSON.stringify(lesson.vocabulary);
    const updatedAt = new Date().toISOString();
    const values = { ...lesson, ...record(input, updatedAt, same ? old : undefined), updatedAt };
    state.documents[lesson.id] = old ? evolve(old, values) : { ...values, revision: 1, history: [], audio: [] };
  });
}
export async function progress(root: string, input: Record<string, unknown>) {
  return mutate(root, input.expectedRevision, state => {
    const old = state.documents[id(input.id)]; requireValue(old, 'Document not found');
    requireValue(input.status !== undefined || input.needsReview !== undefined, 'Provide status or needsReview');
    const updatedAt = new Date().toISOString();
    state.documents[old.id] = evolve(old, { ...record(input, updatedAt, old), updatedAt });
  });
}
export async function attachAudio(root: string, input: Record<string, unknown>, audio: Audio) {
  return mutate(root, input.expectedRevision, state => {
    const doc = state.documents[id(input.id)]; requireValue(doc && hash(doc.speechText) === audio.textHash, 'Document changed during synthesis');
    const next = evolve(doc, {});
    next.audio = [...doc.audio.filter(a => !(a.rate === audio.rate && a.voice === audio.voice)), audio];
    state.documents[doc.id] = next;
  });
}
export function summary(s: State) {
  return { schemaVersion: s.schemaVersion, revision: s.revision, documents: Object.values(s.documents).map(d => ({
    id: d.id, kind: d.kind, title: d.title, status: d.status, grammarUnit: d.grammarUnit,
    generatedAt: d.generatedAt, readAt: d.readAt, attemptedAt: d.attemptedAt, reviewedAt: d.reviewedAt, needsReview: d.needsReview,
    revision: d.revision, updatedAt: d.updatedAt, audioCount: d.audio.length,
  })) };
}
export async function audioBytes(root: string, filename: string) {
  requireValue(/^[a-f0-9]{64}\.wav$/.test(filename), 'Invalid audio filename');
  await noSymlink(join(root, 'audio')); await noSymlink(join(root, 'audio', filename));
  const bytes = await readFile(join(root, 'audio', filename));
  requireValue(hash(bytes) + '.wav' === filename, 'Audio checksum mismatch'); validateWav(bytes); return bytes;
}
export async function bundle(root: string, ids?: unknown): Promise<Bundle> {
  const state = await load(root); const audio: Record<string, string> = {};
  if (ids !== undefined) {
    requireValue(Array.isArray(ids) && ids.length > 0 && ids.every(id => typeof id === 'string' && Object.hasOwn(state.documents, id)), 'Invalid export ids');
    state.documents = Object.fromEntries(Object.entries(state.documents).filter(([id]) => ids.includes(id)));
  }
  for (const d of Object.values(state.documents)) for (const a of d.audio) audio[a.filename] = (await audioBytes(root, a.filename)).toString('base64');
  return { format: 'english-learning-v1', ...separate(state), audio };
}
export async function importBundle(root: string, input: Record<string, unknown>) {
  const b = input.bundle;
  requireValue(object(b) && b.format === 'english-learning-v1' && object(b.audio), 'Invalid archive');
  const incoming = validateState(b.state);
  if (b.evidence !== undefined) {
    requireValue(incoming.schemaVersion === 1, 'Unexpected evidence with candidate state');
    mergeEvidence(incoming, b.evidence, true);
  }
  const files = new Map<string, Buffer>();
  for (const [filename, encoded] of Object.entries(b.audio)) {
    requireValue(/^[a-f0-9]{64}\.wav$/.test(filename), 'Invalid archive audio filename');
    const bytes = Buffer.from(text(encoded, 'audio base64', MAX_AUDIO_BASE64_LENGTH), 'base64');
    requireValue(hash(bytes) + '.wav' === filename, 'Invalid archive audio/checksum');
    validateWav(bytes);
    files.set(filename, bytes);
  }
  for (const d of Object.values(incoming.documents)) for (const a of d.audio) requireValue(files.has(a.filename), 'Archive missing audio');
  return mutate(root, input.expectedRevision, async state => {
    // Conflict checking precedes any writes. Never pick a winner by clock time.
    const newDocuments: [string, Document][] = [];
    for (const [key, value] of Object.entries(incoming.documents)) {
      if (state.documents[key]) requireValue(JSON.stringify(state.documents[key]) === JSON.stringify(value), `Import conflict for ${key}; choose which version to retain or give the incoming lesson a new id`);
      else newDocuments.push([key, value]);
    }
    const audioDirectory = join(root, 'audio');
    const changedAudio: [string, Buffer][] = [];
    await noSymlink(audioDirectory);
    for (const [filename, bytes] of files) {
      const path = join(audioDirectory, filename);
      await noSymlink(path);
      const existing = await readFile(path).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') return undefined;
        throw error;
      });
      if (!existing?.equals(bytes)) changedAudio.push([path, bytes]);
    }
    if (!newDocuments.length && !changedAudio.length) return false;
    await mkdir(audioDirectory, { recursive: true, mode: 0o700 });
    for (const [path, bytes] of changedAudio) await atomic(path, bytes);
    for (const [key, value] of newDocuments) state.documents[key] = value;
  });
}
