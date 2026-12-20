import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { renderTaskIndex, taskIndex } from '../scripts/help-index.ts';
import { helpEntries } from '../scripts/catalog.ts';

const tasks = await readFile(new URL('../integrations/tasks.txt', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../integrations/manifest.json', import.meta.url), 'utf8'));

test('Help ships one bilingual task per skill under its actual publisher', async () => {
  const index = await taskIndex();
  const entries = Array.from(index.matchAll(/^\| `([\w-]+)` \| ([^|]+) \| ([^|]+) \|/gm));
  assert.equal(entries.length, 132 + helpEntries.length);
  const byName = new Map(entries.map(([,name,task,source]) => [name, {task,source}]));
  assert.equal(byName.size, entries.length);
  for (const pkg of manifest.packages) {
    for (const { name } of pkg.skills) assert.equal(byName.get(name)?.source, pkg.repository);
  }
  for (const { name } of helpEntries) assert.equal(byName.get(name)?.source, 'SkillDock');
  assert.match(byName.get('summarize-meeting')!.task, /minutes.*会议纪要/);
  assert.match(byName.get('skilldock-meeting')!.task, /会前准备、对照复盘/);
  assert.match(index, /ui-ux-pro-max.*Python 3/);
  assert.match(index, /live-polls.*External service/);
  const prompt = await readFile(new URL('../skills/skilldock-help/SKILL.md', import.meta.url), 'utf8');
  const categories = Array.from(index.matchAll(/^## (\d\d .+)$/gm));
  assert.equal(categories.length, 9);
  for (const [, title] of categories) assert.ok(prompt.includes(title), title);
});

test('index generation rejects renamed, duplicate, malformed and omitted mappings', () => {
  assert.throws(() => renderTaskIndex(tasks.replace('summarize-meeting', 'made-up'), manifest), /Invalid Help entry/);
  assert.throws(() => renderTaskIndex(tasks.replace('summarize-meeting', 'skilldock-meeting'), manifest), /Invalid Help entry/);
  assert.throws(() => renderTaskIndex(tasks.replace(/^retro .+$/m, 'retro | English'), manifest), /Invalid Help entry/);
  assert.throws(() => renderTaskIndex(tasks.replace(/^retro .+\n/m, ''), manifest), /Missing Help entry: retro/);
  assert.throws(() => renderTaskIndex(tasks.replace('## 03', '## 04'), manifest), /Invalid Help category/);
});

test('a third party cannot shadow a SkillDock command', () => {
  const other = structuredClone(manifest);
  other.packages[0].skills[0].name = 'skilldock-meeting';
  assert.throws(() => renderTaskIndex(tasks, other), /Ambiguous Help identity/);
});

test('Meeting continuation targets resolve to real native or selected workflows', async () => {
  const text = await readFile(new URL('../skills/skilldock-meeting/SKILL.md', import.meta.url), 'utf8');
  const targets = [...text.matchAll(/^\| [^|]+ \| (skilldock-[a-z-]+) \|/gm)].map(match => match[1]);
  assert.equal(targets.length, 6);
  const index = await taskIndex();
  for (const skill of [...targets, 'skilldock-agent-handoff', 'summarize-meeting']) {
    assert.ok(text.includes(skill) && index.includes('`' + skill + '`'), skill);
  }
});

test('disclosure follows the pinned instructions even for conditional saves or research', async () => {
  const lines = (await taskIndex()).split('\n');
  const constraint = (name: string) => lines.find(line => line.startsWith('| `' + name + '` |'))?.split('|')[4] ?? '';
  for (const name of ['summarize-meeting', 'create-prd', 'retro', 'summarize-interview', 'pre-mortem',
    'outcome-roadmap', 'brainstorm-okrs', 'customer-journey-map', 'release-notes', 'sprint-plan',
    'ab-test-analysis', 'stakeholder-map', 'interview-script', 'metrics-dashboard', 'writing-plans']) {
    assert.match(constraint(name), /Saves a file/, name);
  }
  for (const name of ['summarize-meeting', 'create-prd', 'pre-mortem', 'outcome-roadmap', 'brainstorm-okrs',
    'customer-journey-map', 'release-notes', 'market-sizing', 'competitor-analysis', 'competitive-battlecard',
    'pricing-strategy', 'brainstorm-ideas-new', 'brainstorm-ideas-existing', 'content-strategy', 'design-taste-frontend']) {
    assert.match(constraint(name), /Uses web search/, name);
  }
  assert.match(constraint('brainstorm-okrs'), /substantial/);
  assert.match(constraint('summarize-meeting'), /missing context/);
  assert.match(constraint('seo-audit'), /fetch the user's site via web_fetch or curl/);
  for (const name of ['survey-design', 'gtm-strategy']) assert.match(constraint(name), /external service AskOne/);
});

test('Claude built-in names need a specific collision warning, not an arbitrary constraint', () => {
  const original = tasks.split('\n').find(line => line.startsWith('code-review |'))!;
  const [name, label, note] = original.split(' | ');
  assert.equal(note, 'Claude Code: collides with built-in /code-review; use the command the client exposes');
  for (const candidate of [name, 'review', 'init', 'security-review']) {
    const selection = structuredClone(manifest);
    const pkg = selection.packages.find((entry: { id: string }) => entry.id === 'product-engineering');
    pkg.skills.find((skill: { name: string }) => skill.name === name).name = candidate;
    const entry = candidate + ' | ' + label;
    for (const suffix of ['', ' | Saves a file', ' | Claude Code: collides with built-in /other']) {
      assert.throws(() => renderTaskIndex(tasks.replace(original, entry + suffix), selection), /collision notice/);
    }
    const warned = entry + ' | ' + note.replace('/code-review', '/' + candidate);
    assert.doesNotThrow(() => renderTaskIndex(tasks.replace(original, warned), selection));
  }
});
