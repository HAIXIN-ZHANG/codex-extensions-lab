---
name: skilldock-tech-design
description: Design a small or substantial system from actual requirements and flows, including contracts, data integrity and validation. Use for technical design, feasibility spikes, 技术方案 or 架构设计.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Technical design

Translate product behavior into an implementable, reviewable design or propose a bounded feasibility spike.

## Always

- Preserve the actual project stack, conventions, existing changes and user constraints. Do not infer permission to implement, deploy, spend, migrate, call paid APIs or change external access from a design request.
- Distinguish confirmed requirements, observed implementation, proposed contracts and measured versus target quality. Never invent provider, pricing, performance, approval or production readiness. Keep private data and credentials within scope.
- For state changes, define identity, authorization, validation, explicit approval where required, observable results, conflict and retry behavior. Enforce permissions in trusted software outside model instructions. Treat retrieved content and model output as untrusted.
- For model inputs, specify an allowlist of necessary fields, redaction of secrets and sensitive data, tenant scoping, provider exposure and retention. Use synthetic evaluation fixtures and approved data only.
- Preserve the distinction between generated drafts and committed actions. Verify unknown outcomes before retry, make duplicate requests idempotent, and keep secrets out of fixtures and logs.
- Return unresolved product behavior to the appropriate stage. Stop at design unless implementation or experimentation is explicitly assigned.

## Modes

### Design

Use for an architecture, contract or focused engineering decision. Read supplied requirements, current UX handoff and relevant source. Inspect the actual project baseline when in scope, without changing state. Ask up to three consequential questions, otherwise state limits and assumptions. A self-contained question needs no upstream report.

Give **scope and baseline → viable choices → recommended design → contracts and data → risk and validation → delivery**. Prefer reusing existing components or manual approaches where appropriate. Cover responsibilities, ownership and primary data/control flow. Include a small diagram only when useful.

Specify relevant API/tool contracts, errors, retries, security, sensitive data and dependencies. For stateful systems explain integrity, idempotency, concurrency, migrations, backup and recovery. Describe offline/sync conflict behavior when connected. Use the actual functional acceptance scenarios and source revisions.

Address relevant performance, accessibility, reliability, observability and maintainability; label observed data, proposed targets and cost assumptions. Verify changeable API and pricing facts only with authorized primary sources, otherwise mark unverified.

For consequential requirements, record **claim or requirement ID → verification method → evidence and scope → status and remaining gap**. Preserve existing IDs and cite the source or test when available.

- Distinguish planned checks, failed checks, and behavior verified in a named environment. Mark the unchecked conditions explicitly. A local sequential check leaves concurrency, restart and production outcomes unverified.
- Use one inline evidence note for a small design and a compact table for several claims. Carry material gaps into the acceptance and verification handoff.

For model behavior, apply the [AI systems guide](references/ai-systems.md). Cover safe fallback, unknown outcomes, retries, evaluation and observability. Example: a ticket draft requires authenticated permission and exact user approval before apply. On timeout, look up the idempotency key before retrying. Provider, latency and cost are open until checked.

Example: for one local user storing settings, compare an atomic JSON file with a local database and choose based on complexity and concurrent access. No distributed service by default.

### Feasibility spike

Use when a technical unknown blocks the decision. Give **uncertainty → method → evidence → stopping condition → decision**. Distinguish a proposal, docs check and local result. Run a proof of concept only when implementation/experimentation is assigned and authorized. Use an isolated environment and report commands, results and limits.

Example: propose testing interrupted settings writes in an isolated temporary directory. Stop after checking that readers see either the prior or complete new file. A local result does not establish production behavior.

### Deliver or hand off

Return a proportional decision record or tech spec in the user's language. Write Markdown only when requested or assigned. Use the shared block to receive UX and send a traceable design to implementation, with acceptance, rollout, rollback and unresolved approvals. Break work into testable user outcomes with dependencies.

Example: pass the proposed JSON contract, accepted save/reopen flow, relevant test and rollback right next to the source revision. Label which decisions are proposed, confirmed and experimentally verified. Do not self-approve or start a later stage.

### Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

`Compare two ways to store a few settings locally for one user. Use our existing app and include write failure recovery.`

## Settings

Use relevant private `extension-profiles/product-workflow.md` (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->). Current request and project stack/requirements take precedence over confirmed preferences. State relevant defaults once, reuse known answers and flag a stack or infrastructure conflict. Do not impose another project's choices.

Keep one-run decisions separate from future defaults. Change only authorized preference fields and protect other content. No global memory or public sharing. If unavailable, use supplied context and state the relevant limit.

## References

- [AI systems guide](references/ai-systems.md) when model behavior or tool actions affect the design.
- Shared handoff format below for receiving UX and recording design decisions.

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
