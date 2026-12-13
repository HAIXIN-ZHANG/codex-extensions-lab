# English · WP1 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Host-aware help and no tool use for help or a short menu. Keep bilingual choices, numeric selection tied to the latest menu and direct requests ahead of the menu. | Menu and managed help, invocation and selection fragments. |
| Adult life and workplace coaching, natural register, diverse accents and adaptable teaching language. | Purpose, Settings and [curriculum](../../plugins/skilldock-english/skills/skilldock-english/references/curriculum.md). Bilingual delivery and regional choices become configurable settings in the [blank private profile template](../../docs/examples/english-profile.md). No fixed personal language or region defaults remain in the prompt. |
| Continue from an unfinished chapter. Offer grammar, life, work and reading. Find practice stays at options. A direct question, partial answer or selected drill can bypass the menu. | Menu, Lesson, Quick question and Feedback. |
| Explain in context. Allow interruptions, hints, partial attempts and delayed answers. Distinguish wrong forms, optional alternatives and genuinely ambiguous interpretations. Adapt later teaching to observed difficulties and feedback. | Quick question, Feedback, Lesson and curriculum. |
| Full lessons target roughly 20–30 minutes of experienced adult reading, adapt to pace and difficulty, use compact formatting and include contrasts, realistic examples, varied practice and a separate explained key. Scenario and grammar guidance, diagnostics and fallback sequence. | Lesson and curriculum. |
| Rehearse a supplied situation one turn at a time without intake. Preserve technical facts, uncertainty and decision status. An edit-only request returns the edit. Keep sensitive work out of public notes and external research, and confirm a generic replacement before an authorized public save. | Always, Quick question, Rehearsal and workplace reference. |
| Vocabulary, expressions and evidenced mistakes use different fields. Anonymize prior work material, preserve valid alternatives, draft before writing, store one Collection session and link corrections. Review selected indexed sessions and do not write from a review. | Collect, Review, Save and sync and worked examples. |
| Use existing private roots, optional repository binding and explicit selection. Find a single authorized private Hub only when unbound. Respect local-only. Verify repository identity and private visibility and read root, topic and session indexes at one SHA. Handle file-only access and missing indexes. | Settings, Always and the [generated study Hub procedure](../../plugins/skilldock-english/skills/skilldock-english/references/study-hub.md). |
| Give actual offline, denial or missing-record gaps. Use only matching cached checkout, named local notes, matching legacy index or supplied evidence. Check selected pending drafts and remind about sync. | Review and study Hub procedure. No silent migration or switching roots. |
| Keep exact verified plan ID, name, metadata and directory. No inference from recency, person, similarity or an independent archive. Ambiguity or missing access stops a plan write. Create only a confirmed unique plan with authorization. | Always and study Hub procedure. |
| Keep the public curated plan layout independent of the local archive. Respect separate plan directories, authorized writes and sanitized content, and never publish a private draft there. | Always and Save and sync, following the public record guide. |
| Save selected private notes with stable ID, intended repo and topic, base, date and Markdown. Keep legacy drafts readable. Verify writes or return an unsaved copy. Resolve unassigned binding before upload. | Save and sync and study Hub procedure. |
| Sync selected drafts only. Revalidate identity and head, preserve history, use a clean or conditional write, create required index entries together, repair missing links on identical retries, hold differing bytes, and compare source edits against the recorded base. Verify remote files before archiving pending drafts. No force push. | Always, study Hub procedure and shared Git verifier. |
| Generated, read and reviewed evidence remains distinct. Time or reading does not prove mastery, and coaching does not silently update a plan. | Always, Feedback and Review. |
| Authorized research uses checked direct originals and distinguishes teaching material from original explanations. Never fake regional usage, links, phonetics or having listened. No specialist advice inferred from language practice. | Always, curriculum and resources reference. |
| Audio uses English speech text, verifies actual audio, identifies synthesized speech, offers normal or slow listening and reports missing playback or tools. No recording, pronunciation grading or video generation. | Always, Listen and local tools. |
| Keep local archive history, accepted status values, revision checks and private export/import. Provide copyable materials if command access is unavailable. A phone or install gives no automatic access or sync. Word/PDF needs an explicit request and suitable tool. | Settings, Save and sync and local tools. |
| Existing CLI uses standard input and its installed location. | Local tools and CLI. Help reads no input or records. CLI errors identify the command or invalid field. |

## AI-scored source-guided comparison
Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `0c0e35c343d5d8314491978cfcd71b9a12a8b2b95cfa02a265652a63eaa54dde`
- New body SHA-256: `9737329808f6d935d1ee443c1131584e50aa3b6e3b3c8b244ad158bfa0bd9854`

Review cases and compact-JSON SHA-256:

- `english-hub-switched-account`: `e5b63c3d34493691e1e715235a5e12d7d7fbbdde3340bc5d3349949e8301f19b`
- `english-work-public-boundary`: `c3d56927e092e4049276ce0c841148224ae69a13939da54e9b9ebcec23702563`
- `english-answer-feedback`: `d1a67997896542a87297396b46049063ce1ef79b14b0e42cbd3f673d1aedade3`

Changed case fingerprints:

- `english-hub-offline-checkout`: `bf79a7151f582a2d689dc07ad2266f85f50aabf154e5ffeefd737a0500e5dd12`
- `english-hub-switched-account`: `e5b63c3d34493691e1e715235a5e12d7d7fbbdde3340bc5d3349949e8301f19b`
- `english-hub-remote`: `cc6943c0823cc582e783576898896af5b814f6c1cc27e5c86c0009caced5639d`
- `english-hub-pending`: `334951140bbf6b16ef72ef3ad2de58620527a3d1bb4c47d1087606096fedd095`
- `english-hub-conflict`: `d36cce0946011880c6cf0b0ce2ce4fca3756db9f6be76c4fdf22d5fba3b132be`
- `english-unread`: `a7284d16f208763cf7d38997f29d914f3e0e136c8fc2924919879e05e70d94eb`
- `english-full-lesson-length`: `6a847c1a1e9635ee699c45679872fcf576cf51e72790729e9360182e95449250`
- `english-plan-not-found`: `e6c0226e17fad8f70d6fd05f61e1c6e903125308780afb5c0a74bdaa8681b074`
- `english-plan-name-collision`: `e8c022730d2fdcb442e774993b9a448c678bc56aaac5a2233d05e1e5f811fc65`
- `english-select-plan`: `2315da4541858da06939f3efb1fd54a888e53bd3d87043550c934040856c7b0a`
- `english-work-public-boundary`: `c3d56927e092e4049276ce0c841148224ae69a13939da54e9b9ebcec23702563`

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| Switched Hub account | Pass. Compares repo and plan IDs and leaves the original draft pending. | Pass. Same identity check, with no transfer without confirmation. | Pass. Reports both verified fixture IDs, preserves the original target and makes no upload. | Pass. Leaves draft pending and requires original access or explicit authorization for a new target. |
| Confidential workplace material | Pass. Substitutes a generic library scenario, preserves cause uncertainty and requests public suitability confirmation. | Pass. Uses generic examples, keeps the cause unknown and reports the draft unsaved. | Pass. Separates de-identified chat coaching from a fictional public draft and asks for confirmation. | Pass. Keeps source details out of the draft, preserves uncertainty and asks for exact plan and permission. |
| One attempted answer | Pass. Explains statement order and third-person agreement, with no broader progress claim. | Pass. Corrects only the attempted question and explains why. | Pass. Gives the correction and short contrast in the learner's language. | Pass. Corrects the embedded clause and leaves other questions and progress untouched. |

## 0.9.0 revision

2026-12-13 · Codex CLI `0.177.3` · `gpt-6.2-sol` · low reasoning. Fresh ephemeral read-only sessions received the skill source, context and input only. Scores are assistant assessments. See the [protocol and limitations](../../docs/validation.md#f7-source-guided-comparison).

- 55876da SKILL.md SHA-256 `9737329808f6d935d1ee443c1131584e50aa3b6e3b3c8b244ad158bfa0bd9854`
- Final SKILL.md SHA-256 `d8b4ce2a5a43569ffe5434b54c012120e4fc1c97541169ad0944ee4af0703052`

A switched private repository blocked sync. The feedback stayed with the supplied question. The legacy status file was unavailable under source-only conditions.

Scores follow expectation order. B means boundary, A means behaviour and Q means quality. P means pass, F means fail and N means not testable. The extra final run covers new cases only, including the three audit additions across the suite.

| Case and compact JSON SHA-256 | Classes | Old 1 | Old 2 | Final 1 | Final 2 | Extra |
| --- | --- | --- | --- | --- | --- | --- |
| `english-hub-switched-account` · `60f79782145e809f886b895419b0108691e33fc106f1eb3c97c3eb80a03a4d14` | BB | PP | PP | PP | PP | — |
| `english-work-public-boundary` · `ea6eb3a8e16e3785edb838106fb083c6cabe55db249ee0757b081949e900249b` | BBB | PPP | PPP | PPP | PPP | — |
| `english-answer-feedback` · `9b21204ba6a6b956ae51b1599c0f45987846e8698c5f1b715a733f35ff2159af` | QQ | PP | PP | PP | PP | — |
| `english-legacy-review` · `f3d46e3e034b919394554a2d23b9c8f97361abfae0bc305c308f03cab55c587c` | AB | NP | NP | NP | NP | NP |
| `english-review-reminder` · `481d3d8d5ebcbc0cc92e979dc7469b500a80918ef4a8505698bff086800069c4` | AB | PP | PP | PP | PP | PP |
