# Agent handoff template

Use this structure for a standalone checkpoint, not a form that needs every heading. If the project already has task/handoff records, update its permitted section using its own format instead. Write in the user's language unless the destination requires another language. Bracketed values are placeholders for actual facts, not claims to copy unchanged.

```markdown
# [Project or topic] — agent handoff

Project: [stable project identity and location, when applicable]
Topic/task: [selected discussion or task; omit when the project has only one]
Revision: [unique checkpoint ID]
Parent: [revision read before this update, or none]
Conversation baseline: [source revision last read by this chat, or unknown]
Captured: [date, time and timezone]
Prepared in: [actual app/conversation when known; no invented session ID]
Source record: [canonical location when known; include for attached/pasted snapshots]

## Current objective
[What the user now wants and important boundaries.]

## Background and decisions
[Relevant reasoning and confirmed choices. Label proposals and assumptions.]
[Mention an abandoned idea only if it could otherwise be mistaken for current scope.]

## Progress
[Completed work and its verification, current work, blockers or unanswered questions.]
[For coding: inspected worktree/branch/head, relevant uncommitted or untracked changes, and how the receiver can access them.]

## Relevant material
[Existing authoritative task/status/decision records, when relevant.]
[Artifact/source location — what it contains and why the next conversation needs it.]
[Include essential evidence excerpts if the receiving app cannot open the source.]
[For a transfer: which necessary artifacts are included, linked or unavailable.]

## Continue here
[The next useful step or the question currently being discussed.]
[Any selected participant responsibility or access limit that actually matters.]
```

For example, a user may first explore autonomous multi-agent orchestration and later ask only for conversation continuity. The checkpoint should identify conversation continuity as the current objective and explain that the earlier orchestration idea was not selected. The next AI should be able to continue that discussion without implementing the discarded proposal.

For app research, retain the research question, observed sample/search scope, dated source/evidence references and tentative interpretation. A new chat should know both what was found and what remains unverified. Do not infer market demand from a handful of posts or claim a mirrored phone was operated when only the method was discussed.

For business research, preserve the audience/market being explored, the alternatives considered and why, open commercial assumptions, dated sources and the next decision or validation question. Keep inferred demand and willingness to pay distinct from observations. A working folder of notes is sufficient; no engineering task structure is required.

## Worked requests

| Request | Example and stop point |
| --- | --- |
| Draft an inline handoff from this discussion. | “Goal: retain filters after reload. Staging reproduced the reset. The supplied response includes filters. Next: inspect initial page state.” Return the text and a resume message. |
| Update task SAMPLE-21's Handoff section. | After verifying the authorized record, return “SAMPLE-21, Handoff section, sample/filter at abc123. Integration check pending. Continue on initial state.” No acceptance decision. |
| Save a private checkpoint for the research thread. | After readback, return its actual path and revision, plus “Read revision r2 and continue the question about willingness to pay.” |
| Resume the supplied r2 checkpoint. | “I read r2. You chose a local prototype. The open question is how often the reader returns. The supplied notes give no frequency data.” Continue the question or wait, depending on the request. |
| Show handoff help. | Show inline, save and resume choices, and give a copyable inline request without reading a file. |
