// Generated from runtime/study-drafts.ts by scripts/sync-runtime.ts. Do not edit.
import { randomUUID, createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { readFileSync, mkdirSync, lstatSync, writeFileSync } from 'node:fs';
import { capture } from './hub-sync.ts';
import { dataHome, isMain } from './_shared/paths.ts';

function parse(input: Buffer) {
  let data;
  try { data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(input)); }
  catch { throw new Error('Expected a UTF-8 JSON draft'); }
  const { topicId, date, markdown, repository, repositoryId, base } = data ?? {};
  if (typeof topicId !== 'string' || !/^[\p{L}\p{N}][\p{L}\p{N}._-]{0,99}$/u.test(topicId) ||
      typeof date !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date ||
      typeof markdown !== 'string' || !markdown.isWellFormed() || !markdown.trim() ||
      !(repository === null || typeof repository === 'string' && /^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repository)) ||
      !(repositoryId === null || repository && typeof repositoryId === 'string' && /^\d+$/.test(repositoryId)) ||
      !(base === null || repository && typeof base === 'string' && /^[0-9a-f]{40}$/.test(base))) {
    throw new Error('Invalid study draft fields');
  }
  return { id: data.id, topicId, date, markdown, repository, repositoryId, base };
}

function save() {
  const draft = parse(readFileSync(0));
  if (draft.id !== undefined) throw new Error('Use inspect to retry an existing draft');
  const dir = join(dataHome(), 'extension-data/learning/pending');
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  if (!lstatSync(dir).isDirectory()) throw new Error('Expected a private pending directory');
  const id = randomUUID();
  const file = join(dir, id + '.json');
  const bytes = Buffer.from(JSON.stringify({ ...draft, id }, null, 2) + '\n');
  writeFileSync(file, bytes, { flag: 'wx', mode: 0o600 });
  if (!readFileSync(file).equals(bytes)) throw new Error('Draft verification failed');
  return { status: 'pending', file, id };
}

// Inspect one immutable session. No ref movement, network access or acknowledgement.
function inspect(file: string, checkout: string, commit: string, repositoryId: string) {
  if (!lstatSync(file).isFile()) throw new Error('Expected a regular draft');
  const draft = parse(readFileSync(file));
  if (typeof draft.id !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(draft.id)) {
    throw new Error('Expected a stable draft ID');
  }
  const folder = 'sessions/' + draft.topicId + '/';
  const name = draft.date + '-' + draft.id + '.md';
  const session = folder + name, index = folder + 'index.md';
  const state = capture(checkout, commit, repositoryId, [session, index]);
  if (state.repository !== draft.repository?.toLowerCase() || draft.repositoryId !== repositoryId) {
    throw new Error('Confirm the intended private repository identity before retrying');
  }
  const result = (status: string) => ({ status, commit, session, index });
  if (state.files[session] === null) {
    // Never silently restore a session deleted since the recorded base.
    if (draft.base && capture(checkout, draft.base, repositoryId, [session]).files[session]) return result('conflict');
    return result('pending');
  }
  const matches = (text: string) => state.files[session] === createHash('sha256').update(text).digest('hex');
  if (!matches(draft.markdown) && (draft.markdown.endsWith('\n') || !matches(draft.markdown + '\n'))) {
    return result('conflict');
  }
  if (!state.files[index]) return result('repair-index');
  const bytes = execFileSync('git', ['-C', checkout, 'cat-file', 'blob', commit + ':' + index], { maxBuffer: 20_000_000 });
  const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  if (!text.includes(draft.id)) return result('repair-index');
  const mentions = text.split(/\r?\n/).filter(line => line.includes(draft.id));
  if (mentions.length !== 1 || /^(?: {0,3})(?:~~~|```)|<!--/m.test(text) ||
      !/^- \[[^\[\]]+\]\(/.test(mentions[0]) || !mentions[0].endsWith('](' + name + ')') ||
      mentions[0].split('](').length !== 2) return result('review-index');
  return result('matched');
}

if (await isMain(import.meta.url)) {
  try {
    const [action, ...args] = process.argv.slice(2);
    if (action === 'save' && !args.length) console.log(JSON.stringify(save()));
    else if (action === 'inspect' && args.length === 4) console.log(JSON.stringify(inspect(args[0], args[1], args[2], args[3])));
    else throw new Error('Use save < draft.json or inspect FILE CHECKOUT COMMIT REPOSITORY_ID');
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
