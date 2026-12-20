import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { helpEntries, repoRoot, skills } from './catalog.ts';
import { taskIndex } from './help-index.ts';
import { invocation, invocationExamples } from './invocations.ts';

const menuSkills = new Set(['english', 'job-search', 'learning', 'property-search']);
const productSkills = new Set(['product-discovery', 'ux-brief', 'tech-design']);
const dataRootSkills = new Set([
  'english', 'job-search', 'polish', 'pr-comms', 'product-discovery', 'property-search',
  'tech-design', 'ux-brief', 'work-messages',
]);

const exampleBlock = /<!-- skilldock:example -->\n\*\*Codex\*\*\n\n```text\n\$(skilldock-[a-z-]+) ([\s\S]*?)\n```\n[\s\S]*?<!-- \/skilldock:example -->/g;
const marker = (name: string) => new RegExp(
  '<!-- skilldock:' + name + ' -->[\\s\\S]*?<!-- /skilldock:' + name + ' -->', 'g',
);

export async function syncPromptFragments(check: boolean) {
  const fragments = new Map<string, string>();
  for (const name of ['help', 'host-invocation', 'menu-selection', 'data-root', 'hub-git', 'study-hub', 'product-handoff']) {
    fragments.set(name, (await readFile(join(repoRoot, 'runtime/fragments', name + '.md'), 'utf8')).trimEnd());
  }
  const catalogue = [
    '| Skill | Use it for | Codex | Claude Code | Claude Code plugin |',
    '| --- | --- | --- | --- | --- |',
    ...helpEntries.map(({ name, purpose, example, plugin }) => {
      const command = (host: 'codex' | 'claude', installation: 'standalone' | 'plugin' = 'standalone') =>
        '`' + invocation(name, host, installation) + ' ' + example + '`';
      return ['', '`' + name + '`', purpose, command('codex'), command('claude'),
        plugin ? command('claude', 'plugin') : '', ''].join(' | ').trim();
    }),
  ].join('\n');
  async function apply(file: string, actual: string, expected: string) {
    if (actual === expected) return;
    if (check) throw new Error('Stale prompt content: ' + file + '. Run node scripts/sync-runtime.ts.');
    await writeFile(file, expected);
  }

  const helpDir = join(repoRoot, 'skills/skilldock-help/references');
  const index = join(helpDir, 'tasks.md');
  if (!check) await mkdir(helpDir, { recursive: true });
  const current = await readFile(index, 'utf8').catch((error: NodeJS.ErrnoException) => {
    if (!check && error.code === 'ENOENT') return '';
    throw error;
  });
  await apply(index, current, await taskIndex());

  for (const skill of skills) {
    const short = skill.name.slice('skilldock-'.length);
    const file = join(skill.path, 'SKILL.md');
    const actual = await readFile(file, 'utf8');
    let expected = actual;
    const required = ['host-invocation'];
    if (short !== 'help') required.push('help');
    if (menuSkills.has(short) || short === 'meeting') required.push('menu-selection');
    if (dataRootSkills.has(short)) required.push('data-root');
    if (productSkills.has(short)) required.push('product-handoff');

    for (const name of required) {
      const pattern = marker(name);
      if ([...actual.matchAll(pattern)].length !== 1) {
        throw new Error(`Expected one ${name} fragment in ${file}`);
      }
      const fragment = fragments.get(name);
      const body = short === 'help' && name === 'host-invocation' ? fragment + '\n\n' + catalogue : fragment;
      const value = name === 'host-invocation' || name === 'product-handoff' ? '\n\n' + body + '\n\n'
        : name === 'help' ? '\n' + body + '\n' : body;
      expected = expected.replace(pattern, () => '<!-- skilldock:' + name + ' -->' + value + '<!-- /skilldock:' + name + ' -->');
    }
    await apply(file, actual, expected);
    if (short === 'english' || short === 'learning') {
      const reference = join(skill.path, 'references/study-hub.md');
      const current = await readFile(reference, 'utf8').catch((error: NodeJS.ErrnoException) => {
        if (!check && error.code === 'ENOENT') return '';
        throw error;
      });
      await apply(reference, current,
        '<!-- Generated from runtime/fragments/study-hub.md by scripts/sync-runtime.ts. -->\n\n' + fragments.get('study-hub') + '\n');
    }
    if (menuSkills.has(short)) {
      const reference = join(skill.path, 'references/hub-git.md');
      await apply(reference, await readFile(reference, 'utf8'),
        '<!-- Generated from runtime/fragments/hub-git.md by scripts/sync-runtime.ts. -->\n\n' + fragments.get('hub-git') + '\n');
    }
  }

  for (const path of ['README.md', 'docs/examples/prompts.md']) {
    const file = join(repoRoot, path);
    const actual = await readFile(file, 'utf8');
    const examples = [...actual.matchAll(exampleBlock)];
    const required = path === 'README.md' ? ['skilldock-learning'] : skills.map(skill => skill.name);
    const names = examples.map(example => example[1]);
    if (names.length !== required.length || required.some(name => !names.includes(name))) {
      throw new Error('Missing or duplicate host examples in ' + path);
    }
    const expected = actual.replace(exampleBlock, (_match, name, request) =>
      '<!-- skilldock:example -->\n' + invocationExamples(name, request) + '\n<!-- /skilldock:example -->');
    await apply(file, actual, expected);
  }
}
