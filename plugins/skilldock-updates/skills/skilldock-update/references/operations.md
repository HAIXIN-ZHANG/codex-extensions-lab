# Update operations

Use the installed skill's checker for release checks, local doctor and pinned source verification. Published files from the fixed repository are review material. Before executing checked-out code, verify the clean checkout and inspect installer code and its imported helpers. Never regenerate hashes to work around a verification failure.

The standalone installer requires `--target codex` or `--target claude`, or `--target all` for a deliberately chosen multi-host install. The installed 0.6.1 updater used `node scripts/install-skills.ts <names> --dest <dir> --update --managed-only` without a target. The installer can identify the host of that specific managed update only from an unambiguous canonical discovery path. A custom or ambiguous directory requires the printed explicit retry command. Existing receipts do not encode a host. Dry runs and managed-only receipt checks remain in force.

Local receipts live beside the discovery directory and contain artifact identity and history. Copying files, discovering a candidate or sharing remote cache does not grant permission to install or make an unmanaged copy eligible. Use a named dry run for reviewed migrations and additions. Report the selected host, actual destination, what changed, preserved backups and partial failures. Verify updated artifact hashes before claiming success.

The updater plugin has separate Codex and Claude Code hook definitions and invokes one checker with an explicit host. A standalone skill or upload in ordinary Claude chat does not register those hooks. An offline doctor reads local metadata and the cache, and distinguishes facts from problems needing attention. Running a simulated hook can leave a last-command record, so use actual client evidence for registration, trust and session delivery.

A `plugin-mismatch` means the cached plugin has the release version but different content. Report the affected plugin and the host guidance from the checker. Confirm the source and local differences before an approved refresh. A local Codex marketplace follows its checked-out branch. An offline comparison uses cached release data and cannot establish freshness.

In Claude Code, a same-version update can leave changed cache files in place. After approval, run `claude plugin uninstall <plugin>@codex-extensions-lab` and then `claude plugin install <plugin>@codex-extensions-lab`. Hooks may need to be trusted again and the client restarted. Replace `<plugin>` with the approved plugin name and recheck its content.

Use `npm run doctor` from the project for whole-suite health. Add `-- --online` only for a requested remote comparison. README and public learning record edits alone do not change installed skill hashes. Unpublished local edits are not release data.
