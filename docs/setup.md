# Setup and portability

For separately selected third-party design, PM, engineering and SEO skills, use the [third-party catalog and installation boundaries](../integrations/README.md). Its pinned manifest is portable desired state; it does not install itself, connect accounts or register ordinary Claude chat imports. The source installer below continues to install only SkillDock-owned skills.

The collection is named SkillDock. Use the [current names and migration table](naming.md); old unprefixed invocation names are retired only when you explicitly migrate their installed folders.

The optional [property research CLI](../perth-property-intelligence/README.md) runs from this checkout with Node.js 24. Supply explicit private database and input paths. Its source and tests are versioned here; keep research records and financial inputs in private storage such as `CODEX_HOME/extension-data/property-opportunity-search`.

Clone this repository to work on the extensions:

```sh
git clone https://github.com/HAIXIN-ZHANG/codex-extensions-lab.git
cd codex-extensions-lab
```

For development checks, run `npm ci` to install the locked compiler and Node 24 declarations, then run `npm run typecheck`. Skill installation and the installed helpers only need the Node.js runtime.

The repository's VS Code workspace settings allow the Chinese full-width colon in Markdown, where it is intentional punctuation. Unicode highlighting for other ambiguous or invisible characters remains enabled according to the editor's existing settings. This does not change global editor preferences or source-code punctuation.

With Node.js 24+, preview installation with `node scripts/install-skills.ts --target codex --dry-run`, then install task skills plus Help and the standalone Update skill with `node scripts/install-skills.ts --target codex`. Add one or more names for a subset. Select `--target codex` or `--target claude` when installing. Codex uses an existing legacy SkillDock directory under `CODEX_HOME/skills` or the native `~/.agents/skills`. Claude Code respects `CLAUDE_CONFIG_DIR` and otherwise uses `~/.claude/skills`. Use `--dest /absolute/path/to/skills` to select a specific discovery directory for one host. With no skill names, the installer skips each standalone English or Update skill provided by an enabled plugin with a valid cached copy on that client. It refuses differing existing folders unless you pass `--update`; updates back up old folders under `<destination>.backups` outside the discovery directory before replacement. Inspect backups before removing them. Updates never touch private profiles or history. Run the same command after pulling source changes to update installed copies.

Alternatively, ask the host's skill installer to install a skill from this repository and its path. English is at `plugins/skilldock-english/skills/skilldock-english`, Update at `plugins/skilldock-updates/skills/skilldock-update`, and the other task skills at `skills/<name>`. Without Node, copy only the desired whole skill folder to a supported discovery path, preserving any existing version; the Update checker and English helpers still require Node.js 24+. Start a new chat or restart the client if necessary and invoke it by name. Installation does not make the current chat know the updated skill instructions until it reloads them.

For an update preview, use `node scripts/install-skills.ts --target codex --update --dry-run`. Concurrent mutating installers are rejected with a sibling `<destination>.install-lock`; if a process dies leaving this directory, first verify that no installer is active before manual recovery. Staging and backups are outside the skill discovery directory. This protects cooperating local installs, not synchronized multi-device updates.

Older copied skills may be reported as `unmanaged` because they lack installation receipts. Review local differences before registering a baseline through the source installer. See [existing-installation migration](updates.md#existing-installations-without-receipts) for selected-name previews, backups and later protected updates.

For the v0.1.2 naming migration, add `--migrate-legacy`: preview with `node scripts/install-skills.ts --target codex --update --migrate-legacy --dry-run`, then run without `--dry-run`. Existing legacy folders move to backups after new skills install; their private configuration/data paths remain unchanged. This flag is opt-in so normal installations do not retire similarly named local skills unexpectedly.

Job Search accepts an optional compensation preference (desired range/minimum, currency and pay basis) from the current request or private profile. Current/previous salary is not required. Public source and examples contain generic fields only; apply sensitive thresholds locally and avoid repeating them in ordinary results or external searches. One-run inputs do not become saved defaults automatically.

Use the blank [Job Search](examples/job-search-profile.md) and [Property Search](examples/property-search-profile.md) profiles for optional preferences. Existing private filenames stay in use.

These skills may read optional personal preferences from `~/.codex/extension-profiles/job-opportunity-search.md` or `~/.codex/extension-profiles/property-opportunity-search.md`. Those files are not supplied by this public repository. Create and maintain them locally if useful; current instructions from the user take precedence. They may contain sensitive personal data: keep them out of public repositories. To use preferences on a different computer, transfer them securely or provide them again. The repository does not transfer account permissions, external-service connections, credentials, or local dependencies.

The product discovery, experience brief and technical design skills share an optional `extension-profiles/product-workflow.md` under `CODEX_HOME` (default `~/.codex`). Start from [the public profile template](examples/product-workflow-profile.md), keep the filled version private, and scope preferences explicitly. See [the workflow guide](product-workflow.md) for precedence, per-task updates and handoffs. Installing/updating public skills does not overwrite private preferences; transfer that file separately when changing computers or Codex home directories.

See [the English plugin guide](../plugins/skilldock-english/README.md) for its plugin packaging, helper prerequisites and actual cross-device limits. The independent skill installer is the locally exercised path; plugin-host loading must be verified in the target client.

## Codex and Claude Code

See [cross-agent setup](cross-agent.md) for explicit targets, custom destinations, package generation, separate hook adapters and verification limits. Plain installs require `--target`. The installed 0.6.1 managed-only command can infer a host only from an unambiguous canonical discovery path. For a custom path, use the printed retry command for the intended client. Private data remains in its original location unless a shared `SKILLDOCK_HOME` is explicitly selected; nothing is moved or merged.

A local Codex marketplace builds plugin caches from the branch currently checked out in its registered folder. Keep that checkout on the reviewed release on `main` when installing plugins. A development build can share a release version but have different content. Switching branches does not rebuild the cache. See [same-version plugin mismatches](updates.md#same-version-plugin-mismatches) for scoped refresh commands.

## Update notifications

For automatic session-start notices, use the optional updater plugin and review its hook in the actual host. Use either the plugin-provided Update skill or its standalone copy. See [update setup and publishing](updates.md) for baseline registration, custom destinations, consent, backups and release checks. The updater does not publish this repository or activate a schedule.

PR communication is a standalone writing workflow at `skills/skilldock-pr-comms`. To install only this skill after reviewing source, run `node scripts/install-skills.ts skilldock-pr-comms --target codex --dry-run`, then omit `--dry-run`. It uses supplied or authorized project evidence and relevant writing examples; it does not provide GitHub/Slack access or send messages merely by drafting.

Work Messages drafts from notes or task context; Polish edits existing prose; PR Comms handles PR descriptions and review requests. See [message-writing scenarios](message-writing.md). Work Messages can be previewed separately with `node scripts/install-skills.ts skilldock-work-messages --target codex --dry-run`; omit `--dry-run` only when installation is requested.

## Life and workplace use

The same English skill supports everyday study and workplace rehearsal. For example, request a five-minute design-review practice or an explanation of tentative wording in a status update. A short rehearsal does not require a saved plan. Keep company material in an authorized private workspace/archive; public learning records are for suitable public content only. Product Discovery also supports existing-product improvements and internal tools, while project guidance owns company-specific conventions.

## Accounts and devices

Local skill files and private profiles are filesystem resources, not account-synced data. On the same computer and operating-system user, switching the AI login normally does not require recopying files if the same local discovery paths and configuration remain in use. Account/workspace policies and external connector authorization can still differ. This repository has not tested a sign-out/sign-in transition across accounts.

The development environment currently discovers installed skills under `~/.codex/skills`. Current [official documentation](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) describes user skills under `~/.agents/skills` and repository skills under `.agents/skills`; use the locations supported by the actual client when installing on another machine. Do not install duplicate copies in multiple discovery paths merely to match both conventions.

A different computer, operating-system user, isolated environment or cloud execution host needs its own skill installation and any required permissions. Transfer private profiles and helper archives separately and securely. Explicitly published learning notes under [learning records](../plugins/skilldock-english/learning-records/README.md) can be obtained by pulling the repository; they are independent of private helper history. No automatic installation, cloud sync or external-service reauthorization is provided by the current repository.

Polish, PR Comms and Work Messages can read `extension-profiles/writing.md` under the selected SkillDock data root. Use the [blank writing profile](examples/writing-style-profile.md) for preferred spelling, format and examples. The message-writing guide documents the local formatter and validation commands. Source updates preserve that profile.

Help can read an explicitly selected private route table for a named workplace or project. Start with the [blank Help routing profile](examples/help-routing-profile.md). The profile stays under the selected data root and is separate from skill installation and provider access.

## Agent handoff

[Agent Handoff](../skills/skilldock-agent-handoff/SKILL.md) defaults to a copyable inline checkpoint. It can also save to a selected private or project record and resume an exact checkpoint on request. It supports coding, research, writing, planning and other work, with one AI across chats or different AI agents. It requires no new Git repository or runtime service.

Preview just this skill:

```sh
node scripts/install-skills.ts skilldock-agent-handoff --target codex --dry-run
```

Install only when requested by removing `--dry-run`. For Claude Code, use `--target claude`. This target installs to Claude Code's discovery folder; it does not upload a skill to the Claude desktop chat account. Claude's [custom-skill instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude) describe uploading a ZIP containing the skill folder. Importing into an account is a separate user action; local installation does not prove desktop discovery.

For a requested project-record write, read applicable entry instructions and current README pointers. Reuse task/handoff sections, brief/review records, language, status authority, ownership and relay format. Fill only missing parts in a partial workflow. A README without handoff rules still permits the simple fallback; inaccessible existing records require a provisional transfer, not a new competing authority. Unresolved active-document conflicts are clarified before writing. Invoking the skill does not rewrite the README or install new project rules. Do not create a second status board. If no workflow exists, use one selected private handoff location per project, such as `<project>/.private/handoff/handoff.md` after verifying Git ignores it; split independent topics only when needed. Connect the folder in the receiving app when supported, or attach the generated file. A local path in a message alone does not grant access. Request a fresh sync before switching; in the receiving conversation, ask it to read that checkpoint and continue. Existing chats do not automatically reload new checkpoints.

Handoff documents are plain Markdown and should be understandable without the skill installed in the receiving assistant. That is document portability, not evidence of native skill compatibility. Current delivery covers the Codex installation and a Claude import package; no Gemini adapter, installation target or client validation is included. Attachments are dated snapshots with their source record and transfer limits; coding handoffs must identify uncommitted changes and any missing working-tree artifacts.

The 2026-11-29 source review considered [Basic Memory](https://github.com/basicmachines-co/basic-memory) for shared knowledge, [Agent Relay](https://agentrelay.com/docs/claude-connector) for messaging/session access, and [codex-relay](https://github.com/exgota/codex-relay) for Claude Code controlling Codex desktop tasks. Those capabilities exceed the selected save/resume requirement and are not dependencies. No third-party integration was installed or runtime-tested for this workflow.

## Update notice troubleshooting

If Claude Code reports a same-version mismatch, check [what changed in the plugin cache](updates.md#same-version-plugin-mismatches). If the only difference is a root `.in_use` directory, reinstalling the same 0.10.0 build will not resolve it. Use the 0.10.1 or later Updates plugin once published. Leave the client’s markers intact.

The Update skill supports `doctor --host codex` or `doctor --host claude` for offline diagnostics and `check --host <host> --force` for an explicit fresh remote check. Use the selected skill's `scripts/updates.ts` entrypoint. A standalone skill enables manual checks; the updater plugin and the client's applicable hook review are needed for session notices. Ordinary Claude chat skill uploads are not Claude Code hook installation. Notices apply to published main, not local edits. Doctor reports when it ran offline and groups information and issues separately. Automatic notices name installed skills only. An explicit inventory can show optional additions. [Update notices](updates.md).

## Learning Copilot

Start with `Show my study options`. Use `Continue AWS` for a read-only recap and options. `Find practice` lists tasks, while `Practise` starts a selected task. `Draft notes`, `Save notes` and `Sync notes` preview in chat, save on this device and publish selected drafts respectively. Chinese aliases include `继续`, `找练习`, `练习`, `做笔记`, `保存笔记` and `同步笔记`.

English adds a short rehearsal mode and `Collect` or `Review` for vocabulary, expressions and evidenced mistakes. Use the [blank teaching profile](examples/english-profile.md) for optional bilingual or regional preferences. Collecting drafts the selected material in chat. Save and sync are explicit. An unavailable Hub leaves history unknown. Generated lessons and actual attempts remain separate facts.

Both learning skills use the shared Study Hub read, draft and sync procedure. They can read an authorized private GitHub repository without cloning when the host exposes repository access. On a new device, use either skill and specify the private repository link once, or link an existing checkout. The root `index.md` maps stable topic IDs to repository-relative Markdown links. English plans keep their own IDs and named directories. The optional private `extension-data/learning/config.json` under your data root accepts `{"repository":"OWNER/REPO"}` with an optional `repositoryId` and absolute `localPath`. After you ask to link a verified hub, the assistant saves the binding on that device. Leave these settings out of public checkouts.

When access fails, expect a reminder and available local context. Requested hub saves stay in `extension-data/learning/pending/` until you request sync. Each session gets its own file under `sessions/<topic-id>/` and a link in that topic’s `index.md`. An explicit sync can publish a new topic and its first note together. If an existing checkout is available offline, the assistant can read its cached notes and label them as local. Completed drafts move to the private `synced/` folder after verification. On another computer, read the remote to see the latest successfully uploaded notes. An offline draft must be synced from the device that holds it. For the published English plan or the local English audio archive, use the explicitly selected workflow.

Preview with `node scripts/install-skills.ts skilldock-learning --target codex --dry-run`. Use `$skilldock-learning` with a selected lesson, screenshot or notes. For example, “Recap my last AWS note” or “Give me one five-minute exercise and wait for my answer”. The optional private `extension-data/learning/index.md` maps course names to notes under the configured data root or elsewhere on the same machine. Existing course folders can stay in place.


## Career and Property archives

In a GitHub-authorized client, ask the relevant skill to link an existing private repository by its URL. Verify the owner, repository ID and private visibility. The local binding uses a per-device checkout path only when needed. Alternatively, give the skill a link and a one-time request to read the index. A menu is available before linking.

- **Career Hub** provides a dated read-only view of roles and applications. The local tracker owns application evidence and state. See the [Career Hub workflow](../skills/skilldock-job-search/references/career-hub.md).
- **Property Hub** carries selected historical observations, decisions and a watchlist. Use a separate local database for queries and follow the [Property Hub workflow](../skills/skilldock-property-search/references/property-hub.md).

When offline, report which private data is available locally. Selected drafts need a later successful sync before another device can read them. Repository authentication belongs to the client on that device.

## Upgrading existing archives

Codex and Claude Code on the same machine share the English archive by default. Keep a private backup of the whole directory. The current helper keeps `state.json` compatible with 0.8.1 and stores the new fields in `evidence.json`. After a write by 0.8.1, only matching revisions have detailed evidence. For an earlier candidate schema 2 archive, use the current helper for the next write to restore schema 1. An old `review` label proves neither completed review nor a pending reminder. See [English local tools](../plugins/skilldock-english/skills/skilldock-english/references/tools.md).

Property exports always use schema 1. The current helper also reads earlier candidate schema 2 archives after checking their legacy metadata. Use the [current recovery helper](../perth-property-intelligence/README.md) and rebuild into a new database. Reverting source or restoring an installed skill backup leaves private data in its existing format.

## Help and installation health

Help includes a portable bilingual task index. Ask for one category, a third-party recommendation or a sequence. Catalogue entries do not prove installation, account access, payment status or working integrations. For third parties use evidence from the current session or a supplied inventory. The installer and doctor cover SkillDock only.

For an existing installation preview the two changed workflows with `node scripts/install-skills.ts skilldock-help skilldock-meeting --target codex --update --dry-run` or use `--target claude`. Review the preview before applying. Meeting is an optional addition on existing installations. If your session does not expose it, Help flags the uncertainty and suggests a preview from the matching checkout, for example `node scripts/install-skills.ts skilldock-meeting --target codex --dry-run`. Help does not run the preview or install anything. Neither a Help update nor an update notice installs a new task skill. See [Meeting](meetings.md) for scope and continuation examples.

Ask an installed skill for `help` or `示例` to get its commands and a ready-to-send example. Use [SkillDock Help](../skills/skilldock-help/SKILL.md) to choose a workflow. For an explicit local inventory run `node <installed-update-skill>/scripts/updates.ts doctor --host codex` or use `--host claude`. Inspect standalone files and configured plugins separately from historical receipts. Only from a source checkout use `npm run doctor -- --host codex` or `npm run doctor -- --host claude`. This offline mode skips Hub checks and compares copies to the checkout. The denominator counts installed copies, including configured plugins. Optional additions appear under `available`.

From a checkout, run `npm run doctor` for the local release, configured Hub checkouts, standalone skills and plugin caches. Use `npm run doctor -- --online` for a live comparison with the configured origins. Confirm actual hook activation in the client.
