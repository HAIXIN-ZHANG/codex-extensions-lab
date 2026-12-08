import type { Host } from './_shared/paths.ts';
export function hookOutput(host: Host, result: any) {
  const entries = result.noticeEntries ?? result.entries;
  const installed = entries.filter((entry: any) => ['update', 'plugin-review'].includes(entry.status));
  const changes = (installed[0]?.name ?? '') + (installed.length > 1 ? ` (+${installed.length - 1} more)` : '');
  const invocation = host === 'claude' ? 'skilldock-update (installed namespace)' : '$skilldock-update';
  return { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: `SkillDock ${result.version} for ${host}: updates: ${changes}. At a safe pause use ${invocation} to review and offer. Consent is required; avoid repeat offers and preserve the task. Commit: ${result.commit}.` } };
}
