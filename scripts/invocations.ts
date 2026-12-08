import type { Host } from '../runtime/paths.ts';

const pluginOwners: Readonly<Record<string, string>> = {
  'skilldock-english': 'skilldock-english',
  'skilldock-update': 'skilldock-updates',
};

export function invocation(name: string, host: Host, installation: 'standalone' | 'plugin' = 'standalone') {
  if (host === 'codex') return '$' + name;
  if (installation === 'standalone') return '/' + name;
  const plugin = pluginOwners[name];
  if (!plugin) throw new Error('No SkillDock plugin provides ' + name);
  return '/' + plugin + ':' + name;
}

export function invocationExamples(name: string, request: string) {
  const examples = [
    ['Codex', invocation(name, 'codex')],
    ['Claude Code' + (pluginOwners[name] ? ' (standalone)' : ''), invocation(name, 'claude')],
  ];
  if (pluginOwners[name]) examples.push(['Claude Code (plugin)', invocation(name, 'claude', 'plugin')]);
  return examples.map(([label, command]) => [
    '**' + label + '**', '', '```text', command + ' ' + request, '```',
  ].join('\n')).join('\n\n');
}
