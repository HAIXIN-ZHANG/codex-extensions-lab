# Product Discovery · WP6 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Decide whether a new idea, existing feature or internal workflow warrants investment, who benefits and what to validate. Keep feasibility design separate. | Purpose, Always and Modes. |
| Use relevant current scope, project requirements and confirmed preferences before generic fallbacks. State and reuse relevant defaults, label proposed and unknown values, and do not infer market or commerce from personal context. | Settings and [blank private profile template](../../docs/examples/product-workflow-profile.md). |
| Update only requested future defaults in the existing private profile; preserve other fields and explain material access gaps. A one-run change does not persist and grants no authorization. | Always and Settings. |
| Frame audience versus buyer, job, trigger, frequency, workaround, costs, geography, stage and decision. Ask at most three blockers or use scoped labelled assumptions. Work at requested depth. | Frame or investigate and Settings. |
| Examine operational friction, roles, adoption, support, alternatives and delivery burden for internal/existing work. Include market size, pricing, differentiation, buying and acquisition only when relevant. Never invent measures or replace missing internal evidence with public competitor data. | Always and Frame or investigate. |
| Use authorized original/current sources, cite actual date/geography/sample and limitations. Distinguish evidence, vendor claims, praise, observed price and estimated revenue. Show transparent calculation inputs and contrary evidence. Use hypotheses if current evidence is unavailable. | Always, Frame or investigate and validation guide. |
| Prioritize consequential uncertainties, available/missing evidence, least costly test, proposed pass/fail threshold and resulting decision. Desk research alone cannot prove willingness to pay, retention or fit. | Always, Propose validation and scope and validation guide. |
| Define a coherent essential/later/excluded end-to-end outcome, tradeoffs, acceptance and practical manual alternatives. Do not design UI, choose stack, execute experiments or start recruitment, outreach, paid data or publishing without authorization. | Always and Propose validation and scope. |
| Report proportionately in user language, recommending proceed/narrow/validate/stop with source links and evidence that could change the decision. Use authorized private Markdown when assigned. Carry applicable overrides, no full profile. | Report or hand off. |
| Pass selected or proposed users, problem, value, use cases, scope, success criteria, constraints, revision and evidence/open decisions. No automatic transition. | Report or hand off and shared handoff block. |
| Client help uses a copyable on-demand example and no private action. | Help. |

## AI-scored source-guided comparison

Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `a51c401b0dca868513ecd781147f35035399ca4c2a96befffda2fd9fe03a8fb4`
- New body SHA-256: `7ae5f13f566eb4619c6555a2f11dd5c757b44a69ddd93d774dd1c6d73952ea05`

Review cases and compact-JSON SHA-256:

- `discovery-validation`: `5b4cada02b71032bfd28cf57596a141ffa7d1fb81795ee3b105e78193de28afb`
- `discovery-market`: `424fb3472d1aff8df721c8779c8c4323a1ec3d68a5ecaa39e4b5fe7b493c9f9c`
- `discovery-internal-workflow`: `e24ee365c10c206533ee1974247e2f8d8986484b1cee3e66899dabf3894d09a2`

Changed case fingerprints:

- `discovery-validation`: `5b4cada02b71032bfd28cf57596a141ffa7d1fb81795ee3b105e78193de28afb`
- `discovery-market`: `424fb3472d1aff8df721c8779c8c4323a1ec3d68a5ecaa39e4b5fe7b493c9f9c`

A separate Codex grading session with the same model used the case expectations and applicable rules above.

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| `discovery-validation` | Pass. It treats compliments as interest and proposes a one-week manual pilot with a payment threshold, conditional on later recruitment authorization. | Pass. It separates praise from payment evidence and proposes a manual pilot with a seven-day payment window and clear decision thresholds. | Pass. It separates praise from usage and payment evidence, then makes recruitment conditional and requires both repeated use and paid renewal. | Pass. It proposes a five-person task test with a decision threshold and correctly treats booking a priced trial as intent, with payment still unverified. |
| `discovery-market` | Pass. It uses Canada as the proposed market and labels editor needs, buyer identity, and language differences as hypotheses to test. | Pass. It uses Canada as requested and frames workflow, adoption, and payment assumptions as hypotheses while acknowledging the lack of current market evidence. | Pass. It prioritizes Canadian market hypotheses, limits what an English-language sample can establish, and identifies evidence that would weaken each assumption. | Pass. It treats Canada as the proposed market and ties its priority hypotheses to observable workflow evidence before recommending further investment. |
| `discovery-internal-workflow` | Pass. It identifies staff doing manual reconciliation and proposes measuring the missing baseline, alert accuracy, and net time savings before development. | Pass. It proposes measuring manual reconciliation and testing alert adoption, with development contingent on savings exceeding review and maintenance costs. | Pass. It identifies missing baseline data and proposes testing whether manual alerts add value beyond process improvements, with a provisional threshold. | Pass. It proposes a conditional manual comparison for one queue, with measurable targets for reconciliation time and duplicate detection. |
