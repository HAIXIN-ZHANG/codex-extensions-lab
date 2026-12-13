import type { Host } from './_shared/paths.ts';
export function hookOutput(host: Host, result: any) {
  const entries = result.noticeEntries ?? result.entries;
  const installed = entries.filter((entry: any) => ['update', 'plugin-review'].includes(entry.status));
  const mismatches = entries.filter((entry: any) => entry.status === 'plugin-mismatch');
  const changes = (installed[0]?.name ?? '') + (installed.length > 1 ? ` (+${installed.length - 1} more)` : '');
  const invocation = host === 'claude' ? 'skilldock-update (installed namespace)' : '$skilldock-update';
  const summary = [];
  if (installed.length) summary.push('updates: ' + changes);
  if (mismatches.length) {
    const names = mismatches.map((entry: any) => entry.plugin ?? entry.name);
    const target = (names.length === 1 ? names[0] : '<plugin>') + '@codex-extensions-lab';
    const command = host === 'codex' ? 'checkout on main, codex plugin add ' : 'claude plugin update ';
    summary.push('plugin-mismatch (same version, different content): ' + names.join(', ') +
      '. After approval: ' + command + target);
  }
  return { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: `SkillDock ${result.version} for ${host}: ${summary.join('. ')}. At a safe pause use ${invocation} to review once. Consent is required. Preserve the task. Commit: ${result.commit}.` } };
}
