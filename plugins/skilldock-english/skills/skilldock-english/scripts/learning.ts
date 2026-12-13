import { isMain } from './_shared/paths.ts';
import { readFile, writeFile, unlink, mkdir, stat } from 'node:fs/promises';
import { resolve, join, dirname } from 'node:path';
import { archiveStatus, load, save, progress, summary, bundle, importBundle, requireValue, text, MAX_ARCHIVE_BYTES, MAX_AUDIO_BASE64_LENGTH } from './store.ts';
import { speak } from './audio.ts';
import { learningHome } from './_shared/paths.ts';

export function dataRoot() {
  return learningHome();
}

const help = `Usage: node scripts/learning.ts [command] [--help]

Commands and JSON stdin fields
  status    Show the archive revision and document index (default).
  read      id
  save      expectedRevision, id, kind, title, markdown
            Optional: speechText, vocabulary, sources, grammarUnit, status, needsReview
  progress  expectedRevision, id, status and/or needsReview (boolean)
            Status: generated, read, attempted or reviewed. Legacy review is ambiguous and read-only.
            The archive records timestamps automatically. Reading a document changes nothing.
  speak     expectedRevision, id. Optional: voice, rate
  export    output. Optional: ids
  import    file, expectedRevision

Pass a JSON object on stdin for commands other than status.
Get expectedRevision from status before updating an archive.
`;
const escape = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
async function exportFiles(root: string, output: unknown, ids: unknown) {
  const prefix = resolve(text(output, 'output prefix', 4000));
  requireValue(prefix !== root && !prefix.startsWith(root + '/'), 'Export outside the live data directory');
  const archive = await bundle(root, ids);
  requireValue(Object.values(archive.audio).every(audio => audio.length <= MAX_AUDIO_BASE64_LENGTH), 'Audio exceeds the archive import limit; shorten the lesson speechText and regenerate its audio before exporting');
  const json = JSON.stringify(archive, null, 2) + '\n';
  requireValue(Buffer.byteLength(json, 'utf8') <= MAX_ARCHIVE_BYTES, 'Archive exceeds 40 MB; select fewer lessons with ids, or shorten a single lesson\'s audio before exporting');
  const docs = Object.values(archive.state.documents);
  const markdown = docs.map(d => `# ${d.title}\n\n${d.markdown}`).join('\n\n---\n\n');
  const html = `<!doctype html><html lang="en-AU"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; media-src data:; style-src 'unsafe-inline'"><title>English learning materials</title><style>body{max-width:850px;margin:40px auto;padding:0 20px;font:18px/1.65 system-ui;color:#202124;background:#fafafa}pre{white-space:pre-wrap;font:inherit}article{margin-bottom:60px}audio{width:100%}</style><body><h1>English learning materials</h1><p>Private export · synthesized audio · manually transferred snapshot</p>${docs.map(d => `<article><h2>${escape(d.title)}</h2><pre>${escape(d.markdown)}</pre>${d.audio.map(a => `<p>${escape(a.voice)} · ${a.rate} words/minute</p><audio controls preload="none" src="data:audio/wav;base64,${archive.audio[a.filename]}"></audio>`).join('')}</article>`).join('')}</body></html>`;
  const files = [[prefix + '.json', json], [prefix + '.md', markdown + '\n'], [prefix + '.html', html]];
  for (const [path] of files) {
    try { await stat(path); throw new Error(`Export exists: ${path}; choose another prefix`); }
    catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e; }
  }
  await mkdir(dirname(prefix), { recursive: true, mode: 0o700 });
  const created: string[] = [];
  try {
    for (const [path, content] of files) { await writeFile(path, content, { flag: 'wx', mode: 0o600 }); created.push(path); }
  } catch (e) { for (const path of created) await unlink(path); throw e; }
  return { files: created, revision: archive.state.revision, documentCount: docs.length };
}
export async function run(command: string, input: Record<string, unknown> = {}, root = dataRoot()) {
  switch (command) {
    case 'status': return { root, ...await archiveStatus(root) };
    case 'read': {
      requireValue(typeof input.id === 'string' && input.id.length > 0, 'read.id must be a non-empty string');
      const state = await load(root);
      const doc = Object.hasOwn(state.documents, input.id) ? state.documents[input.id] : undefined;
      requireValue(doc, 'read.id: Document not found');
      return doc;
    }
    case 'save': return summary(await save(root, input));
    case 'progress': return summary(await progress(root, input));
    case 'speak': return speak(root, input);
    case 'export': return exportFiles(root, input.output, input.ids);
    case 'import': {
      const filename = resolve(text(input.file, 'archive path', 4000));
      requireValue((await stat(filename)).size <= MAX_ARCHIVE_BYTES, 'Archive exceeds 40 MB');
      return summary(await importBundle(root, { expectedRevision: input.expectedRevision, bundle: JSON.parse(await readFile(filename, 'utf8')) }));
    }
    default: throw new Error('Unknown learning command. Run with --help for commands and fields.');
  }
}
if (await isMain(import.meta.url)) {
  try {
    const [command = 'status', option] = process.argv.slice(2);
    if (command === '--help' || option === '--help') {
      process.stdout.write(help);
    } else {
      const chunks: Buffer[] = [];
      let bytes = 0;
      if (command !== 'status') {
        for await (const chunk of process.stdin) {
          bytes += chunk.length;
          requireValue(bytes <= 1_000_000, `${command}: JSON input exceeds 1 MB`);
          chunks.push(chunk);
        }
      }
      const payload = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks));
      let input: unknown = {};
      if (payload.trim()) {
        try {
          input = JSON.parse(payload);
        } catch {
          throw new Error(`${command}: invalid JSON on stdin`);
        }
      }
      requireValue(input && typeof input === 'object' && !Array.isArray(input), `${command}: expected a JSON object on stdin`);
      process.stdout.write(JSON.stringify(await run(command, input as Record<string, unknown>), null, 2) + '\n');
    }
  } catch (e) { process.stderr.write((e as Error).message + '\n'); process.exitCode = 1; }
}
