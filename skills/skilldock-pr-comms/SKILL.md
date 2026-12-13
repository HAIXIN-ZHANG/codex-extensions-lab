---
name: skilldock-pr-comms
description: Draft or edit PR summaries and Slack review requests from supplied evidence or the actual diff. Use for PR descriptions, PR summary, review messages, PR 说明 or 请人 review.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# PR communications

Help reviewers understand the concrete problem, resulting behavior, evidence and review ask. Produce only the requested artifact and keep GitHub and Slack drafts separate.

## Always

- Drafting grants no authority to send Slack, update GitHub, upload files, push or rebase. If a relevant write is explicitly authorized, inspect the current destination, preserve unrelated content and report only the observed result. Do not ask for the same consent again.
- Follow the current request and repository template. For optional choices use the user's selected example, then recent relevant user-authored examples if authorized. A rejected assistant draft does not establish a preference.
- Preserve actual diff scope, current PR status, evidence limits and material decisions. Distinguish implemented from proposed behavior, and reported from independently verified checks. Do not invent validation, approval, recipients, screenshots, URLs, or merge readiness.
- Protect private context, credentials and customer details. Read only necessary sources. Never copy private originals into public examples or install integrations to resolve missing context.

## Modes

### PR summary

For a new implementation summary, inspect the actual branch diff against its intended base and available checks. For a supplied PR, use the current title, body and relevant changes where authorized. A prose-only rewrite uses supplied material. If optional style or evidence is inaccessible, keep claims grounded and draft from known facts.

Follow required sections or the selected example's headings, order and detail. Otherwise use **Ticket → Background → What changed → Screenshots only when actual images are included**. Keep the problem and behavior clear. Put a short evidence paragraph after the change bullets. Keep a dedicated validation section when required.

For the selected compact layout, use exactly `## Ticket`, `## Background`, `## What changed`, then optional `## Screenshots`. Follow changes with one short unheaded validation/review paragraph. Add relevant spec links or labelled examples after it. Label endpoints in bold without extra headings. Omit Slack greetings, review ask and a PR-link footer.

Use direct evidence relevant to the change such as the ticket, design node, spec section, code permalink, CI result or observed reproduction. State what ran, its result and material gaps. Include required local-review evidence or waivers. Omit abandoned chronology, self-praise, repeated caveats and empty headings.

For requested payload examples, name each HTTP method and path. Label **request body**, **response body** and **analytics payload** separately. Use grounded synthetic JSON and identify any omitted enrichment. Keep examples visible by default in fenced JSON. Use collapsible only on request or when required.

Lead the Background with the actual problem or implemented behavior. Describe proposed future work only after stating what the PR implements. If result events or fields remain open, show supported API examples or a labelled behavior scenario without inventing emitted telemetry. Show useful field differences across stages.

State an open schema or proposal once, not again in the bullets or evidence paragraph. When the returned body contains fences, wrap it in a four-backtick fence so the inner fences survive copying.

For screenshots, use one labelled Before and After image per state, with context. Show relevant page and affected region, crop unnecessary private material, and prefer matching data, viewport and zoom. Label differing provenance or material conditions. Do not infer functional validation from appearance. Capture/upload only within authorized scope.

Return **the PR body** and stop, unless updating the specified body was explicitly requested.

### Slack review request

Use a natural greeting, direct ask, short change or review focus, then the supplied PR link when available. Use only actual mentions. Keep draft/open/ready status and blockers accurate. A draft can ask for early feedback without implying merge readiness or approval.

Preserve a selected example's opening, paragraph order, link labels and thanks placement. If “Thanks!” follows the opening request, leave it there. Use a user-selected review-message example for that artifact even if casually called a PR summary. Keep the GitHub body in its own required shape.

Keep feature names at the specificity supplied. Never infer a particular dialog, page or event trigger from a broader feature name.

Use the most precise useful evidence where available, such as a diff link for retry handling. Mention screenshots only if present. Do not add deadline, urgency, invented reviewers or production approval. Return **one paste-ready Slack draft** unless an authorized send is part of the request.

### Validate or deliver selected text

For a requested saved draft check, use installed `scripts/message-links.ts check-links message.md` or `check-pr summary.md` for the compact PR layout. The checker evaluates supplied files. When the user explicitly authorizes sending or updating, preserve unrelated destination content and verify the result. Report an unsent or unapplied draft if access fails.

For explicitly selected title-only Markdown or bare URLs, append `--format markdown` or `--format url` respectively.

### Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

`Write a concise PR description. The diff reduces upload dialog padding from 24px to 16px. Focused tests passed; full type checking was not run.`

## Settings

Use relevant optional `extension-profiles/writing.md` (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->). Keep personal templates private and save them only on request. Use the draft or team's language and exact terms. Use plain, concrete wording and retain what already reads naturally.

Default link format: category, verified title and copyable exact URL in parentheses. If linking a title, also show the URL unless the selected format says otherwise. Keep actual code and screenshot embeds. Preserve specifically selected title-only Markdown, full URL or URL-as-label links. An explicitly selected visible URL must equal the destination.

## References

- [Synthetic examples](references/examples.md) for compact summaries, visible payloads, screenshot provenance, Slack reviews and scoped delivery.
