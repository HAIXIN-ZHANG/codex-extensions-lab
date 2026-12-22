# Architecture

The optional [third-party catalog](../integrations/README.md) is declarative source/revision selection, separate from canonical SkillDock skills, installation receipts and private data. Third-party folders stay in host discovery directories; no third-party runtime code is vendored here. The existing installer and updater do not manage this catalog. No automatic installation, account synchronization or hook registration is added.

## Action selection

Help, Meeting, Learning, English, Job Search and Property Search use a short menu for bare invocations and neutral starter prompts. Explicit requests go directly to the chosen action. Menu display has no storage or network dependency. Writing workflows perform the requested edit or draft. Each skill uses an Always, Modes, Settings and References structure. Shared rules, Help catalogue commands and the product handoff block are generated from project sources.

## Help discovery and meeting continuity

The [task index](../skills/skilldock-help/references/tasks.md) is generated during runtime sync from native entries, the pinned third-party selection and [bilingual task labels](../integrations/tasks.txt). It ships with Help. A bare menu needs no catalogue scan. Recommendations are model-guided. The reference carries task, source and known limits without upstream instructions or local installation history. The offline doctor covers SkillDock only. Help can consult an explicitly selected, scope-matched local routing profile. Profiles supply routing preferences and known requirements. Session evidence and the normal privacy rules still determine what Help can recommend and cite.

[Meeting](meetings.md) uses the selected brief and notes as evidence. Numbered questions join the two stages. The user selects what continues into an existing workflow, with minimal context or copyable text when direct invocation is unavailable. The optional private checkpoint uses Agent Handoff. No new service, store, hook or automatic dispatch is required.

## Learning Copilot

Both learning skills share a private repository binding, pending draft directory and generated Study Hub procedure. They use authorized host access on demand, compare pending edits with the remote revision and require an explicit sync request.

The [study workflow](../skills/skilldock-learning/SKILL.md) uses host-visible course material and private Markdown notes. The optional learning index links existing study files. Note edits rely on the host's file access and cooperative checks. English lesson archives have their own storage.

## Job discovery

[Job Search](../skills/skilldock-job-search/SKILL.md) separates broad, date-bounded discovery from deeper verification. One set of numbered leads feeds a short brief and the complete list. Each lead separates recommendation, listing evidence and application-route status. The Direction cell uses one fixed label, and unsearched or out-of-scope groups are recorded as coverage gaps. Routine scans use available application IDs read-only and leave inbox refresh and record maintenance to separate requests.

## Responsibility map

```text
User request + task-specific overrides
                 |
         Host AI selects a skill
                 |
     +-----------+--------------------------+
     |                                      |
 Markdown workflows                  English learning skill
 Polish / Prompt rewrite             grammar / life and work scenarios / resources
 PR comms / Work messages             private progress and lesson history
 Jobs / Property                            |
 Product / UX / Technical                    |
     |                               TypeScript local helpers
 host-authorized browsing            store.ts / audio.ts / learning.ts
 and existing connectors                    |
                                     Private state + generated WAV
                                            |
                                  Manual JSON / Markdown / HTML export
```

Workplace guidance is implemented as Markdown instructions and conditional references, including English rehearsal and AI-system technical design. It adds no runtime service or storage format.

The host supplies the language model, web access and account permissions. Skills do not implement those services. English is a plugin package around one independently installable skill and its local scripts; it currently has no MCP service, backend or mobile app.

## Agent handoff

[Agent Handoff](../skills/skilldock-agent-handoff/SKILL.md) defaults to an inline checkpoint that the receiving chat can read without a skill loader. It reads project entry instructions and relevant README workflow pointers for an authorized write into an existing project record. Partial workflows retain their authoritative sections and use a private checkpoint only for missing context. Report inaccessible or conflicting records before writing.

Saved standalone checkpoints preserve prior revisions and the chat’s last-read baseline. The history procedure handles observed conflicts and divergent candidates. These are cooperative editing rules. Use an authorized attachment or inline text when the receiving chat lacks shared access. Attachments carry source, revision and access limits. Coding handoffs identify uncommitted work separately from the commit.

## Code and data boundaries

| Location | Purpose | Public? |
| --- | --- | --- |
| `skills/<name>` | Twelve standalone task workflows and Help | Yes |
| `plugins/skilldock-english/skills/skilldock-english` | Single canonical English skill and helpers | Yes |
| `.agents/plugins/marketplace.json` | Local plugin discovery catalog | Yes |
| `scripts/catalog.ts` | Canonical installation catalogue, Help descriptions and starter prompts | Yes |
| `scripts/install-skills.ts` | Preview/install/update with backups and installation receipts | Yes |
| `perth-property-intelligence/` | Optional local research CLI, fictional examples and tests | Yes |
| `plugins/skilldock-updates` | Canonical Update skill and optional session-start checker plugin | Yes |
| `updates/manifest.json` | Published per-skill content hashes and suite version | Yes |
| `<destination>.skilldock-state` | Installation baselines and receipt history | No |
| `evals/cases.json` | Synthetic behavioral cases and optional per-case fixtures | Yes |
| `evals/rewrite-maps/` | Rule maps and AI-scored source-guided comparisons | Yes |
| `plugins/skilldock-english/learning-records/plans/<plan-id>` | Explicitly published, curated Markdown learning materials and progress, separated by selected plan | Yes |
| `CODEX_HOME/extension-profiles` | Personal defaults | No |
| `CODEX_HOME/extension-data` | Learning and research records | No |
| Configured existing application tracker | Job applications source of truth | No |

`CODEX_HOME` defaults to `~/.codex`; English data can use `ENGLISH_LEARNING_HOME`. The installed skill discovery path is separately selected by `--dest`. Choosing another skill folder does not automatically relocate personal data.

## Helper boundaries

- Shared CLI guards compare resolved entry points. Standalone writing skills include generated link validators. The canonical checker supports selected formats for saved drafts.
- `runtime/study-drafts.ts` is bundled with Learning and English. Save writes a new private pending file and verifies its bytes. Inspect compares one session and its index at a pinned Git revision. The host verifies authorization, remote identity, visibility and publication separately.

- `store.ts` validates state, locks local writes, checks expected revision, retains document history and performs atomic replacement. It rejects conflicting imports. Reimporting identical documents and audio preserves the archive revision. The schema 1 state and a revision-keyed evidence file share a lock. The evidence file includes historical snapshots and is replaced first. Reads apply evidence only to matching document IDs, revisions and snapshot digests. If the evidence index is damaged, reads try the previous index and report unknown details for unmatched snapshots. A successful mutation preserves the damaged bytes before replacing the index. Revising learning material resets progress on that revision while retaining prior evidence in history. Legacy review labels stay ambiguous.
- `audio.ts` uses an installed macOS Australian voice, validates nonempty PCM WAV, checks content identity and caches voice/rate variants. It does not download engines or call a paid provider.
- `learning.ts` exposes commands and readable/portable export. Selected exports load media only for selected lessons. Export validates total JSON byte size and each audio base64 length against shared import limits before creating files. JSON archives include those lessons' histories; Markdown/HTML expose current text. HTML escapes lesson content and embeds generated audio, without executing imported markup.
- `install-skills.ts` uses a sibling install lock and backs up differing folders outside the discovery tree. Replacement is recoverable per skill, not a transaction across the selected skills. Staged files live outside the discovery directory to avoid transient duplicate skills.
- Plain installs require an explicit client target. The 0.6.1 managed-only command can infer a host only at a recognized canonical discovery path. The default skill selection is computed per client and omits the standalone Update skill when that client's user-level configuration enables the Updates plugin. Protected updates report the specific reason a copy cannot be replaced.
- `runtime/fragments/` holds shared prompt wording. The runtime sync script expands inline rules and generates self-contained Hub references, including a Git content check for Unicode file names. Discovery, UX and Tech share one handoff block with source revision, scope, constraints, evidence and acceptance. The [prompt style checks](prompt-style.md) verify generated content and enforce regular limits.

## Portability and evolution

The optional property CLI stores manually imported observations in an append-only SQLite database. It rejects stale observations within a transaction and retains raw imported JSON. Its cost model sums only supplied inputs. It accepts explicit database and input paths; keep live data under private storage such as `CODEX_HOME/extension-data/property-opportunity-search`. Runtime data, database and report directories under the public helper are ignored by Git. This helper is separate from installed skills and runs on demand.

Manual export/import works without sharing model accounts. Public English plugin `learning-records/` Markdown is a separate, opt-in path for sharing curated notes through Git; it is not the helper archive and is not imported or synchronized automatically. Pull a current base, inspect concurrent edits and resolve conflicts explicitly before publishing. Neither approach automatically relays phone changes or synchronizes live folders. A future remote access layer should reuse the data rules and add explicit identity, authorization and conflict semantics; plugin packaging alone cannot provide that.

The repository runs strict TypeScript checking with pinned Node 24 declarations. The compiler and declarations are development tools. Installed helpers use Node built-ins and the client still owns model and service access. GitHub Actions runs the tests, metadata checks and full Ruby YAML parsing on Ubuntu. The local handoff checks run on macOS before pushing.

## Published update checks

The optional update plugin performs bounded public GitHub checks with a 24-hour success cache and a ten-minute failure retry. Offline doctor separates local information and items needing attention. It leaves host hook activation unverified. Automatic notices cover installed updates and same-version plugin mismatches. Doctor compares plugin content with a validated cached manifest when available. An explicit inventory can still list missing optional skills. It never installs skills. The Update workflow offers review, then uses a pinned checkout and receipt-protected installation after consent. Receipt writes share the installer lock; the check cache has its own lock. Task skills remain independently usable. See [update design and release procedure](updates.md).

The local `scripts/message-links.ts` formatter and validator use only Node built-ins. They check reference lines and the selected compact PR format in supplied artifacts, with shared fenced-code exclusion for link and structure checks. HTTP method/path expressions remain prose, while other resource references are checked. Global chat-output interception is supplied by the host and is not configured here. Writing preferences live outside the public source under `extension-profiles/writing.md`.

If a skill replacement succeeds but its receipt cannot be saved, the installer restores the previous managed directory before returning the failure. A protected retry can then validate the same baseline. This recovery handles reported write failures, while process termination still requires inspecting backups and receipts.

## v0.2.0 cross-agent boundary

The canonical catalog and existing skill roots are unchanged. `scripts/targets.ts` selects discovery destinations; `scripts/artifacts.ts` generates contained installations with canonical helpers; `scripts/build-plugins.ts` generates both native marketplaces/packages. `runtime/paths.ts` defines opt-in shared data resolution. Committed generated snapshots keep source plugins self-contained and are checked by `scripts/sync-runtime.ts`.

The updater's `engine.ts` owns release/cache/planning, `cli.ts` selects host paths and arguments, and `adapters.ts` formats notices. `updates.ts` preserves the old entrypoint. Each host has an explicitly selected hook file, avoiding a default hook plus declared-hook duplicate. Source and artifact hashes are distinct; schema-1 source fields remain readable. See [cross-agent architecture and limits](cross-agent.md). No MCP layer, personal migration or new service is introduced.


## Career and Property archives

Career publication projects reviewed fields from the local tracker into a dated, read-only summary. It keeps application evidence and mail reconciliation in the original tracker. Property keeps opted-in observations and decisions in portable formats. Its SQLite query data can be rebuilt from selected archives into a new file. A shared action vocabulary sits above those different data models. Authorization and storage verification occur at the selected repository, and published source contains no user bindings.
