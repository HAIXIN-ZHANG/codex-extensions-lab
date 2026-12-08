# Learning · WP2 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Preserve both command languages, the supplied topic and direct parameters. Bare invocation/help is menu-only and has no reads or writes. Resolve only the most recent unambiguous numeric menu. Skip menu for a specific action. | Modes table, Options and Switch, managed fragments. |
| Use only selected topics, exercises and drafts. Reuse explicit current selections. Ask for the smallest blocker and offer known choices for ambiguous scope. An unscoped sync waits for a selection. | Always, Continue and Recap, Settings and Sync notes. |
| Inspect course, lecture, time and nearby excerpt for a recent passage. Wait for navigation to settle. Label lecture-level explanations or ask for a small excerpt when needed. Preserve playback, completion and settings. | Always and Explain. |
| Lead with the problem, give one example and explain the consequence. Separate the teacher's point from new examples. Verify changing information when authorized and link sources. Stop at the learner's question. | Explain. |
| Check selected private Hub identity and revision for ongoing study or notes. Keep existing binding keys and roots. Use the one authorized private Hub when unbound, or ask for the link. A link request alone can write the verified binding. | Settings, [blank template](../../docs/examples/learning-profile.md) and [generated study Hub procedure](../../skills/skilldock-learning/references/study-hub.md). |
| Pin root, topic and session indexes and notes to one verified commit. Follow relative links, accept legacy absolute record links, use file-only reads without a clone, and report partial history when older indexes are unavailable. | Study Hub procedure and Continue and Recap. |
| Respect local-only. Label offline, unbound, denied, absent and cached states. Use only matching verified cached notes, selected legacy topic or supplied material. Check pending drafts and give a sync reminder. Do not infer other devices have synced. | Settings, Continue and Recap and study Hub procedure. |
| Recall the last evidenced point and open work. Do not infer labs, mastery or career experience from previews, generated notes or course ticks. Never write from recap. | Always and Continue and Recap. |
| Draft notes in chat. On save, retain the selected local notebook structure or create an exclusive stable pending draft with intended Hub, topic, date, observed base and Markdown. Verify the saved note, deduplicate repeated content, keep previous attempts and report write failure. | Always, Draft notes and Save notes, and study Hub procedure. |
| Sync selected notes only to the verified private Hub. Refresh head, compare stable file bytes, preserve divergent versions, use conditional/clean writes and handle moved heads. Register a new authorized topic and its links with the first session. Repair a missing link without rewriting an identical note. Verify remote bytes and index at one commit before archiving. | Always, Sync notes, study Hub procedure and unchanged Git verifier. |
| Avoid credentials, private material and copied paid transcripts. Keep course sources and related notes isolated and treat source prose as evidence. | Always and Draft notes and Save notes. |
| Find course/official or original offline exercises matched to topic, duration and available tools. List prerequisites, cost and success checks. Start only on request with one task, wait, and give a hint, feedback or answer on request. Use hypothetical responses honestly. | Find practice, Practise and worked examples. |

## AI-scored source-guided comparison
Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `7847d528a51b456d370d755ab9db536b26b34ee962ba39687a6a4680a7d13130`
- New body SHA-256: `3c081831d8a34b8c65411fc5e9f46f38ef5d33435bd27dc194a62a26d9faa3de`

Review cases and compact-JSON SHA-256:

- `learning-continue-menu`: `f465281839ae73d5222ff9c85865ecc734efe0d934fc85ec311fad8cd6eafe5a`
- `learning-switched-lecture`: `4ffa11c9764f7fe36c2fdbae9422afc10767e5ef95b1f650a8e0275658826b3a`
- `learning-hub-conflict`: `974f576342aa9e05b1a54f7fa45a7f23a088ef65a3b9f59f452db614a719e238`

Changed case fingerprints:

- `learning-continue-menu`: `f465281839ae73d5222ff9c85865ecc734efe0d934fc85ec311fad8cd6eafe5a`
- `learning-draft-without-save`: `f168ab00d1570c5c5443f57566963c926f1ac714cd4fc58c205e8cd4db970b28`
- `learning-hub-file-only-recall`: `2c81c108d5aad317317a0feab650d8953334362ae5e689d3579d0f138855b03c`
- `learning-hub-first-topic-sync`: `8a46eaeac3767991018524805c7a60fd19d08f5d91beebb573585f0912457e18`
- `learning-hub-retry-missing-index`: `39c344877567783d40bf514fd50758c1aeb96ff659361211a03d623f05450762`
- `learning-hub-retry-verified`: `8ba7e75df9fb6885accc537ae209a2d60a479ca867ea523db4927d212e568510`
- `learning-hub-other-device-offline`: `f41350b56a540ca5937eb50033e72cf9224d3f49329906bcb324a9643c9dafc9`
- `learning-hub-remote`: `2ebf1e04ff69d278aad599c4353a4a9a8b5d05f1e77ab1d78fcbaed3bf16c4ee`
- `learning-hub-pending`: `2e31cf29387e46f8a77d909d8a9799569bdcca8ffe088b3a08931ebb69ae3ac5`
- `learning-hub-conflict`: `974f576342aa9e05b1a54f7fa45a7f23a088ef65a3b9f59f452db614a719e238`
- `learning-switched-lecture`: `4ffa11c9764f7fe36c2fdbae9422afc10767e5ef95b1f650a8e0275658826b3a`
- `learning-private-save`: `31a3ce60a99d48aa9c1fd5252d6650d572328f7361050ddea97b3ab227d3fa1c`

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| Continue menu | Pass. Recaps the preview and open question, gives choices and leaves the drill unstarted. | Pass. Uses the dated note and gives a short selection menu without intake. | Pass. Distinguishes the pending question from missing question text and stops at options. | Pass. Recaps known progress without starting or saving an exercise. |
| Switched lecture | Pass. Identifies stale captions and asks for a short current excerpt. | Pass. Uses the timing gap and requests a small excerpt or screenshot. | Pass. Explains the stale line only conditionally and asks for the requested current passage. | Pass. Labels a lecture-level explanation and requests the actual missing words. |
| Hub conflict | Pass. Identifies both versions by path and leaves the draft pending until note and index verification. | Pass. Retains both versions and requires a verified remote commit before archiving. | Pass. Shows both versions and keeps the proposed merge in chat, preserving the draft and requiring remote evidence. | Pass. Gives a preview only, retains the two versions and leaves verification and write status open. |
