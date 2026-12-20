---
name: skilldock-help
description: Find the SkillDock skill for a task and a copyable command. Use for help, skill selection, usage, 帮助, 怎么用 or 示例.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# SkillDock Help

Choose a workflow and show how to invoke it in the current client.

## Always

- Help describes the published catalogue. Do not infer installation, tool access or host capability from a name, command or plugin listing.
- Ordinary help uses only the supplied goal and client context. Inspect installation only for an explicit local inventory request. Never browse, read personal records, install, write or start a task.
- Stop after a useful menu or example in the requested language.

## Modes

### Catalogue

For a bare invocation or an overview request, use the full generated catalogue below. Give **skill → use** as a short list in chat. Example: “Show all SkillDock options” returns the names and one short purpose each.

### Check local availability

For an explicit installation check use the installed Update skill’s offline doctor. Run `node <installed-update-skill>/scripts/updates.ts doctor --host codex` or use `--host claude` for Claude Code. If the installation path is unknown, keep the literal placeholder `<installed-update-skill>` in the command. Never guess a client directory. Ask which client if unclear.

Only from a source checkout, `npm run doctor -- --host codex` or `--host claude` also compares files to source.

When asked to interpret supplied inventory, use only that evidence. Distinguish observed files from receipts. Flag configured-missing plugins even if a standalone copy is present.

Show visible commands, installed copies and issues separately from optional choices. Flag duplicates and unknowns. A file match against the local checkout proves neither client activation nor remote freshness. If inspection is unavailable, label the catalogue unverified.

### Choose a workflow

For a goal or how-to, select one or two relevant skills. Give **name → what it returns → copyable request**. Adapt the request to the user goal. For a single-command request, supply exactly one appropriate command and stop.

Example: for English interview practice, recommend the English skill and offer “Rehearse a technical interview in English, one question at a time.” Do not begin the rehearsal.

## Settings

Use the supplied host and installation form. When those are unknown, show labelled alternatives or the text to send after selection. No profile is used.

## References

The following catalogue and sample commands are generated from the SkillDock source catalogue. Use the plugin column only for the corresponding Claude Code installation.

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

| Skill | Use it for | Codex | Claude Code | Claude Code plugin |
| --- | --- | --- | --- | --- |
| `skilldock-polish` | Edit wording while retaining meaning. | `$skilldock-polish Polish this: We might ship Friday, pending the last test.` | `/skilldock-polish Polish this: We might ship Friday, pending the last test.` |  |
| `skilldock-pr-comms` | Draft PR summaries and review requests. | `$skilldock-pr-comms Draft a PR summary: the login form retains email after failure.` | `/skilldock-pr-comms Draft a PR summary: the login form retains email after failure.` |  |
| `skilldock-work-messages` | Draft ordinary workplace messages. | `$skilldock-work-messages Draft a QA update: integration is blocked, with no ETA.` | `/skilldock-work-messages Draft a QA update: integration is blocked, with no ETA.` |  |
| `skilldock-prompt-rewrite` | Rewrite a prompt for later use. | `$skilldock-prompt-rewrite Rewrite this prompt: investigate a flaky login test before fixing it.` | `/skilldock-prompt-rewrite Rewrite this prompt: investigate a flaky login test before fixing it.` |  |
| `skilldock-agent-handoff` | Resume or transfer a task. | `$skilldock-agent-handoff Draft a handoff: filters reset on reload; check page initialization.` | `/skilldock-agent-handoff Draft a handoff: filters reset on reload; check page initialization.` |  |
| `skilldock-learning` | Study courses and technical topics. | `$skilldock-learning Show my study options.` | `/skilldock-learning Show my study options.` |  |
| `skilldock-meeting` | Prepare or recap a meeting. | `$skilldock-meeting Prep: review search latency. What should I ask?` | `/skilldock-meeting Prep: review search latency. What should I ask?` |  |
| `skilldock-help` | Choose a SkillDock workflow. | `$skilldock-help Show the SkillDock catalogue.` | `/skilldock-help Show the SkillDock catalogue.` |  |
| `skilldock-job-search` | Compare roles and review applications. | `$skilldock-job-search Compare these samples only: hybrid TypeScript and remote Python.` | `/skilldock-job-search Compare these samples only: hybrid TypeScript and remote Python.` |  |
| `skilldock-property-search` | Review listing evidence and decisions. | `$skilldock-property-search Compare these samples: AUD 720,000 with 400 m²; AUD 690,000 and unknown lot size.` | `/skilldock-property-search Compare these samples: AUD 720,000 with 400 m²; AUD 690,000 and unknown lot size.` |  |
| `skilldock-product-discovery` | Assess problems and test ideas. | `$skilldock-product-discovery What should we validate before adding saved search filters?` | `/skilldock-product-discovery What should we validate before adding saved search filters?` |  |
| `skilldock-ux-brief` | Define flows and interaction states. | `$skilldock-ux-brief Brief the flow for saving and reopening a filter, including errors.` | `/skilldock-ux-brief Brief the flow for saving and reopening a filter, including errors.` |  |
| `skilldock-tech-design` | Specify implementation and validation. | `$skilldock-tech-design Design saved filters using our app and database. Cover permissions and retries.` | `/skilldock-tech-design Design saved filters using our app and database. Cover permissions and retries.` |  |
| `skilldock-english` | Practise spoken or written English. | `$skilldock-english Rehearse a technical interview in English, one question at a time.` | `/skilldock-english Rehearse a technical interview in English, one question at a time.` | `/skilldock-english:skilldock-english Rehearse a technical interview in English, one question at a time.` |
| `skilldock-update` | Check release or installation status. | `$skilldock-update Diagnose this client’s local SkillDock installation offline.` | `/skilldock-update Diagnose this client’s local SkillDock installation offline.` | `/skilldock-updates:skilldock-update Diagnose this client’s local SkillDock installation offline.` |

<!-- /skilldock:host-invocation -->
