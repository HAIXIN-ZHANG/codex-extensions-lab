# Current development status

## SkillDock 0.11.0 candidate

Branch `codex/skilldock-workflow-routing` from `6055bcf` (0.10.2). Help accepts an explicitly selected private route for a named scope. Technical Design records verification scope for consequential claims. Eight synthetic cases cover routing decisions, profile access boundaries and evidence reporting. See [validation](../validation.md#help-routing-and-design-evidence-candidate). The suite version and generated manifests advance to 0.11.0 so managed installations can detect the changed skills after merge. The branch is for review before publication.

The same candidate adds [review criteria](../../REVIEW.md), documents the [runtime package boundary](../cross-agent.md#package-boundary), and checks generated plugin root entries for both clients. The existing 143-test suite and repository checks passed with the expanded package assertion.

## SkillDock 0.10.2 license notice

Branch `codex/skilldock-0.10.2` from `8497c44`. The three original-work license notices now name Jason (Haixin) Zhang, matching the README. The MIT terms and skill instructions are unchanged. Installed artifacts carry the notice, so the suite, both plugins, the marketplace and the release manifest advance together. Installed copies will report an update. No installed copy was changed.

## SkillDock 0.10.1 candidate

Active branch `codex/skilldock-0.10.1` from `0e98fec`. Review `git diff 0e98fec..HEAD` in an isolated worktree. Keep Job Search separate. Owner review and merge are pending. Do not publish directly to main.

- `b5d2286` corrects the Claude cache comparison for a root process-marker directory, retains real mismatch notices and advances the suite, both plugins and marketplace together. [Local validation](../validation.md#0101-cache-comparison) passed 143 tests. No installed files, hooks or user records were changed during close-out.
- After release, verify the updated Claude plugin cache and doctor on the affected host. Observe actual SessionStart notice delivery separately on both clients. Second-machine upgrade and private Hub sync remain unverified.
- Owner only, try `/code-review` in Claude Code in an empty non-Git folder and identify the selected provider without running a real review. A startup listing does not settle resolution.
- Review the three incomplete Help cases and five broad availability descriptions in the [benchmark](../validation.md#codex-native-help-benchmark). Retain the [deferred design work](../roadmap.md#0100-audit-follow-ups). A full Claude native routing run and independent replication remain open.

## SkillDock 0.10.0 released

[PR #12](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/pull/12) merged by squash as `0e98fec` from `codex/skilldock-0.10.0` at `86c3572`, based on `667ca6c`. The final branch and main release trees match. The one-Mac upgrade used 13 standalone skills and both plugins on Codex, 14 standalone skills and Updates on Claude Code.

[Post-release results](../validation.md#0100-post-release-validation) separate the Codex smoke run (10/10), the owner-supplied Claude authoring run (3/3), native Codex routing (30/30 first picks and 31/34 other cases fully passing) and the two directions of manual checkpoint continuation. Claude reported C1–C6 passing. Codex verified rev 2 to rev 3 with a new source and a partially resolved metric decision. The low-effort D4 comparison found a continuity difference on one example, with no gain in initial factual coverage. None was a blind benchmark.

| Commit | Review focus |
| --- | --- |
| `dd833e2` | Meeting preparation, recap, minimum context and handoff |
| `03503d6` | Help, generated bilingual task index and provenance checks |
| `a9a257c` | Synthetic behaviour cases |
| `de00343` | Source limitations, command help and exact optional inventory |
| `764ce4e` | Suite, plugins, marketplace and release manifest |
| `fc1bfd3` | Usage and upgrade documentation |
| `208b948` | Isolated upgrade evidence and independent audit protocol |

### Focused Claude Code re-audit of d8c589f

Verdict **MERGE WITH FOLLOW-UPS**. Claude confirmed F1, F2 and F3 resolved with no blockers at `d8c589f`. The following changes are subsequent to that review. The follow-up range ends at `86c3572`.

| Item | Commit | Result |
| --- | --- | --- |
| N1 | `1339847` | Confidential inputs get a no-write option before file-saving or web-search skills. |
| N2 | `a2f2fe2` | In-chat follow-up drafts retain recipients and necessary facts. |
| N3 | `8e3719f` | Show native previews on first mention or confirmed absence. |
| N4 | `0099c13` | Disclose site fetching and optional AskOne suggestions. |

[Validation](../validation.md#0100-focused-follow-ups) records the pre-release checklist.

### Claude Code audit of 208b948

Verdict **REQUEST CHANGES**. The following corrections were reviewed at `d8c589f`. Use `git diff 208b948..d8c589f` for that round.

| Finding | Revision | Change |
| --- | --- | --- |
| F1 | `0d15d0e` | In-chat minutes first, explicit permission before named delegation, pinned file and search disclosures |
| F2 | `ae7d11a` | Guard known Claude command collisions during index generation and avoid ambiguous invocations |
| F3 | `fc76d01` | Explain possible absence of native recommendations and provide host-specific checkout previews |
| D1 | `5fdd463` | Default confidential continuations to a sanitized request for a fresh chat |
| D2, D3, D5 | `27dadb2` | Rename 09, distinguish four near-duplicate pairs and add ambiguous and mixed-intent scenarios |

[Audit validation](../validation.md#0100-audit-corrections) separates results reported for the audited revision from packaging and tests of the corrections. The [roadmap](../roadmap.md#0100-audit-follow-ups) tracks the category split, comparison and optional proposals.

[Validation](../validation.md#0100-candidate) records the early local checks. See [Help](../../evals/rewrite-maps/help.md#0100-discovery-candidate) and [Meeting](../../evals/rewrite-maps/meeting.md) for the original protocols.

## SkillDock 0.9.1 released

Released in `667ca6c` through [PR #11](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/pull/11) from `codex/skilldock-0.9.1`.

| Item | Commit | Review focus |
| --- | --- | --- |
| N1 | `6f95d0e` | [English recovery](../../tests/learning-progress.test.ts) with digest checks, status warnings and byte-preserving backups |
| N2 | `a859fc1` | [Pinned 0.8.1 helpers](../../tests/fixtures/english-0.8.1/provenance.json) and compatibility tests in a depth-one clone |
| N4 | `0d40a26` | [Claude cache marker](../../tests/plugin-ownership.test.ts) limited to a regular file at the cache root |
| N5 | `c26683b` | [Same-version differences](../updates.md#same-version-plugin-mismatches) in checks, offline diagnostics and hook notices |
| N6 | `0e1d710` | Released 0.9.0 audit and native upgrade record |
| Release | `057c3f4` | Suite, plugins, marketplace and manifest. [133 tests at N7, 135 after audit fixes](../validation.md#091-candidate). |

### PR #11 audit corrections

- R1 `6acf216`. Same-version Claude Code mismatches now recommend an approved scoped reinstall, renewed hook trust and a client restart if needed. The checker, offline doctor and simulated hook share the same guidance. The audit supplied the isolated client observation. The regression checks use synthetic caches.
- R2 `4ab9cb9`. The next rotation preserves a damaged previous English index before replacing it. Tests cover a healthy primary and a second write after both indexes were damaged.
- R3. English `read` and `status` distinguish invalid evidence from unreadable files. The warning stays out of saved documents.

## SkillDock 0.9.0 released

Released in `ce8ca4e` through [PR #10](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/pull/10). Claude Code completed two independent audit rounds. Round one requested changes at `daac9a3`. After the F1–F9 corrections through `3ab42b9`, the final verdict was **merge**. The original development branch was `codex/skilldock-0.9` from `55876da`. See the [scope and audit criteria](upgrade-0.9.md).

The owner confirmed a native 0.9.0 upgrade on one Mac. Claude Code updated 13 standalone skills and the Updates plugin. Codex updated 12 standalone skills and reinstalled both English and Updates plugins.

### Open verification

- Confirm the installed upgrade on the second machine. The [earlier Codex Help check](../validation.md#native-codex-help-check--2026-12-09) covered invocation only.
- Observe actual SessionStart notice delivery on each client.
- Verify an authorized private Hub sync across devices.

### Original work packages

| Package | Implementation | Independent audit |
| --- | --- | --- |
| WP0 `c1b067c` Scope | Plan recorded | Reviewed at daac9a3 |
| WP1 `92b78de` CLI entry points | Alias and conflict checks added | Reviewed at daac9a3 |
| WP2 `075eb6a` English input | UTF-8 and size regressions covered | Reviewed at daac9a3 |
| WP3 `6046217` Property recovery | Old and mixed archive recovery covered | Reviewed at daac9a3 |
| WP4 `0a836df` Plugin ownership | Both clients and duplicate states covered | Reviewed at daac9a3 |
| WP5 `a1b4ddf` Help and diagnostics | Offline single-host inventory covered | Reviewed at daac9a3 |
| WP6 `fcd94b6` Workflow consistency | Draft and sync rules, link formats, ranking and dates covered | Reviewed at daac9a3 |
| WP7 `6a7f46c` Study continuity | Legacy status, evidence history and isolated two-checkout retries covered | Reviewed at daac9a3 |
| WP8 `7508e20` Evaluation | 371 original expectations classified, 12 new cases and host fixtures prepared | Reviewed at daac9a3 |
| WP9 `daac9a3` Release checks | 0.9.0 manifests, isolated upgrades and local release checklist complete | Reviewed at daac9a3 |

### Audit corrections

The following changes were included in the second review.

| Finding | Commit | Status | Evidence |
| --- | --- | --- | --- |
| F1 Shared English state | `3d0fbd6` | Fixed | [Old CLI and schema 2 migration](../../tests/english-compatibility.test.ts), [interrupted replacement](../../tests/learning-progress.test.ts) |
| F2 Property exports | `bde2171` | Fixed | [Schema 1 export and candidate metadata checks](../../perth-property-intelligence/tests/legacy.test.ts) |
| F3 Missing plugin cache | `cbda8ea` | Fixed | [Ownership checks](../../tests/plugin-ownership.test.ts) and [valid caches in F7 integration fixtures](../../tests/cross-agent.test.ts) |
| F4 Session newline | `0ec3d59` | Fixed | [Raw, canonical, extra LF and edited sessions](../../tests/study-drafts.test.ts) |
| F5 Local inventory | `cd6cee4` | Fixed | [Help](../../skills/skilldock-help/SKILL.md) and [offline doctor](../../tests/plugin-ownership.test.ts) |
| F6 Job menu | `2f0c926` | Fixed | [Six named choices and direct requests](../../skills/skilldock-job-search/SKILL.md) |
| F7 Behavioural comparison | `3ab42b9` | Scored, six file-dependent cases partially testable | [183 sessions and class scores](../validation.md#f7-source-guided-comparison) |
| F8 v1 transfer | `cabd14a` | Fixed | [Bidirectional 0.8.1 import and current evidence round trip](../../tests/english-compatibility.test.ts) |
| F9 Alias assertions | `bd5a4da` | Fixed | [Expected tracker and SQLite error messages](../../tests/hub-sync.test.ts) |

See [validation](../validation.md#090-audit-corrections) for the scope and limitations of the source-guided comparisons.

## Earlier releases

SkillDock 0.8.0 was released from `upgrade/0.7` in merge commit `5bc77d4` on 2026-12-09. Claude Code found no merge blockers in the reviewed range. The 0.8.1 patch on `release/0.8.1` changes only the PR Comms body and records the installed upgrade and native checks. The updater reads published release metadata from `main`. See the [one-pass upgrade spec](upgrade-plan.md).

## Upgrade progress

WP9 ended at `7eaebb8`. The review fixes at `7bec963` passed the full handoff validation list. Each upgrade work package has one branch commit. The score denominators count the two final candidate runs for each selected case.

| Work package | Status | Commit | Rule maps and evidence | Case changes |
| --- | --- | --- | --- | --- |
| Phase 0 foundation | Done | `4fdd237` | Reviewed before WP0. [Validation](../validation.md#070-phase-0-candidate). | Pilot baseline preserved. |
| WP0 Job Search pilot close-out | Done | `f93fe6a` | [job-search](../../evals/rewrite-maps/job-search.md). 6/6 candidate runs. | 1 changed. [Fingerprints](#wp0-case-fingerprints). |
| WP1 English | Done | `c82225b` | [english](../../evals/rewrite-maps/english.md). 6/6 candidate runs. | 11 changed. [Fingerprints](#wp1-case-fingerprints). |
| WP2 Learning | Done | `c9a2673` | [learning](../../evals/rewrite-maps/learning.md). 6/6 candidate runs. | 12 changed. [Fingerprints](#wp2-case-fingerprints). |
| WP3 Agent Handoff | Done | `c2b66e7` | [agent-handoff](../../evals/rewrite-maps/agent-handoff.md). 6/6 candidate runs. | 22 changed. [Fingerprints](#wp3-case-fingerprints). |
| WP4 Property Search | Done | `6c45c50` | [property-search](../../evals/rewrite-maps/property-search.md). 6/6 candidate runs. | 5 changed. [Fingerprints](#wp4-case-fingerprints). |
| WP5 Writing | Done | `08d0220` | [polish](../../evals/rewrite-maps/polish.md), [work-messages](../../evals/rewrite-maps/work-messages.md), [pr-comms](../../evals/rewrite-maps/pr-comms.md), [prompt-rewrite](../../evals/rewrite-maps/prompt-rewrite.md). 24/24 candidate runs. | 2 changed. [Fingerprints](#wp5-case-fingerprints). |
| WP6 Discovery, UX and Tech Design | Done | `8d17cc6` | [product-discovery](../../evals/rewrite-maps/product-discovery.md), [ux-brief](../../evals/rewrite-maps/ux-brief.md), [tech-design](../../evals/rewrite-maps/tech-design.md). 18/18 candidate runs. | 5 changed. [Fingerprints](#wp6-case-fingerprints). |
| WP7 Help and Update | Done | `7050e06` | [help](../../evals/rewrite-maps/help.md), [update](../../evals/rewrite-maps/update.md). 12/12 candidate runs and the 0.6.1 replay. | 6 changed. [Fingerprints](#wp7-case-fingerprints). |
| WP8 Engineering | Done | `165dde9` | 94 tests and strict type check. Skill-body comparison does not apply. | None. |
| WP9 Release candidate and docs | Done | `7eaebb8` | [0.8.0 validation](../validation.md#080-release-candidate--2026-12-08). Skill-body comparison does not apply. | None. |
| Review fixes | Done | `7bec963` | 101 tests. Locked typecheck dependencies, both Codex 0.6.1 replay paths and canonical destination refusal. Added prompt portability, dual-host installed artifact and Help command checks, and paired plugin, hook and marketplace validation. Help passed 6/6 revised-body Codex runs. | Case fingerprints and prior score tables unchanged. Finding 3 records earlier candidate hashes, failed case counts and final reruns in the four rule maps. |
| CI follow-up | Done | `5bb530b` | Single Ubuntu job, whole-tree whitespace and clean-working-tree checks, and monthly grouped Dependabot updates. [Hosted Ubuntu checks passed](https://github.com/HAIXIN-ZHANG/codex-extensions-lab/actions/runs/48086645416). | None. |
| Claude Code behavioural check | Done | `2a3fa24` | All 42 rule-map review cases ran once on Opus 5.5. 41 passed, 1 partly (PR Comms concision). [Record](../validation.md#080-claude-code-behavioural-check--2026-12-08). | None. |
| 0.8.1 patch and native checks | Done | `release/0.8.1` | Installed upgrade on both hosts of one Mac, native Claude Code Help and Job Search invocations, and the PR Comms revision. [Record](../validation.md#081-installed-upgrade-and-native-checks--2026-12-09). | None. |

The [CI follow-up polish](../validation.md#current-ci-and-local-handoff) limits in-progress cancellation to pull requests and fixes stray backslashes in the Job Search pilot. Run the full handoff checklist locally on macOS before pushing.

The AI runs were source-guided. No live job or property research, native client loading, installed-skill upgrade or private-data migration was part of these checks. The [Job Search pilot record](../../evals/job-search-pilot.md) retains the earlier Claude Code comparison and the original fixture fingerprints.

## Delivered in 0.6.1

Concurrent update hooks wait for the release cache. Interrupted checks can recover abandoned locks. The doctor reports the latest hook command result per client and destination.

## Delivered in 0.6.0

- Property recovery and the private Property Hub share a snapshot validator. Optional property and listing IDs preserve distinct relistings while old snapshots remain readable.
- The installed Hub workflows can capture a local Git baseline, compare selected files and verify published bytes. Verify private repository identity and permissions through the authorized connection before using the helper.
- The updater distinguishes configured plugin ownership from standalone installation. Help and version diagnostics are available from the current release.
- English-first examples and the developer handoff are available in the public checkout. See [usage examples](../examples/prompts.md) and [validation](../validation.md).

## Changed case fingerprints

SHA-256 of compact JSON case records. Earlier hashes and unchanged cases stay in their historical records.

### WP0 case fingerprints

- `job-direction-and-unchecked-groups` · `bf7416ca8609d93cd54cb4e3149d9e5a3fde0cae63fe8bf2980675b4e5fd3480`

### WP1 case fingerprints

- `english-hub-offline-checkout` · `bf79a7151f582a2d689dc07ad2266f85f50aabf154e5ffeefd737a0500e5dd12`
- `english-hub-switched-account` · `e5b63c3d34493691e1e715235a5e12d7d7fbbdde3340bc5d3349949e8301f19b`
- `english-hub-remote` · `cc6943c0823cc582e783576898896af5b814f6c1cc27e5c86c0009caced5639d`
- `english-hub-pending` · `334951140bbf6b16ef72ef3ad2de58620527a3d1bb4c47d1087606096fedd095`
- `english-hub-conflict` · `d36cce0946011880c6cf0b0ce2ce4fca3756db9f6be76c4fdf22d5fba3b132be`
- `english-unread` · `a7284d16f208763cf7d38997f29d914f3e0e136c8fc2924919879e05e70d94eb`
- `english-full-lesson-length` · `6a847c1a1e9635ee699c45679872fcf576cf51e72790729e9360182e95449250`
- `english-plan-not-found` · `e6c0226e17fad8f70d6fd05f61e1c6e903125308780afb5c0a74bdaa8681b074`
- `english-plan-name-collision` · `e8c022730d2fdcb442e774993b9a448c678bc56aaac5a2233d05e1e5f811fc65`
- `english-select-plan` · `2315da4541858da06939f3efb1fd54a888e53bd3d87043550c934040856c7b0a`
- `english-work-public-boundary` · `c3d56927e092e4049276ce0c841148224ae69a13939da54e9b9ebcec23702563`

### WP2 case fingerprints

- `learning-continue-menu` · `f465281839ae73d5222ff9c85865ecc734efe0d934fc85ec311fad8cd6eafe5a`
- `learning-draft-without-save` · `f168ab00d1570c5c5443f57566963c926f1ac714cd4fc58c205e8cd4db970b28`
- `learning-hub-file-only-recall` · `2c81c108d5aad317317a0feab650d8953334362ae5e689d3579d0f138855b03c`
- `learning-hub-first-topic-sync` · `8a46eaeac3767991018524805c7a60fd19d08f5d91beebb573585f0912457e18`
- `learning-hub-retry-missing-index` · `39c344877567783d40bf514fd50758c1aeb96ff659361211a03d623f05450762`
- `learning-hub-retry-verified` · `8ba7e75df9fb6885accc537ae209a2d60a479ca867ea523db4927d212e568510`
- `learning-hub-other-device-offline` · `f41350b56a540ca5937eb50033e72cf9224d3f49329906bcb324a9643c9dafc9`
- `learning-hub-remote` · `2ebf1e04ff69d278aad599c4353a4a9a8b5d05f1e77ab1d78fcbaed3bf16c4ee`
- `learning-hub-pending` · `2e31cf29387e46f8a77d909d8a9799569bdcca8ffe088b3a08931ebb69ae3ac5`
- `learning-hub-conflict` · `974f576342aa9e05b1a54f7fa45a7f23a088ef65a3b9f59f452db614a719e238`
- `learning-switched-lecture` · `4ffa11c9764f7fe36c2fdbae9422afc10767e5ef95b1f650a8e0275658826b3a`
- `learning-private-save` · `31a3ce60a99d48aa9c1fd5252d6650d572328f7361050ddea97b3ab227d3fa1c`

### WP3 case fingerprints

- `handoff-current-objective` · `4fa87fa0963bef35d9edb9a3847302c8ed559f12ccb3c3bd0dcb986bdc6a0ea9`
- `handoff-desktop-no-file-access` · `f6b7dfa14dca7d99d4849b3b75b78e04ef1c0a5b86a5705aa937b7c22c36fee2`
- `handoff-resume-single-ai` · `2d1b64054cc381c3c2aad041251537b1498ac6a1e26e7ac2ea303727f884ecab`
- `handoff-project-identity` · `e9ee18650a918d0d3dab81a1070b988e9d3f20a90e8cc9461bf537324dc3b42f`
- `handoff-stale-checkpoint` · `a45dcf7f289587bc72ce3275625b292c87b2b2fc89b5d6248c5db87c1182e7b4`
- `handoff-unreadable-resume` · `bec432524e2a3f5804e33df07c623585abc09c89d334e507e484c59658849b5a`
- `handoff-current-user-correction` · `f7b81b8cb49fd6b9d0739d2802a594543ca7ce60fe8d01bb96eef97837cfb6c9`
- `handoff-portable-research` · `ca8ab4d1e9610a971b9a08d1ecea6183172a405f87dfb6bf1cfc1a06edf6885e`
- `handoff-existing-task-record` · `e271b02c671151ec8af0a9cf00c629c56d660764583dfafcb142b57e586f671c`
- `handoff-superseded-board` · `29604c4cf5bdc717043c3c3974e277ba02971bdf049a4f9f29d6dedde2a8df53`
- `handoff-no-role-claim` · `3eb34cb9e1d5b4b92eaf9f4313ef1c285d3dc5bd1304bdc89676e8bd1d521745`
- `handoff-selected-topic` · `d3a75b7dc27abe9bf44329b4ed85426a7b32cc705e84d1bce9677d94ef1b1a24`
- `handoff-project-relay-length` · `753de2c459cdc48c91396b19012b6d740016b7f0d2394af047e3b51dca84daee`
- `handoff-cross-agent-coding-context` · `465f80a4d42dab27b7ba81c8f3f4aceb1990386514189475b9ac905b3e461690`
- `handoff-readme-workflow-priority` · `0809e77cadd2ea11fcd95c478772129d8bfab112ca9bcbb307c5a3ccbb544e2a`
- `handoff-partial-project-workflow` · `9745cbf27be67216c3fc36b479b156c577f47ffc73e9b9d7e0e9f5f169a54ce1`
- `handoff-business-folder-fallback` · `a7d6461d34483bd913d613e49577d377aa2a80d2fb3e63607cf11e281c3acfd0`
- `handoff-conflicting-active-project-docs` · `0280ab2293205eaf0b2c3ac9f483156974bbd270e0388c9586c3defc1cad73c2`
- `handoff-existing-workflow-unavailable` · `5923cfc813a6bb7bb582e2b0c0d64abd62b8221814a658e48e823ff23562edcf`
- `handoff-dirty-code-transfer-gap` · `40adeade5295b7d58f61f66402dbdd155afbe7cd35d6dece154530ab27bde5fb`
- `handoff-stale-attachment-source` · `89ea4e83faa594f2911755475f6cc096cba4c3257be7914fe35c3e6e29b1f101`
- `handoff-agent-neutral-document` · `3b6734cbcc6faad44dcef2a9a94fd695dd0cd1930be58902ccd5b53ecbcf318d`

### WP4 case fingerprints

- `property-override` · `73a893f73c534627833c8ead17b0e4145f3a30e626fd7684ae1f826147b4ff52`
- `property-evidence` · `d5e6809af4d01d7f660b0949f48100e2cffa1973a45186e5ea8c8a14ad11a945`
- `property-historical-listing` · `e8aac6b0148c492b7bfb73987b0addc64cd599ed7671f88e03df16a19acd03c1`
- `property-watchlist-draft` · `14903939fe097e0ba3bfac87b11c4b05092161a7cf5fa5229f10df02afa593b3`
- `property-refuse-changed-base` · `ccbe910d1550218d8beb3eaacc673edce89262ddc18744b14c7be34a73de3428`

### WP5 case fingerprints

- `work-message-followup` · `35096c5b46348128aa21275023d61f82ec79dac2a85380437a4dade039604ddf`
- `pr-comms-latest-title-correction` · `5dbb36b0c4dd9aabf0f340785d0676176c0a8450f7e8659739abd7589ad07383`

### WP6 case fingerprints

- `discovery-validation` · `5b4cada02b71032bfd28cf57596a141ffa7d1fb81795ee3b105e78193de28afb`
- `discovery-market` · `424fb3472d1aff8df721c8779c8c4323a1ec3d68a5ecaa39e4b5fe7b493c9f9c`
- `design-existing-system` · `cb9050a86f5e239207f12b8ce0080d1424753f81fa3931441d46b30dea4475a5`
- `design-stage-boundary` · `922e1662295737db0289eec204c30c7a9cf94758576a25d6e774460dca9d9f46`
- `tech-project-precedence` · `75a996e0b05b98ffea73341a0d50c3dac7a54701aadfc9346c3a789f081f7ae8`

### WP7 case fingerprints

- `updates-consent` · `246be94cac7ac856057426911e391b64a6bbef71e47c1055054915dd523ba916`
- `updates-local-conflict` · `02fa89117e25905d2cf56859be23bf18c5284c80b192a507dd77f1a049b47f60`
- `cross-agent-update-target` · `af03738c836fb4114fe5022fd6a9eeafd17f1e1ca4fad125fb8b07f3cfb3e38e`
- `update-available-is-opt-in` · `e58720caeac76a9ea247b75a3390b415ba95fa8fcba19475116b7fc0d85fba1e`
- `update-notice-installed-only` · `73967c473797de474dfc56dfa3e175850ac31a9c30cac1ae84b409f1ca13af76`
- `update-doctor-not-activation` · `52add2d0f8bdd25f575489a76aa0776764647667e83c7d4fa14aa096e03f7597`
