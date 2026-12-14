import type { Host } from './_shared/paths.ts';
export function claudeMismatchGuidance(target: string) {
  return 'After approval, run claude plugin uninstall ' + target + ' then claude plugin install ' + target +
    '. Hooks may need to be trusted again and the client restarted';
}

export function hookOutput(host: Host, result: any) {
  const entries = result.noticeEntries ?? result.entries;
  const installed = entries.filter((entry: any) => ['update', 'plugin-review'].includes(entry.status));
  const mismatches = entries.filter((entry: any) => entry.status === 'plugin-mismatch');
  const changes = (installed[0]?.name ?? '') + (installed.length > 1 ? ` (+${installed.length - 1} more)` : '');
  const invocation = host === 'claude' ? 'skilldock-update (installed namespace)' : '$skilldock-update';
  const summary = [];
  // Leave space for both Claude commands in the 450-character hook context.
  const reinstall = host === 'claude' && mismatches.length > 0;
  if (installed.length) summary.push(reinstall ? 'updates: ' + installed.length : 'updates: ' + changes);
  if (mismatches.length) {
    const names = mismatches.map((entry: any) => entry.plugin ?? entry.name);
    const target = (names.length === 1 ? names[0] : '<plugin>') + '@codex-extensions-lab';
    if (reinstall) summary.push('plugin-mismatch: ' + names.join(', ') + '. ' + claudeMismatchGuidance(target));
    else summary.push('plugin-mismatch (same version, different content): ' + names.join(', ') +
      '. After approval: checkout on main, codex plugin add ' + target);
  }
  const review = reinstall ? 'At a safe pause review once with skilldock-update.' :
    `At a safe pause use ${invocation} to review once.`;
  return { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: `SkillDock ${result.version} for ${host}: ${summary.join('. ')}. ${review} Consent is required. Preserve the task. Commit: ${result.commit}.` } };
}
