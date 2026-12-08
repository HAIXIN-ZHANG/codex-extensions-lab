---
name: skilldock-ux-brief
description: Define a user experience brief with flows, states, accessibility and acceptance. Use before visual design or implementation, for a UX brief, 用户流程 or 交互方案.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# UX brief

Describe how people complete a selected task and recover from common failures. Work from supplied requirements or the discovery handoff. Stop at an actionable brief.

## Always

- Preserve existing roles, permissions, design system and scope unless the user authorizes a change. Recognize distinction between hypotheses, agreed requirements, proposed UX and actual usability evidence.
- Keep private inputs within the authorized workspace. Read only relevant material. Data collection, outreach, recruitment, publication, code generation and changes to product systems require authorization.
- For AI UX, distinguish suggested, edited, confirmed, committed and published states. Never invent model confidence, measured accuracy or tested usability. Keep the existing role gates, with review, correction and recovery before consequential actions.
- State open decisions instead of deciding product, architecture or market scope. A brief or a handoff grants no authority to implement, publish or test it.

## Modes

### Define the experience

Use for a feature/journey brief, existing-flow change or supplied discovery handoff. Read the relevant source revision and actual user, task, system and platform constraints. A discovery report is optional. Ask up to three consequential questions or make labelled assumptions. Preserve stated scope and design priorities.

Give **user outcome → entry and primary flow → meaningful states and recovery → in/later/out → acceptance and open decisions**. Include the user's current alternative. Use existing navigation and components where applicable. Define only meaningful states and the smallest new surfaces needed.

Cover labels, content, forms, feedback, responsive priorities, keyboard and accessibility requirements. Address loading, empty, success, validation, permissions, dependency failure and unsaved or conflicting work where applicable. Use user-facing behavior, avoiding implementation detail unless it affects the decision.

If a submission outcome is unknown and retry cannot be made safe, give a concrete fallback such as status checking, account recovery or a support route. Label an unverified recovery path as a dependency.

For a risky flow, include one proposed usability check in the brief. Give a task and a success signal for understanding an error, an uncertain outcome or what has actually been saved or published. Do not present the check as completed.

For AI suggestions, tell the user in the review UI that generated suggestions can be wrong. Show per-item partial failure and retry, the operator's corrections and a useful resume point after leaving. Saving a draft or a suggestion must not publish it. Preserve the current roles and permissions.

Example: saved articles uses Save, a saved list and reopening an item. Show empty and save-error states. Acceptance: an item appears once after saving and can be reopened. Account changes and production code are outside this brief.

### Test plan or visual handoff

Propose a small usability check tied to a risky assumption, with a task, observation and success signal. Discuss interviews or recruitment only as planned activities. Visual explorations, rendered audits or prototypes may use an appropriate available design workflow only when requested. No tool installation or publication by default.

Example: ask whether a keyboard-only user can recognize an invalid field, correct it and retry while typed values remain. The brief does not report that this test ran.

### Deliver or hand off

Return a proportionate brief in the user's language. Save Markdown only when requested or assigned. Include relevant overrides, actual design references and unresolved visual choices without exposing the full preference profile.

Accept the discovery-stage block and carry its evidence status forward. Emit the shared block for Tech with key flows, role/data needs, constraints, acceptance scenarios, quality and open decisions. Example: forward the current editor/publisher boundary and a proposed partial retry, with accuracy unmeasured. No implementation follows.

### Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

`Define the flow for reopening a saved article. Include an empty list and an interrupted save. Keep our existing design system.`

## Settings

Use relevant private `extension-profiles/product-workflow.md` (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->). Apply current request, project requirements and design system, then confirmed personal preferences. Relevant settings include platform, style, interaction/accessibility and component constraints. Do not infer taste from an installed plugin.

State relevant defaults once and reuse earlier intake. Proceed on requested defaults or labelled optional gaps. Update only selected future-default fields on an explicit request. Keep profile values private, do not edit global memory and label unavailable preferences.

## References

- [Worked examples](references/examples.md) for design brief, proposal and technical handoff.
- Shared handoff format below for receiving Discovery and passing to Tech.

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
