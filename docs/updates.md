# SkillDock update notices

SkillDock checks the same published release from Codex and Claude Code. The thirteen task skills remain independently installable. A standalone `skilldock-update` supports explicit checks; the plugin contains the same canonical update skill plus a session-start hook. Choose one installation per skill and client. Full installs skip standalone English and Update when their respective plugins are enabled with at least one valid cached copy.

## Set up automatic checks once per client

Enable the SkillDock Updates plugin in each Codex or Claude Code installation using [cross-agent setup](cross-agent.md). Review the session hook in each client. Start a new session, then run `npm run doctor` from the checkout. Check the selected client under `clients`.

- `updatePluginConfigured` indicates an enabled plugin setting.
- `lastHookInvocation` records the latest completed hook command for that client and skill directory. It contains a UTC timestamp, result status and whether the command prepared a notice. A null value means no recorded invocation. A manual check cannot populate it. A simulated hook can, so compare the timestamp against a real session start.
- `ok` can use a cached release. `unavailable` means the release check failed. For `busy` or `error`, retry at the next session and inspect the explicit check if it persists.

Each computer checks independently. A release needs no new prompt to trigger detection on a configured client. There is no polling while the client is closed, and installation still requires approval. The updater never syncs private Hubs.

## What runs

The hook runs Node.js 24 code at session startup, resume or clear. It reads the installed skill receipts and checks the fixed public repository `HAIXIN-ZHANG/codex-extensions-lab`. A check resolves `main` to an immutable commit and reads `updates/manifest.json` from that commit. Successful remote checks are cached for 24 hours. Failed requests are cached for ten minutes, with a safe failure category (network, timeout, HTTP status or invalid release data), before another session/check may retry. Legacy failure caches without a reason receive explicit retry guidance. Failed attempts preserve the prior per-session notification history for later recovery. Two HTTP requests have separate 2.5-second timeouts; hook definitions request an eight-second timeout, while actual async enforcement is host-specific and needs runtime verification. Checks use no model API, paid service, background daemon or schedule.

The release manifest contains a suite version and content hashes for each skill, plus the updater plugin hash. Only installed skills with a known baseline, unchanged local files and a newer published version are eligible. Same-hash skills, README-only commits and public learning records do not produce skill update notices. Automatic notices cover installed updates and same-version plugin mismatches. An explicit inventory can report absent standalone skills as `available`. Check plugin-provided copies before acting on a separately requested addition. A local edit, unknown baseline or non-newer release is reported separately by an explicit check. Hook errors remain quiet; they do not establish that the installation is current.

When two hosts start together, the second hook waits up to 5.5 seconds for the shared cache and then checks its own installation. A subsequent check can recover an empty legacy lock or a dead process lock after 30 seconds. A live or unknown owner blocks recovery. Recovery never removes arbitrary files.

A session ID from the hook input deduplicates notices for a release; the cache retains the most recent 100 notified session IDs. The assistant also avoids repeating an offer already shown or declined in the current chat. Missing session IDs produce no hook notice. A force check bypasses the network cache but not installation protections. Explicit results include the destination, check timestamps and safe failure reason. `doctor --host codex|claude` is an offline, read-only diagnostic for the runtime, receipts, cache and package hook definition. It groups information and issues needing attention and leaves activation unverified. Snooze settings and indefinite notification history are not implemented.

## Local installation

Install the thirteen task skills and Help and register their exact current contents using the source installer. An unchanged skill gets a baseline receipt without changing its folder. Before adopting an existing installation, inspect differences; do not bless unexplained local edits as a managed baseline.

```sh
node scripts/install-skills.ts skilldock-help skilldock-meeting skilldock-polish skilldock-pr-comms skilldock-work-messages skilldock-prompt-rewrite skilldock-agent-handoff skilldock-learning skilldock-job-search skilldock-property-search skilldock-product-discovery skilldock-ux-brief skilldock-tech-design skilldock-english --target codex --update --dry-run
# After reviewing the preview, repeat without --dry-run.
codex plugin marketplace add /absolute/path/to/codex-extensions-lab
codex plugin add skilldock-updates@codex-extensions-lab
```

If the marketplace is already registered, use that existing source instead of registering it twice. The plugin contains `skilldock-update`; do not also copy that skill into another discovery directory. If only on-demand checks are wanted, install `skilldock-update` with the source installer and omit the plugin.

For v0.2.0 host selection, separate destination configuration, artifact hashes and plugin setup, follow [cross-agent setup](cross-agent.md). The source Codex hook is now explicitly declared at `hooks/codex.json`; Claude declares `hooks/claude.json`. Do not add a default hook file that would merge and trigger a second check.

The plugin's hook must be reviewed and trusted in the host. In Codex desktop, inspect Settings → Hooks and verify that SkillDock runs only `node "${PLUGIN_ROOT}/skills/skilldock-update/scripts/updates.ts" hook --host codex` at `SessionStart`. Trust is a user action; this repository never edits trust records. Installation is not execution proof. Notices are context supplied to the assistant for an offer during conversation, not an App update badge or OS notification. Claude Code hook installation is distinct from importing a skill ZIP into ordinary Claude Chat or Cowork; those surfaces are not certified by this hook package. Restart once if the new hook does not appear, then verify with the actual client. A plugin-cache refresh is separate from updating standalone skill folders.

Default standalone discovery is `CODEX_HOME/skills` (`~/.codex/skills`). For a custom destination, explicitly configure `CODEX_HOME/extension-data/skilldock-updates/config.json` with `{"destination":"/absolute/skills/path"}`. This file is private and is not created by installing public source. Both command and hook modes use that configuration. The plugin cannot infer every client's discovery path.

## Existing installations without receipts

An explicit check reports `unmanaged` with migration guidance when a skill folder exists without an installation receipt. This status means its installed version and local-edit history are unknown. Checks leave those folders untouched.

To migrate, first review and verify the chosen release checkout as described by the Update skill. Compare each selected installed folder against its source and retain any local customizations that you need. Preview only the selected names with `node scripts/install-skills.ts <names> --target <host> --dest <actual-destination> --update --dry-run`, then apply that command after authorizing the migration. Identical folders gain baseline receipts; differing folders are backed up before replacement. Subsequent checks can identify managed updates and local changes. This initial source-install path establishes a baseline; a failed protected update still requires resolving its cause before retrying.

## Consent and installation safety

Use `$skilldock-update` for a check. An eligible update notice names the affected skills and offers review; it does not install. Review changes at the pinned commit and apply only the approved skills from an isolated checkout. The update skill documents the exact procedure, including trusted-checker verification of the pinned commit, a fully clean checkout (including ignored files), content hashes and the installer's `--managed-only` flag.

Installation uses the existing exclusive lock. Receipts live at `<destination>.skilldock-state/receipts.json` outside discovery and record content hashes, suite version and prior receipts. `--managed-only` rechecks actual contents under the lock. It reports the specific reason for refusing an update: missing skill, missing receipt, changed files, or a newer installed version. Differing versions are backed up under `<destination>.backups`. A failure can leave some skills updated; report that state and recheck before retrying. Do not retry by removing protections. Corrupt receipts are preserved and cause an error. Old manual `--update` remains an explicit backup-and-replace operation for reviewed source installs, not the automatic update path.

The checker uses a separate `.check-lock` and atomic cache writes. A stale lock from a crashed process is not deleted automatically; inspect active processes before recovery. Private profiles, trackers, learning archives and public Markdown learning plans are never update payloads.

When a standalone skill and an enabled plugin share a name, an explicit check lists both entries with `duplicate: true`. The standalone entry comes first. The plugin entry identifies its plugin and reports `plugin-current` for a matching package hash, `plugin-review` for an older changed package, `plugin-mismatch` for the same version with different content or `plugin-unverified` for an inconclusive comparison. Multiple valid caches leave the active version unverified. An enabled plugin without a valid copy appears as `configured-missing` in inventory and offline diagnostics. It does not count as installed. A running Updates hook can check its own package directly. The hook counts each affected skill once. Review both entries before choosing which copy to keep. No copy is removed automatically.

The updater plugin itself is reported as `plugin-review` when a newer suite contains a changed plugin. This is a review request, not a managed standalone installation: refresh the reviewed plugin through the host marketplace mechanism with explicit scope and any renewed hook trust. Review plugin-cache changes separately from receipt-managed skills.

## Same-version plugin mismatches

A local Codex marketplace follows the checked-out branch of its registered directory. An unreleased branch can supply different content under the release version. Changing branches later leaves the existing cache intact. A mismatch identifies a content difference. Check the source and any local edits before deciding how to refresh.

- In Codex, confirm the registered checkout is clean and on the reviewed release on `main`. After approval run `codex plugin add <plugin>@codex-extensions-lab`.
- In Claude Code, a same-version update can leave changed cache files in place. After approval, run `claude plugin uninstall <plugin>@codex-extensions-lab` and then `claude plugin install <plugin>@codex-extensions-lab`. Hooks may need to be trusted again and the client restarted. If the only difference is a root `.in_use` directory, skip reinstalling the same build. The 0.10.1 checker excludes Claude Code’s root `.in_use` regular file or process-marker directory when comparing its installed plugin cache. A symlink in place of that marker is rejected. Nested markers in skill content, other names, Codex caches and source hashes keep the usual checks.

Replace `<plugin>` with `skilldock-english` or `skilldock-updates`. Recheck the result. Offline doctor lists `plugin-mismatch` under `needsAttention` using a valid cached release comparison. Run a fresh release check to confirm against published content. A hook can flag the mismatch once per session. Neither path refreshes a cache automatically.

## Upgrade an installed 0.6.1 copy

The old updater calls `install-skills.ts <names> --dest <dir> --update --managed-only`. The installer accepts this when the canonical directory identifies exactly one supported client. At custom or ambiguous destinations, choose the matching explicit retry command. The selected names, managed-only checks and receipt history still apply. Refresh the standalone updater or the scoped plugin through its existing review flow. A changed hook may require renewed client trust. Other computers are independent installations. A local source change or Git pull does not refresh plugin caches, and an uploaded Claude chat skill is separate from the Claude Code plugin.

For an `available` entry, first check whether a plugin already provides it. After the user requests the addition, review and verify the pinned release checkout, then preview `node scripts/install-skills.ts <selected-name> --target <host> --dry-run`. Install only that name after resolving the destination; do not use `--managed-only` for a missing skill or reinterpret that exception as permission to overwrite a managed conflict.

## Publishing a release

1. Make and validate source changes. Advance `package.json` and both portable plugin manifests together before merging changed skill artifacts into `main`. A changed artifact at the same suite version is reported as `not-newer` for installations already on that version. Run `node scripts/sync-runtime.ts` to refresh native metadata and bundled path code. Static checks require matching versions.
2. Run `node scripts/release-manifest.ts`, which hashes skill directories and the updater package, excluding unrelated documentation and public learning records by construction.
3. Run repository checks, including `node scripts/release-manifest.ts --check`, and inspect the generated manifest and actual changes.
4. Commit and push source plus the manifest only with the user's publication authorization. The checker sees published `main`, not uncommitted source or changes only on another computer. A release must not be made by changing the manifest without matching source.

A missing remote manifest, unavailable network or GitHub rate limit yields an unavailable check, not a false update or an automatic auth/setup flow. Current tests use controlled local releases; real cross-device publication-to-reminder behavior still requires a published release and trusted host hook.
