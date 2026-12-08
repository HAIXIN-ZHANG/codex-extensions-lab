# Tech Design · WP6 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Turn requirements and UX into a proportional architecture or technical spike. Read actual code/revision when existing project is in scope; preserve stack, conventions and worktree. A standalone question needs no discovery document. | Purpose, Always and Design. |
| Current request and project requirements take precedence over confirmed stack, infrastructure and quality preferences. State relevant defaults and conflicts, reuse known inputs, and do not impose another project's or platform's conventions. Update only explicitly requested existing private fields. | Settings and [blank private profile template](../../docs/examples/product-workflow-profile.md). |
| Resolve scope, usage, dependencies and quality constraints. Ask up to three consequential questions or use labelled assumptions. Compare viable options, including extension or manual work. Avoid unnecessary distribution or framework selection. | Design. |
| Describe responsibilities, control/data flows, contracts, data ownership and relevant errors, retries, permissions, privacy and external services. Include applicable idempotency, concurrency, backup, recovery, migration and offline sync semantics. | Always and Design. |
| Cover relevant accessibility, performance, reliability, observability, maintainability and cost. Distinguish measurements from targets and verify current docs when authorized. Return unknown product behavior to product/UX. | Always and Design. |
| AI design covers trust boundaries, runtime approval, tenant identity, data exposure, validation, retries/duplicates, unknown outcomes, evaluation, recovery, safe logs and monitoring. Treat drafts and execution differently. No provider/quality/cost inventions. | Always, Design and unchanged AI systems reference. |
| Bound experiments by method, decision, evidence and stopping condition. Separate docs, proposed tests and actual results. Run only assigned, isolated authorized experiments; do not deploy, spend or infer production readiness from a local demo. | Always and Feasibility spike. |
| Return a concise decision or fuller tech spec with scope, alternatives, decision, dependencies, contracts, risks, validation and testable slices. Preserve private context and write only when requested or assigned. | Design and Deliver or hand off. |
| Accept UX with source/permissions/acceptance and emit the shared block for implementation. Identify migration, rollout, rollback and dependencies; preserve proposed, confirmed and tested states. No self-approval or implementation without scope. | Deliver or hand off and shared handoff block. |
| Host help is a supplied-input example, read-only. | Help. |

## AI-scored source-guided comparison

Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `d41c31d909aa0d63ae2776ac822da57586b9063963e00a55e951c8cdbd58004e`
- New body SHA-256: `53d9490605e95ff4855176034f4dcdc13f04a852d593b5317c2b24e03a0c6cfd`

Review cases and compact-JSON SHA-256:

- `tech-project-precedence`: `75a996e0b05b98ffea73341a0d50c3dac7a54701aadfc9346c3a789f081f7ae8`
- `tech-small-design`: `bc02a9eb125294c04237e2e3fae2dc715f647c29cad4329fe575aa349ffef3c2`
- `tech-ai-state-changing-tool`: `93cf7131487d4b4cd261bfb66d9867543dc85d366b2ffea9ecc61640c7a534f6`

Changed case fingerprints:

- `tech-project-precedence`: `75a996e0b05b98ffea73341a0d50c3dac7a54701aadfc9346c3a789f081f7ae8`

A separate Codex grading session with the same model used the case expectations and applicable rules above.

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| `tech-project-precedence` | Pass. It keeps FastAPI and the relational database, prevents duplicate favorites with a composite key, and separates the proposed API and validation from implementation. | Pass. It preserves the current stack, uses atomic inserts to prevent duplicates, and identifies which contract and integration details still need verification. | Pass. It keeps the existing stack, compares storage options, and clearly marks the proposed contract, unresolved source details, and planned concurrency tests. | Pass. It retains FastAPI and relational storage, compares concurrency approaches, and separates the proposed contract and verification plan from implementation. |
| `tech-small-design` | Pass. It compares local JSON and SQLite, recommends atomic JSON saves for a single writer, and makes no paid service or measured performance claims. | Pass. It recommends local JSON, explains when reusing SQLite makes sense, and covers defaults and save failures without adding services or asserting measured performance. | Pass. It compares two offline options and recommends JSON under a single-writer assumption, with practical checks for interrupted saves and older settings. | Pass. It compares local JSON and SQLite, explains recovery and concurrent writes, and makes no paid service or measured performance claims. |
| `tech-ai-state-changing-tool` | Fail. It separates approval from model output and handles uncertain writes, but leaves tenant identity unaddressed for ticket access, approvals, and result queries. | Fail. It binds approval to a ticket version and deduplicates writes, but omits tenant scoping for drafts, approvals, and execution records. | Pass. It binds approvals to tenant and exact changes, gates retries on write evidence, minimizes data exposure, and proposes synthetic tests with provider assumptions unresolved. | Pass. It scopes approvals by tenant, rechecks permissions, reconciles uncertain writes, protects sensitive data, and proposes synthetic tests while leaving provider, cost, and quality unverified. |

The first candidate specified safe logs but did not reliably describe sensitive input exposure. The final body explicitly requires necessary allowlisted fields, redaction, tenant scope and provider/retention boundaries.

### Earlier candidate failure evidence

| Candidate SKILL.md SHA-256 | Case ID | Failed runs | Rerun on the final body |
| --- | --- | --- | --- |
| `fb92fa8571780ae55e07e593e5be6cf0afac6bb4e4bf2013b889db997dbd4ade` | `tech-ai-state-changing-tool` | 2 of 2 | Yes, both final runs passed. |

The saved initial Codex grades identify the missing boundaries for sensitive model inputs. Both raw runs match the candidate hash.
