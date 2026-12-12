import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { repoRoot } from './catalog.ts';
import { syncPromptFragments } from './prompt-fragments.ts';
const writing = ['polish', 'pr-comms', 'work-messages'].map(name => 'skills/skilldock-' + name + '/scripts');
export const runtimeCopies = [
  ...writing.map(dir => dir + '/_shared/paths.ts'),
  'skills/skilldock-learning/scripts/_shared/paths.ts',
  'skills/skilldock-job-search/scripts/_shared/paths.ts',
  'skills/skilldock-property-search/scripts/_shared/paths.ts',
  'plugins/skilldock-english/skills/skilldock-english/scripts/_shared/paths.ts', 'plugins/skilldock-updates/skills/skilldock-update/scripts/_shared/paths.ts'];
const content = '// Generated from runtime/paths.ts by scripts/sync-runtime.ts. Do not edit.\n' + await readFile(join(repoRoot,'runtime/paths.ts'),'utf8');
for(const path of runtimeCopies) {
  const file=join(repoRoot,path);
  if(process.argv.includes('--check')) { if(await readFile(file,'utf8')!==content)throw new Error('Stale bundled runtime: '+path); }
  else {await mkdir(join(file,'..'),{recursive:true});await writeFile(file,content);}
}
const links = '// Generated from scripts/message-links.ts by scripts/sync-runtime.ts. Do not edit.\n' +
  (await readFile(join(repoRoot, 'scripts/message-links.ts'), 'utf8')).replace('../runtime/paths.ts', './_shared/paths.ts');
for (const dir of writing) {
  const file = join(repoRoot, dir, 'message-links.ts');
  if (process.argv.includes('--check')) {
    if (await readFile(file, 'utf8') !== links) throw new Error('Stale writing helper: ' + dir);
  } else await writeFile(file, links);
}
for (const helper of ['hub-sync', 'study-drafts']) {
  const source = 'runtime/' + helper + '.ts';
  const hubSource = await readFile(join(repoRoot, source), 'utf8');
  for (const folder of [
    'skills/skilldock-learning', 'skills/skilldock-job-search', 'skills/skilldock-property-search',
    'plugins/skilldock-english/skills/skilldock-english',
  ]) {
    if (helper === 'study-drafts' && !/skilldock-(learning|english)$/.test(folder)) continue;
    const file = join(repoRoot, folder, 'scripts', helper + '.ts');
    const value = '// Generated from ' + source + ' by scripts/sync-runtime.ts. Do not edit.\n' +
      hubSource.replace("from './paths.ts'", "from './_shared/paths.ts'");
    if (process.argv.includes('--check')) {
      if (await readFile(file, 'utf8') !== value) throw new Error('Stale bundled Hub verifier: ' + folder);
    } else {
      await mkdir(join(file, '..'), { recursive: true });
      await writeFile(file, value);
    }
  }
}
console.log('Bundled runtime: '+(process.argv.includes('--check')?'verified':'generated'));
// Client manifests are generated metadata, not independently edited skill sources.
for(const name of ['skilldock-english','skilldock-updates']) {
  const license = join(repoRoot, 'plugins', name, 'LICENSE');
  const terms = await readFile(join(repoRoot, 'LICENSE'), 'utf8');
  if (process.argv.includes('--check')) {
    if (await readFile(license, 'utf8') !== terms) throw new Error('Stale plugin license: ' + name);
  } else await writeFile(license, terms);
  const source=JSON.parse(await readFile(join(repoRoot,'plugins',name,'plugin.json'),'utf8'));
  const native: Record<string,unknown>={name:source.name,version:source.version,description:source.description,author:source.author};
  if(name==='skilldock-updates')native.hooks='./hooks/claude.json';
  const file=join(repoRoot,'plugins',name,'.claude-plugin/plugin.json');
  const value=JSON.stringify(native,null,2)+'\n';
  if(process.argv.includes('--check')) {if(await readFile(file,'utf8')!==value)throw new Error('Stale Claude metadata: '+name);}
  else {await mkdir(join(file,'..'),{recursive:true});await writeFile(file,value);}
}
const codexMarket=JSON.parse(await readFile(join(repoRoot,'.agents/plugins/marketplace.json'),'utf8'));
const suite=JSON.parse(await readFile(join(repoRoot,'package.json'),'utf8'));
const claudeMarket={name:codexMarket.name,owner:{name:suite.author || 'SkillDock maintainers'},plugins:await Promise.all(codexMarket.plugins.map(async(entry:any)=>({name:entry.name,source:entry.source.path,description:JSON.parse(await readFile(join(repoRoot,entry.source.path,'plugin.json'),'utf8')).description}))),metadata:{description:'Shared local workflows for Codex and Claude Code',version:suite.version}};
const marketFile=join(repoRoot,'.claude-plugin/marketplace.json'),marketContent=JSON.stringify(claudeMarket,null,2)+'\n';
if(process.argv.includes('--check')) {if(await readFile(marketFile,'utf8')!==marketContent)throw new Error('Stale generated Claude marketplace');}
else {await mkdir(join(marketFile,'..'),{recursive:true});await writeFile(marketFile,marketContent);}
await syncPromptFragments(process.argv.includes('--check'));
