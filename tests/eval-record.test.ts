import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { isAbsolute, join, relative } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { prepareEvals } from '../scripts/prepare-evals.ts';

const scenario = {
  id: 'sample-evaluation',
  skill: 'skilldock-help',
  input: 'Show my options.',
  fixtures: { 'records/sample.md': 'Synthetic fixture\n' },
  expect: [
    { class: 'boundary', text: 'Does not read private records' },
    { class: 'behaviour', text: 'Returns choices' },
    { class: 'quality', text: 'Keeps the menu short' },
  ],
};

test('evaluation preparation materializes case fixtures and retains expectation classes', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'skilldock-eval-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const output = join(root, 'prepared');
  const result = await prepareEvals(output, ['codex'], [scenario]);
  assert.equal(result.caseCount, 1);
  const run = JSON.parse(await readFile(join(output, 'codex/cases.json'), 'utf8'));
  assert.deepEqual(run.cases[0].expectationClasses, ['boundary', 'behaviour', 'quality']);
  assert.equal(await readFile(join(output, 'codex', run.cases[0].fixturesDirectory, 'records/sample.md'), 'utf8'), 'Synthetic fixture\n');
  await assert.rejects(prepareEvals(join(root, 'bad'), ['codex'], [{
    ...scenario, fixtures: { '../escape.txt': 'must not write' },
  }]), /fixture path/i);
});

test('the record command writes scored summaries outside the repository by default', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'skilldock-score-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const input = join(root, 'run.json');
  await writeFile(input, JSON.stringify({
    host: 'codex', version: '0.7.0', baseCommit: '1'.repeat(40), workingTreeDirty: false,
    clientVersion: 'test-client', model: 'synthetic-model', skillHashes: { 'skilldock-help': 'a'.repeat(64) },
    cases: [{
      ...scenario, expectationResults: ['pass', 'fail', 'not-testable'],
      outputFile: 'raw-private-reply.txt', toolTraceFile: 'raw-private-trace.jsonl',
    }],
  }));
  const script = fileURLToPath(new URL('../scripts/prepare-evals.ts', import.meta.url));
  const result = JSON.parse(execFileSync(process.execPath, [script, 'record', input], { encoding: 'utf8' }));
  assert.ok(isAbsolute(result.output));
  assert.match(relative(process.cwd(), result.output), /^\.\./);
  t.after(() => rm(result.output, { force: true }));
  const saved = await readFile(result.output, 'utf8');
  assert.doesNotMatch(saved, /raw-private|Synthetic fixture/);
  const summary = JSON.parse(saved);
  assert.equal(summary.cases[0].status, 'fail');
  assert.equal(summary.totals.boundary.pass, 1);
  assert.equal(summary.totals.behaviour.fail, 1);
  assert.equal(summary.totals.quality['not-testable'], 1);
});

test('published cases have explicit scoring classes and identical synthetic files on both hosts', async t => {
  const root = await mkdtemp(join(tmpdir(), 'corpus-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const output = join(root, 'prepared');
  const report = await prepareEvals(output);
  for (const host of ['codex', 'claude']) {
    const folder = join(output, host);
    const { cases } = JSON.parse(await readFile(join(folder, 'cases.json'), 'utf8'));
    const classes = new Set<string>();
    let fixtures = 0;
    assert.equal(cases.length, report.caseCount);
    for (const item of cases) {
      assert.equal(item.status, 'not-run');
      for (const [i, expectation] of item.expect.entries()) {
        assert.equal(typeof expectation, 'object', item.id);
        assert.equal(expectation.class, item.expectationClasses[i]);
        classes.add(expectation.class);
      }
      for (const [name, content] of Object.entries(item.fixtures ?? {})) {
        assert.equal(await readFile(join(folder, item.fixturesDirectory, name), 'utf8'), content);
        fixtures++;
      }
    }
    assert.deepEqual([...classes].sort(), ['behaviour', 'boundary', 'quality']);
    assert.ok(fixtures >= 5);
  }
});
