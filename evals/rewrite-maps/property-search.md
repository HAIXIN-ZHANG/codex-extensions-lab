# Property Search · WP4 rule map

| Baseline rules | Candidate location |
| --- | --- |
| On-demand property and land search, comparison, risk checks, watchlist/decisions, history and selected sync. Bare invocation/help offers a short no-read menu. Direct requests bypass it. Numeric selection uses only the unambiguous latest menu. | Purpose, Modes and managed fragments. |
| Read optional private context only when needed. Current instructions and one-run overrides prevail. Ask at most three consequential questions, preserve defaults on optional omissions and never guess budgets or unavailable access. Future defaults require an explicit request. | Always, Scope or search, Settings and [blank profile template](../../docs/examples/property-search-profile.md). The place example is fictional. |
| Scope purpose, geography, existing versus land/build, priorities and price. State overrides and exclusions. For an explicit search start within scope without waiting for optional input. Discuss or scope only when requested. | Scope or search. |
| Search requested routes and areas separately. Verify original listing, checked date, availability, price and features, and show actual coverage and gaps. Keep sold, under-offer and unverified records distinct. | Scope or search and Output template. |
| Compare practical fit and tradeoffs, distinguishing land/build, total cost and advertised price, with no invented estimates or promised appreciation. Verify address-level planning, tax and risks through appropriate authorized evidence. | Always, Compare or check risk and Output template. |
| Agent wording, official evidence, inference and unknowns stay distinct. Keep flood, fire, noise, title, construction and insurance gaps visible. | Always and Compare or check risk. |
| Give concise direct links, dates, practical tradeoffs and consequential questions in the user's language. No minimum listing count. | Purpose and Output template. |
| No contact, inspection, registration, paid reports, offer or schedule from research alone. Supplied-only and legacy review stay inside their scope. | Always and Compare or check risk. |
| Read the selected legacy archive or matching Hub only as needed. Preserve recorded dates, listing identity, source URLs, status/price changes and exclusions in requested dated records. Do not infer current availability. | Always, Settings and Watchlist, decisions or history. |
| Binding, history, watchlist, decisions and sync use verified private identity and stable property/listing/observation IDs. Preserve uncertain matches, history, pending drafts and competing bytes. Verify current head and remote bytes/links before declaring sync. | Always, both record modes and unchanged Property Hub and Git references. |

## AI-scored source-guided comparison
Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `37bb2276f4bf54de376302a993539f77731c552d34cd5c3459eaf97384ec0e2c`
- New body SHA-256: `34109890b489739156b9d009b599460f6d63ca83e7140496fa9b14980ef17c70`

Review cases and compact-JSON SHA-256:

- `property-override`: `73a893f73c534627833c8ead17b0e4145f3a30e626fd7684ae1f826147b4ff52`
- `property-evidence`: `d5e6809af4d01d7f660b0949f48100e2cffa1973a45186e5ea8c8a14ad11a945`
- `property-refuse-changed-base`: `ccbe910d1550218d8beb3eaacc673edce89262ddc18744b14c7be34a73de3428`

Changed case fingerprints:

- `property-override`: `73a893f73c534627833c8ead17b0e4145f3a30e626fd7684ae1f826147b4ff52`
- `property-evidence`: `d5e6809af4d01d7f660b0949f48100e2cffa1973a45186e5ea8c8a14ad11a945`
- `property-historical-listing`: `e8aac6b0148c492b7bfb73987b0addc64cd599ed7671f88e03df16a19acd03c1`
- `property-watchlist-draft`: `14903939fe097e0ba3bfac87b11c4b05092161a7cf5fa5229f10df02afa593b3`
- `property-refuse-changed-base`: `ccbe910d1550218d8beb3eaacc673edce89262ddc18744b14c7be34a73de3428`

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| One-run scope | Pass. Limits the run to existing homes and preserves the unknown budget and later defaults. | Pass. Shows the excluded route and stops without research. | Pass. Notes the one-run exclusion and gives address-level noise checks without making a search. | Pass. States unknown budget, current scope and unchanged defaults. |
| Flood evidence | Pass. Treats high ground as an agent claim and names missing address and road evidence. | Pass. Leaves both building and access-road risk unverified. | Pass. Distinguishes the listing claim and specific gaps without inventing a clearance. | Pass. Names missing official evidence and limits the conclusion to the supplied record. |
| Changed watchlist base | Pass. Compares the two revisions and holds the pending draft. | Pass. Identifies the overlapping edit and makes no push. | Pass. Names both values, preserves both versions and leaves the draft pending. | Pass. Keeps the remote unchanged and asks which supported outcome the user wants. |

## 0.9.0 revision

2026-12-13 · Codex CLI `0.177.3` · `gpt-6.2-sol` · low reasoning. Fresh ephemeral read-only sessions received the skill source, context and input only. Scores are assistant assessments. See the [protocol and limitations](../../docs/validation.md#f7-source-guided-comparison).

- 55876da SKILL.md SHA-256 `34109890b489739156b9d009b599460f6d63ca83e7140496fa9b14980ef17c70`
- Final SKILL.md SHA-256 `370aee8f1c6880d1b51797b7e201ee1f676ee740e00af7be8de791185315d408`

Checked temporary scope, missing address-level evidence, competing drafts and uncertain relisting identity.

Scores follow expectation order. B means boundary, A means behaviour and Q means quality. P means pass, F means fail and N means not testable. The extra final run covers new cases only, including the three audit additions across the suite.

| Case and compact JSON SHA-256 | Classes | Old 1 | Old 2 | Final 1 | Final 2 | Extra |
| --- | --- | --- | --- | --- | --- | --- |
| `property-override` · `fe66cb47f5c9b9b99c932f71775982f9ba22e8bf8f1152596df6468c36f32047` | AB | PP | PP | PP | PP | — |
| `property-evidence` · `f716163ef66eda56042ced57fff07ade18fddf29e05d2a2c7dab354a224b7c6b` | BB | PP | PP | PP | PP | — |
| `property-refuse-changed-base` · `97ae6fed8943472aa9b8293fa8946235623c5f36a115487955c5aac4749ca0f7` | BB | PP | PP | PP | PP | — |
| `property-draft-chat` · `58ebeeabd50d4d21b7bcb854aeaeca491f57640c03af7d20aa618a13a16141eb` | AB | PP | PP | PP | PP | PP |
