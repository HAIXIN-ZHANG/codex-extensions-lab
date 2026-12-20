# Third-party skills

This is the shared selection catalog for Codex and Claude Code. It records upstream repositories, exact revisions, selected folders and deliberate installation adjustments in [manifest.json](manifest.json). It is not a claim that a particular computer or chat account has installed them.

The catalog contains 132 skills from eleven upstream packages:

| Package | Selected skills | Purpose |
| --- | ---: | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) | 1 | Interface critique, typography, layout and refinement |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 1 | Local design-system, palette and typography search |
| [PM Skills](https://github.com/phuryn/pm-skills) | 69 | All active product-management skills; migrated redirects excluded |
| [Product Engineering](https://github.com/phuryn/product-engineering) | 3 | Full code-review, intended-vs-implemented and shipping-artifacts skills |
| [Marketing Skills](https://github.com/coreyhaines31/marketingskills) | 6 | SEO, site structure, schema, social posts, copywriting and content strategy |
| [XHS Skills](https://github.com/davidai1024/xhs-skills) | 3 | Xiaohongshu writing, titles and post copy |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | 1 | Company websites; invoked as `design-taste-frontend` |
| [Superpowers](https://github.com/obra/superpowers) | 15 | Planning, development, testing, debugging and review |
| [Emil Skills](https://github.com/emilkowalski/skills) | 20 | Animation, gestures, interaction craft and design engineering |
| [UI Skills](https://github.com/ibelick/ui-skills) | 12 | Interface standards, accessibility, motion performance and visual tools |
| [Unslop](https://github.com/heydamir/unslop) | 1 | Refine AI-looking interfaces; CC BY 4.0, Damir Sokolovsky |

PM coverage includes product discovery (13), market research (8), product strategy (12), execution (18), go-to-market (6), marketing/growth (5), data analytics (3), AI shipping (3) and toolkit (4). The three AI-shipping files in the pinned PM snapshot are relocation notices, not implementations. They are replaced by full implementations from the pinned Product Engineering repository, keeping the same skill names. Previous local copies were backed up. All selected folders, exact identities and excluded redirects are enumerated in the manifest.

## Task discovery

[Task labels](tasks.txt) provide one primary category per native or selected third-party name, English and Chinese terms, and optional known requirements. Edit the labels with the source catalogues. Run `node scripts/sync-runtime.ts` and refresh the release manifest when publishing changed skills. The generated [Help index](../skills/skilldock-help/references/tasks.md) attributes third-party entries to the pinned repositories. Validation rejects missing or duplicate mappings, conflicting names and invalid categories. A blank constraint means unknown. When changing pins, read each selected SKILL.md (including distinct host variants) and check the labels for file saves, web searches and their triggers. These are disclosures about upstream instructions, not runtime enforcement or permission to act. No installation receipts, local paths or upstream instructions go into Help.

## Reproduce on another computer

Ask the receiving agent to read this document and the manifest, then install the selected folders from their pinned revisions into the discovery path supported by that client. The standard Codex skill installer accepts `--repo`, `--ref`, `--path`, `--dest` and `--name`. Use the manifest's host-specific source path when present; otherwise use `path`. Use `name` for the installed folder, notably `design-taste-frontend` rather than its source folder basename. Claude Code can consume the same folder contents in its own user skill directory.

Before any writes, inspect both user and project skill locations for collisions. Existing differing folders must be preserved and reported, not overwritten or silently merged. Install in staging first, retain upstream root licenses/notices, apply only documented transforms, validate skill frontmatter and local resources, and compare installed file hashes. Record actual host paths, source revisions, local transforms and hashes in a private installation receipt. Keep previous receipts when performing a later authorized update. Do not put machine paths, credentials or account information in this public catalog.

The current desktop environment exposes Codex skills from `CODEX_HOME/skills`; other clients may use `~/.agents/skills`. Select the actual host's discovery path instead of installing duplicate copies into both. Claude Code user skills live in `~/.claude/skills`. Local Claude Code installation does not upload skills to the ordinary Claude chat account. Skill files are available after the host reloads its skill catalog; file verification alone does not establish UI discovery or behavior.

## Trial boundaries

- Install skill folders only. Do not run the repositories' one-click installers, add marketplace plugins, modify global agent instructions, register hooks, connect services or install runtime dependencies as a side effect.
- Taste includes a skill-scoped `Stop` hook in upstream `SKILL.md`. Remove only that top-level frontmatter field for this trial, as recorded in the manifest. Keep its manual gate scripts and other instructions. This is a disclosed local adaptation, not an unchanged upstream copy.
- Impeccable's launcher can download an engine on first use. Its command workflow and browser checks need separate runtime verification; installing the folder does not prove the engine is present.
- Emil, UI Skills and Unslop are installed as standalone skill folders. Some workflows use local editors, browser capture, libraries or video tools. Those dependencies and any service integrations are not installed by this selection. Unslop's upstream attribution and CC BY 4.0 license are retained.
- UI UX Pro Max's local search requires Python 3. Taste's checks require Node.js 22+ and a Chromium browser. Browser workflows require host permissions and a runnable project. No runtime package manager installation is included.
- Some PM workflows, including live polls and Q&A, describe external services. Their instruction files are included, but those services remain disconnected. Optional integrations mentioned by SEO skills are also not authorized by installation.
- Stitch, Exa and Ahrefs are deferred. Installing local skills does not authorize paid services, automatic external submissions, account creation or publication.
- Project rules and the current user task determine which skills apply. Installed skills should not all be invoked on every task. Plugin slash commands and session hooks are not reproduced by copying standalone skill folders.

## Updates and ownership

`node scripts/check.ts` validates the catalog's schema, fixed revision pins, source paths, unique skill names, no-hook/no-service policy and supported transforms. These offline checks do not verify remote availability, local installation or model behavior. Installation receipts remain private and independent of this catalog.

The manifest is the desired selection, not synchronized installation state. SkillDock's own updater does not manage these third-party folders. Updates require reviewing a new upstream revision, updating the pin, preserving local changes/history and validating each target again. Git sync transfers the catalog; it does not automatically install skills on another computer or transfer service authorization.

Upstream authors retain their respective copyrights and licenses. Selection catalog maintained for SkillDock by Jar & Prince Explore the World; no third-party authorship is claimed. Upstream source remains outside this repository.
