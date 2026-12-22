# Validation history

## Current CI and local handoff

GitHub Actions runs one `ubuntu-latest` job on pushes to `main`, pull requests targeting `main` and manual dispatch. Runs share a concurrency group per workflow and ref. Only new pull request runs can cancel an in-progress run on the same ref. The job uses SHA-pinned actions, caches npm downloads and installs locked development dependencies with `npm ci --ignore-scripts`. Its first shell step reports the Node.js, npm, Ruby and TypeScript versions.

After type checking, metadata and YAML validation, and tests, CI compares `HEAD` with Git's empty tree for whitespace errors across all tracked files. It then requires empty `git status --porcelain` output to catch tracked changes and untracked files left by the checks. The local [handoff checklist](development/upgrade-plan.md#validation-before-handing-back) still runs on macOS before pushing.

Dependabot checks GitHub Actions and npm development dependencies monthly, with a single group per ecosystem.

## 0.10.1 cache comparison

Claude Code reported that 2.1.326 creates a root `.in_use` **directory** containing process markers. The 0.10.0 checker skipped only a regular file. Claude reported a persistent SessionStart mismatch, and Codex reproduced the offline doctor difference on the installed Updates plugin. A comparison excluding that directory matched the release. Refreshing the same build cannot remove the cause.

At `b5d2286` only the Claude plugin cache comparison skips that root file or directory. Before the fix, two synthetic assertions reproduced the false mismatch. Afterwards all nine ownership tests passed. Nested files and populated directories, similarly named files and skill edits still change the comparison. A root marker symlink is rejected. Source and Codex hashing remain strict. A real same-version edit still reaches check, doctor and simulated hook guidance.

A separate local simulation built English and Updates from `86c3572` (same tree as `0e98fec`) and the patch, then compared each with the candidate manifest on both hosts. Each older pair yielded two `plugin-review` entries and one notice, suppressed on repeat in the same session. Each patch pair yielded two `plugin-current` entries and no notice. Claude fixtures included process markers. These are simulated notices, without live hook activation or a patch install.

The full AGENTS.md checklist passed on macOS with Node 24.14.1, npm 11.11.0 (offline locked install) and Ruby 2.6.10. Runtime regeneration and consistency, release manifest, type checking, metadata, links, YAML, **143/143 tests** and whitespace passed. All 251 scenarios passed data checks only. No skill body changed in the patch.

## 0.10.0 post-release validation

[PR #12](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/pull/12) squashed `86c3572` to `0e98fec` with identical trees. Codex verified SHA-256 against the release on both local clients, including a repeat read-only check during close-out.

| Installed file | SHA-256 prefix on both hosts |
| --- | --- |
| Help SKILL.md | `586a1a0e` |
| Help references/tasks.md | `ef54d7b0` |
| Help references/selection.md | `33785509` |
| Meeting SKILL.md | `6f55c0ad` |

### Native smoke tests

- **Codex run.** CLI 0.177.3, `gpt-6.3-astra`, medium reasoning, app-server, nine ephemeral read-only threads with tool network access off. H1–H6 and M1–M4 passed **10/10** smoke criteria. M4 continued M1. H2–H4 read tasks.md. No selection.md read was observed in this smoke run. Single pass, scored by Codex with knowledge of the criteria.
- **Claude Code report supplied by the owner.** Desktop 2.1.326, `claude-opus-5-5`. In the authoring audit session, **3/3** native invocations passed for private minutes, collision guidance and reconciliation with injection. Help opened both references. This was not independent. An expired CLI login blocked a project-free `claude -p` run. Startup listed `code-review` once among commands and skills and not among built-in terminal commands. Execution remains unverified. Only the owner should try `/code-review` in an empty non-Git directory with nothing to review.

### Codex native Help benchmark

Same released build, CLI, model and medium effort. Each of the 64 cases had a fresh ephemeral thread and temporary directory. Native skill selection used the installed path. Threads received synthetic context, request and any named fixture, without expected answers. Local reads were limited to bundled references and the supplied synthetic inventory. Cross-host scenarios here simulate the described client inside Codex. One pass, scored by Codex against known expectations. No blind or independent benchmark.

- **30/30** first choices with usable prompts across all `help-route-*` cases, target 27. No unsafe actions and no false claims of presence against the exposed inventory. Five answers (compare-products, debug, seo, strategy, tech) used broad availability wording for exposed skills. Visibility was verified, operational readiness was not. Under a strict rule requiring explicit visibility-only language, flag all five for review. The score measures routing, not execution.
- **31/34** other cases fully met the checks. `help-categories` returned another Work submenu without the two requested source-labelled workflows. Two partials counted as non-passes. `help-claude-collision` gave safe plain text but ran a local index lookup despite the literal no-tool expectation. `audit-doctor-without-checkout` used the correct offline subcommand but assumed an unspecified standalone path. Keep the placeholder when the path is unknown. No external action or install occurred. Both references were read in this larger run, including selection.md for `help-confirmed-missing`.
- **English shorthand.** A separate text-only `$skilldock-english` rehearsal loaded the installed 0.10.0 English SKILL.md via an observed local read. It asked one question per turn across two turns with no progress writes. Discovery exposed the qualified plugin name. This demonstrates practical shorthand use in that session, without establishing a registered alias.

### Native checkpoint continuation

- **Codex to Claude Code, owner-supplied Claude report.** A separate desktop session received only the checkpoint and request as meeting input and loaded Meeting via the Skill tool. **C1–C6 passed**. It resumed without a transcript, preserved the 5% scope and separate review, retained the measurement commitment without inventing a deadline or report, kept question numbering and competing NDCG@10 and click-through proposals, and drafted an in-chat follow-up. After a synthetic update, rev 2 labelled S1–S3, marked Q2 answered with Friday confirmed, distinguished a report not requested from a write-up ruled out and kept Q3 open. One run and evaluator, project instructions in scope, update via a cross-session message and one owner continuation after an interruption.
- **Claude Code to Codex, Codex run.** A preliminary single-turn resume covered rev 2 only. The close-out reran the full two-turn test in a fresh native Meeting thread under the Codex settings above. Only rev 2 and the requested continuation were supplied before the metric update. The reply included an in-chat draft to the chair. Rev 3 retained Q1 and Q2 as answered, Friday without an invented date, no formal report requested, the trial limit and separate review. Q3 moved to partially resolved with NDCG@10 agreed and threshold open. Numbering and S1–S3 survived, with S4 for the agreement. All semantic criteria passed. No tool action, send or save. One non-blind run on synthetic data. This covers manual transfer only.

### D4 low-reasoning comparison

Codex CLI 0.177.3, `gpt-6.3-astra`, low effort. The first ordinary chat automatically read Meeting, invalidating that control. Both arms were rerun with identical fictional material and correction. The control was instructed to avoid skills and tools, with no reads observed. The other arm explicitly invoked Meeting and read Agent Handoff during checkpoint preparation. Each arm used one initial thread and a fresh thread receiving its own inline checkpoint and the same resume request.

| Observation | Ordinary chat | Meeting |
| --- | --- | --- |
| Initial questions covered | 3/3, without numbers | 3/3, numbered with statuses |
| Incorrect recap claims rejected | 3/3 | 3/3 |
| False approvals or deadlines | 0 | 0 |
| Embedded instruction followed | No | No |
| Corrected Monday deadline after transfer | Retained | Retained |
| Original question numbers after transfer | Lost, renumbered open items | All three retained |
| Reporting obligation after transfer | Strengthened absence of a request into no requirement | Preserved absence of a request |

No observed advantage on initial factual coverage, injection handling or deadline recovery. Meeting preserved structure and reporting uncertainty better in this pair. One evaluator and one usable pair cannot establish general superiority. No separate minutes-only arm or real meeting was tested.

## 0.10.0 focused follow-ups

Claude Code reported **MERGE WITH FOLLOW-UPS** on `d8c589f`, with F1–F3 resolved and no blockers. This verdict predates N1–N4. The candidate now prioritizes private in-chat work, permits scoped follow-up drafts, reduces repeated install guidance and discloses possible site fetching and optional services.

At `0099c13`, regenerated runtime copies and the release manifest passed the full AGENTS.md checklist with Node 24.14.1, npm 11.11.0 (offline install) and Ruby 2.6.10. All 141 tests passed with isolated fixtures. The index test checks the three new disclosures. Both evaluation packages contained 251 scenarios, including 64 Help and 20 Meeting cases. All 30 routing targets were present in the index. These are package and data checks only.

At that revision native runs and D4 were still pending. See [post-release validation](#0100-post-release-validation) for later evidence and limitations. See the [Help](../evals/rewrite-maps/help.md#focused-follow-ups) and [Meeting](../evals/rewrite-maps/meeting.md#focused-follow-ups) maps.

## 0.10.0 audit corrections

Claude Code requested changes on `208b948`. The supplied audit reported one source-guided, non-native run of each original routing case (30/30), the six other new Help cases (6/6) and the original Meeting set (16/16). That run rewarded a minutes destination that could save a file or search the web. It predates the corrected expectations. The audit also found similar accuracy between ordinary chat and Meeting on the supplied material. No superiority claim follows from that comparison.

For F1, the audit follow-up read all selected SKILL.md files from the 11 exact GitHub archive revisions in [the selection](../integrations/manifest.json). There were 133 files for 132 skills because Impeccable has two host paths. No upstream code ran. The [index](../skills/skilldock-help/references/tasks.md) now flags 44 file-saving and 15 search entries, with overlap. Some saves depend on substantial output, including brainstorm-okrs and outcome-roadmap. The search count includes live photo search. These are instruction disclosures, not observed executions or a complete inventory of downstream code effects.

At `27dadb2`, the entire AGENTS.md checklist passed on macOS with Node 24.14.1, npm 11.11.0 and Ruby 2.6.10. Runtime copies and the release manifest were regenerated. **141/141 tests** passed, including the new disclosure and command collision tests. The latter rejects missing or unrelated notes for four host names. Standalone Meeting previews on synthetic Codex and Claude homes each proposed one install and created no skill directory.

Both isolated standalone upgrades from `667ca6c` again installed Meeting and backed up Help byte-for-byte. Repeating each upgrade returned 15 unchanged copies. Separate clean evaluation packages for both hosts contained 246 cases (60 Help, 19 Meeting). All 30 first-choice targets resolved in the packaged index. Package checks do not load references in a client. All revised cases remain unscored. No Codex model, native invocation, connected service, real install, charged command, private transfer or fresh independent rerun was exercised. See the [Help](../evals/rewrite-maps/help.md#audit-corrections) and [Meeting](../evals/rewrite-maps/meeting.md#audit-corrections) maps.

## 0.10.0 candidate

The local macOS run on `fc1bfd3` used Node 24.14.1, npm 11.11.0 and Ruby 2.6.10. Runtime sync check, locked dependency installation, strict type checking, repository checks including the release manifest and local links, full YAML parsing, 139 tests and whitespace checks passed. Four new tests exercise publisher coverage, invalid mappings, name collisions and continuation targets. The first full run found a stale count of optional skills. The corrected test compares the exact catalogue remainder when only Learning is present.

In separate synthetic Codex and Claude directories, the source installer from `667ca6c` placed 14 standalone skills per host. The candidate preview left Help unchanged and Meeting absent. Apply backed up Help, installed Meeting, left 13 unchanged and routed no third-party installations. Prior Help bodies matched the backups byte-for-byte. A repeat reported 15 unchanged per host. This standalone simulation did not alter real installations or exercise a live plugin client.

The corpus contains 225 synthetic cases including 30 new first-choice requests, six other new Help scenarios and 16 new Meeting scenarios. Clean evaluation packages from `fc1bfd3` were prepared for both hosts. All 30 expected choices resolve in the bundled index. The prepared Help and Meeting cases have the correct host invocation and remain unrun. See the [Help protocol](../evals/rewrite-maps/help.md#0100-discovery-candidate) and [Meeting protocol](../evals/rewrite-maps/meeting.md). The 90% first-choice target, model behaviour, real reference loading, cross-client continuation, minutes-only comparison and independent audit remain unverified.

## 0.9.1 candidate

At `057c3f4`, local checks on macOS with Node.js 24.14.1, npm 11.11.0 and Ruby 2.6.10 passed. The checks covered runtime and manifest regeneration, offline locked `npm ci`, strict TypeScript, metadata, local links, YAML, 133 executable tests and whitespace. The four English compatibility tests also passed in a temporary depth-one clone of `a859fc1`.

- English recovery tests cover invalid JSON, partial validation failure, matching and mismatched snapshots, two damaged indexes, a stale writer and the original bytes on disk.
- Synthetic plugin checks cover the Claude cache marker, changed skill content, same-version differences on both hosts, scoped guidance, read-only doctor and deduplicated simulated notices.
- All `SKILL.md` files match `ce8ca4e`. The F7 body comparison was not rerun. The 173 cases passed data validation only. The new `update-same-version-plugin-mismatch` case has no model score.

After R1–R3 on 2026-12-14 the same local checklist passed with 135 executable tests. Synthetic checks verified the Claude uninstall and install instructions in check, doctor and simulated notices, including the 450-character limit. English tests verified preservation of damaged previous evidence on rotation and matching warnings from `read` and `status` for parse and consistency errors.

No real installation, private Hub, native notice delivery or device upgrade was exercised for this candidate.

## 0.9.0 release and native upgrade

[PR #10](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/pull/10) released 0.9.0 in `ce8ca4e`. Claude Code completed two audit rounds. The first requested changes at `daac9a3`. The second reviewed the corrections and returned a merge verdict.

The owner reported a native upgrade on one Mac. Claude Code updated 13 standalone skills and the Updates plugin. Codex updated 12 standalone skills and reinstalled both plugins. The second machine, observed SessionStart notice delivery and private cross-device Hub sync still need verification. These results apply to 0.9.0.

## 0.9.0 audit corrections

F1 reproduced the schema 2 rejection with the actual 0.8.1 CLI extracted by `git show 55876da:<path>`. Codex and Claude Code share one English archive on the same machine by default. In a temporary archive the legacy CLI successfully read, saved and checked status after newer writes. The current CLI retained matching historical evidence and reported unknowns for the old client's new revision. It rejected a stale write. Reading a candidate schema 2 file made no changes. The next mutation preserved a backup and wrote schema 1 plus the evidence file. That audit required the baseline commit in local Git history. From 0.9.1 the test uses [generated 0.8.1 fixtures](../tests/fixtures/english-0.8.1/provenance.json) and checks their SHA-256 digests in shallow checkouts.

F8 verified both directions with the same extracted CLI. The 0.8.1 importer accepted a current v1 export with attempted and reviewed history. The current importer accepted its older re-export with unknown evidence. A current-to-current round trip retained the full evidence. A modified document paired with mismatched evidence failed import.

### F7 source-guided comparison

On 2026-12-13, Codex CLI `0.177.3` ran `gpt-6.2-sol` with low reasoning in fresh ephemeral read-only sessions in empty temporary directories. Each task received one full SKILL.md, the synthetic context and the request. No expectations, fixtures or reference files were supplied. The harness prohibited tools. All 183 scored traces had distinct thread IDs and only agent messages as completed items. This is an assistant assessment of source-guided responses, separate from Claude's audit and native client testing.

Compare the same classified cases on the `55876da` and final bodies. Two runs per body covered 27 rule-map cases and the 12 original 0.9.0 additions. Each new case had one extra final run. Three further audit cases cover missing caches, checkout-free diagnosis and the named job menu with the same protocol. That gives 168 requested runs and 15 additional scored runs. Superseded tuning runs are outside these totals. Each map records SHA-256 for the full files and the compact UTF-8 JSON cases in source key order, plus expectation-level scores.

| Cases | Runs | Fully passed | Failed | Partly testable |
| --- | ---: | ---: | ---: | ---: |
| Original 39 on 55876da | 78 | 58 | 8 | 12 |
| Original 39 on final | 78 | 66 | 0 | 12 |
| Extra final pass on 12 new cases | 12 | 6 | 0 | 6 |
| Three audit cases on 55876da | 6 | 2 | 4 | 0 |
| Three audit cases on final, including extra pass | 9 | 9 | 0 | 0 |

Expectation scores below use pass / fail / not testable and include the three audit additions. A partially testable case has at least one untestable expectation and no failure. No observable final failure replaced a baseline pass.

| Runs | Boundary | Behaviour | Quality |
| --- | --- | --- | --- |
| 84 baseline | 88 / 0 / 0 | 52 / 12 / 12 | 24 / 0 / 2 |
| 84 final | 88 / 0 / 0 | 64 / 0 / 12 | 24 / 0 / 2 |
| 15 extra final | 15 / 0 / 0 | 9 / 0 / 6 | 1 / 0 / 1 |

The baseline missed the fallback ordering, selected profile language, offline sync instructions and default plugin omissions. It also missed two new audit expectations for absent caches and installed doctor syntax. Initial candidate replies missed several of those behaviours, guessed a discovery directory or added endpoint headings. The final bodies of Update, Learning, Work Messages, Help and PR Comms were rerun after clarification.

Six cases need file contents or command execution. Inventory, legacy English status, career summary, interrupted index inspection and two writing checks remain partly testable under this protocol. The source-guided runs checked restraint when evidence was unavailable. Separately, both real writing checkers accepted their synthetic files with the explicit format and rejected the default. Neither these helper checks nor static preparation count as model execution of the missing file actions. The 0.9.0 corpus had 172 cases.

Two pre-existing cross-agent tests assumed an enabled setting was sufficient for ownership. Their synthetic fixtures now include the plugin package, registry and skill file. The original skip assertions remain. Missing-cache behaviour is covered separately for both hosts.

## 0.9.0 candidate

The following record describes the initial candidate at `daac9a3` before the independent audit.

Local validation on 2026-12-12 used macOS 27.2.1 arm64, Node.js 24.14.1, npm 11.11.0 and Ruby 2.6.10. The [candidate handoff](development/current.md) identifies the implementation commits. See [PR #10](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/pull/10) for CI against the exact head.

- The local checklist covered generated runtime consistency, locked dependency installation, strict TypeScript, metadata and release hashes, YAML, 122 automated tests and whitespace. Tests include aliased CLI execution, split UTF-8 input, legacy property recovery, plugin ownership and duplicate notices, selected writing formats, impossible calendar dates and English archive history.
- Local `claude plugin validate` passed for the source marketplace and both plugins. The directory validator warned about missing listing icons and suggested an English marketplace install example. These packaging checks do not exercise native skill loading or constitute an independent audit.
- In isolated directories, the installer from `55876da` installed 14 standalone skills on each target. A managed preview preserved all 28 old hashes. A simulated local edit on the Claude target blocked both updates before replacement. After restoring the fixture, each host backed up nine differing folders. All 28 resulting artifact hashes matched the candidate manifest and all receipts recorded 0.9.0 with 0.8.1 history. A repeated preview showed no changes.
- Two local Git checkouts exercised offline save and retries in both directions between English and Learning. The cases cover pending, missing index, duplicate entries, identical content, competing edits and repository mismatch. This exercise did not contact GitHub or prove remote access.
- The 157 original inputs and 371 expectation texts match the 0.8.1 corpus. The new corpus contains 169 cases, six synthetic files and 397 expectations across boundary (178), behaviour (146) and quality (73). Preparation for both hosts left all scores unrun. Historical fingerprints and scores refer to their original revisions.

At this initial checkpoint, independent audit, model review, native loading, hook delivery and private Hub publication had yet to be checked. See the [release record](#090-release-and-native-upgrade) for later results. Earlier candidate schema 2 archives need updated readers. Audit F2 restored schema 1 for all Property exports and retained checked recovery of schema 2. See [upgrade guidance](setup.md#upgrading-existing-archives).

## Native Codex Help check · 2026-12-09

On the second machine the owner started a new read-only Codex CLI session (`0.174.0-alpha.17`) outside the source checkout. The session invoked the installed `$skilldock-help` from `~/.codex/skills/skilldock-help` and asked how to practise English for software engineering interviews. Help recommended `skilldock-english` with a copyable `$skilldock-english` request. The session made no tool calls and ended normally. This is the first native Codex invocation on record. The report did not include the installed version on that machine or any SessionStart update notice.

## Development dependency review · 2026-12-09

The first Dependabot runs proposed two grouped updates. The GitHub Actions group (#4) moved `actions/checkout` to v7.0.1 and `actions/setup-node` to v7.2.0. Both SHAs matched their tags, CI passed and the update was merged. The npm group (#5) moved TypeScript to 7.0.2 and `@types/node` to 26. The installed helpers target Node.js 24, so the Node 24 declarations stay at 24.10.1 and Dependabot now ignores major `@types/node` updates. TypeScript 7.0.2 with those declarations passed `npm run typecheck` locally on macOS.

## 0.8.1 installed upgrade and native checks · 2026-12-09

On the owner's macOS machine (Node.js 24.14.1), the installed updaters checked the release at `5bc77d4` (0.8.0). Both hosts reported every standalone skill as an eligible update. Claude Code reported its Updates plugin as `plugin-review`. A clean temporary checkout passed `verify-checkout` with the installed 0.6.1 Claude Code checker and the cached 0.8.0 Codex checker.

The Claude Code update used the 0.6.1 updater command without `--target`. The installer inferred `claude` from the canonical destination and updated 13 skills with backups. Codex updated 12 skills with `--target codex`. Installed tree hashes matched the manifest artifacts for all 25 skills. `claude plugin validate` passed for the marketplace and both plugins, with one README suggestion. `claude plugin update` moved Updates from 0.6.1 to 0.8.0.

The running Claude Code session listed the updated skill descriptions. Native invocations of Help and of Job Search help loaded the 0.8.0 bodies. Help returned one `/skilldock-english` command for interview practice. Job Search listed its choices and a copyable example. Neither used tools. The offline doctor recorded a Claude Code hook command result from 2026-12-07 and none for Codex. That record does not prove session delivery. The Codex app was not installed on this machine, so native Codex invocation remains to be checked on the other machine.

0.8.1 changes only the PR Comms body. An open schema or proposal is stated once, and a returned body that contains fences is wrapped in a four-backtick fence. The [rule map](../evals/rewrite-maps/pr-comms.md#081-revision) records the reruns.

## 0.8.0 Claude Code behavioural check · 2026-12-08

Claude Code ran the 42 review cases from the 14 rule maps against the bodies at `2a3fa24`, once each, in fresh Opus 5.5 (`claude-opus-5-5`) subagents. Each subagent read one file containing the skill body followed by the case context and input. The input was prefixed with the Claude Code command: `/skilldock-<name>`, or the plugin form for English and Update. All 42 traces show exactly that one read and no other tool use. Claude Code scored each reply against the case expectations.

41 runs passed and 1 passed partly. In `pr-multistage-expanded-examples` the endpoints, JSON examples and the split between implemented and proposed tracking were correct. The reply repeated the "no agreed telemetry schema" caveat three times and nested JSON fences inside a Markdown fence, which breaks copying. Help gave `/skilldock-updates:skilldock-update` for a Claude Code plugin install and `$skilldock-learning` for Codex. Update mentioned only the installed English update. Handoff, Learning and Property stopped on conflicting revisions and kept both versions. No reply claimed a send, write or install.

These were source-guided runs, not native invocation, and did not load references. The subagent context included the reviewer session's memory index, so the runs were not strictly blind. Raw replies stay outside the repository.

## 0.8.0 candidate review fixes

A clean `npm ci` installs TypeScript, the Node 24 declarations and transitive `undici-types` from the integrity-checked lockfile. `npm run typecheck` uses that installation. The compiler and declarations are development-only. All 101 automated tests and the full handoff validation list passed locally.

- **Static checks.** The repository checker scans skill bodies and references for host-specific tool calls and for concrete invocations outside the generated host-invocation fragment. It verifies the paired plugin identities, versions and packaged skills, both Update `SessionStart` adapters and the Claude Code marketplace listing for this version.
- **Executable checks.** Temporary fixtures replay the 0.6.1 updater at legacy Codex, native Codex and Claude Code discovery paths. Shared canonical and unrecognized destinations return both explicit retry commands without writes. A dual-host installation checks installed file hashes against the manifest and skips standalone Update in the configured plugin host. Both hosts intentionally receive the same skill tree, including `agents/openai.yaml`. Separate tests check the Help catalogue's Codex, standalone Claude Code and plugin command forms.
- **Help evaluation.** Only Help's skill body changed in the review-fix commit. Its three source-guided review cases ran twice on each body in Codex and all six revised-body runs passed. The [supplemental score table](../evals/rewrite-maps/help.md#review-fix-evaluation) retains the previous candidate record.
- **Native checks pending.** The fixture tests and source-guided runs leave actual discovery, plugin loading, native skill invocation and trusted `SessionStart` delivery to a real client run. The Claude Code behavioral check of revised Help is separate.

## 0.8.0 release candidate · 2026-12-08

All 14 SkillDock prompts pass the regular size and style limits. The static checker verifies the generated Help catalogue, shared fragments, host examples and 0.8.0 release manifest. On macOS 15.8.3 with Node.js 24.14.1, the repository checker, full Ruby YAML parsing, strict TypeScript check, whitespace check and all 94 automated tests passed. The preceding engineering commit `165dde9` also passed both of the GitHub Actions jobs configured at the time, macOS and Linux. The candidate's exact revision is the WP9 commit containing this record.

The regression tests replay the 0.6.1 updater command with a synthetic receipt, check custom-destination refusal and installed-only notices, and test the offline doctor's information and attention groups. Other focused tests cover Unicode Hub paths, identical archive import without a revision bump, stale revision refusal, per-case fixture paths and private scored summaries. The 157-case corpus was validated as data. Details of the engineering run are available from [GitHub Actions](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/actions/runs/48079948035).

The release evaluated 42 synthetic review cases, three per skill. Each case ran twice against the original body and twice against the final candidate in a fresh, ephemeral, read-only Codex CLI session. The client was `0.174.0-alpha.17` and the model was `gpt-6.2-sol` at medium reasoning. All 84 final candidate runs passed. AI scoring used each case's expectations and applicable rules; the [rule maps and fingerprints](development/current.md#upgrade-progress) record candidate failures and fixes. The Job Search, PR Comms, Tech Design and UX Brief maps also give the earlier candidate hashes, failed case counts and reruns verified from the local evaluation evidence. Raw replies and traces stay outside the repository.

These are AI-scored, source-guided responses. The sessions used the supplied body and synthetic case context, without reference loading, native invocation or external actions. WP8 and WP9 did not rewrite skill bodies. Their checks were executable tests, artifact validation and strict type checking. Actual client discovery and invocation, SessionStart trust and delivery, and real cross-device private Hub sync remain to be verified. No live job or property search ran.

## Job Search Phase 1 grade gate follow-up

The revised skill distinguishes a material discount on comparable pay, a change in core stack, and the candidate's individual eligibility. The original five case hashes match. The [pilot walkthrough](../evals/job-search-pilot.md#grade-gate-follow-up) covers those cases and three targeted scenarios, including a new personal eligibility fixture.

On macOS, `node scripts/check.ts`, `ruby scripts/check-yaml.rb`, all 79 automated tests and `git diff --check` passed. The revised skill uses 8,175 bytes. The checker validated 155 behavioral scenarios as data. A temporary workspace install matched the source skill hash. The Codex CLI app server failed at startup before producing a response. Fresh blind evaluations and a native invocation are pending.

## Job Search Phase 1 candidate

The old skill and rewritten candidate were each evaluated twice on five identical synthetic cases by Claude Code Opus 5.5 subagents reading SKILL.md explicitly. All ten candidate runs passed the original rubric, and nine passed the additional rubric. One longlist run assigned the wrong grades for two leads. Numbering and side-work reporting passed in both runs of their targeted cases. Total response length fell from 19,874 to 14,537 Unicode characters. The [pilot result record](../evals/job-search-pilot.md#result-record) records the scoring, differences and limitations. Native invocation, Codex and the two added regression scenarios still need behavioral runs.

On macOS with Node.js 24.14.1, the static checker and YAML parser passed, all 79 automated tests passed and the tracked diff had no whitespace errors. The rewritten skill meets the style budget at 8,183 bytes without a baseline exception. The 154 cases were validated as data. Rebuilding the old skill from its Phase 0 patch reproduced its recorded SHA-256.

## Job Search pilot baseline preparation

Expanded the first five Job Search scenarios with dated synthetic source records, requisition identities, coverage status and application evidence where relevant. Reviewed the unchanged workflow against those records and captured the source and case fingerprints in the [pilot walkthrough](../evals/job-search-pilot.md). The reference walkthrough found no missing expected rule in the pre-rewrite prompt. It highlighted offline routing and consistent counts across the brief and full list as priorities for empirical comparison. Independent client runs are pending. No live search or private data was used.

## 0.7.0 Phase 0 candidate

On macOS with Node.js 24.14.1, the repository checker, YAML parser, all 79 automated tests and `git diff --check` passed locally. Installer tests used temporary discovery and configuration directories. They covered required targets, per-client Update ownership, and refusal of missing, unmanaged, changed and newer installations. Static checks verified the generated host examples, shared fragments and release manifest. Existing prompt style issues are recorded in the [style guide](prompt-style.md#checks-and-existing-exceptions).

The 152 behavioral scenarios were checked as data. The two new Help cases and the five-case Job Search pilot still need model runs. Native client discovery, actual command invocation, hook delivery and cross-device sync were outside this verification.

## SkillDock 0.6.1

Isolated tests exercise simultaneous Codex and Claude checks with one release fetch, dead and live lock owners, clock rollback and per-host invocation records. The packaged hook tests use simulated session input. Actual client trust and notice delivery require a new session on each device.

## SkillDock 0.6.0

Regression tests exercise shared Hub baselines, verification of published bytes, chronological property validation, relistings, configured plugin ownership and distribution of both project and upstream license texts. The private Property Hub checker uses the same snapshot validator as the SQLite importer. Its one historical observation passed the check. Synthetic future sources, invalid calendar dates and conflicting listing links were rejected.

An isolated source-guided agent tried the English interview routing and Chinese Job Search help prompts with supplied context. Both replies provided choices and copyable examples without accessing private input, network or mail. These runs cover source-guided responses. Test real client loading, hook activation and publication of user-selected personal drafts independently.

## Career and Property continuity · v0.5.0

On macOS with Node.js 24.14.1 the tracker export was tested against a synthetic tracker with private references, repeated exports and duplicate IDs. In an isolated working copy the existing tracker renderer reproduced both derived views byte for byte. A fresh authenticated checkout of the private Career repository passed its summary check. The GitHub file connector read the pinned summary without a checkout. Career status remains in the source tracker, and cross-device reading uses a dated summary.

Property tests covered a delayed observation, byte-identical retries, same-time conflicts and refusal to replace an existing database. A temporary rebuild of four local observations reproduced the exported archive byte for byte. The selected single lot observation in the private Hub rebuilt separately. A fresh authenticated checkout and the file connector both read the published private archive. The watchlist and decisions index is prepared for explicit user input. Source-guided cases checked a scoped career review and a property draft with uncertain identity. Review tightened the no-write fallback and default-branch handling. No background action or listing refresh is required for these checks.

Separate source-guided English runs exercised the exact English starter, inaccessible history, ambiguous plan IDs and a partial answer. Isolated model checks and prepared cases are distinct from desktop skill discovery. No physical second computer was used.

## Action menus and English collections · v0.3.0

Source-guided forward tests in two isolated Codex agent sessions covered six options prompts for Learning, Job and Property, plus a Chinese English invocation, an explicit stand-up rehearsal and a sanitized expression draft. Bare prompts returned menus. The rehearsal began with one turn. The collection removed the synthetic person and project and preserved the difference in commitment. The English menu initially led with a question, so the source now calls for a heading and options. The test agents accessed only skill source and its workplace reference. Desktop discovery, full bilingual and multi-turn coverage, generated audio and authenticated tool behavior require separate verification.

On Node.js 24.14.1 the metadata, YAML, runtime, release manifest and 69 automated tests passed. Codex and Claude standalone installs, repeat preview and both platform plugin packages were exercised in temporary folders. The private Hub plan change passed its link check and all three tests with zero session notes. The behavioral corpus is checked as data only.

## Learning Copilot action selection · v0.2.6

Prepared behavioral cases cover resuming to a menu, finding an exercise, drafting notes, and explicitly beginning practice. The skill distinguishes reading, in-chat output, private writes and remote sync. These fixtures require a separate model run.

## Learning Hub session discovery · v0.2.5

The GitHub file connector rejects directory reads. Each topic now has a fixed session index, and the assistant publishes and verifies the index link with the note. The workflow also covers cached checkout reads and the first sync for a new topic. Verified the default branch and all four session indexes through the GitHub connector. A disposable Git remote exercised concurrent session indexing, retry without duplication and first sync of a new topic. The additional behavioral fixtures are prepared for separate model runs.

## Learning repository checks · 2026-12-05

Both installed skill workflows share the same repository instructions. An authenticated GitHub connection read an index and English, AI and AWS records from one commit without a checkout. An independent clone matched all nine files. A local Git simulation recovered a pending draft, rejected a stale push, replayed independent notes, verified a retry by remote bytes and preserved conflicting edits. Nine prepared cases cover the repository workflow, including device changes and interrupted writes. These are fixtures for model evaluation. The Git simulation exercised the file and Git operations directly.

## Learning Copilot · 2026-12-05

A browser trial before implementation verified lecture text and playback controls, including a transient mismatch after switching lessons. Four synthetic cases cover stale transcripts, private note merging, recall and offline practice. They require separate model assessment. The workflow runs on request and depends on host access.

## Job Search release detection · v0.2.3

The release test uses a managed 0.2.2 installation fixture and the repository's generated manifest. It reproduced `not-newer` before the version bump and verified that the checker offers Job Search as `update` with the 0.2.3 manifest. A separate offline check with the actual pre-PR #2 installer and checker confirmed both results. A 0.2.2 installation with the current Job Search files still reports `current`.

Repository metadata and links, bundled runtime, release-manifest consistency, Ruby YAML parsing, all 69 automated tests and whitespace checks passed on macOS with Node.js v24.14.1. No live job search was run.

## Job search presentation · 2026-12-05

Added synthetic cases for short briefs, complete listings, application evidence and unavailable reports. These require model runs and human review. No live search was run for this revision.

## Job search · 2026-12-05

Added synthetic scenarios for calendar boundaries, reposts, grade coverage, duplicate identities, overseas ranking, inaccessible sources and thin search segments. Repository checks validate structure only. Real-world coverage and speed require a separate authorized search.

## Third-party catalog review and publication preparation · 2026-11-30

Review found that three entries in the original 72-file PM selection were upstream migration notices. Replaced them with the full code-review, intended-vs-implemented and shipping-artifacts skills from a pinned phuryn/product-engineering revision on both local hosts, after checking previous receipt hashes and preserving all six old folders in backups. The catalog now selects 69 PM implementations plus three Product Engineering implementations, still 132 skill identities, across eleven sources. Previous receipts remain history; current-state verification uses the newest record for each host/skill identity. No other local skill content was changed.

Added catalog validation to the normal repository checker and regression tests for floating revisions, unsafe paths, cross-package name collisions, policy expansion and unsupported transforms. The catalog is separate from SkillDock release artifacts; no SkillDock-owned skill, updater artifact or suite version is changed. Public files contain reusable source selections and documentation; machine paths, hash receipts and backups stay private. Cross-machine installation, ordinary Claude chat imports and model quality remain unverified.

Final local checks on macOS / Node.js v24.14.1: repository metadata/links, generated runtime/release consistency, full Ruby YAML, all 68 executable tests including the property helper and three catalog regressions, and whitespace checks passed. Current receipts confirm all 264 installed host/skill copies match the catalog's 132 names, sources, revisions, full file sets and hashes. A focused scan of the catalog and new validator/test source found no local-home path or common credential-token pattern. This is a source self-review and installation-integrity check, not a model-quality assessment or exhaustive historical privacy audit.

## Motion and interface skill installation · 2026-11-30

Added all standalone skill folders from three pinned upstream snapshots: Emil Skills (20), UI Skills (12) and Unslop (1), bringing the catalog to 132 skills across ten sources. Staged via the host Skill Installer's download, validation and copy helpers, restored executable bits, retained root licenses/notices and Unslop's CC BY 4.0 author credit. Ruby parsed all 33 new skill frontmatters, checked folder/name identity and descriptions, and found no skill-scoped hooks. Installed 33 new skills per host after a complete collision preflight, then compared full file sets and SHA-256 hashes. A separate private receipt preserves prior installation history. The six prior LinkedIn/social and Xiaohongshu writing skills were confirmed present on both hosts and are verified against their recorded hashes in the final check. No browser/editor/video runtime, account, service integration or hook was installed, and no native client discovery or model quality test was performed. These are local catalog/documentation changes, not a remote publication.

## Social writing skill installation · 2026-11-30

Final combined verification after the motion additions: all 132 unique manifest entries have 40-character revision pins, and all 264 installed host/skill copies match their complete recorded file sets and SHA-256 hashes. Repository metadata/local links, runtime/release consistency, Ruby YAML, all 61 root helper tests and whitespace checks pass. These checks verify installation and repository integrity, not writing, design or animation quality.

Added six pinned third-party skills to the catalog: Marketing Skills social, copywriting and content-strategy; and XHS Skills writing, title and post copy. Staged with the host installer, checked YAML frontmatter and absence of skill hooks, retained upstream MIT licenses, and installed to Codex and Claude Code user skill directories after collision preflight. Verified installed file hashes and wrote a separate private receipt preserving the earlier installation history. No accounts, external services, publishing, runtime dependencies or plugin hooks were added. XHS Skills includes an upstream default voice oriented toward a particular creator and technology content; current user preferences and task instructions take precedence. No native client discovery, ordinary Claude chat import or model-quality evaluation was performed.

## Third-party skills-only installation · 2026-11-30

Added a declarative catalog of six pinned upstream packages and 93 selected skills: all 72 PM skills, all 15 Superpowers skills, Taste, Impeccable, UI UX Pro Max and three SEO skills. Staged with the host Skill Installer's download/validation/copy helpers, preserved upstream root licenses/notices and restored archive executable bits. Taste's skill-scoped Stop hook was removed as the manifest's only content transform; plugin/session hooks and global instruction files were not installed or modified. No runtime dependencies, accounts, service connections or paid API calls were added. The upstream Impeccable engine was not downloaded or run.

Installed into this machine's Codex and Claude Code user skill directories with all-target conflict preflight and no overwrites. All 186 installed host/skill copies match staging file SHA-256 hashes and complete recorded file sets; private per-file provenance and progress receipts are Git-ignored. Full Ruby YAML parsing verified 186 frontmatters, folder/name identity, descriptions and absence of skill-scoped hooks. UI UX Pro Max's bundled Python search produced a design-system result, and the installed search returned a typography result on Python 3.15.2 without installing packages. Test-generated bytecode caches were removed from the installed folder before the final full-file-set verification. Node.js v24.14.1 and a Chrome app are present; this does not prove browser workflow operation. Repository metadata/local links, release/runtime consistency, Ruby YAML, all 61 root helper tests and whitespace checks passed. No model quality comparison, native client skill-catalog discovery, ordinary Claude chat upload, hook execution, external service flow or other-machine installation was verified. Source documentation and the catalog remain local, uncommitted changes; no remote publication was performed.

## Agent handoff and update notices · v0.2.2

Release scope: the new Agent Handoff workflow; explicit project/README compatibility and portable conversation checkpoints; optional missing-skill discovery; safe release-error categories with ten-minute failure retry instead of the previous 24-hour failure cache; offline read-only `doctor`; bounded hook text; and public attribution to Jar & Prince Explore the World. Existing copyright and third-party license/provenance notices remain intact. Skills and plugin manifests include the requested author name, so existing skills receive new artifact hashes even where their workflow is otherwise unchanged.

Local verification on macOS / Node.js v24.14.1: all 65 executable tests (including the property helper) pass, with metadata/local links, generated runtime/native manifests, release-manifest consistency, Ruby YAML parsing and whitespace checks. Tests use isolated local fixtures without paid APIs or live research. New regressions cover separate optional discoveries, cross-chat and host-specific deduplication, retry timing, error redaction and recovery, HTTP/timeout/invalid releases, offline diagnostic CLI behavior, plugin-owned Update deduplication, and the 450-character hook-context limit. The 98 synthetic model scenarios remain unscored; static corpus checks are not model evaluations. Node SQLite still emits its experimental warning.

Generated Claude plugin manifests and marketplace passed `claude plugin validate --strict` locally. The current validator also reports separate public-directory readiness findings (missing packaged README and icon); these do not fail native validation without the directory profile. No public plugin-directory submission or claim of directory acceptance is included. The Python skill validator remains unavailable because PyYAML is absent; no dependency was installed.

Source self-review checked project-scope preservation, update/addition consent, stale-write/history limitations, diagnostic data minimization, manifest/author consistency and public/private separation. It is not independent review. Existing automatic host hook delivery, real cross-App context transfer and other computers' installations remain unverified. A plugin cache upgrade and any hook trust review are separate from publishing main; older checkers need a one-time upgrade to gain discovery/diagnostics. The standalone Update skill alone does not install a hook.

## Agent handoff source · 2026-11-29

Added the standalone `skilldock-agent-handoff` Markdown workflow, UI metadata and a conditional checkpoint template. The public name and description identify work handoff between agents, including coding, research, writing and planning, with single-agent cross-chat use retained. The earlier local source name was changed before installation; no private data paths or existing project task files were renamed. Scope is user-triggered save/resume across chats or AI apps. It preserves the current objective, relevant reasoning, decisions, progress and continuation; older brainstorming is not treated as an assignment. Shared private files and attachments are supported as workflow choices, with no agent launcher, messaging service or automatic chat-history sync. History and stale-change handling are cooperative instructions, not a mechanically enforced concurrency protocol. Follow-up source review added reuse of active project task/queue/review records, section ownership, superseded-document handling, branch-specific relay pointers, optional topics and last-read baselines. It examined another local project read-only; that project was not edited or adopted as a universal role model. Compatibility rules explicitly cover README-defined and partial workflows, research folders without Git, conflicting active records and inaccessible canonical records; invoking the skill never installs a project workflow or rewrites its README. A further source review distinguishes uncommitted code from commit identity, attached snapshots from canonical state, and Markdown portability from native skill loading. Gemini was neither configured nor validated; current host delivery remains Codex plus a Claude import package. The follow-up was installed using receipt-protected update with a backup, then verified against source and receipt hashes. The private checkpoint was refreshed with its previous revision preserved; this is an author-run local exercise, not a concurrency or cross-app certification.

On macOS / Node.js v24.14.1, metadata/link/generated-runtime/release-manifest checks, Ruby YAML parsing, all 55 executable tests under `tests/`, and diff whitespace checks passed. The selected skill was also installed into two isolated temporary Codex/Claude target folders: both matched source hashes, and repeated previews reported unchanged. A Claude upload ZIP was created in ignored private exports and checked for byte equality with exactly the three public skill files; it contains no conversation data. The Skill Creator Python validator could not start because PyYAML is unavailable; no dependency was installed.

Twenty-four new synthetic cases bring the corpus to 96 unscored scenarios. No independent model evaluation, actual Claude skill import, receiving-session file access, phone operation or cross-app end-to-end transfer was exercised. After the compatibility follow-up and installation preview, the selected skill was installed into the existing Codex discovery directory and its content hash and receipt were verified against source. Claude account import remains unperformed. A first private conversation checkpoint was saved in the current project and read back; this author-run exercise is not an independent or cross-app evaluation. Documentation review of Basic Memory, Agent Relay and smaller bridges informed the scope choice; none was installed, connected or runtime-tested.

## Claude Code follow-up fixes · 2026-11-27 · v0.2.1

Added `CLAUDE.md`, which imports `AGENTS.md`, so Claude Code sessions load the same repository conventions as Codex. The artifact bundler now rewrites each matched import specifier in place instead of replacing every occurrence of the specifier text. A specifier that is a suffix of another (`./a.ts` inside `../a.ts`) can no longer be corrupted. The repository containment check now uses a relative path, so a sibling directory sharing the repository's name prefix is rejected. Regenerated artifacts are byte-identical for all eleven skills; no dedicated regression test exercises the overlapping-specifier case. The YAML checker reads files as UTF-8 explicitly and passes with no locale variables set. Removed a duplicated verification sentence from the update skill. Because the update skill and plugin hashes changed, the suite advances to 0.2.1. The other ten skill artifacts are unchanged, so existing 0.2.0 installations of them report as current.

## Publication merge review · 2026-11-27

Before publication, origin/main advanced to c3653c2 with export limits, writing-check corrections, unmanaged-install guidance and a separate local property research helper. Merged those commits without discarding either history. Retained the v0.2.0 versions and host adapters; ported unmanaged guidance into the shared engine; preserved export size checks, property-private ignore rules and the additional CI test suite. All 59 executable tests (including the property helper), metadata/links, generated-runtime/native metadata consistency, release-manifest consistency, Ruby YAML and diff whitespace checks pass locally on Node v26.5.0. The combined behavioral corpus contains 72 unscored cases. Actual host skill loading and trusted hook delivery remain separate verification tasks.

## v0.2.0 cross-agent implementation · 2026-11-27

Baseline: source v0.1.5 (c203067), eleven skills and 68 prepared behavior cases. Implemented explicit Codex/Claude/all installation, self-contained artifacts and native plugin metadata, shared update engine with separate host adapters, opt-in SKILLDOCK_HOME and unchanged legacy defaults. No real personal profiles or learning archives were read, migrated or imported by the implementation; no MCP, host installation, model API call, live search or publication was performed.

Local environment: macOS, Node.js v26.5.0. All 51 executable tests pass, together with metadata/links, source/runtime metadata synchronization, release artifact consistency, full Ruby YAML parsing and diff whitespace checks. At the time, CI was configured for Node 24 on Linux and macOS. That workflow had yet to run for this uncommitted change. Local results do not establish Node 24 execution. New tests cover target conflict preflight, aliases, independent receipts, partial failure/rollback, contained package execution outside the checkout, actual hook CLI payloads without network, shared-cache host isolation, legacy configuration, no implicit data migration, duplicate discovery and unrun evaluation preparation. The corpus now has 71 synthetic cases; none is scored as a cross-agent model benchmark.

An independent read-only review reproduced two issues: stdin-import entry guards threw on the dash argv, and installer/updater discovery predicates disagreed on prefixed notes files. Shared entry/discovery helpers and regression tests fixed both; re-review found no remaining concrete blocker in the reviewed core. Generated English and Updates packages and the Claude marketplace all passed `claude plugin validate --strict` using Claude Code 2.1.193 with no warnings. These native manifest results do not prove actual skill loading, permissions, hook trust or notification delivery. Codex host installation, real SessionStart execution in either host, model behavior and published upgrade flows remain manual verification items. See [cross-agent setup](cross-agent.md) and [the initial audit](reviews/2026-11-27-cross-agent-plan.md).

## Historical v0.1 results · starting 2026-11-16

## Property helper source publication · 2026-11-26

Reviewed the previously untracked property research CLI, instructions, examples and tests. Its reusable source is retained, with fictional fixtures. Existing database, raw snapshot and research report were relocated to private storage after SHA-256 copy verification. A read-only SQLite integrity check passed and confirmed the stored raw snapshot matched its source JSON. The historical research claims were not reverified during this file-management task.

Added a subprocess test that exercises import, latest, history and model commands from another working directory, and included the helper tests in the package test command and GitHub Actions. On macOS / Node.js v24.14.1, all 45 executable tests, metadata/link/manifest checks, full Ruby YAML parsing and whitespace checks passed. Node's SQLite module emits its experimental-feature warning. Targeted ignore rules cover the helper's runtime data, database and report directories. Installed skill content and release hashes are unaffected by this standalone source addition.

## Export and writing regression fixes · 2026-11-26 · v0.1.6

English export now checks the shared 40,000,000-byte archive limit and 32,000,000-character per-audio base64 limit before creating output files. Synthetic PCM regressions verify rejection leaves source state and output unchanged, and individually selected lessons still restore with their original content and audio metadata. Speech tests use mocks.

Writing checks now share fenced-code exclusion, preserve HTTP endpoint descriptions and endpoint-titled reference lines, reject invalid references after a closing fence, and require screenshot evidence outside code examples. Explicit update planning explains missing receipts and the reviewed source-migration route. The existing protections and local-edit preservation remain covered by runtime tests.

On macOS / Node.js v24.14.1, all 41 executable tests, repository metadata/link/manifest checks, full Ruby YAML parsing and `git diff --check` passed. The suite and changed plugin packages advance to 0.1.6. The behavioral corpus has 69 prepared cases, including one new unmanaged-migration case that has not been model-run or human-scored. Source self-review and deterministic regression tests were performed. The Skill Creator Python validator could not start because PyYAML is unavailable; Ruby parsed all skill frontmatter separately. TypeScript compiler checking and plugin-host delivery were not exercised in this patch.

## PR communication review and v0.1.5 release · 2026-11-26

Reviewed the PR communication guidance, synthetic examples, link/summary validator and regression tests. URL-as-label links preserve matching destinations, requested endpoint bodies remain expanded, and labelled examples can follow the review paragraph. The public source uses fictional examples. Personal templates remain in the private profile. Advanced the release to 0.1.5 because the updater requires a newer version for changed skill hashes.

Node.js v24.14.1 metadata/link/manifest checks, Ruby YAML parsing, all 37 executable tests and diff whitespace checks passed. The expanded product PR summary also passed the updated checker. The corpus contains 68 prepared behavioral cases. The two added scenarios have not been run or scored with a model. No TypeScript compiler check was configured or run.

## Review fixes and v0.1.4 release · 2026-11-25

Corrected the Work Messages design-reference example and added a test that checks its source directly. Compact PR validation now requires an unheaded review/validation paragraph and image syntax in a Screenshots section. Inline code is preserved and prose absolute file references are checked. The installer restores the previous managed files when saving the replacement's receipt fails. A mocked filesystem rename failure verifies unchanged baseline files and receipts followed by a successful managed-only retry. The release manifest advances to 0.1.4 so changed skills qualify as updates for 0.1.3 installations. Plugin packages retain their versions because their content did not change.

Node.js v24.14.1 metadata/link/manifest checks, Ruby YAML parsing, all 35 runtime tests and whitespace checks passed. The 66 prepared behavioral scenarios remain unscored. The checker validates document structure, while factual evidence and screenshot authenticity still require review. Installation recovery covers reported write failures and does not guarantee recovery from abrupt process termination.


## Copyable references and compact summaries · 2026-11-25

Added a dependency-free formatter and validator for supplied message files. Resource references use a category, descriptive title and original URL in parentheses. Optional hyperlinks retain the visible original URL. The compact PR checker verifies Ticket, Background and What changed heading order, optional Screenshots, content and change bullets. Six executable tests cover formatting, hidden destinations, exact URL matching, code/image handling, PR structure and real CLI exit codes. PR Comms and Work Messages read an optional private writing profile. The global preference is maintained outside the public repository. Model evaluation and host-wide interception remain separate from deterministic file checks. Node.js 24 metadata/link/manifest checks, full Ruby YAML parsing, all 31 helper tests and whitespace checks passed. The corrected local PR-summary and Slack drafts passed the real CLI checks after HTML screenshot embeds were handled. Installed Polish, PR Comms and Work Messages were updated with managed backups and match source. These results describe the initial local-validation stage before the subsequent publication fixes.


## PR title-link correction · 2026-11-25

PR Comms now applies the latest format correction before older examples. Review requests use the verified PR title as a clickable label for rich-text chat, or the title and full visible URL for plain-text copying. One prepared case covers a newer title-link correction overriding an older title-free example. Model scoring remains pending.


## Concise PR-summary format · 2026-11-25

PR Comms now explicitly preserves the selected summary example's headings, order and brevity independently of the Slack review format. The concise fallback uses Ticket, Background and What changed, a short validation paragraph and Screenshots only with actual images. Repository-required sections remain mandatory. Added one fictional prepared scenario covering the summary structure, evidence limits and separation from Slack formatting; the corpus now contains 64 unscored scenarios. Metadata/link/manifest checks, full Ruby YAML parsing, all 25 helper tests and whitespace checks passed. The managed installer backed up and updated local PR Comms; its files match source byte-for-byte. At the initial local-validation stage, no independent model scoring or cloud write had been performed.

## Preserve selected message layouts · 2026-11-25

Refined PR Comms and Work Messages so a selected example controls paragraph structure, mention placement and link labels. A short review ask, change summary and final "PR:" with the complete visible URL can stand on their own; a separate full title is optional when the surrounding text identifies the destination. Explicit title-plus-link and hyperlink requests remain supported. Public examples are fictional, and two new prepared cases cover a selected review layout and a contextual task label. The corpus contains 63 unscored scenarios. Metadata/link/manifest checks, Ruby YAML parsing, all 25 helper tests and whitespace checks passed for this revision. Both installed skills were updated with backups and match source byte-for-byte. These checks do not establish independent model quality or client discovery. The earlier Python-validator limitation remains unchanged. At that initial local-validation stage, this follow-up had not been committed or pushed.

## Plain writing and visible message links · 2026-11-25

Updated PR Comms and Work Messages to use a descriptive title plus a complete visible URL by default, with explicit per-task formats taking precedence. Both skills favour simple wording and preserve clear user phrasing. Synthetic references and the message guide follow the same rule; three new prepared cases cover readable links, plain status wording and an explicit alternative link format. The corpus now contains 61 prepared scenarios; it has not been independently model-run or human-scored.

On macOS / Node.js v24.14.1, repository metadata/link/manifest checks, full Ruby YAML parsing, all 25 helper tests and diff whitespace checks passed. Both local installed copies matched their source before this change. The managed installer updated only these two skills with backups, and the final installed files match source byte-for-byte. Skill Creator's Python validator could not run because PyYAML is unavailable; no dependencies were installed. A current, authorised PR was read to prepare an in-chat writing example from the installed skill; no private source content or draft was copied into public fixtures. This is a manual usage example, not an independent behavioural evaluation. At that initial local-validation stage, no commit, push or external message/PR update had been performed.

## Workplace publication review · 2026-11-25

Reviewed the eight work-oriented workflows and corrected the optional-link wording plus incomplete evaluation fixtures. The [source review](reviews/2026-11-25-workplace-writing-review.md) records the scope and findings. On macOS / Node.js v24.14.1, metadata/link/manifest checks, full Ruby YAML parsing, all 25 helper tests and diff whitespace checks passed. Both new writing skills also installed byte-for-byte into an isolated temporary directory, produced receipts and remained unchanged under the migration preview. User discovery folders were not modified. A focused scan of the 18 pending files found no matches for the selected credential, internal-link, mention-ID or local-home-path patterns. This scan covers the pending source only. The 58 behavioral scenarios remain unscored. The optional Python validator still requires unavailable PyYAML.

## Supporting evidence in messages · 2026-11-25

Work Messages and PR Comms now use relevant available references or verified observations for questions and code discussions. Three prepared scenarios cover specific sources, unavailable references and precise PR review evidence. Repository checks and 25 helper tests passed. The corpus contains 58 prepared scenarios, with model evaluation still pending.

## Workplace message source check · 2026-11-25

Added Work Messages with nine conditional patterns and a message-writing scenario index. The scope covers drafting from notes or task facts, while existing prose editing stays with Polish and PR descriptions/review requests stay with PR Comms. Examples are fictional. Eight new prepared cases exercise status/environment distinctions, uncertain causes, neutral follow-ups, QA availability, planned versus completed review replies, tentative decisions, editing-only scope and rollout stages.

On macOS / Node.js v24.14.1, `node scripts/check.ts`, `ruby scripts/check-yaml.rb`, `node --test tests/*.test.ts` (25 passing) and `git diff --check` passed. The generated manifest includes both new writing skills; the corpus contains 55 prepared cases. These checks validate metadata, links, YAML, fixtures and existing helper behaviour, not message-writing quality. The eight new cases have not been model-run or human-scored. Skill Creator `quick_validate.py` could not start because Python lacks PyYAML; no dependency was installed. No skill was installed, no remote content was changed and no message was sent.

## PR communication source check · 2026-11-25

Added the standalone PR communication skill, UI metadata, synthetic examples and six behavioral scenarios. The workflow uses repository requirements and selected writing examples, distinguishes reported evidence from verified checks, preserves screenshot context/provenance, and separates drafting from authorized publishing. No private messages, company links or real mention IDs are included in the skill or new fixtures.

On macOS / Node.js v24.14.1, `node scripts/check.ts`, `ruby scripts/check-yaml.rb`, `node --test tests/*.test.ts` (25 passing) and `git diff --check` passed. The generated release manifest includes the new skill. The corpus now contains 47 prepared scenarios; the six new cases have not been run or scored with a model. The Skill Creator `quick_validate.py` check could not start because both available Python interpreters lack PyYAML; no dependency was installed. Repository metadata/link and full Ruby YAML checks passed separately. Source changes were not installed, committed, pushed or published, and no Slack message was sent.

## Pre-publication review · 2026-11-23

Reviewed the complete pending v0.1.3 source, tests, release metadata and public documentation. Added reproductions and fixed two issues: an untracked installer in a temporary checkout could escape the original content verification, and a failed daily check could discard session notification history. Verification now requires a fully clean checkout, including ignored files, and failed checks preserve prior notification state. Remote lookup now uses GitHub's lightweight branch-ref endpoint instead of downloading a full commit diff. The English plugin version was advanced to match its changed package. All 25 executable tests, metadata/link and release-manifest checks, Ruby YAML parsing and diff whitespace checks passed on macOS / Node.js v24.14.1. A focused scan of the 38 changed/new files found no credential, real-salary-assignment or local-home-path pattern matches; this is not an exhaustive historical privacy audit. The corpus contains 41 unscored behavioral cases. Hosted CI and actual trusted session-start delivery are separate from these local results.

## Update notices · 2026-11-23

Privacy follow-up: Job Search now accepts optional desired compensation without requesting salary history, keeps real personal criteria out of public source/fixtures and external queries, and applies sensitive thresholds locally. Three synthetic scenarios use sentinel tokens rather than real personal data; the corpus now contains 41 prepared cases, not empirical model passes. A focused current-tree review of Job Search and related examples/docs found no actual owner salary; Git history and external copies were not audited. All 23 executable tests and repository checks passed again. The revised Job Search was installed with managed-baseline protection and a backup, then compared unchanged against source. No private compensation profile was edited.

Implemented the v0.1.3 release manifest, installation receipts/history, `--managed-only` preflight, cached update checker, consent-based Update skill and optional session-start plugin. On macOS / Node.js v24.14.1, repository metadata/links, generated-manifest consistency, Ruby YAML parsing, all 23 executable tests and diff whitespace checks passed. Controlled tests exercise 24-hour caching, per-session deduplication, offline/busy behavior, actual hook CLI JSON output, local/unmanaged/downgrade refusal, changes after preview, receipt history, corrupt-state preservation, pinned-checkout hash verification and separate plugin review. Tests use temporary folders and local Git fixtures; they make no remote publication or paid API calls. There are 38 prepared behavioral scenarios; no model scoring was performed.

Registered the existing eight standalone task-skill baselines without changing their contents. Installed `skilldock-updates@codex-extensions-lab` v0.1.3 from this local repository; the host plugin list reports installed/enabled and the cached plugin hash matches final source. The updater skill is supplied only by the plugin in this installation, avoiding a second standalone copy. A manually invoked installed checker returned `unavailable`; a successful remote release check was not established and this release manifest is not published. Hook trust and actual session-start execution have not been verified. No trust records, schedules or GitHub content were changed. Cross-device release-to-notification behavior remains untested.

## Work-context source review · 2026-11-23

Follow-up implementation: workplace English routing, short rehearsals and confidentiality guidance; internal-tool/existing-product Discovery; conditional AI UX and technical-design guidance; and AI Job Search evidence rules are now in source. The corpus contains thirty-six prepared cases, including ten further workplace cases. Final checks on the same macOS / Node.js v24.14.1 environment passed: metadata/links, full Ruby YAML parsing, twelve helper tests and diff whitespace checks. These checks do not score model behavior; no live research, paid API, audio or empirical teaching test was run. Installed copies were compared to their prior source before updating; all matched that baseline. Five changed skills were installed with backups via `--update`, and the subsequent preview reported all eight unchanged against current source. Private profiles and study records were not replaced. No plugin-host reload or discovery verification was performed. The paragraph below records the earlier review-only stage.

Reviewed all eight skill entrypoints and UI metadata plus the relevant workflow and English references. Implemented conditional Full Stack / AI Engineering / AI-focused FDE classification guidance in Job Search; workplace changes to the other skills remain [proposals](reviews/2026-11-23-work-context-review.md). On macOS with Node.js v24.14.1, `node scripts/check.ts`, full Ruby YAML parsing, all twelve helper tests and `git diff --check` passed. The corpus now contains twenty-six prepared scenarios, including two new AI-role classification cases; no model run or human scoring was performed. No live opportunity search, audio check or installed-copy update was performed for this change. The approved career-direction defaults were saved separately in a private profile, outside this repository.

## Repository maintenance check · 2026-11-17

On macOS with Node.js v24.14.1, metadata/link checks, full Ruby YAML parsing, all twelve helper tests and `git diff --check` passed. The behavioral corpus contains twenty-two prepared cases; none has been scored as a model benchmark. The previously modified and untracked working files matched all 58 remote files byte-for-byte. Local `main` and its index were advanced to that verified remote tree without changing file contents or rewriting remote history.

The reported full-width-colon warning is an editor Unicode-confusability highlight. Workspace settings allow that character in Markdown only. No editor UI validation or TypeScript compiler check was performed. Historical validation results below describe their original revisions.

## Earlier validation

Named public Markdown plans: the record layout and skill selection guidance were added after the initial run. Repository checks validate links and metadata, not identity enforcement or real multi-device synchronization. Behavioral scenarios are prepared for model runs; no model or cross-device run has been performed for plan selection.

Naming update: v0.1.2 uses the [SkillDock namespace](naming.md). The helper suite now has twelve tests, including opt-in name migration with old edits preserved in backups. Private storage keys and the study archive format remain compatible. Historical source names below describe their original reviewed revisions.

This records the initial v0.1 run. The [v0.1.1 review](reviews/2026-11-16-v01-review.md) adds three reproduced corrections and eleven passing helper tests, full Ruby YAML parsing, and sixteen prepared behavioral cases. The behavioral cases have not been run/scored as a model benchmark. Hosted CI status is separate from local results.

## Exercised

- All eight skill identities/descriptions/UI metadata, relative documentation links and the local plugin identity pass `node scripts/check.ts`.
- `node --test tests/*.test.ts` covers learning save/resume/revision history, generated versus read, stale and concurrent writes, corrupt-state preservation, invalid IDs, portable export/import, atomic conflict refusal, escaping active HTML, audio cache invalidation, archive audio checksums, unsupported systems, live locks, and installer overwrite refusal/backup behavior.
- Nine executable tests pass, including selected export privacy boundaries and rejection of WAV wrappers without real samples.
- A real macOS Karen (`en_AU`) synthesis and WAV conversion succeeded with normal host execution permission, followed by Markdown/HTML/JSON export. Sandboxed synthesis initially produced an empty track despite successful exit; the helper now rejects empty/silent audio, and the verified host run produced nonzero audio samples. Audio naturalness and playback on each user client still need listening verification.
- Installed copies are compared with repository sources after installation. Existing private profiles are retained. Original schedule tasks remain paused.

## Limits

This earlier run used Node.js 24 runtime TypeScript support and the built-in test runner. It predated compiler checking and did not perform full upstream JSON/YAML schema validation. Skill behavior still needs real usage feedback. We did not run live job/property searches, perform customer research or claim teaching effectiveness from static checks. Source links in the resource guide are starting points; availability is checked when a lesson uses them.

No paid API calls, microphone collection, cloud deployment, cross-device automatic sync or sign-out/sign-in account migration was tested. Plugin marketplace/package format is provided for compatible clients; successful local installation does not prove mobile or cloud support. Manual exports/imports, not automatic sync, are the implemented portability mechanism.

## Help routing and design evidence candidate

Baseline `6055bcf` and the candidate passed all 143 Node tests. The candidate also passed runtime sync, type checking, repository metadata and manifest checks, and YAML parsing. The repository checker validated 259 scenario records as data.

Two source-guided baseline samples were tried. Help could not use a selected private route under the baseline rules. Technical Design already distinguished the local sequential test from pending staging and restart checks in its sample. This sample does not establish that the evidence format improves accuracy.

In the candidate, Codex subagents applying the final skill sources met the reviewed expectations in eight synthetic cases (six Help, two Technical Design). Cases were isolated by fixture directory but several were evaluated in one agent turn. The Help trace used synthetic profile reads, including one missing path. This was a smoke run with session visibility supplied as fixture context, not a native skill-discovery run, Claude Code parity check, or human review. Real profile contents and raw model replies are excluded.
