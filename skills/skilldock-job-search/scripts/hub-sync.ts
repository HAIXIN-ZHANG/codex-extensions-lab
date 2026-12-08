// Generated from runtime/hub-sync.ts by scripts/sync-runtime.ts. Do not edit.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

type Files = Record<string, string | null>;
type Baseline = { schema: 1; repository: string; repositoryId: string; commit: string; files: Files };
const sha = /^[0-9a-f]{40}$/;
const digest = (data: Buffer) => createHash('sha256').update(data).digest('hex');
const git = (checkout: string, args: string[]) => execFileSync('git', ['-C', checkout, ...args], { maxBuffer: 20_000_000, stdio: ['ignore', 'pipe', 'pipe'] });

function repository(checkout: string) {
  const remote = git(checkout, ['remote', 'get-url', 'origin']).toString().trim();
  const match = remote.match(/^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([a-z0-9-]+\/[a-z0-9_.-]+?)(?:\.git)?$/i);
  if (!match) throw new Error('Expected an unambiguous GitHub origin');
  return match[1].toLowerCase();
}

function commit(checkout: string, ref: string) {
  if (!sha.test(ref) || git(checkout, ['rev-parse', '--verify', ref + '^{commit}']).toString().trim() !== ref) {
    throw new Error('Expected a full Git commit ID present in this checkout');
  }
  return ref;
}

function paths(input: string[]) {
  if (!input.length || new Set(input).size !== input.length || input.some(p =>
    !p.isWellFormed() || /[\\:\p{Cc}]/u.test(p) || p.split('/').some(part => !part || part === '.' || part === '..'))) {
    throw new Error('Expected unique, repository-relative file paths');
  }
  return input;
}

function snapshots(checkout: string, ref: string, selected: string[]): Files {
  return Object.fromEntries(paths(selected).map(path => {
    const entry = git(checkout, ['--literal-pathspecs', 'ls-tree', '-z', '--full-tree', ref, '--', path]).toString();
    if (!entry) return [path, null];
    const match = entry.match(/^100(?:644|755) blob ([0-9a-f]{40})\t[^\0]+\0$/);
    if (!match) throw new Error('Expected a regular Git file at ' + path);
    return [path, digest(git(checkout, ['cat-file', 'blob', match[1]]))];
  }));
}

export function capture(checkout: string, ref: string, repositoryId: string, selected: string[]): Baseline {
  if (!/^\d+$/.test(repositoryId)) throw new Error('Expected the GitHub repository ID');
  const revision = commit(checkout, ref);
  return { schema: 1, repository: repository(checkout), repositoryId, commit: revision, files: snapshots(checkout, revision, selected) };
}

function checkIdentity(checkout: string, state: Baseline, id: string) {
  if (state.schema !== 1 || !sha.test(state.commit) || repository(checkout) !== state.repository || state.repositoryId !== id || !/^\d+$/.test(id)) {
    throw new Error('Baseline does not belong to this repository');
  }
}

export function compare(checkout: string, ref: string, state: Baseline, id: string) {
  checkIdentity(checkout, state, id);
  const revision = commit(checkout, ref);
  const hashes = snapshots(checkout, revision, Object.keys(state.files));
  const changed = Object.keys(hashes).filter(path => hashes[path] !== state.files[path]);
  return { status: changed.length ? 'changed' : 'unchanged', commit: revision, changed };
}

export function verify(checkout: string, ref: string, state: Baseline, id: string, expected: Record<string, Buffer>) {
  checkIdentity(checkout, state, id);
  const revision = commit(checkout, ref);
  const hashes = snapshots(checkout, revision, Object.keys(state.files));
  const selected = Object.keys(expected);
  if (selected.length !== Object.keys(hashes).length ||
      selected.some(path => !Object.hasOwn(hashes, path) || hashes[path] !== digest(expected[path]))) {
    throw new Error('Published files do not match the selected draft');
  }
  return { ...state, commit: revision, files: hashes };
}

function main(args: string[]) {
  const [action, checkout, ref, baseline, id, ...rest] = args;
  if (!id || !['capture', 'compare', 'verify'].includes(action)) {
    throw new Error('Use capture | compare | verify CHECKOUT COMMIT BASELINE REPOSITORY_ID [paths or repository-path/local-file pairs]');
  }
  if (action === 'capture') {
    const state = capture(checkout, ref, id, rest);
    writeFileSync(baseline, JSON.stringify(state, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
    console.log(JSON.stringify({ status: 'captured', commit: ref }));
    return;
  }
  const state = JSON.parse(readFileSync(baseline, 'utf8')) as Baseline;
  if (action === 'compare') {
    if (rest.length) throw new Error('compare uses the paths in the captured baseline');
    const result = compare(checkout, ref, state, id);
    console.log(JSON.stringify(result));
    if (result.changed.length) process.exitCode = 2;
    return;
  }
  if (!rest.length || rest.length % 2) throw new Error('verify needs repository-path/local-file pairs');
  const selected = paths(rest.filter((_, index) => index % 2 === 0));
  const expected = Object.fromEntries(selected.map((path, index) => [path, readFileSync(rest[index * 2 + 1])]));
  const verified = verify(checkout, ref, state, id, expected);
  console.log(JSON.stringify({ status: 'verified', ...verified }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
