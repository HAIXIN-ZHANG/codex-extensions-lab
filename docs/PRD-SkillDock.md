# SkillDock product requirements

**Proposed release train · 0.3–0.5 · 5 December 2026**

The original targets below remain historical. For 0.9.0 use the [candidate acceptance criteria](development/upgrade-0.9.md) and [validation record](validation.md). Test catalogue availability separately from installed copies and host activation. Distinguish chat previews, local saves, verified private sync and authorized public publication.

## Summary

SkillDock helps people use focused workflows in Codex and Claude Code. People should be able to find a skill, predict what it will do, and resume work on another device without repeating setup or exposing unrelated records. The [README](../README.md) describes what ships today. This document defines release targets.

## Background

At 0.2.6 the root guide introduces a property database helper and a writing example before a flat list of twelve task skills. Update appears separately. The Learning entry prompt offers choices, while the Job and Property entry prompts already request searches. A user opening a skill cannot reliably predict whether that opens a menu or starts work.

## Objective and release measures

- At the 0.3 review, all 13 first-party workflows in the original 0.3 scope have a working source link, one primary category and a copyable English example with a testable outcome.
- For each changed interactive skill, review the bare invocation, UI starter, explicit action and an ambiguous follow-up in English and Chinese. Every reviewed case must respect the selected action and language. Record untested combinations.
- For each supported storage workflow, demonstrate a successful round trip, an interrupted retry and a concurrent change in isolated fixtures. Require zero lost records, duplicate writes or unrequested uploads in these tests.

## Market segments and value propositions

| Question | People choosing a workflow | People returning to private work |
| --- | --- | --- |
| Who | A first-time or occasional user | A learner, applicant or home buyer working across devices |
| Why | Pick the right action quickly | Resume from reliable evidence |
| What happens today | Read several overlapping descriptions and guess the outcome | Look through chats, files and machine-specific paths |
| How | Group examples by task and show what each action changes | Read a selected record, show its source and distinguish local drafts from verified sync |
| What changes | Run a specific task immediately or browse choices safely | Resume without recreating history or importing everything |
| Alternatives | A personal prompt list works for familiar tasks. Examples also show boundaries and nearby choices. | Manual file copies work on one device. Verified revisions expose stale data and conflicts. |

A new user can try a useful prompt from the guide. A returning user can choose the next action with a clear view of what was saved and where.

## Solution

### Finding the right skill

Use one catalog grouped by user goal. Each row in the published guide should link to the canonical source. These examples are editorial targets for the release.

| Group | Skill | Example prompt | Expected result |
| --- | --- | --- | --- |
| Study and practice | Learning Copilot | `$skilldock-learning Find a 10-minute IAM exercise.` | Options with prerequisites and duration. No exercise starts. |
| Study and practice | Australian English | `$skilldock-english Rehearse a stand-up update with me.` | One conversational turn, no intake survey. |
| Writing and communication | Polish | `$skilldock-polish Polish “We might ship on Friday.”` | Edited prose preserves uncertainty and language. |
| Writing and communication | Work Messages | `$skilldock-work-messages Draft a Slack update from these notes: tests blocked, waiting on staging.` | An unsent update without a made-up ETA. |
| Writing and communication | PR Comms | `$skilldock-pr-comms Summarize the current diff for reviewers.` | A change summary grounded in the available diff. |
| Writing and communication | Prompt Rewrite | `$skilldock-prompt-rewrite Rewrite this request: check failing tests and fix them.` | A clearer request without running tests. |
| Research and decisions | Job Search | `$skilldock-job-search Compare these two supplied job descriptions only.` | A comparison bounded by the supplied evidence. |
| Research and decisions | Property Search | `$skilldock-property-search List missing evidence in this listing: land size unknown, asking price available.` | Evidence gaps without contacting an agent. |
| Product and engineering | Product Discovery | `$skilldock-product-discovery Assess whether saved filters solve repeat searches.` | A testable problem and evidence gaps. |
| Product and engineering | UX Brief | `$skilldock-ux-brief Map empty and error states for saved filters.` | User flows and acceptance scenarios. |
| Product and engineering | Tech Design | `$skilldock-tech-design Design storage for user-owned saved filters.` | A technical proposal with tradeoffs. |
| Continuity and maintenance | Agent Handoff | `$skilldock-agent-handoff Draft a handoff in chat for this investigation.` | Transferable context without launching an agent. |
| Continuity and maintenance | Update | `$skilldock-update Diagnose the local Codex installation offline.` | Local evidence and limits without installing anything. |

Keep three short worked examples near the top of the README. Include realistic input, representative output and side effects. Move longer variants to a linked example guide. Separate standalone installation, optional plugins, third-party integrations and developer utilities. Preserve attribution, compatibility, privacy, license and setup links. Avoid repeating old version announcements in the quick start.

### Choosing an action

For Learning, English, Job and Property, a bare invocation or neutral UI starter shows a short localized menu and stops. No private reads, network calls, intake survey or writes just to display options. A direct request skips the menu. A bare number only selects from the most recent unambiguous menu in this conversation. Show named choices if context has changed. Never turn a number alone into an upload or external action.

Use English for maintained instructions, metadata, starter prompts and primary examples. Keep Chinese aliases, bilingual teaching content, language-specific test inputs and user-selected output languages. Keep editing and prompt rewriting in the input language. Treat commands as conversational shortcuts. Avoid claims of native slash commands. Ordinary editing workflows stay direct.

### Resuming and saving

- **Continue** reads the selected history and shows the last verified point, unresolved items and choices. Distinguish unavailable history from an empty record. A one-off explanation needs no repository.
- **Draft**, **save** and **sync** mean chat preview, local persistence and selected remote publication respectively. Report the actual result. Resolve ambiguous targets before writing. A failed sync leaves its draft recoverable.
- Verify private visibility and repository identity. Read related files at one revision. Detect stale writes and verify remote content and index links before reporting success. Keep device paths, credentials and local caches out of shared records.
- Keep temporary preferences scoped to the current request. Corrections preserve earlier evidence. Never infer learning, application or listing status from elapsed time alone.

## Release sequence and acceptance

### 0.3 · Discoverability and English learning

1. Ship the guide and English-first prompt audit. Align the four interactive entry points with the menu rule. Preserve explicit searches and their existing defaults. Test both starter text and direct invocation.
2. English offers resume, new material, practice, listening/dialogue, review, collections, records and settings/sync. Support direct topics, partial answers, hints and answer explanations. Preserve detailed full lessons, optional exercises and quick questions.
3. Keep one exact plan ID. Save vocabulary, expressions and evidenced mistakes using the existing private session index where possible. A natural alternative is not necessarily a mistake. Review selected saved items without inventing progress. Treat generated, read, attempted and reviewed as separate facts.
4. Explicit collection from a prior edit extracts only selected, sanitized language examples. Ordinary polishing still returns only the edit. A private plan never defaults to publishing a lesson. Preserve existing curated public materials and separate local audio archives.
5. Demonstrate a new learner, a returning learner and two similarly named plans. Verify offline save, reconnect, retry and a second checkout reading the same session once.

### 0.4 · Career continuity

Preserve stable identifiers, events and status semantics. Separate discovery, application maintenance and explicitly requested mail review. Distinguish seen, submitted, confirmed and unanswered. Use event evidence and explicit denominators for analytics. Test deduplication, regeneration of derived views, corrections, rollback and missing local mail references. Require a private migration inventory and reviewed export fields before real transfer.

### 0.5 · Property continuity

Distinguish property, listing and dated observation. Keep watchlists, decisions and source dates. Show uncertainty for possible relistings. Prove an empty-database rebuild from exported snapshots, delayed older evidence, duplicate retries and same-time conflicts. Preserve live stale-write protection. A database is disposable only after a verified recovery.

### Assumptions and exclusions

The version sequence is a planning proposal. Directory access and host behavior vary. Test the standalone and plugin paths separately. A second checkout simulates a second device. Real client results require independent evidence. Defer a shared sync library until two working implementations show what can be reused. Exclude new standalone skills, a hosted backend, passive chat capture, schedules and automatic bulk migration.
