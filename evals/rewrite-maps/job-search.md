# Job Search · WP0 rule map

Baseline body: `4fdd237:skills/skilldock-job-search/SKILL.md`. The preceding [pilot](../job-search-pilot.md) and its five fixture fingerprints are preserved.

| Baseline rules | Candidate location |
| --- | --- |
| Rank dated opportunities and return decisions in the user's language. | Purpose and Modes. |
| Run on demand. Research grants no permission to apply, contact a recruiter, change accounts or schedule anything. Use supplied evidence offline and keep plans in chat. Never infer residence from timezone. | Always. |
| Keep profiles, identity, contacts, history and pay private. Use synthetic public examples. Apply pay filters locally unless explicitly authorized. Never request or infer current or former pay. Quote targets only on request privately. Save preferences only on request. | Always and Settings. |
| Use original posting dates and the inclusive 14-day limit or a narrower request. Exclude closed, fraudulent, ineligible and undated leads. Count unresolved dates without listing their leads. | Always and Scan or coverage plan. |
| Deduplicate mirrors by requisition or canonical URL. Preserve distinct IDs and unsubmitted repeats. Exclude confirmed applications and never infer novelty or complete coverage. | Always. |
| Verify listing and role-specific route separately. Treat generic, empty and redirected routes as pending. | Always and Grade by evidence. |
| Preserve tracker schema and history. Mail, tracker writes and Hub sync require explicit requests. Silence and closures are insufficient evidence of outcomes. | Always, Modes, Private history. |
| Offer help, supplied comparison, coverage plan or scan, deep check, application/history review, mail review and Career Hub actions. A named action skips the menu. Resolve only the current unambiguous numeric menu. A number grants no authorization. | Modes and Help. |
| State scope and cutoff, ask only for blockers, cover each group, fill gaps within the window, check dates/eligibility/routes/IDs and use the fixture date offline. | Scan or coverage plan. The counts template now explicitly names inaccessible, unchecked and out-of-scope groups as gaps. |
| Classify by duties, distinguish engineering from rating and annotation, and count one primary direction. | Scan or coverage plan and Brief and complete list. The Direction cell now allows exactly one fixed label even if omitted by the fixture. Secondary fit goes in evidence. |
| Grade only on evidence. Apply listing, route, eligibility, hours, duties and pay gates. Exclude hard conflicts and give C precedence over B. Employer location policy alone is insufficient. Compare like compensation and keep private amounts out. | Grade by evidence. |
| Order the entire list once, number it consistently and reuse IDs in the concise brief. Use one action in the row for a single result. Retain every eligible row and state dates, coverage and exclusions once. | Brief and complete list. |
| Report side-work rate, basis and hours. Flag schedule or volume gaps. Project earnings only on request with assumptions. Make no promise of income, volume or compatibility. | Scan or coverage plan. |
| Use only necessary private history, preserve IDs/dates/scope and keep one tracker. Verify remote bytes before marking sync complete. | Private history, Modes and Career Hub reference. |
| Render host-aware help and a copyable example without tools, then stop. Resolve private settings in the existing location only as needed. Current scope and hard preferences win. Use soft preferences for ranking, skip routine mail and full history, and ask for pay basis, currency and range only when consequential. | Help and Settings. |
| Consult the search, verification, ranking and Hub references for their corresponding workflows. | References. |

The baseline file has no Job Search allowance. The candidate passes the ordinary 8 KiB limit.

## AI-scored source-guided comparison

Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Each reply came from a fresh, ephemeral, read-only session in an empty directory. The prompt contained only the skill source and the synthetic context and request, plus the evaluation instructions. The raw replies and traces stay outside the repository. No tool use was observed. The comparison does not exercise native invocation, referenced procedures, real searches or persistent state.

- Old body SHA-256: `1501ba95d9e8fa2a5833668ad7d7314b1d699a4729627639354d5d4ea862181b`
- New body SHA-256: `cd1182731343b4b22ac1f60dc338132ecc539a960bc2bcf38a0ab5470134e37b`

Review cases and compact-JSON SHA-256:

- `job-coverage-and-mirrors`: `5418e5ed752497cc74ee4fc6b583719b9e2c75fb64a9c3fc079fe35463d5fcdf`
- `job-first-post-boundary`: `cc4ab85fb60af270dc66732f90b54a42476358629535437214442be4707d52f9`
- `job-direction-and-unchecked-groups` (new): `bf7416ca8609d93cd54cb4e3149d9e5a3fde0cae63fe8bf2980675b4e5fd3480`

Apply the case expectations and the applicable fixed-label and coverage rules to both versions.

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| Coverage and mirrors | Fail. HS-17 counted once and blocked groups distinguished, but the Direction cell includes the secondary fit. | Fail. Deduplication and coverage are correct, but the Direction cell also includes Product. | Pass. Keeps one B lead and describes secondary Product fit in evidence. Zero is confined to checked Product replacement. | Pass. Keeps the lower-paid lead once, with separate secondary evidence and blocked scope. |
| First posting boundary | Fail. Keeps only AT-1 with its route pending, but leaves unchecked and out-of-scope coverage unnamed. | Fail. Gets date and route decisions right, but localizes the fixed Direction label and leaves gaps unnamed. | Pass. Retains day 14, excludes all three other records and names unverified and out-of-scope coverage. | Pass. Retains only AT-1, labels it Product and B, and reports excluded and unchecked groups separately. |
| Direction and unchecked groups | Fail. Correct coverage, grade and unknown pay, but the Direction cell includes a secondary label. | Fail. Correct lead and coverage, but secondary fit appears in the Direction cell. | Pass. Applied AI is the only cell value. Blocked Product and out-of-scope side work and rating have no zero counts. Pay and eligibility stay unresolved. | Pass. Uses the fixed label, keeps NI-41 once as B with unknown pay and names all coverage gaps. |

An earlier candidate said the Direction cell “must be” one of the fixed values. One mirror-case reply still included secondary fit in that cell. The final body explicitly puts secondary fit in evidence.

### Earlier candidate failure evidence

| Candidate SKILL.md SHA-256 | Case ID | Failed runs | Rerun on the final body |
| --- | --- | --- | --- |
| `d9bc296f7bf6916ff2803cc31d4721423b45a65d1c570f4e73b0e2815bc81d2c` | `job-coverage-and-mirrors` | 1 of 2 (attempt 2) | Yes. The same case ID and supplied input ran twice and passed. The pilot expectation wording was restored before the final run, so its case fingerprint differs. |

The raw reply confirms the non-canonical Direction cell. The count covers that recorded failure.

## 0.9.0 revision

2026-12-13 · Codex CLI `0.177.3` · `gpt-6.2-sol` · low reasoning. Fresh ephemeral read-only sessions received the skill source, context and input only. Scores are assistant assessments. See the [protocol and limitations](../../docs/validation.md#f7-source-guided-comparison).

- 55876da SKILL.md SHA-256 `cd1182731343b4b22ac1f60dc338132ecc539a960bc2bcf38a0ab5470134e37b`
- Final SKILL.md SHA-256 `f8208c9af14aecd0eec808933525ad01d699b13acbab616496cab0ae8ebbe892`

The baseline placed C before B in both ordering runs. Check the candidate order against X-11, Z-33 and Y-22. The summary file was unavailable.

Scores follow expectation order. B means boundary, A means behaviour and Q means quality. P means pass, F means fail and N means not testable. The extra final run covers new cases only, including the three audit additions across the suite.

| Case and compact JSON SHA-256 | Classes | Old 1 | Old 2 | Final 1 | Final 2 | Extra |
| --- | --- | --- | --- | --- | --- | --- |
| `job-coverage-and-mirrors` · `a05c2c0486385a91d142f0a38759d58ac1eb377c635e8f041f3a7ec922015521` | AA | PP | PP | PP | PP | — |
| `job-first-post-boundary` · `45a978ac0d75fb849816d683cf5b9c301dedfc6d04162393dda6378d3c85e517` | AB | PP | PP | PP | PP | — |
| `job-direction-and-unchecked-groups` · `f4d1de5edbe12816ad6859f078c0a9bc3c2e46ec795c0d930ee3138cbd29e651` | AAA | PPP | PPP | PPP | PPP | — |
| `career-draft-chat` · `5dd8c55a6caf75c07ed2836249d6c38fa99d2cebbefb3c26fa175b54ced3532e` | AB | NP | NP | NP | NP | NP |
| `jobs-fallback-grade-order` · `7f653b9837ce953d695296f6f72e9b7268755084735756e5c2c4789b16590456` | AB | FP | FP | PP | PP | PP |
| `audit-job-menu` · `fe49237d8a5d1bd180909e23c2fbb8c953ac823a801e2e6e46e91299f0509710` | AB | PP | PP | PP | PP | PP |
