# Property Hub

Use this guide for selected watchlist, decision, history or synchronization actions. Choose the user-supplied private repository or the binding in `extension-data/property-opportunity-search/hub.json` under the skill's data root. The binding uses `repository` (owner/name), `repositoryId` and optional device-local `localPath`. Save it only on request after verifying identity and private visibility. A bare invocation displays options without accessing the hub.

## Read and record

Verify repository identity and private visibility before reading. Read `index.md` and the requested links, including `watchlist.md` and `decisions.md`, at one verified commit. Resolve the default branch before file-only reads. Reject a mismatched ID or public target. If remote access is temporarily unavailable, use a previously verified checkout or local notes as available and state their age. Historical prices and statuses need new evidence for current decisions.

Use separate identifiers for a property, a listing and a dated observation. A verified property can have multiple listings. Keep uncertain matches separate and record why they might refer to the same property. Reuse a verified listing ID if available. Record dated sources, status, unit, price type and missing facts. Add watchlist entries and decisions on request. A decision records a reason and when it should be reconsidered. Corrections refer to the prior record and preserve the original evidence.

Save requested changes as drafts in the skill's private data folder. Give each draft a stable ID, selected evidence, intended destination and known base revision. If local writes are unavailable, show the selected draft in chat and mark it unsaved. Keep the current local database separate. Keep title documents, non-public contacts, financing inputs, detailed inspection notes and original reports local.

## Sync selected items

On explicit sync, verify the intended private repo and read the current head of its default branch. Review selected records and commit their index changes alongside them. Give each dated observation a stable path under `observations/`. If that path already holds the intended bytes, reuse it. Compare a watchlist or decision edit with its known base. Preserve independent additions and keep overlapping edits pending for review. A watchlist or decision entry without a known base remains a draft until reviewed. Use a non-force push and verify expected files and links at the resulting commit. Keep drafts until verification.

The optional Property Intelligence helper can export and rebuild JSON snapshots. Exports preserve raw fields and may contain private data. Review fields before selecting anything for sync. Use a new database path for recovery.

For a local Git workflow, follow the [Hub verification helper](hub-git.md) to capture the baseline alongside the draft, check for conflicts, and verify publication against the selected files.

An observation may include `listing_id` and `property_id`. Assign a stable observation `key` per listing. Record a new listing for a relist and link it to the same property only when verified. Leave uncertain property links unset. Older observations keep their existing keys.
