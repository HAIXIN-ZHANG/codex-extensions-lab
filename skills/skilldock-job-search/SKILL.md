---
name: skilldock-job-search
description: Find, rank, or compare recent software and applied AI roles, contracts and side work. Use for a weekly search, a supplied shortlist, coverage gaps or deeper checks of selected listings.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Job opportunity search

Rank dated opportunities and turn evidence into next actions. Reply in the user's language.

## Always

- Run on demand. Research grants no permission to apply, contact recruiters, modify accounts or schedule work.
- Use only supplied evidence for offline and supplied-only requests. Plan-only requests stay in chat. Never infer residence from a timezone.
- Use synthetic public examples. Keep private profiles, pay, identity, contacts and history out of public materials and external calls. Public availability grants no consent. Apply private pay filters locally unless external filtering is explicitly authorized.
- Never request or infer current or prior salary. Quote a private pay target only on request in a private reply. Save defaults only when requested.
- In quick scans keep first postings aged 0–14 local days, inclusive, or a requested narrower window. Refreshes do not reset age. Exclude closed, fraudulent, clearly ineligible or unresolved-date leads. Give only a count of unresolved dates.
- Deduplicate by employer/ATS requisition, then canonical URL. Keep distinct official IDs and unsubmitted repeats. Exclude confirmed applications from ranking and counts. Do not infer novelty or complete coverage.
- Verify the listing and dedicated route separately. Require a role-specific form or sign-in gate as route evidence. Generic buttons, redirects and empty responses stay pending.
- Preserve the tracker, schema and history. Mail, tracker writes and Hub sync require explicit requests. Silence and closures cannot establish application outcomes.

## Modes

| Mode | Trigger | Reads and result |
| --- | --- | --- |
| Help or menu | Bare invocation, options, help, 帮助, 怎么用 | Give choices and examples in chat. |
| Supplied evidence | 比较岗位, supplied records or offline fixtures | Compare evidence and gaps, or rank a supplied scan with the rules below. |
| Scan or plan | 找工作, 本周岗位, 再搜搜, or explicit search/plan | Search within scope. A plan gives checks and gaps. |
| Deep check | Selected roles or a specific unresolved question | Use selected evidence. Give a decision and next check. |
| Applications or history | Explicit review | Use tracker and necessary history. Report dated evidence. |
| Mail review | Explicit request for application replies | Read scoped threads. Give dated replies or access gaps. |
| Career Hub | Explicit review, link, draft or sync | Use [Career Hub](references/career-hub.md). Verify remote bytes before marking synced. Preserve conflicts and drafts. |

Menu choices: search, compare, applications, replies, history and sync. A specific action skips the menu. <!-- skilldock:menu-selection -->Resolve a numeric answer only against the most recent unambiguous menu in this chat. If the context changed, show named choices. A number alone cannot authorize an upload or external action.<!-- /skilldock:menu-selection -->

### Scan or coverage plan

Read coverage and verification before live research.

1. State scope and cutoff. Ask only for blockers.
2. Cover each purpose, direction and region. Fill gaps with alternate sources, duties queries and pagination within the window. Show zero only for checked groups.
3. Check dates, eligibility, routes and available tracker IDs. Grade offline evidence as of its supplied date.
4. Classify by duties. Retrieval, model evaluation and MCP delivery can qualify as Applied AI. Coding assistants alone do not. Count rating and annotation separately from engineering. Assign one primary group and cross-reference secondary fits.
5. Grade, then sort once. Build the brief from the numbered list.
6. For side work report rate, basis and hours. Flag unknown hours, schedule and volume. Estimate weekly or monthly income only on request, with assumptions. Never promise volume, take-home pay or compatibility.

### Grade by evidence

| Check | A | B | C |
| --- | --- | --- | --- |
| Listing and route | Original listing and role-specific route verified | Either check pending | Show pending checks |
| Eligibility and hours | Personal eligibility supported. No known conflict. Confirm side-work hours and stated schedules. | Eligibility, side-work hours or stated schedule pending | Feasible fallback |
| Core duties | Strong documented match | Credible fit with a material gap | Core work requires a clear stack or role change |
| Pay | No material tradeoff. Label unknown pay. | Materially lower comparable pay or hard minimum unverified | Documented fallback preference |

Exclude hard conflicts. C precedes B. A requires all gates. Employer location policy alone leaves eligibility pending. Compare like work, pay bases and currencies without inferring a private minimum. Cite a fallback preference without repeating its amount.

### Brief and complete list

Sort by grade, fit, value and feasibility, then freshness. Number rows #1–#N in order. Cite those IDs in the brief. Direction is Product, Applied AI or Rating.

Give one counts line and up to three actions by ID. For a single result, give its action only in the row. Keep details in rows.

```text
Counts: [checked groups only] · [blocked or unchecked groups as gaps] · [rating separately]
Decisions: #1 apply · #2 ask about hours
| # | Purpose | Direction | Role / source | First posted / age | Location / mode | Pay / basis | Evidence / grade | Verdict / action |
```

Keep all eligible leads in an authorized private report or the full chat table. State evidence date, coverage and exclusions once.

### Private history

Read `extension-data/job-opportunity-search/legacy-memory.md` only for necessary history. If asked to maintain records, preserve run scope, IDs and dates. Keep one tracker.

## Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

```text
Compare only these excerpts. A is hybrid TypeScript. B is remote Python. I prefer TypeScript and flexibility.
```

## Settings

Read only relevant preferences from the optional private `extension-profiles/job-opportunity-search.md` (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->). Current requests take precedence within the safety rules.

Default to replacement and extra income across Product and Applied AI. Respect custom scope and hard preferences. Rank by soft preferences. Routine scans keep the full list and skip mail and full history.

For decision-critical pay preferences ask for range/minimum, currency and basis. Label missing context.

## References

- [Search coverage and classification](references/search-coverage.md) for discovery and plans.
- [Verification](references/verification.md) for dates, listings, tracker IDs and application routes.
- [Ranking and output](references/ranking-output.md) for templates and examples.
- [Career Hub](references/career-hub.md) for selected archive actions.
