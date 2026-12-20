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
