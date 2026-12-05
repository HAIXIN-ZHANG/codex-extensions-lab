# SkillDock

An independent, open-source extension library with shared Agent Skills and local plugin packaging for Codex and Claude Code. Every public skill uses the `skilldock-` namespace and a `SkillDock · Purpose` display name. Not affiliated with or endorsed by OpenAI or Anthropic. The GitHub repository URL remains `HAIXIN-ZHANG/codex-extensions-lab`.

Maintained by [Haixin Zhang](https://github.com/HAIXIN-ZHANG) under the name **Jar & Prince Explore the World**.

## Quick start

From a checkout, preview installation of one skill with Node.js 24 or later.

```sh
node scripts/install-skills.ts skilldock-learning --target codex --dry-run
node scripts/install-skills.ts skilldock-learning --target codex
```

Use `--target claude` for Claude Code. In a client that discovers the installed skill, send `$skilldock-learning Show my study options.` You can also ask for a specific action immediately. A menu uses ordinary chat messages.

## See it in action

| Try this | Representative result | Side effects |
| --- | --- | --- |
| `$skilldock-learning Find a 10-minute IAM exercise I can do offline.` | Compare a fictional permission policy against three attempted actions. Estimate 10 minutes and explain how to check your answers. | Shows an exercise option. |
| `$skilldock-english Collect this phrase for later: “Could we push the meeting back by half an hour?”` | Draft an expression for rescheduling and explain that “push back” means move later in this context. | Draft in chat. Save and sync are separate requests. |
| `$skilldock-work-messages Draft an update from these notes: regression blocked, waiting for staging, ETA unknown.` | “Regression testing is blocked while we wait for staging. I’ll share an ETA when I have one.” | Draft in chat. |

## Skill library

Twelve task skills and one maintenance workflow.

### Study and practice

| Skill | Example | Result |
| --- | --- | --- |
| [Learning Copilot](skills/skilldock-learning/SKILL.md) | `$skilldock-learning Explain why the IAM policy in this screenshot denies the request.` | A scoped explanation from the supplied material. |
| [Australian English](plugins/skilldock-english/skills/skilldock-english/SKILL.md) | `$skilldock-english Rehearse a stand-up update with me. One question at a time.` | Short role-play with feedback on request. |

### Writing and communication

| Skill | Example | Result |
| --- | --- | --- |
| [Polish](skills/skilldock-polish/SKILL.md) | `$skilldock-polish Polish this: We may be able to ship Friday.` | An edit that preserves the uncertainty and original language. |
| [Work Messages](skills/skilldock-work-messages/SKILL.md) | `$skilldock-work-messages Ask QA to check login on staging today.` | A draft for the specified audience. |
| [PR Comms](skills/skilldock-pr-comms/SKILL.md) | `$skilldock-pr-comms Summarize the current diff for reviewers.` | A review message grounded in the available diff. |
| [Prompt Rewrite](skills/skilldock-prompt-rewrite/SKILL.md) | `$skilldock-prompt-rewrite Rewrite this request: check failing tests and fix them.` | A clearer prompt for later execution. |

### Research and decisions

| Skill | Example | Result |
| --- | --- | --- |
| [Job Search](skills/skilldock-job-search/SKILL.md) | `$skilldock-job-search Compare these two supplied job descriptions only.` | A comparison bounded by the descriptions. |
| [Property Search](skills/skilldock-property-search/SKILL.md) | `$skilldock-property-search List missing evidence in this listing: asking price shown, land size unknown.` | Evidence gaps to verify before comparing the listing. |

### Product and engineering

| Skill | Example | Result |
| --- | --- | --- |
| [Product Discovery](skills/skilldock-product-discovery/SKILL.md) | `$skilldock-product-discovery Assess whether saved filters solve repeat searches.` | A problem hypothesis and evidence gaps. |
| [UX Brief](skills/skilldock-ux-brief/SKILL.md) | `$skilldock-ux-brief Map empty and error states for saved filters.` | User flows and acceptance scenarios. |
| [Tech Design](skills/skilldock-tech-design/SKILL.md) | `$skilldock-tech-design Design storage for user-owned saved filters.` | A technical proposal and validation plan. |

### Continuity and maintenance

| Skill | Example | Result |
| --- | --- | --- |
| [Agent Handoff](skills/skilldock-agent-handoff/SKILL.md) | `$skilldock-agent-handoff Draft a handoff in chat for this investigation.` | Context another agent or chat can use. |
| [Update](plugins/skilldock-updates/skills/skilldock-update/SKILL.md) | `$skilldock-update Diagnose the local Codex installation offline.` | Evidence about the local runtime, installed skills and cached plugins. |

See the [prompt examples](docs/examples/prompts.md) for more workflows, the [message-writing guide](docs/message-writing.md) for writing cases and the [product workflow](docs/product-workflow.md) for product work.

## Installation and plugins

Install individual skills or choose the full catalog. Preview with `--dry-run`, use `--update` to replace differing installed copies with a backup, and use `--dest` for an explicit discovery directory. Legacy folder migration is opt-in. See [setup](docs/setup.md) and [naming and compatibility](docs/naming.md).

[Australian English](plugins/skilldock-english/README.md) and [Update notices](docs/updates.md) also have optional local plugins. Choose one installation route for each skill to avoid duplicate entries. Hook execution and local audio depend on the client and runtime. See [Codex and Claude Code packaging](docs/cross-agent.md).

The [third-party catalog](integrations/README.md) is separately maintained and installed. The [property research helper](perth-property-intelligence/README.md) is a local Node.js 24 utility for dated observations and cost scenarios.

## Personal data and cross-device study

Learning Copilot and Australian English can read a verified private Learning Hub through an authorized GitHub connection or checkout. Use the exact course or English plan, save selected notes locally, then request sync for the drafts you want on another device. If offline, keep drafts on the device until successful sync. See [study setup](docs/setup.md#learning-copilot).

[Curated public English records](plugins/skilldock-english/learning-records/README.md), private Hub sessions and the local English audio archive have separate storage. Keep credentials, private profiles and original work messages out of public commits. Research skills use the authorized sources available to the client. See [architecture and data boundaries](docs/architecture.md).

Job Search and Property Search can also read explicitly linked private archives. Career Hub carries a dated summary. Property Hub carries selected observations, watchlist entries and decisions. See [archive setup](docs/setup.md#career-and-property-archives).

## Development

```sh
node scripts/check.ts
ruby scripts/check-yaml.rb
npm test
git diff --check
```

The CI matrix uses Node.js 24 on Linux and macOS. See [validation history](docs/validation.md), [behavioral scenarios](evals/README.md) and [historical reviews](docs/reviews/). See [product requirements](docs/PRD-SkillDock.md) and [roadmap](docs/roadmap.md) for release targets.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md). MIT licensed. See [LICENSE](LICENSE). See the [upstream attribution](skills/skilldock-prompt-rewrite/UPSTREAM.md) for Prompt Rewrite.
