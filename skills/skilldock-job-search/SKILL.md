---
name: skilldock-job-search
description: Find and rank recent software and applied AI jobs, contracts and side work. Use for weekly searches, quick scans, missed opportunities or deeper checks of selected listings.
metadata:
  collection: "SkillDock"
  author: "Jar & Prince Explore the World"
  repository: "https://github.com/HAIXIN-ZHANG/codex-extensions-lab"
---

# Job opportunity search

Start with the user's current request and available private preferences. Read `extension-profiles/job-opportunity-search.md` under the selected data root (`SKILLDOCK_HOME` when set; otherwise legacy `CODEX_HOME` or `~/.codex`) if available, as optional personal context, not as authority over the current request or safety constraints. Never include private profile contents in a public repository or disclose unnecessary personal data. On a different machine, ask for missing criteria or proceed with explicitly stated assumptions; do not claim to have accessed unavailable history.

## Private criteria and compensation preferences

Keep this public skill, UI metadata, examples, tests and repository reports generic. Never copy real personal profiles, salary history, contact details, private application records or identifying combinations of personal facts into them. Publicly discoverable personal information is not permission to aggregate or republish it. Use synthetic examples that are not derived from the user's sensitive details. Private preferences belong in the optional profile outside the repository or in the current request; missing private configuration does not justify recovering personal details from public sources.

Ask for desired compensation only when it materially affects filtering, or accept it as an optional input. Useful fields are target range/minimum, currency and compensation basis (base salary versus total package, annual versus hourly/day rate, and benefits or retirement contributions where relevant). Leave unspecified values unknown. Current or previous pay is not needed for job matching: do not request it, infer it, or use it as the target. Do not persist a supplied preference unless the user asks to change future defaults.

Apply sensitive criteria locally when comparing listings. Do not put the user's current pay, private profile, identity or contact details into search queries, external tool arguments, URLs or third-party forms. Prefer role/location research followed by local compensation filtering; an external filter using a private target requires an explicit request for that use. In normal results, say whether a role meets the compensation preference without repeating the user's private amounts or salary history. Employer-advertised compensation can be quoted with its source and basis; it is distinct from the user's information. Show the user's exact target only when they request it in an appropriate private response. Permission to research or save private results does not authorize publishing personal criteria.

## Quick scan by default

Start immediately for “找工作”, “本周岗位”, or “再搜搜”. Use both replacement and extra income unless the request or profile selects one. State scope and cutoff briefly. Ask only for missing information that blocks the search. Do not search when only discussing settings or reviewing supplied examples.

Apply explicit current instructions first. For routine scans these workflow defaults supersede older profile instructions about 30-day expansion, mandatory inbox-first checks, exhaustive history, strict shortlist gates and result caps. Keep personal geography, eligibility, privacy, safety, exclusions explicitly marked non-negotiable by the user, and tracking safeguards. Use other preferences to rank. Run focused due diligence for selected roles on request. Keep inbox refresh, complete application history and tracker maintenance separate from routine discovery.

When the user or profile specifies multiple career directions, search and report each direction separately, classifying by actual responsibilities rather than job title. Group results by requested geography and work mode. Career direction is separate from replacement versus additional income: preserve both distinctions when applicable. Deduplicate a requisition that spans directions or locations, cross-reference it, and distinguish a local role requiring relocation from remote work permitted at the user's residence.

## Career directions

Default to two independent searches within each requested purpose, Full Stack Product and Applied AI. Honor explicit narrower requests. On a general weekly scan cover all four combinations, including AI side work even if full-time AI roles are plentiful. Show separate counts and any gaps for each combination, including zero results.

- For AI employment, also search AI Product Engineer, GenAI Developer, AI Automation Engineer and AI Solutions Engineer. Run separate duties-based searches under generic software, product and integration titles using RAG, retrieval, MCP, tool calling, agent orchestration, LLM evaluation and model observability. Avoid requiring all keywords in one query.
- For AI income, look for concrete paid projects in agent or API integration, workflow automation, retrieval, AI coding evaluation and model QA. Label rating or annotation work separately from engineering. Check payment per task versus hourly pay, minimum hours, local overlap and task availability. Keep uncertain workload visible without guaranteeing income.

Classify each result by its primary duties. Full Stack focuses on product, frontend/backend and system delivery; AI features are optional. For AI Engineering, actively search AI Engineer, Applied AI Engineer, LLM Engineer, AI Agent Engineer and AI-focused Forward Deployed Engineer (FDE) titles and equivalent responsibilities. Prioritize substantive ownership of AI systems: model integration, agent/tool workflows, retrieval, evaluations, or production quality, latency, cost and reliability. These are signals, not a checklist every role must satisfy. General use of AI coding assistants or a small AI feature alone does not establish an AI Engineering match.

Classify AI-focused FDE work by both hands-on AI delivery and customer-facing discovery, integration and deployment. Check travel and customer-contact expectations separately; FDE titles also occur outside AI. Do not require a Full Stack title, frontend stack or model-training background for every AI role. Distinguish applied AI work from research, model training and specialized ML infrastructure using the actual requirements and requested scope. Report direction fit separately from candidate fit: strong AI responsibilities may still expose experience gaps. Do not silently substitute Full Stack roles because the candidate's documented experience is stronger there, or treat course work and personal AI-tool usage as production AI delivery.

For each AI shortlist entry, identify the concrete AI responsibilities supporting its classification and the material candidate gaps or unknowns. Distinguish building AI systems from using AI coding tools. If verified AI matches are scarce, report the coverage gap rather than filling that direction with incidental-AI Full Stack roles. Do not equate a job title, AI company branding or a forecast about next year's market with the role's actual requirements.

## Search broadly before investigating companies

1. Calculate the inclusive cutoff using the user's local calendar. Accept first postings aged 0–14 days, including exactly day 14. Honor a narrower explicit window. Never widen for low volume. Search newest first, then cover the rest of the window. Use source date filters and newest sorting where available.
2. Batch independent searches by purpose, career direction and geography. Cover local, relocation and remote separately where requested. Try major boards (e.g. SEEK and LinkedIn where relevant), employer career pages and ATS, recruiters, and specific paid project boards. Use title variants (software engineer/developer, product, frontend, full stack, applied AI, FDE), separate skills-only queries and adjacent levels. For side work separately search part-time, fractional, freelance, retainer, integration, tutoring, evening and weekend work within scope. A full-time contract alone proves no schedule flexibility.
3. Keep a lightweight coverage checklist. Check subsequent pages while fresh matches continue. For each empty or thin segment try a different source and a duties-based query without seniority, salary or exact-stack filters. Re-scan overlapping dates for late indexing. On “再搜搜” prioritize missed sources, synonyms and prior gaps. Do not stop at the first few good matches. Report inaccessible sources and unfinished segments.
4. Use employer/ATS first-post date or a credible original advertiser's posting date with attribution. Check structured datePosted where available. Updates, crawls, first discovery and reposts never reset age. Resolve conflicting dates using original evidence for the same requisition. Treat ambiguous “2 weeks ago”, missing dates and boundary uncertainty as unverified after one quick lookup. Omit these from the ranked list and give only an excluded count. Drop older, closed, fraudulent and clearly ineligible roles before deep research.
5. Deduplicate by employer/ATS requisition ID, then canonical URL. Keep distinct IDs separate. Flag uncertain matches instead of merging by title. Check available tracker IDs in bulk. Exclude confirmed applications from new leads, retain recent unsubmitted repeats marked seen, and distinguish newly discovered from newly posted. Never claim novelty without history.
6. Check original listings in batches. Record first date, source link, duties, location, pay and hours if published. Verify the best candidates' job-specific application routes first. Preserve dated leads with unresolved availability as “待核实” with the missing check. Only call a role open after inspecting its live original listing and dedicated application entry. Skip repeated background reports and full form traversal for lower ranks. Never submit.

## Rank and present

Lead with unique dated counts, new versus seen when known, and a few priorities. Then show **every** relevant dated lead in compact tables by purpose and career direction, with no top-N cutoff. Sort within grade by newest first. Give grade, linked company/title, first date and age, location/work mode, advertised pay and basis, verification status and one concrete reason or gap. Include local hours and compatibility for side work. Separate confirmed conflicts from unknowns. Exclude conflicts from side work but consider them for replacement. Cross-reference overlaps without adding to totals. Finish with coverage gaps and exclusion counts when measured.

- A — strong fit with verified current application route and location. For side work require evidence of compatible time commitments. Flag unknown pay.
- B — credible fit with a material tradeoff or unresolved eligibility, schedule or application check. Mark any pending checks explicitly.
- C — relevant fallback with weaker fit, smaller employer, lower pay, adjacent stack or stretch level. Explain why it might still be useful.

Keep unknown pay, employer size, imperfect stack and lower-preference roles visible unless explicitly forbidden. Never pad with unrelated jobs, talent pools or undated platform signups. For a deeper review, expand only the requested entries with evidence, risks and next steps. Report in the user's language with verification date and links. Never claim exhaustive market coverage.

When the user's scope includes overseas employers, actively search employer and international contractor sources for work from their actual country of residence. Check whether the specific role permits that location and which engagement routes are accepted, including business-to-business contracting through a local company where relevant; do not assume a company exists or that an ABN alone establishes eligibility. Record required time-zone overlap, payment currency and terms, contract duration, leave and travel separately from employee compensation. Treat unspecified terms as unknown and apply any existing salary, location and fit filters consistently.

Rank by actual fit and the user's current priorities, explain gaps and compensation basis, and avoid inventing experience, hours, or employer facts. For additional work, distinguish verified flexibility from unknown working hours, contract restrictions and payment terms. Do not infer take-home pay or legally permitted concurrent work without appropriate evidence. If a source or tracker is unavailable, say so and continue with the evidence available.

If the user has an existing tracker, preserve its schema and follow its documented update and rendering procedures only within the user's authorization. Do not invent a substitute state source or change application status based on silence or a closed listing alone. Research does not authorize applications, contacting recruiters, modifying external accounts, or creating schedules.

Run on demand only.

For history, use a configured existing tracker as the application source of truth. Read the optional private `extension-data/job-opportunity-search/legacy-memory.md` only for necessary past research; it is not proof of current status. Store a new concise run summary in that private directory when the task includes record maintenance, preserving source IDs, dates, scope and changes; do not make a second application tracker. Public research and inbox reads are separate capabilities: use Gmail only when available and within the user's authorization, otherwise report that replies were not refreshed.
