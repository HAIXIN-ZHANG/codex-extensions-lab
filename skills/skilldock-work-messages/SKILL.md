---
name: skilldock-work-messages
description: Draft paste-ready workplace messages from known context. Use for updates, blockers, follow-ups, team questions, review replies, meeting outcomes, Slack or Teams 消息, 求助 or 进度同步.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Work messages

Compose concise Slack, Teams or email drafts from supplied or verified facts. Give the recipient the context needed to respond.

## Always

- For a new draft, use the explicitly requested output language, then the selected writing profile’s language, then recipient or source context. The language used to ask for a draft does not itself override a selected profile. Apply only the selected profile.
- Drafting grants no authority to send, post, update a ticket, book a meeting, assign work, edit code or change an account. An explicitly authorized send uses the specified service and destination. Preserve that authorization.
- Preserve facts, technical literals, owners, dates, dependencies, scope and commitments. Distinguish observed, suspected, proposed and agreed. Silence is not approval. Do not invent urgency, blame, root cause or readiness.
- Distinguish implemented, locally tested, deployed to QA, deployed to production and released to users. Use completion words only when evidence supports them.
- Use only relevant supplied or authorized sources and audience-appropriate details. Do not copy private threads or logs, invent URLs or recipients, or search for facts during a prose-only edit.
- Follow applicable incident, security and release procedures. A message alone does not establish readiness or execute those steps.

## Modes

### Compose a workplace message

Use for an update, blocker, question, follow-up, QA request, review reply or meeting outcome. Use supplied facts first. Read a linked source only when asked to base the draft on it and access is authorized. Ask only when a missing fact materially changes the ask or commitment.

Template: **update or ask → context and evidence → action or answer needed**. Use a couple of sentences for a small request. Group distinct changes with bullets when useful. Do not add a greeting, heading or sign-off by default to a short thread reply.

- Give the relevant observed issue and impact. Make a blocker, ask or feedback request answerable. A follow-up points to the existing request and real impact without inventing urgency.
- Use the most precise evidence link available, such as a spec section, thread, design node, code permalink or PR comment. A supplied error or reproduction can stand on its own. Omit unavailable evidence. A thread reply can use facts already visible there.
- For review replies distinguish acknowledgement, intended action and completed action. If disagreeing, name the concrete concern and next step. For release updates name the actual stage and relevant gaps.
- Return one paste-ready message. Keep a missing-evidence note outside the draft if needed. Stop after drafting unless sending was authorized.

### Edit supplied prose or route PR material

For wording-only editing, use Polish or keep the same editing boundary. No connected-history or project research. Return **the revised wording** only. PR descriptions and requests for PR review belong to PR Comms when available; review-comment replies stay here. A reply does not perform a review or implement a fix.

### Check or send a selected draft

For a requested saved draft check, use the installed `scripts/message-links.ts check-links message.md` or the source repository helper. Return actionable results. The checker validates supplied files, not chat rendering or linked content.

For explicitly selected title-only Markdown or bare URLs, append `--format markdown` or `--format url` respectively.

When asked to send, confirm the specified connected destination from supplied or authorized evidence, use the existing service workflow and report the actual result. No new integrations. If unavailable, provide the unsent draft.

### Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

`Write a short status update. The focused tests passed. Integration is blocked on QA access. No date is agreed.`

## Settings

Use only relevant optional `extension-profiles/writing.md` (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->). Current instructions and selected examples take precedence. Preserve the language of prose-only edits unless asked to translate. Keep technical terms exact and use natural workplace phrasing and the applicable spelling convention.

Keep plain wording, real mentions and channel-appropriate formatting. Avoid unnecessary apologies, padding and exaggerated enthusiasm. Apply the supplied format. Otherwise show category, verified title and exact original URL, such as `Task: Explain invalid project codes (https://issues.example.com/browse/APP-127)`.

When the user requests a hyperlink, keep the destination visible in parentheses unless a selected format says otherwise. Preserve a selected category-plus-URL line or URL-as-label format. Keep actual code and screenshot embeds.

## References

- [Work message patterns](references/patterns.md) for examples by scenario, edit, validation and authorized delivery.
