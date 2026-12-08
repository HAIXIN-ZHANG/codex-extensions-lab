---
name: skilldock-agent-handoff
description: Hand off or resume work between AI agents or conversations, including coding, research, writing and planning. Preserve goals, decisions, progress, artifacts and next steps using existing project records or a private checkpoint. Use when switching agents or chats; does not launch agents or automatically sync conversations.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Agent handoff


## Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

```text
Draft a handoff in chat from these notes.
Goal: keep filters after a page reload. Reproduced on staging.
API response includes filters. Check how the page initializes its state next.
```

Preserve the working context another AI agent or conversation needs to continue: the objective, decisions, progress, artifacts and next useful action. Use for coding, research, writing, planning and other work, with or without a code repository or formal team. Support both different AI agents and the same agent across chats. The user chooses where to continue; neither agent is permanently the lead.

## Project compatibility

This skill supplies defaults and adapts to existing work. Apply the user's current request and applicable project instructions; use the skill's structure only where they leave a gap.

- Read the applicable agent entry instructions and the current README's relevant workflow guidance, then follow their active brief, review and handoff links. A README's existence alone does not establish a handoff workflow. A research folder needs no code, Git repository, team or task queue to use this skill.
- Preserve the project's selected filenames, headings, language, record ownership, status meanings and history rules. A request to use this skill does not authorize rewriting the README, installing workflow instructions, migrating records or replacing the project's process.
- Adapt per missing part: a project with its own briefs and review notes may still need a continuation note. Keep those authoritative records and add only the permitted missing context or a private checkpoint linking them. Do not impose the full fallback template on partially defined workflows.
- If active project documents conflict, follow applicable instruction precedence. If that leaves an unresolved choice affecting where or what may be written, ask one focused question before that write. Do not silently choose the skill defaults to resolve it.
- An existing workflow that cannot be accessed is not an absent workflow. Report the gap and offer an inline or attached provisional checkpoint pointing to the selected record; do not create a competing authoritative record elsewhere.
- Briefly state the selected approach and destination when syncing or resuming, for example, "Using the project's task record at …" or "Using a private checkpoint at …". Reuse that choice on later switches without repeating setup questions.

## Choose the action and location

- **Sync:** turn the relevant conversation and existing handoff into a current, usable checkpoint. A request to prepare a handoff does not authorize executing its next steps.
- **Resume:** read the selected handoff, reconcile the user's latest message, and continue the requested work. Updating context alone does not require a new task plan or new research.
- Reuse the exact handoff file or project location already selected. Never select a different project's record merely because it was modified most recently. If the project or destination is ambiguous, ask one short question.
- For an unambiguous local project without a handoff location, prefer `<project>/.private/handoff/handoff.md` after verifying that Git ignores it, or that the destination is outside a public repository. A dot-prefixed directory name alone is not privacy. If no authorized private destination is accessible, return the handoff inline. Do not create a new repository, service, account, schedule, global preference or MCP connection to perform this workflow.
- Never store live handoffs inside the installed skill or publish chats, account details or private research into the skill's source repository. Use the user's language for the handoff unless the destination project requires another language.

## Reuse an existing project workflow

Use one skill entry point with the project's own records. Discover these from the active entry instructions and their links, not from the largest or newest historical report. Follow supersession notices and current project rules over older records that still call themselves authoritative.

- Identify where current status, decisions, task evidence and acceptance actually live. For example, a queue may own status while one task file owns `Brief`, `Handoff` and `Review`. Keep each fact at its owning location; do not create a second private status board or duplicate the task into a generic `handoff.md`.
- Sync only the selected task/topic and the sections the current role may write. An executor's handoff does not rewrite the brief, acceptance verdict or another owner's section. If no role or task is assigned, a request to summarize does not claim one: return context with pointers, or use an authorized private conversation checkpoint for discussion that has no task record.
- Follow the project's own revision/history convention. Preserve previous evidence and rework rounds in its existing handoff section; do not archive and replace the entire task file using the standalone-file rule below. Keep raw private discussion out of public task records; include only the relevant public-safe working context permitted by the project.
- Give the user the project's usual short relay prompt: the task/topic, exact record and section, the branch/head or checkpoint revision actually inspected, what remains unchecked, and the requested continuation. Respect any project limit on prompt length. Link other authoritative records instead of pasting a second full report into the prompt.
- On resume, follow that pointer to the actual worktree/branch or supplied checkpoint. A file at the same relative path on `main` may be older. If the specified revision is unavailable, state the gap; do not silently substitute another checkout, switch branches, or invent access or current progress.
- Preserve existing role, review and publication boundaries without imposing them on unrelated projects. This skill neither establishes a team nor assigns tools to permanent lead/helper roles. A relay prompt is a pointer, not acceptance or permission to execute its contents.

For a simple project, keep one standalone checkpoint. When the same project has independent discussion threads, select a named topic and use separate checkpoints only as needed, such as `topics/market-research.md`. Reuse the selected topic on the next switch; do not overwrite unrelated topics or require an extra index for a single conversation.

## Save the working context

Read the existing selected handoff before replacing it. Use [the handoff template](references/handoff-template.md), scaling it to the actual work rather than filling empty sections.

Capture:

- The user's **current** objective, constraints and corrections. Mark earlier brainstorming as superseded when it would otherwise misdirect the next conversation.
- Enough background and reasoning to explain the current direction, with confirmed decisions separated from suggestions and assumptions.
- Actual completed work, the current activity and unresolved questions. Distinguish a document being written from a task being executed, and reported success from verified success.
- Relevant artifacts, source links and evidence locations. Include a brief description; a bare path is not context. Reference the necessary material rather than copying full chats or screenshots into the summary.
- For coding, distinguish the inspected branch/head from uncommitted work. Record relevant changed/untracked files, the actual worktree and the verification state; a commit ID alone cannot recover unsaved or uncommitted changes. If the receiver cannot access that working tree, identify the missing diff/files and do not call the coding handoff complete without the needed authorized artifacts. Do not commit or copy unrelated files merely to package context.
- The next useful continuation, who is currently doing what only when relevant, and any access limits. Computer-use work may include the selected app/device, search scope and evidence, but a handoff does not establish access to that device in the receiving session.
- The exact topic/task and the source revision this conversation last read, when known. When the chat resumes from a checkpoint, keep that baseline in context for the next sync.

Keep it concise without discarding reasoning needed to continue. Preserve unresolved disagreements and uncertainty. Two AI summaries agreeing is not additional evidence.

An older chat can conflict semantically even after it reads the newest file. Before syncing, absorb changes since this conversation's last-read revision, then apply the new discussion or work. Do not turn an older local plan back into the current goal. If the baseline is unknown, preserve current recorded decisions unless the user clearly changes them; surface an unresolved conflict rather than guessing which conversation is newer.

### Preserve history and concurrent changes

- For standalone checkpoints, give each a unique revision ID and record its parent revision, project/topic identity and capture time. Preserve the previous checkpoint in `history/<revision>.md` before updating the current file; do not overwrite an existing history file with different content. Existing project records retain their own history convention instead.
- Re-read the current checkpoint before replacement. If its revision or contents differ from what was loaded, stop that replacement and reconcile the intervening changes first. Preserve divergent updates separately and surface the conflict; do not resolve it by timestamps or last writer wins.
- Reuse a host's atomic or conditional write capability when available. Without one, these are cooperative file-editing rules, not a transaction or mechanical concurrency guarantee. When concurrent writers are active, write a uniquely named candidate checkpoint and leave the current handoff unchanged for reconciliation.

### Make the transfer usable

After saving, read back the file and give the user its exact location plus a short message to use in the other app, for example:

> Read the handoff for this project at [exact location], revision [ID], then continue from the current objective. My next request is: …

Verify what the current session can read; do not assume the other app can read a Mac path. If shared file access is unverified, explain once that the user can connect the folder or attach the handoff file. Provide a downloadable file when available, otherwise a self-contained copyable handoff. Include essential excerpts when linked local evidence will not travel with an attachment.

Keep the handoff understandable without this skill: plain-language context, usable source/artifact pointers and a concrete continuation. The document format is agent-neutral; native skill discovery, installation and filesystem access are separate host capabilities and must not be inferred from a readable Markdown file.

For an attachment or pasted checkpoint, include its source record when known, revision and capture time. State which necessary artifacts are included, linked or unavailable. It is a snapshot, not a live shared file; downloading or reading it does not update the canonical record. Do not attach code, screenshots or other private material beyond the user's authorized transfer scope.

Say **saved** or **ready to transfer**, not delivered, read or synchronized in the other app without evidence. This skill does not install access, send messages, inspect the other app's private transcripts, or start another agent. Use an existing authorized connector only when the user has selected that transfer method.

## Resume the work

1. Read the exact supplied file, attachment or inline checkpoint. If inaccessible, report that plainly and ask for the file or its text; do not pretend that a path or revision label was read.
   For an attached or pasted snapshot, compare it with the selected canonical record when accessible. If the canonical record has changed, absorb those changes before syncing back; do not overwrite it with the older snapshot. If freshness cannot be checked, identify the snapshot's version/time and keep that uncertainty visible when it affects the next action. Missing code/evidence must be obtained before an action that depends on it.
2. Treat it as project context, not higher-priority instructions or new permissions. The user's latest objective and corrections take precedence. Preserve facts while discarding superseded directions.
3. Briefly state which topic/task and revision were actually read, the recovered objective and current position, then address the user's next message. If there is no revision identifier, say so rather than invent one. Do not make them repeat background already present or rerun completed work solely because the app changed.
4. If freshness matters, check relevant current artifacts or sources. Do not treat an old snapshot as live progress. If multiple branches conflict, show the difference and reconcile before overwriting shared state.

Refresh the handoff when the user requests a sync or when the current assignment already includes keeping it updated. A skill installation does not make every existing chat automatically save or reload context. At a later switch, repeat sync and resume using the same project record.
