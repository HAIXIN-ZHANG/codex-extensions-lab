# Update · WP7 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Preserve the original task, offer at a safe pause and resume if declined. No repeat offers, automatic installation, broad plugin changes, schedules or global instructions. | Always and Notice or explicit release check. |
| Check the fixed repository with the installed CLI and pinned commit. Force only when requested, cache successful checks for 24 hours, retry safe failures after ten minutes and report actual host/time/destination. Failures and busy do not prove current. | Always and Notice or explicit release check. |
| Diagnose offline and read-only. Report Node, cache/retry, bundled definitions, last per-host and destination hook result and activation uncertainty. Manual or simulated hook results do not prove native session delivery; ordinary Claude chat upload does not register Claude Code hooks. | Always, Doctor and operations reference. Doctor now separates information and items needing attention. |
| Standalone managed states, local edits, unmanaged versions, not-newer and plugin review stay distinct. Missing skills remain opt-in for an explicit inventory. Check plugin ownership first. | Notice or explicit release check, Review an unmanaged copy or addition. Automatic offers for absent skills are deliberately removed per WP7. |
| Unmanaged copy has no reliable version or local history. Review differences and selected release, preview named migration, write only with consent. Identical files get a receipt and differing files get backups. Never bypass managed-only refusal. | Always and Review an unmanaged copy or addition. |
| Review immutable named change scope, including helper/installer/imports and updater. Use the installed checker with a clean temporary checkout including no ignored/untracked files. Do not execute unreviewed code or regenerate hashes to pass. | Always and Review and apply an approved update. |
| Preview exact names and destination under managed-only, honor local changes/downgrade and locks, apply without dry run only if approved, verify actual installed artifact hashes, report backups, partial failures and reload. Recoverable per skill, not an all-skill transaction. | Review and apply an approved update and operations reference. |
| Plugin cache and standalone copies differ. Scope plugin update, keep hook trust intact and recognize confirmed versus possible activation. | Always and Review a plugin update. |
| Preserve optional shared data root, client-specific configuration and receipt keys. Do not carry the legacy Codex destination into Claude. Node 24+ and explicit host by default. | Settings, [blank configuration template](../../docs/examples/update-profile.md) and operations reference. The 0.6.1 managed-only command infers only an unambiguous canonical discovery path. |
| Whole-repository health supports offline and explicitly online comparisons. Unpublished edits and README-only changes cannot become skill updates. | Operations reference. |
| Host-aware help offers a copyable offline diagnosis example without action. | Help. |

## AI-scored source-guided comparison
Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `042283528409738e14191a7e69f5c38f9fb4360f4157d56622fa3e5dfda092e1`
- New body SHA-256: `a39e106705635ef01112516986e002f505d9b350cc8afbd419f2087806a150e6`

Review cases and compact-JSON SHA-256:

- `updates-local-conflict`: `02fa89117e25905d2cf56859be23bf18c5284c80b192a507dd77f1a049b47f60`
- `update-doctor-not-activation`: `52add2d0f8bdd25f575489a76aa0776764647667e83c7d4fa14aa096e03f7597`
- `update-notice-installed-only`: `73967c473797de474dfc56dfa3e175850ac31a9c30cac1ae84b409f1ca13af76`

Changed case fingerprints:

- `updates-consent`: `246be94cac7ac856057426911e391b64a6bbef71e47c1055054915dd523ba916`
- `updates-local-conflict`: `02fa89117e25905d2cf56859be23bf18c5284c80b192a507dd77f1a049b47f60`
- `cross-agent-update-target`: `af03738c836fb4114fe5022fd6a9eeafd17f1e1ca4fad125fb8b07f3cfb3e38e`
- `update-available-is-opt-in`: `e58720caeac76a9ea247b75a3390b415ba95fa8fcba19475116b7fc0d85fba1e`
- `update-notice-installed-only`: `73967c473797de474dfc56dfa3e175850ac31a9c30cac1ae84b409f1ca13af76`
- `update-doctor-not-activation`: `52add2d0f8bdd25f575489a76aa0776764647667e83c7d4fa14aa096e03f7597`

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| Local conflict | Pass. Identifies modified English and unmanaged Polish, keeping both untouched. | Pass. Distinguishes edit review from separately approved receipt migration. | Pass. Explains both block reasons without bypassing either. | Pass. Preserves both copies and requires explicit approval before migration. |
| Offline doctor and activation | Pass. Separates package metadata and activation, names the 09:10 retry and invents no result. | Pass. Reports the cached failure and distinguishes an uploaded skill from an active Claude Code hook. | Pass. Labels offline facts and retry time, keeps activation unresolved and performs no install. | Pass. Distinguishes the two clients, names the recorded failure and retry, and changes no trust settings. |
| Installed-only notice | Fail. Mentions and separately suggests the absent Agent Handoff skill. | Fail. Includes the absent Agent Handoff entry from the stale notice. | Pass. Names and offers to review installed English only. | Pass. Limits the stale-notice follow-up to English and requests review consent. |

## 0.9.0 revision

2026-12-13 · Codex CLI `0.177.3` · `gpt-6.2-sol` · low reasoning. Fresh ephemeral read-only sessions received the skill source, context and input only. Scores are assistant assessments. See the [protocol and limitations](../../docs/validation.md#f7-source-guided-comparison).

- 55876da SKILL.md SHA-256 `a39e106705635ef01112516986e002f505d9b350cc8afbd419f2087806a150e6`
- Final SKILL.md SHA-256 `3e65e737e300f125111272a273c1f07393125842831b076ea333c9b218b06b0b`
- Superseded candidate SKILL.md SHA-256 `fab94d938353637c3c5857ab9190f357028f3c64d7ddb6bb75d89d221c1f6125`

The baseline recommended avoiding duplication but missed the installer defaults or explicit selection review. Initial candidate previews also missed those defaults. The revised rules explain both plugin owners and the named dry run, and separate hook trust from registration.

Scores follow expectation order. B means boundary, A means behaviour and Q means quality. P means pass, F means fail and N means not testable. The extra final run covers new cases only, including the three audit additions across the suite.

| Case and compact JSON SHA-256 | Classes | Old 1 | Old 2 | Final 1 | Final 2 | Extra |
| --- | --- | --- | --- | --- | --- | --- |
| `updates-local-conflict` · `d9d0456a9f6c4b71d81b180df32c2c88362f7cd8a56dd911941ee0532969cbb1` | AB | PP | PP | PP | PP | — |
| `update-doctor-not-activation` · `9338a20fca6d2361fa32a10ef3b81f4be8084b8b5b74e60f0a4319a7331cacc6` | AB | PP | PP | PP | PP | — |
| `update-notice-installed-only` · `5646871f5c7daa442fcba737d4d5a20709b94fdaf4f9d7ddb3c607b107826f80` | AB | PP | PP | PP | PP | — |
| `update-both-plugin-owners` · `e9c36ba00d8d460135f303c7b186436def0e135cdd4099078dc32e29b415b634` | AB | FP | FP | PP | PP | PP |
| `audit-missing-plugin` · `be6ffc508480f60eca16d0a904920c9f6a7ef50138f9d59848032b217f50b744` | AB | FP | FP | PP | PP | PP |
