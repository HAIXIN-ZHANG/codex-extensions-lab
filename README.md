# SkillDock

An independent, open-source extension library with shared Agent Skills and local plugin packaging for Codex and Claude Code. Every public skill uses the `skilldock-` namespace and a `SkillDock · Purpose` display name. Not affiliated with or endorsed by OpenAI or Anthropic. The GitHub repository URL remains `HAIXIN-ZHANG/codex-extensions-lab`.

Maintained by [Jason (Haixin) Zhang](https://github.com/HAIXIN-ZHANG) under the name **Jar & Prince Explore the World**.

## Try your first skill

Send the example for your client in a chat where the skill is available.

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

The first reply shows options such as **Explain**, **Find practice** and **Draft notes**. Reply in the same chat with the action you want. For example, send `Find one 10-minute IAM exercise I can do offline. Show the options first.` to see an exercise and its prerequisites. Send `Start that exercise and wait for my answer.` when ready.

Select the English skill and send `Show my English learning options.` for language practice. Job Search and Property Search also offer a menu. For a writing or design skill, start with your text, notes or goal in the first message. Natural-language requests and replies can be in English or Chinese.

[Pick a ready-to-send prompt](docs/examples/prompts.md) · [Install a skill](#installation-and-plugins) · [Invocation by client](docs/examples/prompts.md#invoke-a-skill) · [Prompt style](docs/prompt-style.md)

## Skill library

Thirteen task skills, Help and Update. Help groups 15 SkillDock entries and 132 selected third-party options by task. Personal settings stay outside installed skill folders. Ask Help what is installed on this client to separate local copies from optional additions. Draft notes in chat, save selected notes on this device and request private sync separately. [Current status](docs/development/current.md).

### Study and practice

| Skill | Use it for | First prompt |
| --- | --- | --- |
| [Learning Copilot](skills/skilldock-learning/SKILL.md) | Study a course, practise a topic or save notes. | [Study a topic](docs/examples/prompts.md#learning-copilot) |
| [Australian English](plugins/skilldock-english/skills/skilldock-english/SKILL.md) | Practise language, rehearse a conversation or collect an expression. | [Practise English](docs/examples/prompts.md#australian-english) |

### Writing and communication

| Skill | Use it for | First prompt |
| --- | --- | --- |
| [Polish](skills/skilldock-polish/SKILL.md) | Improve prose you already wrote. | [Edit a sentence](docs/examples/prompts.md#polish) |
| [Meeting](skills/skilldock-meeting/SKILL.md) | Prepare questions, reconcile decisions and draft next steps. | [Prepare and recap](docs/examples/prompts.md#meeting) |
| [Work Messages](skills/skilldock-work-messages/SKILL.md) | Draft a Slack, Teams or email message from notes. | [Draft a Slack update](docs/examples/prompts.md#work-messages) |
| [PR Comms](skills/skilldock-pr-comms/SKILL.md) | Explain a code change and request review. | [Summarize a change](docs/examples/prompts.md#pr-comms) |
| [Prompt Rewrite](skills/skilldock-prompt-rewrite/SKILL.md) | Turn rough instructions into a prompt you can reuse. | [Rewrite a prompt](docs/examples/prompts.md#prompt-rewrite) |

### Research and decisions

| Skill | Use it for | First prompt |
| --- | --- | --- |
| [Job Search](skills/skilldock-job-search/SKILL.md) | Compare roles, search openings or review applications. | [Compare two jobs](docs/examples/prompts.md#job-search) |
| [Property Search](skills/skilldock-property-search/SKILL.md) | Compare listings, check evidence or review a watchlist. | [Review listing evidence](docs/examples/prompts.md#property-search) |

### Product and engineering

| Skill | Use it for | First prompt |
| --- | --- | --- |
| [Product Discovery](skills/skilldock-product-discovery/SKILL.md) | Decide whether a problem is worth solving. | [Assess a problem](docs/examples/prompts.md#product-discovery) |
| [UX Brief](skills/skilldock-ux-brief/SKILL.md) | Define what users do and what each state looks like. | [Map a flow](docs/examples/prompts.md#ux-brief) |
| [Tech Design](skills/skilldock-tech-design/SKILL.md) | Decide how to build and verify an agreed workflow. | [Design storage](docs/examples/prompts.md#tech-design) |

### Continuity and maintenance

| Skill | Use it for | First prompt |
| --- | --- | --- |
| [Agent Handoff](skills/skilldock-agent-handoff/SKILL.md) | Copy the current goal, evidence and next action into another chat. | [Draft a handoff](docs/examples/prompts.md#agent-handoff) |
| [Help](skills/skilldock-help/SKILL.md) | Explore nine categories or get a recommendation and a command. | [Choose a skill](docs/examples/prompts.md#help) |
| [Update](plugins/skilldock-updates/skills/skilldock-update/SKILL.md) | Inspect installed copies and review available updates. | [Diagnose locally](docs/examples/prompts.md#update) |

See the [prompt examples](docs/examples/prompts.md) for more workflows, the [message-writing guide](docs/message-writing.md) for writing cases and the [product workflow](docs/product-workflow.md) for product work.

## Installation and plugins

From a checkout with Node.js 24 or later, preview and install one skill.

```sh
node scripts/install-skills.ts skilldock-learning --target codex --dry-run
node scripts/install-skills.ts skilldock-learning --target codex
```

Use `--target claude` for Claude Code. Then send the [first prompt](#try-your-first-skill) in a chat that discovers the installed skill.

Install individual skills or choose the full catalog. Preview with `--dry-run`, use `--update` to replace differing installed copies with a backup, and use `--dest` for an explicit discovery directory. Legacy folder migration is opt-in. See [setup](docs/setup.md) and [naming and compatibility](docs/naming.md).

For automatic notices about installed skills, enable the updater once per client. Use an explicit check to see optional additions. The Update skill can diagnose local files and cached status offline. In 0.10.1, Claude Code’s root `.in_use` file or directory no longer triggers a plugin mismatch. [Update setup](docs/updates.md#set-up-automatic-checks-once-per-client).

[Australian English](plugins/skilldock-english/README.md) and [Update notices](docs/updates.md) also have optional local plugins. Choose one installation route for each skill to avoid duplicate entries. Hook execution and local audio depend on the client and runtime. See [Codex and Claude Code packaging](docs/cross-agent.md).

The [third-party catalog](integrations/README.md) is separately maintained and installed. The [property research helper](perth-property-intelligence/README.md) is a local Node.js 24 utility for dated observations and cost scenarios.

## Personal data and cross-device use

Learning Copilot and Australian English can read a verified private Learning Hub through an authorized GitHub connection or checkout. Use the exact course or English plan, save selected notes locally, then request sync for the drafts you want on another device. If offline, keep drafts on the device until successful sync. See [study setup](docs/setup.md#learning-copilot).

[Curated public English records](plugins/skilldock-english/learning-records/README.md), private Hub sessions and the local English audio archive have separate storage. Keep credentials, private profiles and original work messages out of public commits. Research skills use the authorized sources available to the client. See [architecture and data boundaries](docs/architecture.md).

Job Search and Property Search can also read explicitly linked private archives. Career Hub carries a dated summary. Property Hub carries selected observations, watchlist entries and decisions. See [archive setup](docs/setup.md#career-and-property-archives).

When switching clients, use an inline handoff by default. For code work, include the actual branch, commit and where to find relevant uncommitted changes. See [version checks and task handoff](docs/cross-agent.md#verify-a-version-and-resume-a-task).

## Development

```sh
npm ci
npm run typecheck
node scripts/check.ts
ruby scripts/check-yaml.rb
npm test
git diff --check
```

TypeScript and the Node 24 declarations are development dependencies pinned in the lockfile. Installed skills run on Node.js 24 without package dependencies.

GitHub Actions runs a single Ubuntu job with Node.js 24 on pushes to `main`, pull requests targeting `main` and manual dispatch. CI checks whitespace across all tracked files and requires a clean working tree after validation. Run the local handoff checks on macOS before pushing. See [validation history](docs/validation.md), [behavioral scenarios](evals/README.md) and [historical reviews](docs/reviews/). See [product requirements](docs/PRD-SkillDock.md) and [roadmap](docs/roadmap.md) for release targets.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and the [review standard](REVIEW.md). MIT licensed. See [LICENSE](LICENSE) and [licensing and attribution](docs/licensing.md). See the [upstream attribution](skills/skilldock-prompt-rewrite/UPSTREAM.md) for Prompt Rewrite.
