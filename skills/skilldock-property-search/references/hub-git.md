<!-- Generated from runtime/fragments/hub-git.md by scripts/sync-runtime.ts. -->

# Verify a Hub update with Git

Draft previews stay in chat. Save writes selected material locally. Sync transfers selected material to a verified private Hub on request. Public publication requires a separate explicit request and a supported public destination. Never publish private Hub data.

Use this helper when a Git checkout and Node.js 24 are available. Verify the private GitHub repository, its ID and its current default-branch commit through the authorized connection. Read the repository instructions and check rules. Fetch the verified commits into a clean temporary checkout. The helper checks file content at Git commits. GitHub access and private visibility are verified separately.

Before preparing a draft against a known base, capture the affected paths into a new file next to the private draft. Use the actual repository ID. Include every affected note and index file. Older drafts can use their recorded base commit if it can still be verified. Without a reliable base, show the differences for review.

```sh
node /path/to/skill/scripts/hub-sync.ts capture /private/checkout BASE_SHA /private/baseline.json REPO_ID records/example.md index.md
node /path/to/skill/scripts/hub-sync.ts compare /private/checkout REMOTE_SHA /private/baseline.json REPO_ID
```

Require a JSON result with the expected status and commit. Empty output is a failed check even on exit code 0. Exit code 2 means selected content changed. Preserve the draft and resolve the differences. For independently changed indexes, re-read and merge the entries on the refreshed base. When the latest remote already contains the intended changes, confirm the selected content with `verify` and skip the write. Keep the base beside the draft. For the Career summary, export into the same private draft folder after capturing its base. Review old or missing source timestamps before publishing.

Create the candidate commit on the verified current remote commit. Check that the staged paths are confined to the requested change and compare against the intended files. Push normally. If the remote moves, fetch and rerun the comparison. After the push, fetch the actual remote commit and verify the files against the proposed content before acknowledging the draft.

```sh
node /path/to/skill/scripts/hub-sync.ts verify /private/checkout REMOTE_SHA /private/baseline.json REPO_ID records/example.md /private/draft.md index.md /private/expected-index.md
```

Keep the captured base and the local draft until verification succeeds. The file-only connector path uses the same identity, revision and conflict rules through the available API.
