# SkillDock

Reusable skills for Codex and Claude Code. Each skill guides the assistant through one kind of task, such as studying a course, editing a message or comparing technical designs. Prompts and replies can be in English or Chinese.

SkillDock is open source under the MIT License. It is independent, and not affiliated with or endorsed by OpenAI or Anthropic.

## Quick start

You need Node.js 24 or later. Clone the repository, preview the installation of one skill, then install it.

```sh
git clone https://github.com/HAIXIN-ZHANG/codex-extensions-lab.git
cd codex-extensions-lab
node scripts/install-skills.ts skilldock-learning --target codex --dry-run
node scripts/install-skills.ts skilldock-learning --target codex
```

For Claude Code, use `--target claude`. Then open a new chat and send the example for your client.

<!-- skilldock:example -->
**Codex**

```text
$skilldock-learning Show my study options.
```

**Claude Code**

```text
/skilldock-learning Show my study options.
```
<!-- /skilldock:example -->

The reply lists what the skill can do, such as **Explain**, **Find practice** and **Draft notes**. Answer in the same chat with the one you want.

To install every skill, leave out the skill name. To update installed copies, add `--update`, which backs up any copy that differs. The [setup guide](docs/setup.md) covers other options.

## Skills

| Skill | Use it to | Example |
| --- | --- | --- |
| **Study** | | |
| [Learning Copilot](skills/skilldock-learning/SKILL.md) | Study a course, practise a topic or save notes | [Study a topic](docs/examples/prompts.md#learning-copilot) |
| [Australian English](plugins/skilldock-english/skills/skilldock-english/SKILL.md) | Practise language or rehearse a conversation | [Practise English](docs/examples/prompts.md#australian-english) |
| **Writing** | | |
| [Polish](skills/skilldock-polish/SKILL.md) | Improve prose you have already written | [Edit a sentence](docs/examples/prompts.md#polish) |
| [Meeting](skills/skilldock-meeting/SKILL.md) | Prepare questions, record decisions and draft next steps | [Prepare and recap](docs/examples/prompts.md#meeting) |
| [Work Messages](skills/skilldock-work-messages/SKILL.md) | Draft a Slack, Teams or email message from notes | [Draft an update](docs/examples/prompts.md#work-messages) |
| [PR Comms](skills/skilldock-pr-comms/SKILL.md) | Explain a code change and request a review | [Summarise a change](docs/examples/prompts.md#pr-comms) |
| [Prompt Rewrite](skills/skilldock-prompt-rewrite/SKILL.md) | Turn rough instructions into a reusable prompt | [Rewrite a prompt](docs/examples/prompts.md#prompt-rewrite) |
| **Research** | | |
| [Job Search](skills/skilldock-job-search/SKILL.md) | Find and compare roles | [Compare two jobs](docs/examples/prompts.md#job-search) |
| [Property Search](skills/skilldock-property-search/SKILL.md) | Compare listings and check the evidence behind them | [Review a listing](docs/examples/prompts.md#property-search) |
| **Product and engineering** | | |
| [Product Discovery](skills/skilldock-product-discovery/SKILL.md) | Decide whether a problem is worth solving | [Assess a problem](docs/examples/prompts.md#product-discovery) |
| [UX Brief](skills/skilldock-ux-brief/SKILL.md) | Define what users do and what each state looks like | [Map a flow](docs/examples/prompts.md#ux-brief) |
| [Tech Design](skills/skilldock-tech-design/SKILL.md) | Decide how to build and verify an agreed workflow | [Design storage](docs/examples/prompts.md#tech-design) |
| **Utilities** | | |
| [Agent Handoff](skills/skilldock-agent-handoff/SKILL.md) | Carry the goal, evidence and next step into another chat | [Draft a handoff](docs/examples/prompts.md#agent-handoff) |
| [Help](skills/skilldock-help/SKILL.md) | Find a skill for a task | [Choose a skill](docs/examples/prompts.md#help) |
| [Update](plugins/skilldock-updates/skills/skilldock-update/SKILL.md) | Check installed copies and review available updates | [Check an installation](docs/examples/prompts.md#update) |

[Australian English](plugins/skilldock-english/README.md) and [Update](docs/updates.md) are also available as plugins. Install each skill one way only, as a skill or as a plugin, to avoid duplicate entries. Help also draws on a [catalogue of third-party skills](integrations/README.md), which are maintained and installed separately.

## Your data

Personal settings, saved notes and search history stay outside the installed skill folders and outside this repository. Notes are saved on your device, and sync to a private repository only when you ask. See [architecture and data boundaries](docs/architecture.md).

## Development

```sh
npm ci
npm run typecheck
npm run check
npm run check:yaml
npm test
```

The YAML check needs Ruby. Installed skills have no package dependencies. Before contributing, read [CONTRIBUTING.md](CONTRIBUTING.md) and the [review standard](REVIEW.md). [Evaluation scenarios](evals/README.md) and [validation results](docs/validation.md) show how the skills are tested.

## Licence

[MIT](LICENSE). See [licensing and attribution](docs/licensing.md) for adapted material. Maintained by [Jason (Haixin) Zhang](https://github.com/HAIXIN-ZHANG) under the name **Jar & Prince Explore the World**.
