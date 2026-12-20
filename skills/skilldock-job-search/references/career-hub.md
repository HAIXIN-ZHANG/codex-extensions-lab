# Career Hub

Use this guide for an explicit archive review, link or sync. A routine search may use a configured tracker for deduplication. Opening the menu needs no history.

## Read an archive

Select the user-supplied repository or read a binding from `extension-data/job-opportunity-search/hub.json` under the skill's data root. The binding uses `repository` (owner/name), `repositoryId` and optional device-local `localPath`. Verify the repository and private visibility with available authorized GitHub access. Write the binding only when asked to link it. If none is linked, offer to use an explicitly specified private repo or the configured local tracker. On an authorized file-only client, resolve the default branch to a commit first and read `index.md` and `career-summary.json` at that commit.

The canonical local tracker owns writable application state. The Hub summary is a portable view, without mail identifiers, URLs or original notes. Report its source timestamp and use it for history when the tracker is unavailable. Never write it back as a replacement tracker or infer deduplication against applications beyond the observed snapshot. Reject a mismatched ID or public target. If verification is temporarily unavailable, prefer the existing local tracker or a previously verified checkout and label it as local and potentially stale.

During a review, separate all discovered roles from dated submissions and confirmed applications. Count a role once in each chosen cohort. Label how an interview was evidenced by the dated events and distinguish no response from rejection. Use a denominator specific to the cohort and report unknown follow-up. The summary's type/date fields cannot establish reasons for rejection. Keep corrections in the authoritative local tracker with evidence and regenerate derived views using its existing workflow.

## Draft and sync a summary

Preview a draft in chat. Only export when asked to save locally. With Node.js 24, use the tool relative to this installed skill. Give the exact selected tracker and a new file in a private folder.

```sh
node /path/to/skilldock-job-search/scripts/tracker-snapshot.ts inventory /private/path/job-search-state.json
node /path/to/skilldock-job-search/scripts/tracker-snapshot.ts export /private/path/job-search-state.json /private/path/career-summary-draft.json
```

Inventory is read-only. Export writes an exclusive draft. It preserves role IDs, company/title labels, application status, submission dates and event dates/types. Review IDs, labels and event types for sensitive text before transfer. Field selection alone does not redact values. Stop if unsafe. Only the reviewed summary and index link may be synced. Never transfer candidate evidence, private preferences or raw records. Raw mail, references and recruiter notes stay in the source. Report a local draft path when offline.

On explicit sync, verify the private destination again and use a clean checkout of the current default branch or an API write conditional on its verified revision. Read the latest summary. If its bytes match, verify the index link at the same commit. If missing, repair just the index and reverify both. If both match, report success without another write. Otherwise compare against the last known remote version the refresh was based on. If the comparison is unavailable, remote content differs from that base, or the source date is not newer, show the difference and keep the draft for review. Never replace concurrent updates based only on timestamps. Commit the reviewed summary and necessary index link together. Push without force and verify the summary and link at the resulting remote commit before marking the draft synced. A retry after a branch change rechecks the summary first.

For a local Git workflow, follow the [Hub verification helper](hub-git.md) to capture the baseline alongside the draft, check for conflicts, and verify publication against the selected files.
