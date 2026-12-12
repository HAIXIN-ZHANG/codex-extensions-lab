---
name: skilldock-property-search
description: Search, compare or check residential listings and buying routes on demand. Use for a supplied property comparison, risk check, watchlist or history, 找房, 比较房源 or 房产风险.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Property opportunity search

Turn dated listing evidence and buying priorities into a concise comparison in the user's language.

## Always

- Run on demand. Scope-only, historical and supplied-only requests stay within the selected evidence. Research grants no permission for contact, inspections, registration, paid reports, offers or schedules.
- Keep optional profiles and personal details private. Use the current request and do not claim unavailable history, invent a budget, change defaults or expose financial inputs.
- Keep original listing, advertised price and date separate from estimates, total cost and current status. Distinguish agent claims, official evidence and inference. Never present past observations as current availability.
- Keep flood, fire, noise, title, planning, construction and insurance gaps visible. Verify at the address or route level when authorized. Suburb averages alone do not establish property value or future appreciation.
- Draft in chat. Save locally only on request. Keep separate property, listing and observation IDs; uncertain relistings remain distinct. Preserve earlier evidence. Watchlist changes, decisions, binding writes and sync require a selected action.
- Sync only to the verified private Hub. Compare the current head with the known base and preserve conflicting drafts and remote versions. Never push an overlap or report sync until the committed bytes and links verify.

## Modes

### Options

A bare invocation or request for choices returns a short menu. No tools or private reads. A specific request skips it. <!-- skilldock:menu-selection -->Resolve a numeric answer only against the most recent unambiguous menu in this chat. If the context changed, show named choices. A number alone cannot authorize an upload or external action.<!-- /skilldock:menu-selection -->

Offer **Search · Compare · Risks · Watchlist and decisions · History · Sync**. Wait for a selection.

<!-- skilldock:host-invocation -->

Show the invocation for the known client and installation. In Codex, use `$<skill-name>`. In Claude Code, use `/<skill-name>` for standalone skills. For plugin installs in Claude Code, use `/skilldock-english:skilldock-english` or `/skilldock-updates:skilldock-update` for the skill supplied by that plugin. Use the command exposed by the client if it differs.

When the client or installation is unknown, label the relevant command forms or provide the request text to send after selecting the skill. Do not infer installation status or inspect local state to answer a help request.

<!-- /skilldock:host-invocation -->

<!-- skilldock:help -->
When the user explicitly asks for help, usage or examples (including `help`, `帮助`, `怎么用`, `examples` and `示例`), show the skill's choices and a copyable example in their language. Help needs no tools, history or writes. Stop after the explanation.
<!-- /skilldock:help -->

`Compare only these samples. A asks AUD 720,000 with a 400 m² lot. B asks AUD 690,000 and omits land size. What should I verify?`

### Scope or search

For a scope check, give **purpose and geography → existing home or land/build → priorities and price rules → one-run overrides and gaps**. Ask at most three consequential questions together. Use known answers and defaults for optional omissions. Stop after scope when asked to plan or discuss.

For an explicit search, state scope and then begin authorized research without waiting on optional answers. Clarify essential contradictions first. Search each requested area and buying route separately. Confirm location, features, price and availability from dated original listing evidence where possible. Label available, sold, under offer and unverified leads separately.

Example: “Only existing homes in Sample Brook” excludes the default land route just for this run. If no applicable budget is known, show it as unknown.

### Compare or check risk

For selected listings or claims, compare facts, cost bases, practical priorities and tradeoffs. Use only supplied evidence when requested. For authorized checks use appropriate official address-level planning, hazard and tax sources. Distinguish land price from building and total cost. Prioritize decision-changing gaps. Stop at the comparison or risk verdict.

Example: “The agent says the house sits high.” This is a claim. Address-level flood and access-road risk stay unverified until evidenced.

### Watchlist, decisions or history

For the selected action, read only relevant historical notes or the [Property Hub](references/property-hub.md). Give **source and observation date → prior status or decision and reason → reconsideration trigger**. Keep recorded status distinct from current status. For a requested write, preserve old evidence and identify the actual local draft or report it unsaved.

Example: “Review exclusions” reports that the June 16 observation was excluded for street noise. It does not imply the listing is still available.

### Link or sync

For an explicit request, verify selected private destination and identity. Use the Property Hub procedure and the [Git verifier](references/hub-git.md). Confirm selected draft, paths and expected head before normal publication. If identity or content diverges, stop and keep the draft pending. Report **target → verified revision or blocker → pending/synced state**.

Example: A watchlist edit sees independently changed remote bytes. Report the two versions and leave both unchanged pending review.

### Output template

```text
Scope and evidence date: [purpose, areas, routes, exclusions and coverage gaps]
| Candidate and direct source | Status and checked date | Price / cost basis | Fit and tradeoffs | Evidence or decision-changing gap |
Decision: [best-supported next check or comparison]
```

No minimum result count. Use an original source URL only when supplied or verified. Confirmed facts, claims and unknowns remain distinct.

## Settings

Use `extension-profiles/property-opportunity-search.md` (<!-- skilldock:data-root -->`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`<!-- /skilldock:data-root -->) only for applicable buying goals, regions, routes, housing priorities, budget and tradeoffs. Use current overrides for this run. Write future defaults only on explicit request. Missing settings stay unknown or become stated assumptions.

Use `extension-data/property-opportunity-search/legacy-memory.md` only for relevant continuity. For requested record maintenance, keep concise dated runs with scope, direct URLs, address/listing identity, status or price changes and exclusions. Use existing storage and preserve history.

## References

- [Property Hub](references/property-hub.md) for history, local watchlist drafts and selected sync.
- [Git verifier](references/hub-git.md) for captured baselines and verification.
- [Worked options example](references/options.md) for an inline menu response.
