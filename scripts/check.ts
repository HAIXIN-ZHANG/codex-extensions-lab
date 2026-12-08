import { readFile, readdir, lstat } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { helpEntries, skills, repoRoot } from './catalog.ts';
import { validatePlugin } from './validate-packages.ts';
import { checkThirdPartyCatalog } from './third-party-catalog.ts';
import { invocation } from './invocations.ts';
import { checkPromptStyles } from './prompt-style.ts';
import { checkSkillPortability } from './prompt-portability.ts';
import { validateCases } from './eval-cases.ts';

await checkThirdPartyCatalog();

for (const skill of skills) {
  const file = join(skill.path, 'SKILL.md');
  const content = await readFile(file, 'utf8');
  const header = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!header) throw new Error(`Missing frontmatter: ${skill.name}`);
  const name = header[1].match(/^name: (.+)$/m)?.[1];
  const description = header[1].match(/^description: (.+)$/m)?.[1];
  if (name !== skill.name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length >= 64 || !description) throw new Error(`Invalid metadata: ${skill.name}`);
  const ui = await readFile(join(skill.path, 'agents/openai.yaml'), 'utf8');
  const short = ui.match(/short_description: "(.+)"/)?.[1];
  const starter = ui.match(/^  default_prompt: "(.+)"$/m)?.[1];
  if (!short || short.length < 25 || short.length > 64 || !starter?.split(/\s+/).includes(invocation(name, 'codex'))) throw new Error(`Invalid OpenAI UI metadata: ${name}`);
  if (!name.startsWith('skilldock-') || !ui.includes('display_name: "SkillDock · ') || !header[1].includes('collection: "SkillDock"')) throw new Error(`Invalid SkillDock namespace: ${name}`);
  if (/\bTODO\b|\[INSERT/.test(content)) throw new Error(`Unfinished scaffold: ${name}`);
  await checkSkillPortability(skill.path);
  console.log(`${name}: metadata OK`);
}
await checkPromptStyles();
async function checkLinks(directory: string) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (['.git', 'node_modules', '.agents', '.private'].includes(entry.name) || entry.isSymbolicLink()) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await checkLinks(path);
    else if (entry.name.endsWith('.md')) {
      const text = await readFile(path, 'utf8');
      for (const match of text.matchAll(/\]\(([^\s)]+)\)/g)) {
        const link = match[1];
        if (/^[a-z]+:|^#|^\//i.test(link)) continue;
        const target = resolve(dirname(path), decodeURIComponent(link.split('#')[0]));
        await lstat(target).catch(() => { throw new Error(`Broken local link in ${path}: ${link}`); });
      }
    }
  }
}
await checkLinks(repoRoot);
const version = JSON.parse(await readFile(join(repoRoot, 'package.json'), 'utf8')).version;
const marketplace = JSON.parse(await readFile(join(repoRoot, '.agents/plugins/marketplace.json'), 'utf8'));
const claudeMarketplace = JSON.parse(await readFile(join(repoRoot, '.claude-plugin/marketplace.json'), 'utf8'));
const pluginNames = ['skilldock-english', 'skilldock-updates'];
if (marketplace.name !== 'codex-extensions-lab' || marketplace.plugins?.length !== pluginNames.length) {
  throw new Error('Invalid Codex marketplace identity');
}
if (claudeMarketplace.name !== marketplace.name || claudeMarketplace.metadata?.version !== version
  || claudeMarketplace.plugins?.length !== pluginNames.length) {
  throw new Error('Invalid Claude marketplace identity or version');
}
for (const name of pluginNames) {
  const source = join(repoRoot, 'plugins', name);
  const codexEntry = marketplace.plugins.find((entry: any) => entry.name === name);
  const claudeEntry = claudeMarketplace.plugins.find((entry: any) => entry.name === name);
  if (!codexEntry || resolve(repoRoot, codexEntry.source.path) !== source
    || !claudeEntry || resolve(repoRoot, claudeEntry.source) !== source) {
    throw new Error('Invalid marketplace path for ' + name);
  }
  const plugin = await validatePlugin(source);
  const expected = helpEntries.filter(entry => entry.plugin === name).map(entry => entry.name).sort();
  if (plugin.name !== name || plugin.version !== version || !/^\d+\.\d+\.\d+$/.test(plugin.version)
    || JSON.stringify(plugin.skills.sort()) !== JSON.stringify(expected)) {
    throw new Error('Invalid plugin identity, version or skills for ' + name);
  }
}
console.log('Local links, host-neutral prompts, plugin and marketplace identity: OK (not a full upstream schema validation)');
execFileSync(process.execPath, [join(repoRoot, 'scripts/sync-runtime.ts'), '--check'], { stdio: 'inherit' });
execFileSync(process.execPath, [join(repoRoot, 'scripts/release-manifest.ts'), '--check'], { stdio: 'inherit' });
const cases = validateCases(JSON.parse(await readFile(join(repoRoot, 'evals/cases.json'), 'utf8')));
for (const skill of skills) if (!cases.some(c => c.skill === skill.name)) throw new Error(`No behavioral scenario: ${skill.name}`);
console.log(`${cases.length} behavioral scenarios validated as data only; no model runs performed`);
