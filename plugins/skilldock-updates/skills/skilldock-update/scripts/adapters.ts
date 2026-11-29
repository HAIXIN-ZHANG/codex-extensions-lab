import type { Host } from './_shared/paths.ts';
export function hookOutput(host: Host, result: any) {
  const entries = result.noticeEntries ?? result.entries;
  const names = (statuses: string[]) => {
    const selected = entries.filter((e:any) => statuses.includes(e.status)).map((e:any)=>e.name);
    return selected.slice(0, 1).join(', ') + (selected.length > 1 ? ` (+${selected.length - 1} more)` : '');
  };
  const changes = [names(['update','plugin-review']) && `updates: ${names(['update','plugin-review'])}`, names(['available']) && `available to add: ${names(['available'])}`].filter(Boolean).join('; ');
  const invocation = host === 'claude' ? 'skilldock-update (installed namespace)' : '$skilldock-update';
  return { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: `SkillDock ${result.version} for ${host}: ${changes}. At a safe pause use ${invocation} to review and offer. Consent is required; avoid repeat offers and preserve the task. Commit: ${result.commit}.` } };
}
