import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const toolName = /\b(?:apply_patch|update_plan|TodoWrite|Bash)\b/;
// These names are also ordinary words. Treat them as tools only in explicit tool references.
const toolAlias = 'Read|Edit|Write|Agent|Task|shell';
const toolReference = new RegExp(
  '`(?:' + toolAlias + ')`|' +
  '\\b(?:' + toolAlias + ')\\s+tool\\b|' +
  '\\b(?:tool|[Uu]se|[Cc]all|[Ii]nvoke|[Rr]un)\\s+(?:the\\s+)?(?:' + toolAlias + ')\\b',
);
const invocation = /(?<![\w./:@-])(?:\$skilldock-[a-z0-9-]+|\/(?:skilldock-[a-z0-9-]+:)?skilldock-[a-z0-9-]+)(?![\w/-]|\.[\w-])/;
const managedHostFragment = /<!-- skilldock:host-invocation -->[\s\S]*?<!-- \/skilldock:host-invocation -->/g;

export function checkPromptPortability(content: string, file: string, allowManagedHostFragment = false) {
  const commands = allowManagedHostFragment
    ? content.replace(managedHostFragment, fragment => fragment.replace(/[^\r\n]/g, ' '))
    : content;
  const commandLines = commands.split(/\r?\n/);
  for (const [index, line] of content.split(/\r?\n/).entries()) {
    const tool = line.match(toolName) ?? line.match(toolReference);
    if (tool) throw new Error(`${file}:${index + 1}: Host-specific tool: ${tool[0]}`);
    const command = commandLines[index].match(invocation);
    if (command) throw new Error(`${file}:${index + 1}: Host invocation outside the managed fragment: ${command[0]}`);
  }
}

export async function checkSkillPortability(root: string) {
  const main = join(root, 'SKILL.md');
  checkPromptPortability(await readFile(main, 'utf8'), main, true);

  async function checkReferences(directory: string) {
    const entries = await readdir(directory, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });
    for (const entry of entries) {
      const file = join(directory, entry.name);
      if (entry.isDirectory()) await checkReferences(file);
      else if (entry.isFile() && entry.name.endsWith('.md')) {
        checkPromptPortability(await readFile(file, 'utf8'), file);
      }
    }
  }
  await checkReferences(join(root, 'references'));
}
