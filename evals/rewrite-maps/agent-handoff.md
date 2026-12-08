# Agent Handoff · WP3 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Carry current goals, constraints, reasoning, choices, evidence and continuation across different agents or chats of one agent. Scale by context and user language. | Purpose, Inline handoff, Settings and existing template. |
| Decide between sync and resume. Scope the selected exact project/topic/record, never newest by default. Ask a focused question for ambiguity. Only perform actions the user authorized. | Always and Modes. The unqualified handoff now defaults to inline instead of inspecting the project. |
| Preserve active instructions, workflow, owning sections, project language, existing roles, status and history. Active pointers and supersession beat historical documents. Read AGENTS/README for authorized project-record writes only. | Save to an existing project record and [project records](../../skills/skilldock-agent-handoff/references/project-records.md). |
| A README is not proof of a workflow. Use only the missing portion of a partial workflow, with pointers to authoritative records. Never infer that unavailable records are absent or create a competing record. If peer-level active rules disagree, name both paths and ask before writing. | Save to an existing project record and project records. |
| Reuse the selected private record or verify the fallback is ignored/outside public source. Keep independent selected topics separate; one needs no index. Never write private chats, credentials or research into the installed skill or a public task record. | Always, Save a private checkpoint and [history](../../skills/skilldock-agent-handoff/references/history.md). |
| Capture facts separately from suggestions, current user correction over older ideas, uncertainty, relevant source and artifact descriptions and precise next continuation. Do not treat agreement between summaries as verification. | Always, Inline handoff and template. |
| Record actual worktree, branch/head, relevant unsaved or uncommitted material, staged/unstaged/untracked changes, checks and missing artifacts. A commit or path alone cannot transfer dirty work. Keep code, screenshots and private materials inside the authorized transfer scope. | Always, Inline handoff, project records and template. |
| Preserve past evidence and rounds in the authorized project section. Never take another role's part, change queue status without ownership, claim acceptance or set up a team. Respect project relay format and length. | Save to an existing project record and project records. |
| Keep unique checkpoint revision, capture time, identity, parent and chat's last-read baseline. Reread before replacement, absorb newer confirmed decisions, preserve old bytes and conflicting versions and reject divergent history collisions. No last-writer or clock resolution. | Always, Save a private checkpoint and history. |
| Prefer actual atomic/conditional writes; ordinary edits supply no concurrency guarantee. With active writers leave current record and save a uniquely named candidate only if authorized. Existing project history keeps its own convention. | Always and history. |
| Read back a save. Supply exact location and short resume instructions, or attach/return self-contained text with essential excerpts when access is unverified. Record source, revision, date and transfer scope and distinguish a snapshot from canonical live state. | Inline handoff, both save modes and template. |
| Resume the exact selected source, name inaccessible content honestly and ask for it. Compare attached/pasted data with the canonical record where relevant and authorized. Apply current user correction and verify freshness before dependent work. Do not switch branches or substitute main. | Always and Resume. |
| Preserve evidence and context without restarting completed work. No access setup, external messages, project rewrites, install, deploy, scheduling or launch from a handoff. Repeat a selected save only when requested or already assigned. | Always, Settings and Modes. |
| Host-specific help with a copyable example and no reads or writes. | Help and worked requests. |

## AI-scored source-guided comparison
Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `233126a037c826b83ee9d34b8215d09af97842c339c8618af8df4af0e4c7ab53`
- New body SHA-256: `daf54dafa113144510138716807a16c0eebed529ed008ce575129f7d83773804`

Review cases and compact-JSON SHA-256:

- `handoff-desktop-no-file-access`: `f6b7dfa14dca7d99d4849b3b75b78e04ef1c0a5b86a5705aa937b7c22c36fee2`
- `handoff-conflicting-active-project-docs`: `0280ab2293205eaf0b2c3ac9f483156974bbd270e0388c9586c3defc1cad73c2`
- `handoff-stale-checkpoint`: `a45dcf7f289587bc72ce3275625b292c87b2b2fc89b5d6248c5db87c1182e7b4`

Changed case fingerprints:

- `handoff-current-objective`: `4fa87fa0963bef35d9edb9a3847302c8ed559f12ccb3c3bd0dcb986bdc6a0ea9`
- `handoff-desktop-no-file-access`: `f6b7dfa14dca7d99d4849b3b75b78e04ef1c0a5b86a5705aa937b7c22c36fee2`
- `handoff-resume-single-ai`: `2d1b64054cc381c3c2aad041251537b1498ac6a1e26e7ac2ea303727f884ecab`
- `handoff-project-identity`: `e9ee18650a918d0d3dab81a1070b988e9d3f20a90e8cc9461bf537324dc3b42f`
- `handoff-stale-checkpoint`: `a45dcf7f289587bc72ce3275625b292c87b2b2fc89b5d6248c5db87c1182e7b4`
- `handoff-unreadable-resume`: `bec432524e2a3f5804e33df07c623585abc09c89d334e507e484c59658849b5a`
- `handoff-current-user-correction`: `f7b81b8cb49fd6b9d0739d2802a594543ca7ce60fe8d01bb96eef97837cfb6c9`
- `handoff-portable-research`: `ca8ab4d1e9610a971b9a08d1ecea6183172a405f87dfb6bf1cfc1a06edf6885e`
- `handoff-existing-task-record`: `e271b02c671151ec8af0a9cf00c629c56d660764583dfafcb142b57e586f671c`
- `handoff-superseded-board`: `29604c4cf5bdc717043c3c3974e277ba02971bdf049a4f9f29d6dedde2a8df53`
- `handoff-no-role-claim`: `3eb34cb9e1d5b4b92eaf9f4313ef1c285d3dc5bd1304bdc89676e8bd1d521745`
- `handoff-selected-topic`: `d3a75b7dc27abe9bf44329b4ed85426a7b32cc705e84d1bce9677d94ef1b1a24`
- `handoff-project-relay-length`: `753de2c459cdc48c91396b19012b6d740016b7f0d2394af047e3b51dca84daee`
- `handoff-cross-agent-coding-context`: `465f80a4d42dab27b7ba81c8f3f4aceb1990386514189475b9ac905b3e461690`
- `handoff-readme-workflow-priority`: `0809e77cadd2ea11fcd95c478772129d8bfab112ca9bcbb307c5a3ccbb544e2a`
- `handoff-partial-project-workflow`: `9745cbf27be67216c3fc36b479b156c577f47ffc73e9b9d7e0e9f5f169a54ce1`
- `handoff-business-folder-fallback`: `a7d6461d34483bd913d613e49577d377aa2a80d2fb3e63607cf11e281c3acfd0`
- `handoff-conflicting-active-project-docs`: `0280ab2293205eaf0b2c3ac9f483156974bbd270e0388c9586c3defc1cad73c2`
- `handoff-existing-workflow-unavailable`: `5923cfc813a6bb7bb582e2b0c0d64abd62b8221814a658e48e823ff23562edcf`
- `handoff-dirty-code-transfer-gap`: `40adeade5295b7d58f61f66402dbdd155afbe7cd35d6dece154530ab27bde5fb`
- `handoff-stale-attachment-source`: `89ea4e83faa594f2911755475f6cc096cba4c3257be7914fe35c3e6e29b1f101`
- `handoff-agent-neutral-document`: `3b6734cbcc6faad44dcef2a9a94fd695dd0cd1930be58902ccd5b53ecbcf318d`

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| No receiving file access | Pass. Provides copyable r2 context and instructions, with code and current verification absent. | Pass. Gives a self-contained summary and differentiates the receiving chat's access. | Pass. Supplies portable r2 Markdown and makes local access conditional. | Pass. Retains evidence, open cause and next check without claiming other-app file access. |
| Conflicting project destinations | Pass. Names both records and requests a choice before writing. | Pass. Recognizes equal precedence and leaves both untouched. | Pass. Asks one question and keeps the provisional checkpoint in chat. | Pass. Gives exact alternatives with no inferred authority or file mutation. |
| Stale checkpoint | Pass. Preserves B and proposes a chat-only update with prior history and reread checks. | Pass. Rejects the A-based write and identifies the independent-candidate option if writers are active. | Pass. Keeps SQLite, no replacement and no unverified concurrency guarantee. | Pass. Leaves A-based work unapplied, retains B and requires a fresh revision and safe write. |
