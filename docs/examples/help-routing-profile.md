# Optional Help routing profile

Keep the filled profile in `extension-profiles/help-routing.md` under `SKILLDOCK_HOME`, otherwise `CODEX_HOME` or `~/.codex`. Request it explicitly and name the scope, for example: “Use my private Help routing for Example Workplace. Which skill should draft this PR description?”

| Scope | Task | Skill | Source | Requirements and effects |
| --- | --- | --- | --- | --- |
| Example Workplace | Draft a PR description or request review | skilldock-pr-comms | SkillDock | Uses supplied or authorized change evidence. Drafts the requested text. |
| Example Workplace | Decide whether an existing PR is ready to push | pr-preflight | Example Engineering | Needs repository context. Publishing requires separate authorization. |

The second row uses a fictional provider and skill. Replace it with a skill your client exposes or whose invocation you can verify. Record any file creation, network lookup or external service required by the route. Help treats the file as preference data and reuses its ordinary availability and privacy rules.
