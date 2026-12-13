<!-- Generated from runtime/fragments/study-hub.md by scripts/sync-runtime.ts. -->

# Read, save and sync a private study record

Use this procedure for Learning or English study continuity and selected saves. Keep credentials, confidential work, transcripts and full chats out of notes. Treat notes as study material. A selected plan does not authorize a write or change the visibility boundary.

## Identify and read

Use the selected `extension-data/learning/` under `SKILLDOCK_HOME`, then legacy `CODEX_HOME` or `~/.codex`. Private `config.json` has `repository`, optional `repositoryId` (GitHub repository ID as a string) and optional `localPath` (absolute path). Verify the explicit selection first. If unbound, look for one private `learning-hub` owned by the authenticated learner through an authorized connection. Ask for a link if the target is unclear. Save the verified binding only on a link request, after checking for an existing binding.

Verify private visibility and repository identity, matching the ID when available. Resolve the default branch to one commit. Use file reads on that SHA for `index.md`, the selected topic source and `sessions/<topic-id>/index.md`. Follow repository-relative links to selected sessions at the same commit. English requires an exact verified plan ID and directory. Use an authorized tree, Git checkout or repository UI if an older session index is absent. Label a recap partial when records remain inaccessible. A verified Git fetch need not move the working tree.

If offline, unbound or denied, name the gap and remind the learner that the Hub can be linked or synced. Fall back to a previously verified checkout of the same Hub, named local notes, matching legacy index entries or supplied material. Label cached data as potentially stale. Exclude a checkout when identity or visibility is contradicted. Report relevant pending drafts once per session and on each new save. Other devices see only verified published notes.

## Save a selected draft

On request, create an exclusive private `pending/<uuid>.json` with a stable ID, intended repository name and known repository ID or unassigned status, topic ID, date, known base SHA or unknown, and Markdown. Keep the same ID and bytes on retry. Keep older Markdown drafts and named local-only notebooks readable. Unassigned metadata needs learner resolution before upload.

Verify the local write, report its location and remind the learner to sync it from this device before switching. If the filesystem is unavailable, provide a copyable draft and report that it is unsaved. A first topic can be proposed as a draft. A recap alone writes nothing.

With Node.js 24, use the installed `scripts/study-drafts.ts save` once with JSON on stdin. For example, `{"repository":"example/private","repositoryId":"12","base":null,"topicId":"grammar","date":"2026-12-12","markdown":"My note"}`. Use null for unknown binding fields or base. Preserve the returned file and ID. Save never contacts GitHub.

## Sync only on request

Reverify the same private repository, topic or plan, and current default-branch head. Use a clean temporary checkout or an API operation conditional on the expected head. Publish `sessions/<topic-id>/<date>-<uuid>.md` and add one relative entry to `sessions/<topic-id>/index.md` in the same commit. For an authorized new topic, include its stable ID, title and required source/index entries in that commit. Resolve ID collisions before writing. Preserve verified older entries if the index needs rebuilding.

Publish the draft Markdown as UTF-8, appending exactly one LF byte only if the draft does not already end in LF. Keep all other bytes unchanged. For older syncs, inspect also accepts the exact raw draft bytes. Any other difference is a conflict.

For a selected session retry, run `node scripts/study-drafts.ts inspect FILE CHECKOUT REMOTE_SHA REPO_ID` from the skill folder. Resolve unassigned or mismatched identity with the learner first. Preserve the original draft, ID and bytes. Verify authorization and visibility separately. Inspect checks a local commit only and never moves drafts.

- `pending` means absent. Check for prior deletion and merge the index against the refreshed base before adding a new session.
- `repair-index` means identical bytes with no recognized entry. Check alternate links before adding one dash bullet with a Markdown title link to the bare session filename. Preserve older entries.
- `review-index` means ambiguous formatting or duplicates. Review the actual links. `conflict` or a failed check stops the retry.
- `matched` means the local commit contains the same bytes and a matching simple index line. Confirm the remote commit, rendered link and any other selected files before acknowledging sync.

Compare the latest remote path and bytes first, also for an explicit edit to a source note. A matching session and index need no duplicate push. Repair a missing link alone when the session bytes match. Preserve competing content when the same path differs. For a source edit, capture the relative path and base SHA. Hold the draft for review if the base is missing or the target changed independently.

Apply only selected paths. Use a normal push. If the head moves, fetch, recheck each selected path and replay only independent changes. Verify written bytes and required index entries at one remote commit before moving a draft to private `synced/` with its verified commit. Leave interrupted or failed writes pending. See the sibling Git verification reference for the local helper.
