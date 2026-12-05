---
name: skilldock-help
description: Find the SkillDock skill that fits a task and get a ready-to-send example. Use for help, skill selection or an overview of available workflows.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# SkillDock Help

Output a short catalogue for a bare invocation. For a stated goal, suggest one or two relevant skills with a copyable request and explain what each returns. Use the user's language. Stop after showing the options. Help uses this catalogue and needs no tools, private profiles, browsing, installation or writes. The catalogue describes published skills. Confirm installation separately when asked.

| Skill | Use it for |
| --- | --- |
| `$skilldock-learning` | Study courses and technical topics. |
| `$skilldock-english` | Practise spoken or written English. |
| `$skilldock-polish` | Edit wording while retaining meaning. |
| `$skilldock-work-messages` | Draft ordinary workplace messages. |
| `$skilldock-pr-comms` | Draft PR summaries and review requests. |
| `$skilldock-prompt-rewrite` | Rewrite a prompt for later use. |
| `$skilldock-job-search` | Compare roles and review applications. |
| `$skilldock-property-search` | Review listing evidence and decisions. |
| `$skilldock-product-discovery` | Assess product problems and test ideas. |
| `$skilldock-ux-brief` | Define flows and interaction states. |
| `$skilldock-tech-design` | Specify implementation and validation. |
| `$skilldock-agent-handoff` | Resume or transfer a task. |
| `$skilldock-update` | Check installation and update status. |

## Copyable examples

### Learning Copilot

```text
$skilldock-learning Show my study options.
```

### Australian English

```text
$skilldock-english Rehearse an English stand-up with me.
I finished the login fix and I'm waiting for review. Ask one question at a time.
```

### Polish

```text
$skilldock-polish Polish this and keep the timing tentative:
We might be in a position to ship on Friday, depending on the last test.
```

### Work Messages

```text
$skilldock-work-messages Draft a short Slack update for QA.
Regression testing is blocked while staging is being restored. There is no ETA yet.
```

### PR Comms

```text
$skilldock-pr-comms Draft a PR summary from these change notes.
The login form now preserves the email after a failed attempt.
I added a regression test for it. The test passed locally.
```

### Prompt Rewrite

```text
$skilldock-prompt-rewrite Rewrite this rough prompt:
I have a flaky login test. Can you work out when it fails, make the smallest fix,
and keep the rest of the suite as it is?
```

### Job Search

```text
$skilldock-job-search Compare these two excerpts using only the information supplied.
A is a full-stack role with TypeScript and two office days a week.
B is a backend role with Python and fully remote work. I prefer TypeScript and flexibility.
```

### Property Search

```text
$skilldock-property-search Compare these two fictional listings using only the supplied details.
A asks AUD 720,000 with a 400 square metre lot. B asks AUD 690,000 and omits land size.
List the facts I should verify before choosing.
```

### Product Discovery

```text
$skilldock-product-discovery Assess this product idea using only the supplied context.
People re-enter the same three filters every time they open our search page.
We are considering saved filters. What should we validate first?
```

### UX Brief

```text
$skilldock-ux-brief Define the user flow for saving and reopening a filter.
Users can name a filter, reuse it and delete it. Include empty and error states.
```

### Tech Design

```text
$skilldock-tech-design Propose a small implementation for saved filters.
Each signed-in user can name, reopen and delete their own filters.
Use our existing app and database. Include the authorization and retry checks.
```

### Agent Handoff

```text
$skilldock-agent-handoff Draft a handoff in chat from these notes.
Goal: keep filters after a page reload. Reproduced on staging.
API response includes filters. Check how the page initializes its state next.
```

### Update

```text
$skilldock-update Diagnose the local Codex installation offline.
```
