# SkillDock prompt style

SkillDock is personal tooling. Keep reusable instructions in the existing skills and personal settings in the configured private profiles. Use English for skill bodies and preserve bilingual triggers. A profile can supply preferences. It cannot authorize actions or override safety rules.

## Skill structure

Begin with frontmatter and a title. Write a description of at most 300 characters that explains when to use the skill. Introduce the purpose and boundary in a short paragraph.

| Section | Content |
| --- | --- |
| Always | Keep the privacy, consent, external-action, data integrity and evidence rules in the body. Aim for at most ten concise rules. |
| Modes | For each mode, identify the trigger, required inputs, reads and writes, steps, output and when to stop. Include an output template and one worked example. Make explicit requests bypass the menu where the workflow permits it. |
| Settings | Document supported fields, defaults and how to continue without the private profile. Keep existing private filenames stable. |
| References | Link to self-contained procedures and say when to read them. Keep rules that must apply even if a reference is skipped inline. |

Aim for 8 KiB per `SKILL.md`, including frontmatter, and at most 400 Unicode characters per prose paragraph or list item. Keep examples, tables and templates readable. Write rules in the present tense. Record superseded decisions in Git or the validation history.

## Examples and fragments

- Show the command for the selected host. Codex uses `$skill-name`. Claude Code uses `/skill-name` or `/plugin-name:skill-name` for plugin installations. The OpenAI starter in `agents/openai.yaml` uses Codex syntax for its own client.
- Keep the reusable wording in `runtime/fragments/`. `node scripts/sync-runtime.ts` expands Help, command guidance, menu selection and data-root fragments inline and copies the shared Hub reference into each participating skill. Inline rules remain available to agents that never open a reference.
- Edit the request in the Codex example inside a managed README or [prompt guide](examples/prompts.md) block. The sync command derives the other client forms from the same request. Keep host-neutral request text in skill bodies so help can render the right command.

## Checks and existing exceptions

`node scripts/check.ts` checks the title and four section headings, byte and description budgets, prose length, known patch-history phrasing and generated content. It measures wrapped prose as a paragraph and skips fenced examples and Markdown tables for prose checks. The checks do not establish whether each mode has adequate examples or whether a model follows the rules.

`scripts/prompt-style-baseline.json` is empty after the 0.8.0 rewrites. It previously recorded Phase 0 gaps. Missing sections, size limits, paragraph counts and maximum lengths are bounded per skill, and each grandfathered history phrase can occur only as often as recorded. New skills must meet the regular limits. Tighten or remove the baseline entry when a skill is rewritten. Use the printed gaps to guide the rewrite rather than adding allowances for regressions.

After a prompt changes, review the safety rules against the previous revision and compare the same supplied-input cases. Record model results separately from static checks.
