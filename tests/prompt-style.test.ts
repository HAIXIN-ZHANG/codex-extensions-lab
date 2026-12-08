import assert from 'node:assert/strict';
import test from 'node:test';
import { invocation, invocationExamples } from '../scripts/invocations.ts';
import { inspectPrompt, promptRegressions } from '../scripts/prompt-style.ts';

const valid = [
  '---', 'name: skilldock-test', 'description: Use to test formatting.', '---',
  '# Test', '', 'Use provided material only.', '', '## Always', '', 'Keep data private.',
  '', '## Modes', '', 'Review supplied text.', '', '## Settings', '', 'No settings.',
  '', '## References', '', 'No references.', '',
].join('\n');

test('host examples preserve the request and route plugin commands through their namespace', () => {
  assert.equal(invocation('skilldock-learning', 'codex'), '$skilldock-learning');
  assert.equal(invocation('skilldock-learning', 'claude'), '/skilldock-learning');
  assert.equal(invocation('skilldock-update', 'claude', 'plugin'), '/skilldock-updates:skilldock-update');
  assert.throws(() => invocation('skilldock-learning', 'claude', 'plugin'), /No SkillDock plugin/);
  const examples = invocationExamples('skilldock-english', 'Help me rehearse.\nAsk me one question.');
  assert.ok(examples.includes('/skilldock-english:skilldock-english Help me rehearse.\nAsk me one question.'));
  assert.equal(examples.match(/Ask me one question\./g)?.length, 3);
});

test('style checks group wrapped prose and ignore headings or historical phrasing in fenced examples', () => {
  assert.deepEqual(promptRegressions(inspectPrompt(valid)), []);
  const overlong = '\n' + ('文'.repeat(210) + '\n').repeat(2);
  const report = inspectPrompt(valid.replace('## Modes', '~~~md\n## Modes\nRules supersede older instructions.\n~~~') + overlong);
  assert.ok(report.missingSections.includes('Modes'));
  assert.equal(report.longParagraphs, 1);
  assert.equal(report.longestParagraph, 421);
  assert.deepEqual(report.historyPhrases, []);
});

test('existing style exceptions do not allow more debt or a new historical phrase', () => {
  const stale = valid.replace('## Modes', '## Workflow') + '\nRules supersede older profile instructions.\n';
  const baseline = inspectPrompt(stale);
  assert.deepEqual(promptRegressions(baseline, baseline), []);
  const bad = stale.replace('## Settings', '## Preferences') + '\nRules replace old defaults.\nRules override previous instructions.\n' + '文'.repeat(3000);
  const errors = promptRegressions(inspectPrompt(bad), baseline);
  assert.ok(errors.includes('missing Settings'));
  assert.ok(errors.some(error => error.startsWith('bytes ')));
  assert.ok(errors.some(error => error.startsWith('longParagraphs ')));
  assert.ok(errors.includes('patch-history phrasing "override previous instructions"'));
});

test('Help includes a host-specific copyable request for each catalogued skill', async () => {
  const { readFile } = await import('node:fs/promises');
  const { skills } = await import('../scripts/catalog.ts');
  const help = await readFile(new URL('../skills/skilldock-help/SKILL.md', import.meta.url), 'utf8');
  const generated = help.match(/<!-- skilldock:host-invocation -->([\s\S]*?)<!-- \/skilldock:host-invocation -->/)?.[1];
  if (generated === undefined) assert.fail('Help is missing the managed host-invocation fragment');
  const rows: string[] = generated.split('\n');
  for (const skill of skills) {
    const row = rows.find(line => line.startsWith('| `' + skill.name + '` |'));
    if (row === undefined) assert.fail('Missing Help entry for ' + skill.name);
    const cells: string[] = row.split('|').map(cell => cell.trim());
    const codex = cells[3];
    const claude = cells[4];
    const plugin = cells[5];
    assert.equal(codex.startsWith('`' + invocation(skill.name, 'codex') + ' '), true, skill.name);
    assert.equal(claude.startsWith('`' + invocation(skill.name, 'claude') + ' '), true, skill.name);
    if (skill.name === 'skilldock-english' || skill.name === 'skilldock-update') {
      assert.equal(plugin.startsWith('`' + invocation(skill.name, 'claude', 'plugin') + ' '), true, skill.name);
    } else {
      assert.equal(plugin, '', skill.name);
    }
  }
});

test('portability checks reject named host tools and invocations outside managed examples', async () => {
  const { checkPromptPortability } = await import('../scripts/prompt-portability.ts');
  for (const text of [
    'Use apply_patch for changes.', 'Call update_plan now.', 'Send it to TodoWrite.',
    'Run Bash.', 'Use Read to inspect.', 'Invoke the Edit tool.', 'Call the Write tool.',
    'Use `Agent`.', 'Call Task.', 'Use the `shell` tool.',
  ]) {
    assert.throws(() => checkPromptPortability(text, 'references/example.md'), /references\/example.md:1: Host-specific tool/);
  }
  const commands = '$skilldock-learning Show study options. /skilldock-help. /skilldock-updates:skilldock-update Diagnose.';
  for (const command of ['$skilldock-learning', '/skilldock-help', '/skilldock-updates:skilldock-update']) {
    assert.throws(() => checkPromptPortability('Example\n`' + command + '`', 'SKILL.md', true), /SKILL.md:2: Host invocation/);
  }
  const generated = '<!-- skilldock:host-invocation -->\n' + commands + '\n<!-- /skilldock:host-invocation -->';
  assert.doesNotThrow(() => checkPromptPortability(generated, 'SKILL.md', true));
  assert.throws(() => checkPromptPortability(generated, 'references/example.md'), /Host invocation outside the managed fragment/);
  assert.throws(() => checkPromptPortability(generated.replace(commands, 'Use `Read`.'), 'SKILL.md', true), /Host-specific tool/);
  assert.doesNotThrow(() => checkPromptPortability('Read the file. Task: write a note. `node /skilldock-english/scripts/learning.ts`', 'SKILL.md'));
});

test('portability checking includes nested skill references', async (t) => {
  const { mkdtemp, mkdir, rm, writeFile } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { checkSkillPortability } = await import('../scripts/prompt-portability.ts');
  const root = await mkdtemp(join(tmpdir(), 'skilldock-prompt-portability-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'SKILL.md'), 'Read the selected material.');
  const nested = join(root, 'references', 'nested');
  await mkdir(nested, { recursive: true });
  await writeFile(join(nested, 'workflow.md'), 'Inspect the files.\nCall the `Agent` tool.');
  await assert.rejects(checkSkillPortability(root), /workflow.md:2: Host-specific tool/);
});
