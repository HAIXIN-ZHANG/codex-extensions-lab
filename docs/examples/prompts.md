# Start using SkillDock

These examples include enough input to send as written. Choose one that matches your task. The first run can use the sample text alone. Replace it with your own material once you see the result.

## Invoke a skill

| Client | First message |
| --- | --- |
| Codex | Select the installed skill or include its `$skilldock-…` name in your message. Use the examples below. |
| Claude Code, standalone | Use `/skill-name` followed by the request. For example, `/skilldock-learning Show my study options.` |
| Claude Code, plugin | Use the command shown in Claude Code for that plugin. For example, the English plugin exposes `/skilldock-english:skilldock-english`. |

If the skill does not appear, check the installation target and open a new chat after installation. Keep one installed copy per skill in each client. For different clients or discovery folders, see [setup](../setup.md) and [cross-agent setup](../cross-agent.md).

English and Chinese requests both work. In Codex, for example, `$skilldock-learning 显示学习选项` opens the study menu, and `找一道 IAM 练习，先让我看看` is a follow-up in the same conversation.

## Study and practice

### Learning Copilot

```text
$skilldock-learning Show my study options.
```

**First reply** A short menu. No Hub or course tab is needed to see it.

**Next message** `Find one 10-minute IAM exercise I can do offline. Show the options first.` Choose an exercise before starting. A direct request such as `Explain what an IAM role is using one concrete example.` skips the menu.

**With your material** Attach an excerpt, screenshot or notes when asking about a specific lesson. For saved progress, say `Continue AWS IAM` and identify the linked Hub or local notes if needed. Follow a discussion with `Draft notes from this example` to preview the note in chat. Say `Save this note locally` to persist it on this device. Say `Sync this draft to my linked private Learning Hub` to publish the selected draft.

### Australian English

```text
$skilldock-english Rehearse an English stand-up with me.
I finished the login fix and I'm waiting for review. Ask one question at a time.
```

**First reply** One question from a simulated teammate. Answer it in English.

**Next message** `Check my wording and give me one natural alternative.` You can also request a hint, a grammar explanation or a different scenario. Try `Collect the expression from your last answer and remove any workplace details` for a draft you can review. Say `Save this note locally` when ready. Use `Show my English learning options` when you want the full menu.

## Writing and communication

### Polish

```text
$skilldock-polish Polish this and keep the timing tentative:
We might be in a position to ship on Friday, depending on the last test.
```

**First reply** Revised wording that preserves the condition. For example, “We might be able to ship on Friday, depending on the last test.”

**Next message** `Make it more conversational for Slack.`

### Work Messages

```text
$skilldock-work-messages Draft a short Slack update for QA.
Regression testing is blocked while staging is being restored. There is no ETA yet.
```

**First reply** An unsent Slack draft that states the blocker and leaves the ETA open.

**Next message** `Add a short request for QA to let me know when staging is back.`

### PR Comms

```text
$skilldock-pr-comms Draft a PR summary from these change notes.
The login form now preserves the email after a failed attempt.
I added a regression test for it. The test passed locally.
```

**First reply** A summary grounded in the supplied change and test result. In a repository, you can point it to the diff or PR instead.

**Next message** `Turn that into one short Slack message for reviewers.`

### Prompt Rewrite

```text
$skilldock-prompt-rewrite Rewrite this rough prompt:
I have a flaky login test. Can you work out when it fails, make the smallest fix,
and keep the rest of the suite as it is?
```

**First reply** A reusable prompt that preserves the investigation, scope and requested fix. The skill rewrites the text without executing the draft.

**Next message** `Make it shorter and preserve the instruction to keep the scope small.`

## Research and decisions

### Job Search

```text
$skilldock-job-search Compare these two excerpts using only the information supplied.
A is a full-stack role with TypeScript and two office days a week.
B is a backend role with Python and fully remote work. I prefer TypeScript and flexibility.
```

**First reply** A comparison of the fit and trade-offs. The request stays within the two excerpts.

**Next message** `What would I need to verify before deciding which to apply for?` If you want a live search, request one explicitly with an area, work type and date range. Mail review and tracker updates are separate actions. Use `Show my job search options` to see the menu.

### Property Search

```text
$skilldock-property-search Compare these two fictional listings using only the supplied details.
A asks AUD 720,000 with a 400 square metre lot. B asks AUD 690,000 and omits land size.
List the facts I should verify before choosing.
```

**First reply** A comparison of the given figures and gaps such as B's land size. The result does not establish current availability or property value.

**Next message** `Group the missing evidence into listing details, costs and property risks.` For a real property, provide a listing link and scope the research you want. Use `Show my property research options` to see the menu.

## Product and engineering

### Product Discovery

```text
$skilldock-product-discovery Assess this product idea using only the supplied context.
People re-enter the same three filters every time they open our search page.
We are considering saved filters. What should we validate first?
```

**First reply** A problem statement, assumptions and a small validation experiment.

**Next message** `Write three interview questions that test how often this occurs.`

### UX Brief

```text
$skilldock-ux-brief Define the user flow for saving and reopening a filter.
Users can name a filter, reuse it and delete it. Include empty and error states.
```

**First reply** A scoped flow with states and acceptance scenarios.

**Next message** `Show what should happen if saving fails and the user retries.`

### Tech Design

```text
$skilldock-tech-design Propose a small implementation for saved filters.
Each signed-in user can name, reopen and delete their own filters.
Use our existing app and database. Include the authorization and retry checks.
```

**First reply** A technical proposal with storage, access checks and validation. Supply the existing code or stack for a repository-specific design.

**Next message** `Break this into the smallest slices we can test independently.`

## Continuity and maintenance

### Agent Handoff

```text
$skilldock-agent-handoff Draft a handoff in chat from these notes.
Goal: keep filters after a page reload. Reproduced on staging.
API response includes filters. Check how the page initializes its state next.
```

**First reply** A handoff with the objective, evidence, open issue and next action.

**Next message** `Add the repository, branch and commit so a fresh chat can pick it up.` For a real handoff, verify the source revision and include the location of any uncommitted changes. See [how to check versions and resume a task](../cross-agent.md#verify-a-version-and-resume-a-task).

### Help

```text
$skilldock-help Which skill should I use to prepare for an English technical interview?
```

**First reply** Suggested workflows with ready-to-send examples.

**Next message** Copy the example for the skill you choose.

### Update

```text
$skilldock-update Diagnose the local Codex installation offline.
```

**First reply** With local command access and Node.js 24, the diagnostic reports the selected destination, runtime and cached information. Hook activation needs separate verification.

**Next message** `Check published SkillDock updates for Codex now. Show eligible skills before applying anything.` An online check looks up the fixed public SkillDock repository. Review the update list before installing. In Claude Code, select the Claude host instead.

## Access for real tasks

Samples can be tried with the supplied text. Private archives need a verified local checkout or authorized repository access. Live research, email review and sync need their respective access. The local English speech helper requires Node.js 24 and an installed macOS voice. See [setup](../setup.md).
