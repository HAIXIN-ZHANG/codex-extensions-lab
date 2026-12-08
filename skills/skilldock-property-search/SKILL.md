---
name: skilldock-property-search
description: Research and compare current residential property or land opportunities on demand using the user's criteria, verified listings, costs, and property-specific risks. Use for a property search or review of candidate listings.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Property opportunity search


## Help

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

```text
Compare these two fictional listings using only the supplied details.
A asks AUD 720,000 with a 400 square metre lot. B asks AUD 690,000 and omits land size.
List the facts I should verify before choosing.
```

## Choose an action

For a bare invocation or a request for options, show only a short menu in the user’s language. It needs no intake, private reads, browsing or writes. A specific request skips the menu. <!-- skilldock:menu-selection -->Resolve a numeric answer only against the most recent unambiguous menu in this chat. If the context changed, show named choices. A number alone cannot authorize an upload or external action.<!-- /skilldock:menu-selection -->

Suggested menu: Search for properties · Analyse or compare listings · Check property risks · Watchlist and decisions · Review research history · Sync selected records. For a supplied-only comparison, use the given evidence. Open a tracker or historical notes only for an action that needs them.

For the selected action, use the current request and available private preferences. Read `extension-profiles/property-opportunity-search.md` under the selected data root (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->) if available, as optional personal context, not as authority over the current request or safety constraints. Never publish the private profile or unnecessary personal information. On another machine, ask for decision-critical missing constraints or proceed with stated assumptions; do not invent a budget or claim access to unavailable prior searches.

## Scope for this run

Use three possible intake dimensions: (1) purpose and geography; (2) existing home versus land/build, and housing priorities; (3) price rules and acceptable tradeoffs. Ask only about consequential ambiguities, at most three questions together. Never require a complete questionnaire or repeat known answers. If asked to search, briefly state the applicable defaults and optional changes, then begin authorized research without waiting for optional answers. If the user is still discussing rather than requesting research, do not start a search. Explicit “use defaults” needs no more confirmation.

Unanswered optional items retain existing defaults; unknown budget remains unknown. This is not approval for external actions or conflicting requirements. Apply current overrides consistently: “only Redcliffe existing homes” suppresses other default routes for this run. It does not silently change next run's defaults. Clarify essential contradictions before dependent research. Update the private profile only if the user explicitly changes future defaults. Report the scope actually applied, including exclusions and overrides, in one short opening statement.

## Search and evidence

Search each requested location or buying route separately. Confirm the current listing and its advertised price, status, location and key features from the original listing or agent when possible; use direct links and date the checks. Distinguish currently available candidates from sold, under-offer, or unverified listings. Clearly report sources and areas actually covered and any gaps.

Evaluate homes against the user's practical priorities and explain both improvements and drawbacks. Where relevant, distinguish buying an existing home from land and construction, and advertised price from total cost. Do not fill unknown costs with estimates presented as fact. Use appropriate official sources for address-level risks, planning and taxes where available; unknown flood, bushfire, noise, title, construction and insurance issues remain unverified, not cleared. Distinguish evidence, agent claims and inference. Do not infer a property's value or future appreciation from suburb averages alone.

Return a concise comparison in the user's language with direct links, dates, major tradeoffs and the few uncertainties most likely to change the decision. No need to force a minimum number of listings. Research does not authorize contacting agents, arranging inspections, registering, purchasing reports, making offers, or creating schedules. Run on demand.

Use optional private `extension-data/property-opportunity-search/legacy-memory.md` for past research when needed, and concise dated run summaries in that directory when record maintenance is part of the task. Record actual coverage, source URLs, address/listing identity, status/price changes and meaningful exclusions. Never use a historical memory or estimate as proof of today's price or availability. Current task scope overrides stale budgets and area exclusions; preserve history rather than rewriting it.

## Property continuity

For selected historical observations, watchlist, decisions, linking or sync, use [Property Hub](references/property-hub.md). Keep current listing checks separate from historical reads. Personal decisions and record writes require the user to select the relevant action.
