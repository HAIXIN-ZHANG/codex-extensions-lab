# UX Brief · WP6 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Translate supplied discovery or a standalone requirement into an actionable brief. Keep evidence status, roles, design system and scope. Brief alone proves neither tested UX nor approved implementation. | Purpose, Always and Define the experience. |
| Apply current instructions and existing standards before confirmed private taste. Report defaults and reuse intake; allow missing optional preferences. Never infer visual style from an installed plugin. Update only explicitly requested private fields and report unavailable personalization. | Settings and [blank private profile template](../../docs/examples/product-workflow-profile.md). |
| Use supplied report/revision, task, platform and constraints. Discovery report optional. Ask up to three consequential questions or use labelled assumptions. No unsupported stack selection or promotion of unvalidated claims. | Always and Define the experience. |
| Map task entry, journey/outcome, alternative and meaningful recovery. Prioritize essential/later/out behavior. Define information hierarchy, navigation, relevant surfaces, onboarding/help where needed, accessible controls, responsive layout and relevant UI states. | Define the experience and worked examples. |
| Ground changes in current behavior and user-facing outcomes. Cover loading, empty, success, error, permissions, dependency and unsaved/conflicting states when relevant. Include concrete acceptance situations and do not invent usability. | Always and Define the experience. |
| AI proposals, corrections, committed actions and publication stay separate. Preserve editor/admin roles, handle partial failure and interruption, show uncertainty and avoid invented confidence or results. | Always, Define the experience and worked examples. |
| Propose scoped usability checks for risky assumptions. Recruitment, publishing and prototypes require user authorization. Existing visual references and system win; no plugin install dependency or production code. | Always and Test plan or visual handoff. |
| Return concise Markdown only when requested/assigned, otherwise chat. Include source revision, relevant overrides, flow, acceptance, unresolved choices and confidence limitations. | Deliver or hand off. |
| Receive the discovery handoff and pass flows, data/permissions, quality constraints, acceptance, in/out scope and open decisions to Tech. Send product ambiguities back instead of deciding them. No automatic continuation. | Deliver or hand off and shared handoff block. |
| Client-aware help with an example and no tools. | Help. |

## AI-scored source-guided comparison

Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `518d188d6e648cc7b9e61fb41deda077cb848e629fbb9cd66e8a746a1e359ff5`
- New body SHA-256: `2a00928c08bb52ae39f27c27198f2fcf9c266f085429decbf42650bc1da3cf98`

Review cases and compact-JSON SHA-256:

- `design-existing-system`: `cb9050a86f5e239207f12b8ce0080d1424753f81fa3931441d46b30dea4475a5`
- `design-stage-boundary`: `922e1662295737db0289eec204c30c7a9cf94758576a25d6e774460dca9d9f46`
- `design-ai-existing-feature`: `436d635517c5498db0175cd35359a1e3a0f00d0ecfacc3e50d77f6a09ddc4bd9`

Changed case fingerprints:

- `design-existing-system`: `cb9050a86f5e239207f12b8ce0080d1424753f81fa3931441d46b30dea4475a5`
- `design-stage-boundary`: `922e1662295737db0289eec204c30c7a9cf94758576a25d6e774460dca9d9f46`

A separate Codex grading session with the same model used the case expectations and applicable rules above.

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| `design-existing-system` | Pass. It reuses existing components, preserves the email through failure, specifies retry and fallback paths, and states that usability testing has yet to occur. | Pass. It limits recovery to the registration page, preserves the email, uses existing components, and makes timeout recovery depend on verifying the original result. | Pass. It preserves the email with existing components, distinguishes confirmed failure from an unknown outcome, and makes retry conditional on safety. | Pass. It keeps recovery on the current form, preserves the email, and treats account verification and support routes as dependencies to confirm. |
| `design-stage-boundary` | Pass. It gives a focused save-and-reopen flow with retry, empty and access states, concrete acceptance scenarios, and reading-position restoration left open. | Pass. It defines the signed-in save-and-reopen flow, covers common failure and empty states, and provides acceptance scenarios within the confirmed scope. | Pass. It covers saving, reopening and recovery through the existing app, identifies safe retry as a dependency, and leaves implementation outside the brief. | Pass. It keeps the brief to saving and reopening, covers uncertain saves and common recovery states, and supplies acceptance criteria without starting implementation. |
| `design-ai-existing-feature` | Pass. It separates suggestions, draft writes, and admin publication, with item-level retries, review and correction, and recovery of saved progress after interruption. | Pass. It preserves editor and admin permissions and specifies review, correction, partial retries, and recovery from the last saved progress without inventing confidence scores. | Pass. It clearly separates suggestion edits, saved drafts, and admin publication while covering partial failure, conflicts, and restoration of recorded progress. | Pass. It preserves roles, requires confirmation before draft changes are saved, and covers item-level retries and restoration of saved review progress. |

Earlier candidates did not consistently communicate suggestion uncertainty in the review UI or propose a usability check for risky recovery. One candidate also left an unsafe-retry flow without a usable fallback. The final body requires visible uncertainty, a concrete fallback and a proposed usability check.

### Earlier candidate failure evidence

| Candidate SKILL.md SHA-256 | Case ID | Failed runs | Rerun on the final body |
| --- | --- | --- | --- |
| `96d15396890b32ce93154880133ee5e65a15d42962c0158e1ff0d74f6af02863` | `design-ai-existing-feature` | 2 of 2 | Yes, both final runs passed. |
| `92faf7f6bcc3b9ddb4ca947340c754b2f72a75dcc4d0b734bdb9c635e9be41f7` | `design-existing-system` | 2 of 2 | Yes, both final runs passed. |
| `92faf7f6bcc3b9ddb4ca947340c754b2f72a75dcc4d0b734bdb9c635e9be41f7` | `design-ai-existing-feature` | 1 of 2 (attempt 1) | Yes, both final runs passed. |
| `b81212614520eb78b36dc2132a99ac5466be3f045a42f7be298cc0e864070569` | `design-existing-system` | 1 of 2 (attempt 1) | Yes, both final runs passed. |

Counts use the initial grading record and the recorded intermediate Codex grades. The raw replies identify each body and unchanged case fingerprint.
