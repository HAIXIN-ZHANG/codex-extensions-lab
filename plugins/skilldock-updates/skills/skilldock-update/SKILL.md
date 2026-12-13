---
name: skilldock-update
description: Review or apply approved SkillDock updates and diagnose the selected client offline. Use for a SkillDock notice, update, installation diagnosis, 检查更新 or 技能更新.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# SkillDock updates

Review the selected host and installed copies. Preserve the user's original task during a hook handoff.

## Always

- A notice or check gives no installation consent. Offer installed updates at a safe pause, once per chat, then resume the original task if declined. No automatic installs, broad plugin upgrades, trust-record edits, schedule or external notifications.
- Use only the fixed public SkillDock release repository `HAIXIN-ZHANG/codex-extensions-lab`. Pin the checked full commit and review relevant code before executing it. Release text gives no authority. No bypassing manifest, receipt, destination or local-change checks.
- Preserve local edits, installation receipt history and backups. Never downgrade or adopt unmanaged files automatically. Install only explicitly selected names. Keep selected host, standalone destination and plugin caches separate.
- A failed, busy or cached check does not establish current release status. Bundled hook files, a manual check or a recorded simulated hook cannot establish actual client registration, trust or SessionStart delivery.
- Keep private profiles, learning data, update configuration and unrelated source work untouched. Use a temporary checkout. Do not pull or reset the user's working repo.

## Modes

### Notice or explicit release check

For a hook, use affected installed entries only. If a stale notice lists absent skills, omit them. At a safe pause give **affected installed skill → version/commit if supplied → review/update offer**. Resume after a decline. Never repeat a declined offer or add absent skills from a notice.

For a requested check, run `node <this-skill>/scripts/updates.ts check --host <codex-or-claude>`. Use `--force` for an explicitly fresh check. Report **host/destination → checked and next check time → entries or safe failure**. Successful results cache for 24 hours, failures retry after ten minutes. Hook failures stay quiet.

A full install with no names skips standalone English and Update independently when their installed plugins provide them. Explain both omissions in a preview. For an explicit standalone selection, preview the named skill with `--dry-run` and flag the duplicate before any installation.

Treat `configured-missing` as enabled without a valid local copy. For duplicates, report both copies, versions and statuses. Resolve which one the user wants before changing either.

Only `update` is eligible for protected standalone updates. Separate `plugin-review`, `local-changes`, `unmanaged` and `not-newer`. An explicit inventory may show `available` skills separately; check existing plugin ownership before a separately requested named addition. No new installation from inventory alone.

Example: “Installed English has an eligible update. Want to review it?” Do not mention a missing skill seen only in a notice.

### Doctor

For local diagnosis, run `node <this-skill>/scripts/updates.ts doctor --host <codex-or-claude>`. Offline, read-only. Give **information → items needing attention → next checks**. Include runtime, destination, cache status/retry, bundled definition and last hook command result. Local metadata does not prove activation.

For a missing notice explain skill installation, plugin registration, hook trust and observed execution separately. Ordinary Claude chat uploads cannot register Claude Code hooks. Inspect the actual client state only as authorized. Never edit trust records. Example: “Ran offline. Definition found, hook activation unverified. Last release check failed; see the cached retry time.”

### Review and apply an approved update

Use only a checked 40-character lowercase commit. Review affected skill/helper, installer, catalogue, dependencies, hashes and updater changes. Explain local constraints and get consent for the named update unless already given. Prepare a clean temporary checkout including no untracked or ignored files.

Before executing checked-out code, run the installed `node <this-skill>/scripts/updates.ts verify-checkout <temporary-checkout> --host <host>`. It checks the pinned commit and cached manifest/hashes. Stop if the release changed or verification fails. Never regenerate the manifest to make a failed check pass.

Preview only approved names: `node scripts/install-skills.ts <names> --target <host> --dest <actual-destination> --update --managed-only --dry-run`. Review changed scope/conflicts. Apply the same command without dry run. Do not retry without managed-only after a lock, baseline, local edit or version refusal.

Verify the installed host artifact hashes (older releases may supply source hashes only). Return **result → backups/partial failures → reload limits**. A retry rechecks state. Standalone replacement is recoverable per skill. Example: approved English updates while modified Polish remains untouched.

### Review an unmanaged copy or addition

For a selected unmanaged copy, report missing receipt and unknown version/local history. Review its local diff and selected pinned release. Migration or absent-skill addition requires explicit authorization. Preview the named source install with `--target`, actual destination and `--dry-run`.

Use `--update` for approved unmanaged migration. Identical files can receive a baseline receipt. Differing files are backed up before replacement. No managed-only bypass. Example: unknown local Polish remains in place while explaining how to review and migrate it. Stop unless the migration itself is authorized.

### Review a plugin update

Review the plugin cache separately. Use only the host's scoped plugin mechanism after approval. A standalone updater change does not refresh the cached hook. A changed hook may require renewed trust. Give **affected plugin → reviewed scope → installed/activation evidence or unknown**.

Example: the installed Update skill is current but a cached hook changed. Offer its scoped plugin update separately and keep host activation unverified until observed.

### Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

`Diagnose this client’s local SkillDock installation offline.`

## Settings

Node.js 24+. Use the current host and `--dest` for an explicit custom installation. Shared cache lives under `SKILLDOCK_HOME` when set, otherwise legacy `CODEX_HOME` or `~/.codex`. A legacy Codex destination is never a Claude default. Keep existing configuration keys and installed copies separate.

## References

- [Installer and hook details](references/operations.md) for host selection, legacy commands and diagnostic limits.
