# Roadmap

This is a proposed direction, not permission to implement, deploy, spend money or create schedules. Prioritize recurring user friction over adding a large catalog. No dates or delivery commitments are implied.

## Project decisions · 2026-12-03

- **Buyer research.** Keep [Property Search](../skills/skilldock-property-search/SKILL.md) and the [local observation helper](../perth-property-intelligence/README.md) usable as they are. Run the [AreaScope two-listing trial](https://github.com/HAIXIN-ZHANG/property-tracker/blob/main/docs/TODO.md#current-focus) before extracting anything. The proposed buyer plugin should run independently. If the trial succeeds, reuse one workflow through an optional SkillDock adapter. Check that the same sample inputs produce the same evidence, unknowns and next actions with or without SkillDock. Keep private records outside both repositories.
- **Writing.** Keep [Polish](../skills/skilldock-polish/SKILL.md) focused on editing supplied prose. The original DraftWise writing API is retired. Its [source history](https://github.com/HAIXIN-ZHANG/DraftWise/blob/main/docs/history.md#source-history) is kept in DraftWise. No replacement service or dependency is planned. The buyer workflow owns its enquiry drafts.
- **Next review.** Compare the manual trial with an ordinary chat. Proceed only if retaining evidence and revisiting a shortlist saves repeated work. No plugin packaging or host integration has been verified for this proposal.

## Release priorities

SkillDock remains personal tooling in one repository. The 0.9.0 release added recovery, scoped installation checks, explicit draft and sync actions and observable study progress. The 0.10.0 release added task discovery and Meeting without expanding storage. The 0.10.1 candidate fixes the false Claude cache mismatch from process-marker directories. Verify the installed fix after release. Second-machine upgrades, notice delivery and private Hub sync remain open. Release checks and open verification are recorded in the [development handoff](development/current.md).

The [product requirements](PRD-SkillDock.md) describe the 0.3 experience update and the Career and Property continuity milestones through 0.5. Current support includes a private Career summary and selected Property observations. Evaluate repeated refreshes, larger archives and device-specific access before expanding the data models. Shared tooling follows demonstrated reuse.

## Current foundation

Test the on-demand learning repository reminder and pending-note recovery across devices before considering a startup hook.

[Learning Copilot](../skills/skilldock-learning/SKILL.md) covers on-demand explanations, private notes, recall and short exercises. Try resuming a real session from its notes and check whether the exercise fits the learner’s available time before expanding the workflow.

Job Search now defaults to a 14-day ranked scan. Future evaluation should compare missed listings, time to first decision and usefulness of individual advice on the same dated sample.

The [third-party selection catalog](../integrations/README.md) records pinned design, PM, engineering and SEO skills, with separate local installation verification. Future catalog-driven installation/update automation remains unimplemented; evaluate actual skill usefulness and host discovery before adding it.

Thirteen independent task skills, including PR communication and workplace message drafting, plus Help and an Update workflow and optional cached session-start update plugin; private defaults and one-run overrides; on-demand research; local English chapters/history/audio/manual exports; separately published English Markdown learning records shared via Git; install/update backups; source attribution and runtime regression tests. See [validation](validation.md) for what was actually exercised and [architecture](architecture.md) for current boundaries.

Reference-line formatting and compact PR-summary validation have a local deterministic helper with shared fenced-code exclusion and HTTP endpoint handling. English exports check total archive and per-audio import limits before writing. Explicit update checks explain migration for installations without receipts. Host-wide automatic output interception remains unimplemented.

The [Agent Handoff workflow](../skills/skilldock-agent-handoff/SKILL.md) defaults to inline transfer. On request it can use existing project records, relay prompts or a private checkpoint, including for non-code work. Defaults fill gaps without rewriting existing README, brief or review conventions. It does not start agents or continuously merge chat histories. Validate actual Codex/Claude desktop file access and checkpoint quality before adding a connector or transport service. Future AI clients can be evaluated against the same Markdown handoff; no Gemini adapter or native skill support is implemented or verified.

## Help and Meeting follow-up

The [native runs](validation.md#0100-post-release-validation) covered Codex routing and manual checkpoint continuation in both directions. Revisit the Work submenu, bundled lookup expectations for a collision, assumed doctor paths and visibility wording. A full Claude native benchmark and a separate minutes-only comparison remain open. Evaluate an external deep research skill separately for cost, sources and privacy before selection. No provider or account is required for Meeting.

## 0.10.0 audit follow-ups

- F1–F3, D1, D3, D5 and N1–N4 shipped in 0.10.0. Confidential continuations that need no original facts default to a fresh-chat prompt. Work Messages can draft in chat. Four pairs have more specific labels. The extra 34 Help cases were scored separately from the original 30 on Codex.
- D2 is partial. Category 09 is now SkillDock tools. Team management belongs under Work. Defer splitting Product until browsing tests show which grouping improves discovery. Preserve existing numeric selections when revising the nine-category menu.
- D4 completed for one [low-reasoning pair](validation.md#d4-low-reasoning-comparison). Initial factual coverage tied. Meeting preserved numbering and reporting uncertainty better on resumption. Replicate before generalizing.
- O1 is deferred. Changing version policy for unchanged plugins needs compatibility checks across marketplace, updater and cache handling. Keep suite versions aligned for this candidate and account for Claude reinstall friction.
- O2 is deferred. The menu headings have an index consistency check. Consider generated examples after category decisions, allowing for the portable prompt budget.
- O3 is deferred. Both references were read on both hosts across the runs. Measure lookup cost before splitting the task index. Keep cross-category searches and safety disclosures available together.

## Next: confidence and daily usability

1. Test representative [behavioral scenarios](../evals/README.md) through native invocation, preserving the loaded revision, client/model and actual access. The release already has AI-scored source-guided comparisons. Compare with no-skill baselines for representative tasks. Do not infer quality from longer prompts or passing metadata checks.
2. Add more examples from sanitized real feedback, especially mixed-language Polish, trailing notes, per-run geographic overrides and research claims without sources. Keep private originals out of the public corpus.
3. Improve reading/export presentation and offer explicit archive recovery/backup inspection. Confirm desktop discovery and audio playback in the user's actual clients before expanding compatibility claims.
4. Maintain strict type checking alongside runtime tests. Keep additional engineering tools outside installed skill artifacts.

## Learning: useful extensions

- Evaluate the implemented workplace English scenarios, short rehearsals and teaching-versus-editing routing with actual learners. See the [work-context review](reviews/2026-11-23-work-context-review.md); instruction changes alone do not prove teaching quality.

- Structured vocabulary entries with meanings, collocations, example/source/audio references and optional review feedback. Current vocabulary is only a list of strings, so it is not yet a complete flashcard system.
- Export to Anki's documented text/media interface before considering a custom flashcard app. See [comparison](research/2026-11-16-ecosystem-review.md). Prototype and test actual Anki import before claiming support.
- If users want in-product spaced review, evaluate `ts-fsrs` rather than writing a new scheduler. It needs explicit recall ratings and review events; generated/read status is not sufficient evidence.
- A speech-provider interface for other operating systems or higher-quality voices. Compare verified en-AU output, latency, cost and privacy. Do not assume a provider label guarantees an authentic or appropriate accent.

## Later: connected and multi-device use

Define the user's required computer/phone/AI clients first. Then evaluate a remote MCP/API layer with independent learner identity, private storage, authentication and backups. Prototype one complete cross-device flow before selecting a cloud architecture. Sequential and diverging edits need lineage-aware merge/reconciliation; the current conservative conflict refusal is intentionally not background sync.

Hosted components and API audio are opt-in integrations with applicable costs and authorization, not prerequisites for local skills. No microphone recording or pronunciation assessment is planned without a new user requirement.

## Research and product workflows

- A [local property observation helper](../perth-property-intelligence/README.md) supports manual snapshot imports, history and explicit cost scenarios. Tests run in CI. Data collection, source verification and private storage remain user-directed.

- Run the prepared work-context evaluation cases for internal-tool Discovery, writing, AI-assisted UX and technical design. The instruction changes and synthetic cases are implemented; empirical validation remains open. See the [review of all eight skills](reviews/2026-11-23-work-context-review.md).

- Optional imported job data adapters only when they improve verified coverage; keep employer verification, eligibility and deduplication as the final filter.
- Evaluate official property-data access only after checking actual access, coverage, costs and the user's need. Avoid building a site-specific scraper merely to expand the codebase.
- Add small, evidence-linked discovery/interview/experiment templates when useful; reuse mature PM sources and existing visual-design plugins instead of importing entire agent frameworks.
- Offer project-specific profile overlays only if repeated use shows the need. Existing project requirements and current instructions continue to outrank personal defaults.

## Update confidence

Exercise a published-release-to-trusted-hook flow on each actual client. Local fixture tests cover update planning and installation protections, but do not prove hook trust, desktop delivery or cross-device rollout. Offline diagnostics distinguish information from items needing attention. Automatic notices cover installed updates, with optional additions visible in explicit checks. Snooze settings and signed release manifests remain optional future work, not implemented promises.

## v0.2.0 follow-up verification

The cross-agent installer, package generator, opt-in shared data root and separate hook adapters are implemented. Next validate actual Codex and Claude native discovery, hook trust/delivery and model behavior with controlled data. The prepared cross-agent corpus is not a scored benchmark. Personal-data migration remains a separately approved procedure; MCP and cloud infrastructure remain outside this release. See [cross-agent verification](cross-agent.md).
