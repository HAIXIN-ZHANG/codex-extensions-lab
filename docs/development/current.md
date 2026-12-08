# Current development status

Public handoff for the SkillDock project. Read this with the latest Git commit, CI result and the referenced verification record. The checkout and CI identify the current revision.

## Active work

- Branch: `upgrade/0.7`. Only the owner merges to `main`, planned for 2026-12-08 after WP9 and the AI evaluations. Merging publishes to every installed copy.
- Plan: [one-pass upgrade spec](upgrade-plan.md). Codex implements it on another machine. Claude Code reviews the pushed branch.
- Next step: Codex starts at WP0 and works through WP9. Record per-package status in the section below before pushing.

## Upgrade progress

| Package | Status |
| --- | --- |
| Phase 0 foundation | Done on this branch and reviewed by Claude Code on 2026-12-08. One upgrade-path issue (0.6.1 updater command without `--target`) is assigned to WP7. See [validation](../validation.md#070-phase-0-candidate). |
| WP0 Job Search pilot close-out | Not started. Source-guided reruns of SKILL.md `1501ba95…` passed, with one minor counts-line issue. |
| WP1–WP9 | Not started. |

## 0.7.0 Phase 0 candidate

This candidate adds client-specific examples, explicit installer targets and [prompt style checks](../prompt-style.md). The existing skills stay in this repository. See the [validation record](../validation.md#070-phase-0-candidate).

## Phase 1 Job Search pilot

The old skill and rewritten candidate each completed ten source-guided Claude Code Opus 5.5 subagent runs. A grade-gate follow-up and four targeted revisions followed. The revised body passed ten further reruns. The [pilot record](../../evals/job-search-pilot.md#grade-fix-recheck) has the scores and limits. Native invocation and a Codex run remain pending. The optional [private profile template](../examples/job-search-profile.md) uses the existing filename.

## Delivered in 0.6.1

Concurrent update hooks wait for the release cache. Interrupted checks can recover abandoned locks. The doctor reports the latest hook command result per client and destination.

## Delivered in 0.6.0

- Property recovery and the private Property Hub share a snapshot validator. Optional property and listing IDs preserve distinct relistings while old snapshots remain readable.
- The installed Hub workflows can capture a local Git baseline, compare selected files and verify published bytes. Verify private repository identity and permissions through the authorized connection before using the helper.
- The updater distinguishes configured plugin ownership from standalone installation. Help and version diagnostics are available from the current release.
- English-first examples and the developer handoff are available in the public checkout. See [usage examples](../examples/prompts.md) and [validation](../validation.md).

## Next verification

Native invocation of the rewritten Job Search and the cross-host checks for a supplied-input help request and a user-approved private sync remain pending. Add results to the validation record with the tested revision. Keep private draft contents, access settings and transcripts in their authorized locations.
