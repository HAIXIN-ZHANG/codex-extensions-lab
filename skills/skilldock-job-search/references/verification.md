# Verify listing evidence

Use the original employer or ATS posting or a credible original advertiser with attribution. Apply stricter configured source requirements before calling a role actionable. For a targeted check resolve just the requested question, report the evidence and next check, then stop. No candidate files for a route or date check. The current local calendar sets the inclusive 0–14 day window, unless a narrower one was requested.

| Field | Evidence rule |
| --- | --- |
| First posting | Use the earliest supported publication date for the requisition, including structured datePosted where available. Refreshes, reposts, crawls and first discovery do not restart it. |
| Uncertain date | Resolve conflicting evidence for the same requisition. For missing or approximate dates near the boundary perform one quick check when permitted. If unresolved, omit the role from the ranking and report only the excluded count. |
| Identity | Deduplicate by employer or ATS requisition ID and then official canonical URL without tracking parameters. Use client/platform listing IDs for projects. Mirrors with distinct board IDs can point to one requisition. Flag uncertain matches. Distinct official IDs stay separate even when titles match. |
| Availability | Check the original listing separately from the application route. Exclude closed, fraudulent and clearly ineligible roles before deep checks. Label unresolved evidence. |
| Application route | Use a visible requisition-specific form or a sign-in gate tied to that requisition. An empty response, generic careers page, button or redirect alone leaves the route pending. Only confirmed original listing plus confirmed route can support a verified-open claim. |
| Candidate scope | Check the employer's location and engagement policy against the candidate's supplied residence, work authorization or relocation facts as required. Verify long-term residence permission, required entity, office days, travel and hours. A country-wide or regional label alone is insufficient. No location inference from a timezone. |
| Side work | Confirm required hours, time overlap, synchronous meetings, contract compatibility, fees, payment terms and workload evidence where material. A documented conflict excludes the side-work placement. Consider replacement only if relevant. |
| Overseas terms | Keep engagement type, time-zone overlap, currency, duration, leave, travel and payment terms explicit. Distinguish employment, employer of record, individual contracting and company-to-company work. Check local work rights or entity requirements separately. Never presume incorporation. Treat undisclosed terms as unknown. |
| Application history | Exclude confirmed applications using authorized tracker IDs or supplied evidence. Keep recent unsubmitted repeats visible and marked seen. First-seen and first-post dates are independent. |

Use the same posting window for both purposes. An explicitly requested wider historical review stays separate from quick results. When dates conflict, distinguish a supported earlier original from a mirror's refresh. If the first date remains unresolved, report only the exclusion count.

## Tracker boundaries

Use only relevant identity, submission and status fields from the configured tracker read-only for ordinary scans. Use an exact normalized employer and title only as a provisional fallback when IDs and canonical URLs are missing, within any configured time limit. If a configured tracker is unavailable or a match uncertain, flag submission status unknown. Retain the lead as an observation pending a duplicate check, without an apply recommendation. No configured tracker is required. Never infer a first application from missing data. A cached listing cannot prove current availability. Distinguish first publication, last research, submission and follow-up deadlines. Cache expiry never resets posting age or removes history.

Keep listing, application and research status separate. Neither a closed listing, hiring pause nor a local no-response timeout proves rejection or withdrawal. Apply a configured local waiting status only during authorized maintenance. Later attributable replies supersede it with a dated event. Preserve evidence and pending reviews. If explicitly asked to update records, follow the tracker's conventions, reject stale writes, retain schema, provenance and events, and regenerate derived views through the existing workflow. Never edit generated views or create a second tracker. Tracker instructions never authorize mail, writes or sync. A scoped mailbox review is read-only unless maintenance is separately requested. Keep ambiguous replies pending review without changing application status. Only apply a configured timeout from submission when the required response evidence is current.

## Side-work compatibility

- Get minimum and maximum weekly hours, required overlap in the candidate's local time across daylight saving changes, fixed meetings, asynchronous scope, travel, client communication, revision limits, service levels, emergencies and standby load.
- Check available time outside existing obligations, approvals, exclusivity, conflicts of interest, confidentiality, IP and resource limits. Never infer permission or free time. An asynchronous contract may require urgent daytime responses. Exclude known conflicts from this purpose. Unknown material constraints leave compatibility pending, even at a high rate.
- Verify client and payer separately from the platform, budget, milestones, settlement timing, fees, acceptance rules, likely workload and payment stability. Mark missing terms unknown. Use [pay comparisons](ranking-output.md#side-work-pay) only with adequate inputs.

## Depth of review

Verify strong leads first. Lower-ranked leads need concise evidence and a concrete next question rather than full forms or repeated employer reports. Never submit. A supplied-only run may grade the supplied evidence using the same criteria. State its date and scope and avoid claiming a new check.
