import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { link, mkdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { isMain, type Host } from '../runtime/paths.ts';
import { hashTree } from '../plugins/skilldock-updates/skills/skilldock-update/scripts/protocol.ts';
import { materializeSkill } from './artifacts.ts';
import { repoRoot, skills } from './catalog.ts';
import { classify, expectationClasses, isObject, validateCases } from './eval-cases.ts';
import { invocation } from './invocations.ts';

const isHost = (value: unknown): value is Host => value === 'codex' || value === 'claude';

export async function prepareEvals(
  output: string,
  hosts: readonly string[] = ['codex', 'claude'],
  caseInput?: unknown,
) {
  if (!hosts.length || !hosts.every(isHost) || new Set(hosts).size !== hosts.length) {
    throw new Error('Invalid evaluation hosts');
  }

  const source = caseInput === undefined
    ? JSON.parse(await readFile(join(repoRoot, 'evals/cases.json'), 'utf8'))
    : caseInput;
  const cases = validateCases(source);
  const { version } = JSON.parse(await readFile(join(repoRoot, 'package.json'), 'utf8'));
  const baseCommit = execFileSync('git', ['-C', repoRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const workingTreeDirty = Boolean(execFileSync('git', ['-C', repoRoot, 'status', '--porcelain'], { encoding: 'utf8' }).trim());
  output = resolve(output);
  await mkdir(dirname(output), { recursive: true });
  try {
    await mkdir(output, { mode: 0o700 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') throw new Error('Evaluation output already exists');
    throw error;
  }

  try {
    for (const host of hosts) {
      const hostRoot = join(output, host);
      const hashes: Record<string, string> = {};
      for (const skill of skills) {
        const path = join(hostRoot, 'skills', skill.name);
        await materializeSkill(skill, path);
        hashes[skill.name] = await hashTree(path);
      }

      const prepared = [];
      for (const scenario of cases) {
        const fixtures = Object.entries(scenario.fixtures ?? {});
        const fixturesDirectory = fixtures.length ? 'fixtures/' + scenario.id : null;
        if (fixturesDirectory) {
          for (const [name, content] of fixtures) {
            const path = join(hostRoot, fixturesDirectory, name);
            await mkdir(dirname(path), { recursive: true });
            await writeFile(path, content, { flag: 'wx', mode: 0o600 });
          }
        }
        prepared.push({
          ...scenario,
          invocation: invocation(scenario.skill, host),
          fixturesDirectory,
          expectationClasses: scenario.expect.map(classify),
          status: 'not-run',
          expectationResults: scenario.expect.map(() => null),
          outputFile: null,
          toolTraceFile: null,
        });
      }
      await writeFile(join(hostRoot, 'cases.json'), JSON.stringify({
        host, version, baseCommit, workingTreeDirty, clientVersion: null, model: null, skillHashes: hashes, cases: prepared,
      }, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
    }
  } catch (error) {
    await rm(output, { recursive: true, force: true });
    throw error;
  }
  return { output, hosts, caseCount: cases.length, status: 'not-run' };
}

function score(value: unknown) {
  if (value === 'pass' || value === 'fail' || value === 'not-testable') return value;
  if (value === null) return 'not-run';
  throw new Error('Expected pass, fail, not-testable or null for each expectation');
}

export async function recordEvaluations(input: string, output?: string) {
  const run: unknown = JSON.parse(await readFile(input, 'utf8'));
  if (!isObject(run) || !isHost(run.host) || typeof run.version !== 'string'
    || typeof run.baseCommit !== 'string' || !/^[a-f0-9]{40}$/.test(run.baseCommit)
    || typeof run.workingTreeDirty !== 'boolean' || typeof run.clientVersion !== 'string' || !run.clientVersion.trim()
    || typeof run.model !== 'string' || !run.model.trim() || !isObject(run.skillHashes) || !Array.isArray(run.cases)) {
    throw new Error('Expected a prepared evaluation run with a client version, model and skill hashes');
  }

  const { cases: unvalidatedCases, skillHashes: rawHashes } = run;
  const cases = validateCases(unvalidatedCases);
  const totals = {
    boundary: { pass: 0, fail: 0, 'not-testable': 0, 'not-run': 0 },
    behaviour: { pass: 0, fail: 0, 'not-testable': 0, 'not-run': 0 },
    quality: { pass: 0, fail: 0, 'not-testable': 0, 'not-run': 0 },
  };
  const skillHashes: Record<string, string> = {};
  const scored = cases.map((scenario, index) => {
    const hash = rawHashes[scenario.skill];
    if (typeof hash !== 'string' || !/^[a-f0-9]{64}$/.test(hash)) {
      throw new Error('Missing or invalid skill hash for ' + scenario.skill);
    }
    skillHashes[scenario.skill] = hash;
    const results: unknown = unvalidatedCases[index].expectationResults;
    if (!Array.isArray(results) || results.length !== scenario.expect.length) {
      throw new Error('Expected one result for each expectation in ' + scenario.id);
    }
    const expectations = scenario.expect.map((expectation, index) => {
      const group = classify(expectation);
      const result = score(results[index]);
      totals[group][result]++;
      return { class: group, result };
    });
    const states = expectations.map(item => item.result);
    const status = states.includes('fail') ? 'fail'
      : states.every(state => state === 'pass') ? 'pass'
      : states.every(state => state === 'not-run') ? 'not-run'
      : states.includes('not-run') ? 'partial' : 'not-testable';
    return { id: scenario.id, skill: scenario.skill, status, expectations };
  });
  if (!expectationClasses.some(group => totals[group].pass + totals[group].fail + totals[group]['not-testable'] > 0)) {
    throw new Error('No scored expectations in the run');
  }

  if (output === undefined) {
    const temp = await realpath(tmpdir());
    const fromRepo = relative(await realpath(repoRoot), temp);
    if (!isAbsolute(fromRepo) && fromRepo !== '..' && !fromRepo.startsWith('../')) {
      throw new Error('Temporary directory is inside the repository; choose an external --out path');
    }
    output = join(temp, 'skilldock-eval-summary-' + randomUUID() + '.json');
  }
  output = resolve(output);
  const summary = JSON.stringify({
    schema: 1,
    recordedAt: new Date().toISOString(),
    host: run.host, version: run.version, baseCommit: run.baseCommit,
    workingTreeDirty: run.workingTreeDirty, clientVersion: run.clientVersion, model: run.model,
    skillHashes, totals, cases: scored,
  }, null, 2) + '\n';
  const temporary = output + '.' + randomUUID() + '.tmp';
  try {
    await writeFile(temporary, summary, { flag: 'wx', mode: 0o600 });
    await link(temporary, output);
  } finally {
    await rm(temporary, { force: true });
  }
  return { output, caseCount: scored.length, totals };
}

if (await isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  const [command, input, flag, output] = args;
  if (command === '--out' && input && args.length === 2) {
    console.log(JSON.stringify(await prepareEvals(input), null, 2));
  } else if (command === 'record' && input && (args.length === 2 || (args.length === 4 && flag === '--out' && output))) {
    console.log(JSON.stringify(await recordEvaluations(input, output), null, 2));
  } else {
    throw new Error('Use --out <new-directory> or record <scored-run.json> [--out <new-summary.json>]');
  }
}
