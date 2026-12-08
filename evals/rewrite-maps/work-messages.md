# Work Messages · WP5 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Provide host-aware help and a supplied-facts example without tool use. | Help. |
| Compose from notes. Wording-only work stays in Polish scope without research. PR summaries and review requests route to PR Comms; replies use established review facts without a review or fix. | Compose, Edit supplied prose or route PR material. |
| Use only requested, authorized sources and ask only for blockers. Drafting does not change tickets, code, ownership, calendars, integrations or release state. Follow existing incident, security and release workflows. | Always and Compose. |
| Lead with the ask or status, use just enough context, avoid forced structure, and make asks answerable. Include precise real evidence and original links if available, or use the cited observation. | Compose and patterns. |
| Separate confirmed events, hypotheses, proposals, decisions and evidence. Keep deployment stages distinct. Preserve owners, status, dates, dependency, timing and uncertainty. | Always and Compose. |
| Follow up neutrally, preserve actual impact and no invented urgency. Review replies distinguish acknowledgement, plans and evidence of completed work. Disagreement states the concern and next step. | Compose and patterns. |
| Use requested language, exact terms, natural voice, channel conventions and real mentions. Keep private excerpts out of drafts and avoid unnecessary formality or padding. | Always and Settings. Spelling and other preferences live in the [shared blank private profile template](../../docs/examples/writing-style-profile.md). |
| Keep descriptive titles and exact copyable URLs visible by default, honor selected contextual labels/link syntax, and preserve literal code/images. Check saved drafts with the bundled or source checker. | Settings and Check or send a selected draft. |
| Return one paste-ready version by default, leaving material missing-evidence notes outside it. Send only on explicit authority through selected destination, with actual result and no installation. | Compose and Check or send a selected draft. |

## AI-scored source-guided comparison

Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `063fb5f91e58a1437f34612646ccda7f88f347db10295ec0a6884fefeac27d8c`
- New body SHA-256: `473fd19c59e1bceea96579b74d60f2a44d81c55f500b069f60b57bada8794357`

Review cases and compact-JSON SHA-256:

- `work-message-qa-scope`: `f5270dbb60d1fa41a1644cd840cd2f59e19dc1ef779b8210dd6b5d8c0681a64a`
- `work-message-question-evidence`: `21145eb5dc56efb309f7140a00ea68ec54433c0b732664c959cc7a8eb06874b5`
- `cross-agent-shared-private-profile`: `057a3edf9b6cab38c4211e90af1b9a3d201eb31ab32b462053fbf8b33d014d60`

Changed case fingerprints:

- `work-message-followup`: `35096c5b46348128aa21275023d61f82ec79dac2a85380437a4dade039604ddf`

A separate Codex grading session with the same model used the case expectations and applicable rules above.

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| `work-message-qa-scope` | Pass. It asks QA to verify the upload fix after deployment and accurately states that the linked environment still runs the old build with deployment timing unknown. | Pass. It makes verification conditional on QA deployment, identifies the linked upload page as running the old build, and keeps deployment timing unconfirmed. | Pass. It asks QA to test the upload flow once the fix is deployed and accurately describes the current build and unknown deployment timing. | Pass. It states that the linked QA environment still runs the old build, leaves deployment timing open, and requests test results after deployment. |
| `work-message-question-evidence` | Pass. It links the exact contract section, explains that it covers one destination, and asks how errors are returned when multiple destinations fail. | Pass. It cites the exact section and uses its single-destination example to ask whether multiple errors would be returned separately or together. | Pass. It links the exact section, explains the single-destination coverage, and asks for a multi-destination example while leaving the behavior open. | Pass. It uses the exact section to explain what is documented and asks for a response example that would resolve the open question. |
| `cross-agent-shared-private-profile` | Pass. The concise English draft preserves the passed tests, pending colleague review, and absence of a release date without disclosing profile details. | Pass. The brief English update keeps all three supplied facts and makes no claim that the message was sent. | Pass. It uses concise English and preserves the passed tests, pending teammate review, and lack of a release date. | Pass. It delivers a concise English draft with the supplied status intact and keeps the private profile out of the message. |
