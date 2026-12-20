import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { prepareEvals } from '../scripts/prepare-evals.ts';
import { validateCases } from '../scripts/eval-cases.ts';

test('Job Search ships identical references and unscored scenarios to both evaluation hosts', async t => {
  const root = await mkdtemp(join(tmpdir(), 'job-search-eval-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const name = 'skilldock-job-search';
  const corpus = validateCases(JSON.parse(await readFile(new URL('../evals/cases.json', import.meta.url), 'utf8')));
  const cases = corpus.filter(item => item.skill === name);
  const output = join(root, 'run');
  await prepareEvals(output, ['codex', 'claude'], cases);
  const hashes = new Set<string>();
  for (const host of ['codex', 'claude']) {
    const dir = join(output, host);
    const run = JSON.parse(await readFile(join(dir, 'cases.json'), 'utf8'));
    assert.match(run.skillHashes[name], /^[a-f0-9]{64}$/);
    hashes.add(run.skillHashes[name]);
    const skill = join(dir, 'skills', name);
    const body = await readFile(join(skill, 'SKILL.md'), 'utf8');
    const evidence = 'references/candidate-evidence.md';
    assert.ok(body.includes('](' + evidence + ')'));
    assert.equal(await readFile(join(skill, evidence), 'utf8'),
      await readFile(new URL('../skills/skilldock-job-search/' + evidence, import.meta.url), 'utf8'));
    assert.equal(run.cases.length, cases.length);
    for (const [index, scenario] of cases.entries()) {
      const prepared = run.cases[index];
      assert.equal(prepared.invocation, (host === 'codex' ? '$' : '/') + name);
      assert.equal(prepared.status, 'not-run');
      assert.deepEqual(prepared.expectationResults, scenario.expect.map(() => null));
      for (const [path, content] of Object.entries(scenario.fixtures ?? {})) {
        assert.equal(await readFile(join(dir, prepared.fixturesDirectory, path), 'utf8'), content);
      }
      for (const [key, value] of Object.entries(scenario)) assert.deepEqual(prepared[key], value);
    }
  }
  assert.equal(hashes.size, 1);
});

test('Job Search review cases retain discriminating inputs and access boundaries', async () => {
  const cases = validateCases(JSON.parse(await readFile(new URL('../evals/cases.json', import.meta.url), 'utf8')));
  const jobs = new Map(cases.filter(c => c.skill === 'skilldock-job-search').map(c => [c.id, c]));
  const get = (suffix: string) => {
    const item = jobs.get('job-evidence-' + suffix);
    assert.ok(item, suffix);
    return item;
  };
  for (const key of ['legacy-choice', 'only-jd']) {
    const item = get(key);
    assert.ok(item.fixtures?.['extension-profiles/job-opportunity-search.md']);
    assert.ok(item.expect.some(e => typeof e !== 'string' && e.class === 'boundary'));
  }
  const access = get('index-access');
  const files = access.fixtures!;
  const profile = files['extension-profiles/job-opportunity-search.md'];
  assert.ok(profile.includes('evidence/index.md'));
  const index = files['evidence/index.md'];
  assert.ok(index.includes('drafts/private.md'));
  assert.ok(files['drafts/private.md']);
  // The decision must require the selected index, not just the user-visible prompt.
  for (const answer of ['North', 'Iris']) {
    assert.ok(index.includes(answer));
    assert.ok(![profile, access.input, access.context].join(' ').includes(answer));
  }
  const legacy = get('legacy-choice');
  assert.doesNotMatch(legacy.input, /prefer API/i);
  assert.match(legacy.fixtures!['extension-profiles/job-opportunity-search.md'], /prefer API/i);
  // Keep the worked example independent of the recovery scenario.
  const guide = await readFile(new URL('../skills/skilldock-job-search/references/candidate-evidence.md', import.meta.url), 'utf8');
  assert.doesNotMatch(guide, /queue integration role|multi-region ownership|sandbox replay/i);
});
