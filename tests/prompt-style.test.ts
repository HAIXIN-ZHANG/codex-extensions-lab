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
  for (const skill of skills) {
    assert.ok(help.includes('`' + invocation(skill.name, 'codex') + ' '), skill.name);
    assert.ok(help.includes('`' + invocation(skill.name, 'claude') + ' '), skill.name);
  }
  assert.ok(help.includes('`/skilldock-updates:skilldock-update '));
  assert.ok(help.includes('`/skilldock-english:skilldock-english '));
});
