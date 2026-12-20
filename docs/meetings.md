# Meeting preparation and recap

Use [Meeting](../skills/skilldock-meeting/SKILL.md) directly with an agenda, notes or a selected brief. No integration or prior record is required. The six choices are Prepare, Recap, Background, Rehearse, Follow-up and Resume. [Help](../skills/skilldock-help/SKILL.md) recommends a workflow without starting it.

## One example across two conversations

**Before the meeting** — start with the [copyable host example](examples/prompts.md#meeting). Add “Use only this invitation. We are evaluating hybrid search. I own the API. Give me two questions I can ask in English.”

Quick is a one-minute brief when time is short. Standard adds history, explanations and speaking points for three to five minutes of reading. Deep weighs alternatives, evidence quality and risks for ten to twenty minutes. These are reading budgets. A short invitation cannot supply missing project history. Background alone explains the topic without a rehearsal.

Keep the questions to check afterwards. For example:

1. Would a successful trial authorize rollout?
2. Who measures latency and by when?
3. What quality metric will decide the trial?

**Afterwards** — supply the brief and your notes, or use Recap on its own.

> Compare the questions above with these notes. At 08:10 the chair approved a limited trial. Rollout requires another review. At 14:32 I agreed to measure latency. The recap lists Friday as a suggestion. List my actions separately.

| Question | Evidence | Result |
| --- | --- | --- |
| 1 | Chair, 08:10 | Answered. Trial only. |
| 2 | User, 14:32 and suggested date in recap | Partial. User owns testing. Confirm the deadline. |
| 3 | No mention in these notes | Open. Confirm the decision metric. |

A transcript with no brief still supports a recap. An AI summary that contradicts a speaker should be flagged. Keep background from later research separate from decisions made in the room. For minutes only, use Meeting Recap in chat with the supplied notes. No search or file write is needed. The pinned third-party alternative `summarize-meeting` saves a Markdown file and uses web search for missing context. Meeting only considers it by explicit name, after disclosure and authorization. Never put confidential material into search.

## Continue selectively

For confidential material, use a fresh-chat prompt by default for English, Learning and other tasks that do not need original facts. Switching skills in the same conversation leaves the original transcript in context. For English or Learning, remove names, company identifiers, quotations and internal figures. For example, “Practise asking a project lead in English whether a trial also authorizes rollout. One question at a time.” Review the text before copying. No transcript or checkpoint is transferred automatically.

- “Explain P95. I know averages.” Learning gets a technical goal and a generic example.
- “Practise asking about rollout in English.” English gets generic roles and one question at a time. Keep work material out of public lessons.
- “Draft a short message asking the chair for a date.” Draft in this chat even from confidential notes. Keep the intended recipient, verified agreement, uncertainty and ask. Omit private opinions and unrelated confidential details. Do not send. Polish can edit the selected text afterwards.
- Ask Product Discovery to validate the problem or Tech Design to plan an agreed change. Neither is automatic.
- For a new chat, request a portable checkpoint and paste it into the other client. Include a topic, date or session key, source labels, numbered status, agreed actions and open questions. Example resume request: “Use the selected search review checkpoint. Prepare a new brief for the next meeting. The trial is now paused.” Distinguish separate meetings even when their titles match.

The host decides whether a destination can be loaded. If it cannot, Meeting can produce a scoped request to copy. Selection never enables a new account connection. No automatic calendar access, meeting bot, recording, scheduling or sending. Read only the relevant materials authorized for the task. Keep private identifiers and text out of search queries. Use public research only for permitted background questions.

## Save and resume

Default output stays in chat. For an explicit private save, [Agent Handoff](../skills/skilldock-agent-handoff/SKILL.md) owns destination selection, revision history, conflict handling and verification. Keep only the selected summary. With missing authority, missing capability or a failed readback, retain the inline draft and report it as unsaved. No meeting database or automatic cross-device transfer is provided.
