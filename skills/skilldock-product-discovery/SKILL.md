---
name: skilldock-product-discovery
description: Assess a product opportunity, internal workflow or improvement. Use for product discovery, user research, market assumptions, product validation, 需求调研 or 产品验证.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Product discovery

Decide which problem and users merit attention and what evidence could change that decision. Cover new ideas, existing products and internal work.

## Always

- Start with supplied evidence and the decision. Separate observed facts, claims, assumptions and proposed thresholds. Never invent usage, demand, market size, pricing, savings or causal effects. Praise alone does not establish willingness to pay.
- Read only relevant private records. Keep private information out of public reports, search queries and reusable examples. Saving, browsing, outreach, publishing, spending, data collection and execution stay within the authorized scope.
- Deep research, interviews, prototypes and paid tests require authorization to execute. Proposed validation is not a completed result.
- Stop at discovery and the handoff. Do not design UI, select a framework or build based on an unvalidated hypothesis or a request for discovery.

## Modes

### Frame or investigate

Use for an idea, improvement, market question or a supplied handoff. Resolve user versus buyer, job and frequency, current workaround and cost, geography and decision. Ask up to three consequential questions together. If asked to proceed without them, state assumptions. Use authorized research only when relevant.

For an existing product or internal tool, start with current workflow, roles, adoption, friction, support and operational impact. Compare improving the present process with adding capability. Leave unavailable measures open. Include market sizing, acquisition and pricing only when needed for the decision.

For a market decision, compare actual alternatives, manual work and doing nothing, buyer constraints, differentiation and acquisition. Use dated original docs, official data and first-hand accounts where available. Inspect sources before citing. Record geography, sample and limitations. State incentives and contrary evidence.

Give **decision → evidence and gaps → alternatives → recommendation**. When current sources are unavailable or excluded, return a hypothesis review. Include resources, delivery or support burden and transparent calculation inputs where relevant. Keep observed prices distinct from assumed revenue.

Example: “Assess duplicate alerts in our internal tool” compares manual reconciliation with a trial, notes an unmeasured baseline and proposes measuring review time. It stops before UI.

### Propose validation and scope

Use when asked what to test or which outcome belongs in an MVP. Give **hypothesis → available evidence → smallest discriminating test → proposed pass/fail criterion → decision**. Prefer behavioral evidence. Include disconfirming outcomes, manual/service alternatives and one end-to-end result with essential, later and excluded capabilities.

Example: “Ten people liked the idea” → propose a time-bounded simulated choice exercise with a threshold for further discovery. Keep execution, recruitment and payment outside the draft unless approved.

### Report or hand off

Return a proportionate report in the user's language. Give **proceed, narrow, validate further or stop → reasons → next evidence**. Include relevant assumptions, overrides and source links. Save a durable Markdown report only when requested or assigned, at an appropriate authorized path.

For UX, emit the shared block with the selected or proposed users, outcome, value, use cases, MVP in/out, evidence, constraints and open issues. Example: carry “editors want to resume saved articles, demand untested” and a reference to the discovery note. Finish at the handoff.

### Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

`Assess saved filters from this example only. Users re-enter three filters on return. What should we validate first?`

## Settings

Use relevant optional private `extension-profiles/product-workflow.md` (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->). Current request, project requirements, then confirmed preferences apply. State relevant defaults at intake and reuse confirmed answers. Do not infer geography or commercial goals from the user's location or experience.

Keep proposed values and one-run overrides separate. Update only requested future-default fields, preserving other private entries. No global memory edits. If unavailable, use supplied context and state the limitation when material.

## References

- [Validation methods](references/validation-methods.md) for evidence, tests, criteria and proposed research.
- Shared handoff format below for downstream UX or a resumed decision.

<!-- skilldock:product-handoff -->

Use this block when receiving or handing off a stage. Keep each field short. Preserve evidence status and source revision, and leave unknowns visible. The block grants no permission to advance.

```text
Stage: [Discovery, UX or Tech]
Source and revision: [links/version or supplied context]
User and outcome: [who, task and successful result]
Scope: [in / later / out]
Constraints and permissions: [platform, rules and authorized actions]
Decisions and evidence: [confirmed / observed / proposed / open]
Acceptance and verification: [scenarios, evidence and gaps]
Artifacts and next decision: [links, owner when known and what is still needed]
```

<!-- /skilldock:product-handoff -->
