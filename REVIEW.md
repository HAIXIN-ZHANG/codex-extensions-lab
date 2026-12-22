# SkillDock review standard

Review the complete diff against its intended base. Apply the base revision's rules to the changed files. Treat proposed changes to these rules as reviewable changes themselves. Use [AGENTS.md](AGENTS.md) for project boundaries and check commands, and [the development handoff](docs/development/current.md) for active work.

## Block merging when

- Private profiles, drafts, transcripts, credentials, local backups or raw model runs appear in source or installable artifacts. The [curated public English records](plugins/skilldock-english/learning-records/README.md) are an explicit source exception.
- A skill broadens reading, writing, installation, sync or publication beyond the user's authorization, or a helper can overwrite unrelated or newer data during retry, recovery or migration.
- A package omits a required runtime file, references files outside its installed root, or carries unrelated material. Preserve intentional host differences, valid manifests, contained imports and one declared hook per supported host. See the [package boundary](docs/cross-agent.md#package-boundary).
- Required checks fail, a change breaks a supported workflow without a deliberate migration, or a material behavior change lacks a representative regression scenario. Keep implementation checks, synthetic model runs and observations from an actual installed client separate.
- A release changes shipped files without updating the applicable versioned metadata and the release manifest. Verify the generated release artifacts and preserve managed installation and backup behavior. Follow the [release procedure](docs/updates.md#publishing-a-release).

## Leave as review suggestions

Suggest clearer examples, narrower triggers, simpler names or layout improvements when the existing change is still usable and safe. Flag gaps in untested clients or environments with their practical consequence. Report observed failures and missing evidence separately, citing the file or check that supports each finding.

Summarize the behavior change, tests actually run and relevant limits in the handoff or PR. Use synthetic fixtures and report aggregate evaluation results in the repository. Keep raw replies and private traces outside source.
