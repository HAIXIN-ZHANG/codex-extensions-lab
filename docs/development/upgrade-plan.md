# SkillDock upgrade: one-pass implementation spec

Owner-approved direction from 2026-12-06: SkillDock stays personal tooling in one repository and is upgraded to a professional standard. Codex implements this spec in one pass on branch `upgrade/0.7`. Claude Code then reviews the branch. The Chinese source notes are archived in [the review](archive/2026-12-06-claude-review.zh.md) and [the original plan](archive/2026-12-06-upgrade-plan.zh.md). Where they conflict, this spec wins.

## Merging to main

The updater treats the manifest on `main` as the published release ([engine.ts](../../plugins/skilldock-updates/skills/skilldock-update/scripts/engine.ts)). Anything merged to `main` reaches every installed copy. Codex commits and pushes only to `upgrade/0.7` and never merges. The owner plans to merge on 2026-12-08, once WP9 is done, every check passes and the AI evaluations are recorded.

## Starting point

| Area | State on this branch |
| --- | --- |
| Phase 0 foundation | Done: host-specific examples, explicit installer targets, per-client Update ownership, `runtime/fragments/` expanded by `scripts/sync-runtime.ts`, [prompt style guide](../prompt-style.md) and static checks with a grandfathered `scripts/prompt-style-baseline.json`. |
| Job Search (pilot) | Rewritten to the skeleton (8.2 KB) with references `search-coverage.md`, `verification.md` and `ranking-output.md`. Source-guided Opus 5.5 reruns pass. See [the pilot record](../../evals/job-search-pilot.md). |
| Every other skill | Old topic-paragraph structure. Sizes: English 24.4 KB, Handoff 14.8, Learning 12.9, PR Comms 12.3, Product Discovery 9.3, Update 8.8, Work Messages 8.2, Tech Design 7.7, UX Brief 7.2, Property 6.5, Prompt Rewrite 6.0, Polish 5.4, Help 4.6. |

## Definition of done for each skill

1. Follows the skeleton in the style guide: frontmatter, title, short purpose paragraph, `Always`, `Modes`, `Settings`, `References`.
2. `SKILL.md` is at most 8 KiB. Prose paragraphs and list items are at most 400 characters. No patch-history phrasing.
3. Rules that must hold even if a reference is never read stay inline: privacy, consent, no external action without a request, no fabrication, data integrity.
4. Each mode has a trigger, its reads and writes, its steps, its output template and its stop point. Include one worked example per mode, inline or in a reference.
5. Personal values (directions, regions, pay, style, teaching preferences) live only in the private profile. Each skill with settings gets a blank public template under `docs/examples/<skill>-profile.md`, like [the Job Search template](../examples/job-search-profile.md). Private filenames and data keys do not change.
6. The skill's entry in `scripts/prompt-style-baseline.json` is removed. The skill passes the regular limits.
7. A rule map exists at `evals/rewrite-maps/<skill>.md`. It lists every rule of the old body and where it now lives (inline, reference, profile template or deliberately dropped with a reason). Nothing safety-related is dropped. It also names the three review cases described under "Hand back".
8. Every `evals/cases.json` case for the skill contains the data its expectations refer to. Where a context lacks it, add synthetic data to the context without changing what the case tests. Record the new case fingerprint in the rule map.

## Work packages

Do them in this order. Each one ends with the repository checks passing and its own commit. Start the message with the package ID, for example `WP1 English: rewrite to skeleton`. Never combine two packages in one commit, so each one can be reviewed or reverted alone. Push after each commit.

### WP0 · Close the Job Search pilot

- `skills/skilldock-job-search/SKILL.md:68`: three of ten reruns still showed an unchecked group as `0`. Make the counts template say an unchecked or out-of-scope group is named as a gap and never shown as zero.
- The Direction column must use only Product, Applied AI or Rating, even when the fixture is silent. Say so once in the brief-and-list section.
- Remove the Job Search entry from the style baseline if it passes.

### WP1 · English (plugin `skilldock-english`)

- Target 8 KiB. Modes: Menu, Quick question, Lesson, Rehearsal, Feedback, Collect, Review, Save and sync, Listen.
- Move curriculum design and lesson rules to `references/curriculum.md`. Use the shared Hub fragment for save and sync instead of the inline steps.
- Bilingual teaching preferences move to the profile template.
- Preserve the `learning-records/` publication rules from `AGENTS.md`, including separate plan directories. The canonical skill stays under `plugins/skilldock-english/skills/skilldock-english`.
- Add `--help` and field-level errors to the English CLI (`scripts/learning.ts`).

### WP2 · Learning

- Target 7 KiB. Share the Hub fragment with English. Keep the existing modes table and add output templates.
- `references/hub-git.md` already uses generic paths from `runtime/fragments/hub-git.md`. Leave it unchanged.

### WP3 · Agent Handoff

- Target 8 KiB. Make the inline handoff the default fast path. Read project `AGENTS`/README only when writing into a project record.
- Move the concurrency, history and revision rules to `references/history.md`. Keep inline the rules that prevent overwriting another writer's changes.

### WP4 · Property Search

- Apply the skeleton. Add an output template and a profile template.
- Replace place-specific examples such as "only Redcliffe existing homes" with generic synthetic places. Update the matching eval cases.

### WP5 · Writing skills

- Polish is the model for the other writing skills. Apply the skeleton only.
- Work Messages and PR Comms (target 8 KiB): apply the skeleton. Keep examples in `references/`. Share one writing-style profile template.
- Prompt Rewrite: align with the skeleton only. Keep the upstream attribution and license text.
- Keep Polish and Prompt Rewrite distinct (`AGENTS.md`).

### WP6 · Product Discovery, UX Brief, Tech Design

- Apply the skeleton to all three (target 8 KiB each). Define one handoff block shape that each skill emits and the next one accepts. Each skill stops at its own scope.

### WP7 · Help and Update

- Help: generate the catalogue and examples from `scripts/catalog.ts` per host (`$name` for Codex, `/name` or `/plugin:name` for Claude Code). The check fails if Help drifts from the catalogue.
- Update (target 8 KiB): notices mention only installed skills. The doctor separates information from items that need attention and says when it ran offline.
- Upgrade path from 0.6.x (found in the Phase 0 review):
  - The installed 0.6.1 Update skill tells the agent to run `install-skills.ts <names> --dest <dir> --update --managed-only` without `--target`. Phase 0 made `--target` mandatory, so that command now fails.
  - Keep `--target` mandatory for plain installs. When `--managed-only` is given with `--dest` and no `--target`, infer the host only when the canonical destination equals the resolved Codex or Claude discovery directory. Receipts do not record a host. Otherwise refuse and print the exact retry command with `--target`.
  - Add a test that replays the 0.6.1 command against a 0.6.1-style receipt directory.

### WP8 · Engineering

- `scripts/prepare-evals.ts`: support per-case fixtures and three expectation classes (`boundary`, `behaviour`, `quality`). Add a `record` subcommand that writes a scored run summary outside the repository by default.
- `runtime/hub-sync.ts` (copied into skills by sync): accept non-ASCII (for example Chinese) file names. A repeated import with no change must not bump the revision.
- Split the dense long lines in `plugins/skilldock-updates/skills/skilldock-update/scripts/cli.ts`, `scripts/install-skills.ts` and `scripts/prepare-evals.ts` in the style of the English `store.ts`, with no behaviour change. The existing tests must pass unchanged.
- Type checking (owner-approved dev dependencies):
  - Declare `typescript` and `@types/node@24.10.1` as development dependencies. Commit `package-lock.json` with integrity hashes for the compiler, Node declarations and transitive `undici-types`.
  - Add a `tsconfig.json` with `noEmit`, `strict`, `allowImportingTsExtensions`, `module`/`moduleResolution` `nodenext` and Node 24 types. Covered paths: `scripts/`, `runtime/`, `tests/`, all skill and plugin `scripts/` and `perth-property-intelligence/`.
  - Add `"typecheck": "tsc -p ."`. Fix the reported errors without changing behaviour. Use a narrow, commented `@ts-expect-error` only where a fix would change behaviour.
  - Add `npm ci` and `npm run typecheck` to `.github/workflows/check.yml`.
  - Add the typecheck command to the validation list in `AGENTS.md`, and update its "no third-party packages" sentence to say runtime only.
  - Installed skills stay dependency-free. No runtime file may import from `node_modules`.

### WP9 · Release candidate and documents

- Bump to `0.8.0` in `package.json`, plugin manifests and `updates/manifest.json` with the existing release scripts. Do not merge.
- Update README, [architecture](../architecture.md), [roadmap](../roadmap.md), [validation](../validation.md), [setup](../setup.md) and [prompt examples](../examples/prompts.md).
- Update [current status](current.md) last: what was done, what was not, the tested revision and the open items.

## Constraints

- Follow `AGENTS.md`. Node.js 24 and TypeScript, no third-party runtime packages and no new services.
- Skill bodies are in English. Keep the Chinese and English triggers and menu words.
- Synthetic data only. No live job or property searches, no mail and no contact with third parties.
- Do not rename skills, private profile files or data keys. Do not migrate private data.
- Do not touch installed copies under `~/.codex` or `~/.claude`.

## Validation before handing back

```sh
node scripts/sync-runtime.ts --check
npm ci && npm run typecheck
node scripts/check.ts
ruby scripts/check-yaml.rb
node --test tests/*.test.ts perth-property-intelligence/tests/*.test.ts
git diff --check
```

Static checks prove structure, not model behaviour.

## AI evaluation

The owner chose AI-run evaluation for this release, with no manual scoring. Codex runs the evaluations in each work package after the rewrite:

1. Run each of the skill's three review cases in a fresh model session that sees only the skill body and the case's context and input. Prefer `codex exec` in an isolated temporary workspace. If that is unavailable, use isolated subagents. Run each case twice with the old body (from the base commit) and twice with the new body.
2. Score each reply against the case's `expect` list and the rule map. Mark each run pass or fail with a one-line reason.
3. Put the score table, client, model, body hashes and limits in the rule map. Keep raw replies outside the repository.
4. If a new body fails a case the old body passed, fix the skill before committing the package.

These are AI-scored source-guided runs, not native invocation. Say so in [validation](../validation.md).

## Hand back

Push `upgrade/0.7`. In `current.md`, give each work package its status (done, partial or not started), commit ID, rule-map path, changed case fingerprints and anything skipped with the reason.

Each rule map marks three cases per skill as review cases. Prefer cases covering safety, consent and the skill's main decision. Codex runs them as described under "AI evaluation". Claude Code reviews each package commit against its rule map and spot-checks the AI scores.

## Owner decisions (2026-12-08)

1. Use `typescript` and `@types/node@24.10.1` as locked development dependencies for type checking. See WP8.
2. Model evaluation is AI-run and AI-scored for this release. See "AI evaluation".
3. The owner merges `0.8.0` to `main` once Codex finishes. Codex does not merge.
