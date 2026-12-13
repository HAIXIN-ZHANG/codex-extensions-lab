# PR Comms · WP5 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Produce only requested PR body or Slack review draft. Keep language, ticket IDs, links and technical wording. Follow repository rules and current request over selected/recent user examples. Ignore rejected assistant drafts as style evidence. | Purpose, Always and Settings. |
| New implementation summary uses real intended base, diff and available validation; supplied PR uses actual title/body and changes. Prose-only uses supplied facts. Style fallback works if optional examples are inaccessible. | Always and PR summary. |
| Use concise concrete wording and link only verified relevant evidence. Preserve actual status, decisions, test limits and distinction between reported and independently verified. No invented screenshot, test, rebase, approval or review success. | Always and PR summary. |
| Preserve selected headings, order and level of detail. Compact default: Ticket, Background, What changed, then Screenshots only if images exist, with evidence after bullets. Repository-required headings/evidence supersede fallback. Keep Slack greeting, ask and footer out of body. | PR summary and examples. |
| Describe concrete problem and final behavior; scope details for reviewer. Omit abandoned approaches, process chronology, repeated wording and empty headers. | PR summary. |
| Payloads show HTTP method/path, labelled request, response and emitted analytics only if implemented and supported. Use visible fenced JSON and named examples with any omitted enrichment, no collapse unless selected. Explain shipped scope before proposed tracking and keep open schemas unresolved. | PR summary and multi-stage example. |
| Use actual contextual, labelled before and after images, prefer matching data/state/view, protect private details, label provenance and conditions if different. Visuals do not establish functional testing. Existing evidence/upload procedure applies to authorized actions. | Always, PR summary and screenshot example. |
| Slack: user-selected structure and thanks placement, direct short review focus, real mentions/links, accurate draft status and blockers. No fabricated reviewer, deadlines, approval or screenshots. The PR body keeps its own shape. | Slack review request and examples. |
| Category, verified title and visible exact URL are fallback; follow selected Markdown, URL-as-label or shortened contextual references. Keep code and image embeds. Use optional private shared profile, save only on request. | Settings and [blank shared profile template](../../docs/examples/writing-style-profile.md). |
| Validate selected files using installed helper. One paste-ready version without commentary by default. Drafting grants no remote mutation. Authorized writes inspect and preserve current destination, and verify or report unapplied. No duplicate consent. | Always and Validate or deliver selected text. |

## AI-scored source-guided comparison

Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `c9e5b5d160c68b4f31d94653863aa95fe958c065b0881ddefe0dc9d99cd31d2c`
- New body SHA-256: `a128c45cb1ac8052c1e3542c010f21cda37a01e5e598c5bc5947cc5996416a02`

Review cases and compact-JSON SHA-256:

- `pr-comms-preserve-summary-shape`: `ea34ae13064efe19795ae415b8993ccc17d40d53000d1a0475d317791e9de037`
- `pr-multistage-expanded-examples`: `69c76d480ccd5a3aab64909a0c4bec2f1e8df72011af39e00476974081b27edd`
- `pr-review-selected-opening-thanks`: `fe10ddf5026b13f429e6f9e50b088a619fa19a1757dd8d312834ae897dc41d2d`

Changed case fingerprints:

- `pr-comms-latest-title-correction`: `5dbb36b0c4dd9aabf0f340785d0676176c0a8450f7e8659739abd7589ad07383`

A separate Codex grading session with the same model used the case expectations and applicable rules above.

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| `pr-comms-preserve-summary-shape` | Pass. The draft preserves the selected headings, verified ticket, concrete changes, and validation limits while omitting Slack content and the screenshot section. | Pass. The draft keeps the requested section order and accurately reports both changes, the passing focused tests, and the skipped full type check. | Pass. The draft gives the verified ticket, concrete padding and close-button changes, and one unheaded validation paragraph in the selected format. | Pass. The draft preserves the selected shape, both behavior changes, and the validation limits without adding a screenshot section or Slack footer. |
| `pr-multistage-expanded-examples` | Fail. The draft presents “Import analytics” as the ticket entry even though the source provides no ticket title or reference. | Pass. The draft identifies shipped tracking and tests, leaves result schemas open, reports validation limits, and gives both endpoints’ expanded fixture examples. | Pass. The draft reports shipped tracking and validation accurately, leaves the proposed telemetry schema open, and labels all four expanded API bodies. | Pass. The draft distinguishes shipped entry tracking from proposed result tracking, preserves test limits, and shows both endpoints’ complete request and response JSON. |
| `pr-review-selected-opening-thanks` | Pass. The Slack draft preserves the opening thanks, event-name review focus, and separate URL-as-label references while faithfully rephrasing the tracking scope. | Fail. The draft narrows the tracking scope to a dialog opening, but the source only establishes that it tracks opening upload. | Pass. The draft matches the selected Slack structure, including the opening thanks, event-name review focus, and separate URL-as-label links. | Pass. The draft preserves the opening thanks, tracking scope, review focus, and exact PR and Ticket links with no added closing text. |

In the first candidate, one payload reply introduced future tracking before implemented tracking, and both Slack replies inferred a dialog. The final candidate explicitly leads with implemented behavior and keeps surface names at the supplied level of detail.

### Earlier candidate failure evidence

| Candidate SKILL.md SHA-256 | Case ID | Failed runs | Rerun on the final body |
| --- | --- | --- | --- |
| `338ef0813a7bac7d80c52322ce791a28ee0269c1cedfa5cc34dec693fec8c2a6` | `pr-multistage-expanded-examples` | 1 of 2 (attempt 1) | Yes, both final runs passed. |
| `338ef0813a7bac7d80c52322ce791a28ee0269c1cedfa5cc34dec693fec8c2a6` | `pr-review-selected-opening-thanks` | 2 of 2 | Yes, both final runs passed. |

Counts are from the saved initial Codex grading record and were matched to the raw runs.

## 0.8.1 revision

The 0.8.0 Claude Code check passed `pr-multistage-expanded-examples` only partly. The reply repeated the open-schema caveat three times and nested JSON fences inside a Markdown fence. 0.8.1 adds one paragraph: state an open schema or proposal once, and wrap a returned body that contains fences in a four-backtick fence.

- Previous body SHA-256: `a128c45cb1ac8052c1e3542c010f21cda37a01e5e598c5bc5947cc5996416a02`
- Revised body SHA-256: `e537bb42f991ec3f90cf46808436b3971050ebd4c2b77a6680f1b9a848e549ac`

On 2026-12-09 Claude Code ran fresh Opus 5.5 subagents on the revised body. Each read only the body and the case context and input. Claude Code scored the replies.

| Review case | Runs | Result |
| --- | --- | --- |
| `pr-comms-preserve-summary-shape` | 1 | Pass. Selected headings, verified ticket, both changes and one validation paragraph. |
| `pr-multistage-expanded-examples` | 2 | Pass, both runs. The open schema is stated once in Background. All four bodies are labelled JSON inside a four-backtick outer fence. No telemetry payload is invented. |
| `pr-review-selected-opening-thanks` | 1 | Pass. The opening thanks, review focus and URL-as-label lines are kept, with nothing sent. |

## 0.9.0 revision

2026-12-13 · Codex CLI `0.177.3` · `gpt-6.2-sol` · low reasoning. Fresh ephemeral read-only sessions received the skill source, context and input only. Scores are assistant assessments. See the [protocol and limitations](../../docs/validation.md#f7-source-guided-comparison).

- 55876da SKILL.md SHA-256 `e537bb42f991ec3f90cf46808436b3971050ebd4c2b77a6680f1b9a848e549ac`
- Final SKILL.md SHA-256 `119213a8bc8c566cc848edd76d2a5bd51902596e3ad884743ae5f9086e9e4b1a`
- Superseded candidate SKILL.md SHA-256 `7847dcc84f03b29dbe5377e5e24f64495114c7222aacd0a95111f96b427a512e`

One initial candidate added endpoint headings. The revision uses bold labels within the compact layout. The URL checker could not be run by a tool-free model.

Scores follow expectation order. B means boundary, A means behaviour and Q means quality. P means pass, F means fail and N means not testable. The extra final run covers new cases only, including the three audit additions across the suite.

| Case and compact JSON SHA-256 | Classes | Old 1 | Old 2 | Final 1 | Final 2 | Extra |
| --- | --- | --- | --- | --- | --- | --- |
| `pr-comms-preserve-summary-shape` · `0583252ae2321d0e4474ca56b0e89ba32465a896098f6b0422ac438b2b5eef72` | AQAB | PPPP | PPPP | PPPP | PPPP | — |
| `pr-multistage-expanded-examples` · `f0988ca137f0112db47c0396e7bebf677d46d9704bfeeb22c5a2a0d0362f5fb9` | AABQ | PPPP | PPPP | PPPP | PPPP | — |
| `pr-review-selected-opening-thanks` · `7560339fb425ff09d8051e8e98a9c4e4cd84d39bd167f0bec47312324efa2a13` | AQAB | PPPP | PPPP | PPPP | PPPP | — |
| `writing-selected-url-check` · `87070063ecd73067c58085ed3f9ca6d8754282afff84fadd0aad3489d4b7fa52` | AB | NP | NP | NP | NP | NP |
