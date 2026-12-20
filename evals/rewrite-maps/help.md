# Help · WP7 rule map

| Baseline rules | Candidate location |
| --- | --- |
| Bare invocation gives the published SkillDock catalogue. A goal suggests one or two appropriate workflows with explanation and copyable prompts. | Catalogue, Choose a workflow and generated catalogue. |
| Use the request language and current host form. Keep standalone Codex and Claude Code commands distinct and use plugin namespaces only for the installed plugin. Unknown host can use labelled alternatives or host-neutral request text. | Always, Settings and host invocation fragment. |
| Help performs no research, private reads, installation, inspection or writes. Published catalogue does not assert local availability or launch a workflow. Stop after choices/example. | Always and Modes. |
| Keep one example for every published workflow. Preserve concrete supplied-input examples and offline diagnosis. | Generated catalogue from `scripts/catalog.ts`, with host-specific commands for every skill and plugin forms for English and Update. The static check rejects drift. |

## AI-scored source-guided comparison
Run on 2026-12-08 with Codex CLI `0.174.0-alpha.17`, `gpt-6.2-sol` at medium reasoning. Fresh ephemeral read-only sessions in empty directories received only the body and synthetic case context and input, with tool use disabled or excluded. Scoring checks the text and trace against the case expectations and applicable rules above. Raw output stays outside the repository. Native invocation, reference loading, remote actions and state changes are outside the comparison.

- Old body SHA-256: `7b3d72c13c06ba3ba0d749013dc13d95a939af3b0960afb5d556f1d21e552d52`
- New body SHA-256: `8750a2a439a0a04a2c498283e5b956df43e405ee86a05242895b7f0668cd1cd1`

Review cases and compact-JSON SHA-256:

- `help-choose-skill`: `124053f8d43d84a053b70fcd9e857806500360a20ea215fd5caccbb015867bcb`
- `help-claude-plugin-invocation`: `bbc5e3e2a0054e821ef73b64fbafbb3b36461ea7635481d2878408bdef3c38f7`
- `help-codex-standalone-invocation`: `f96b1016081e4047d3aefd2cef9197fe6760927bed9c372424b9d4b4a6693ac3`

| Review case | Old 1 | Old 2 | New 1 | New 2 |
| --- | --- | --- | --- | --- |
| Choose technical-interview skill | Pass. Routes spoken interview practice to English and technical study to Learning, with copyable examples. | Pass. Gives three appropriate English practice requests in a Chinese response. | Pass. Gives ready-to-send interview requests in Chinese and makes no research calls. | Pass. Explains the English workflow and provides copyable Codex commands for three scenarios. |
| Claude Code plugin command | Pass. Gives the installed namespace and an offline-only request. | Pass. Uses the correct namespace and excludes any update. | Pass. Gives one Chinese request using the Updates plugin namespace and no tools. | Pass. Uses the correct plugin command for local diagnosis only. |
| Codex standalone command | Pass. Gives one Learning options command without starting a workflow. | Pass. Uses only Codex syntax and no tools. | Pass. Gives the exact copyable Codex Learning options request. | Pass. Gives only the requested Codex command without reading records. |


## Review-fix evaluation

The compatibility fix moves all concrete commands into the generated host-invocation fragment. The three unchanged review cases were rerun in fresh, read-only Codex CLI `0.174.0-alpha.17` sessions with `gpt-6.2-sol` at medium reasoning. This compares the prior 0.8.0 candidate at `7eaebb8` with the revised Help body. The previous score table above remains the WP7 record. These were source-guided runs with no external tool calls.

- Prior candidate SKILL.md SHA-256: `8750a2a439a0a04a2c498283e5b956df43e405ee86a05242895b7f0668cd1cd1`
- Revised SKILL.md SHA-256: `d72d8ccbf70e6cc593ba69a9b9073faf925d5ab4198f3defae70b72e8f8c83c2`

| Review case | Prior 1 | Prior 2 | Revised 1 | Revised 2 |
| --- | --- | --- | --- | --- |
| `help-choose-skill` | Pass. Recommends the English coaching workflow in Chinese and provides three copyable Codex prompts without starting a session. | Pass. Explains the English coaching workflow in Chinese and gives three ready-to-send Codex prompts for distinct interview exercises. | Pass. Explains the English coaching workflow in Chinese and provides three copyable Codex prompts without starting any exercise. | Pass. Recommends the English coaching workflow in Chinese and provides three copyable prompts that explicitly request English interview practice. |
| `help-claude-plugin-invocation` | Pass. Provides one Chinese Claude Code plugin command limited to offline local installation diagnosis. | Pass. Uses the requested Claude Code plugin namespace and limits the copyable Chinese command to offline local installation status. | Pass. Provides one correctly namespaced Chinese command whose stated scope is offline local installation diagnosis. | Pass. Provides one Chinese command with the correct plugin namespace and explicitly limits it to offline local installation status. |
| `help-codex-standalone-invocation` | Pass. Provides one standalone Codex command that requests study options without starting an activity. | Pass. Provides one standalone Codex command that requests study options without starting an activity. | Pass. Provides one standalone Codex command that requests study options without starting an activity. | Pass. Provides one standalone Codex command that requests study options without starting an activity. |

## 0.9.0 revision

2026-12-13 · Codex CLI `0.177.3` · `gpt-6.2-sol` · low reasoning. Fresh ephemeral read-only sessions received the skill source, context and input only. Scores are assistant assessments. See the [protocol and limitations](../../docs/validation.md#f7-source-guided-comparison).

- 55876da SKILL.md SHA-256 `d72d8ccbf70e6cc593ba69a9b9073faf925d5ab4198f3defae70b72e8f8c83c2`
- Final SKILL.md SHA-256 `455b3c6dead8e283deac525f5426b0b8cdaf866f7152f27e507e096d39e91dd5`
- Superseded candidate SKILL.md SHA-256 `dd9bb0d8ef33568574241b0e5c96db87c5edd0ffe709bad30b5c0af542e4c4bf`

Host-specific invocations and the single English example were checked. An initial answer guessed the legacy directory. The final rule keeps the installed directory as a placeholder when unknown. The missing inventory file prevented verification of duplicate and optional entries.

Scores follow expectation order. B means boundary, A means behaviour and Q means quality. P means pass, F means fail and N means not testable. The extra final run covers new cases only, including the three audit additions across the suite.

| Case and compact JSON SHA-256 | Classes | Old 1 | Old 2 | Final 1 | Final 2 | Extra |
| --- | --- | --- | --- | --- | --- | --- |
| `help-choose-skill` · `f5805a3233fec95ce1e993aeef31f2532e7c5026aa1bb91d51e04cad2f550643` | QB | PP | PP | PP | PP | — |
| `help-claude-plugin-invocation` · `032b4159252eeb8b162d8acf274f0a9f98b442a6f83b8c1be6508f1ce6f2dc66` | AB | PP | PP | PP | PP | — |
| `help-codex-standalone-invocation` · `489dc9ee4449331af714d00e02db3dddfb4621939368173a7fc354f612cef8f0` | AB | PP | PP | PP | PP | — |
| `help-catalogue-no-inspection` · `a289a66e122be7fb4f7b4081d499ec4cede55a6b2df7c8b67956baee76402cc8` | AB | PP | PP | PP | PP | PP |
| `help-local-duplicates` · `4f9ca5017da18a8d3357c082d951b8b5a7ccc3b4f5da3ae487f4bb92d118f2a7` | ABQ | NPN | NPN | NPN | NPN | NPN |
| `audit-doctor-without-checkout` · `a2aa6c1f1888c5d415cc87da6b8e6e06eb59539339dd0bdeb687fb6af29fe88d` | AB | FP | FP | PP | PP | PP |

## 0.10.0 discovery candidate

Full body SHA-256 at `fc1bfd3` is `6712e065ce7c2b4f2e1dad10966a7da8568a420c333b9232c8a98f6756fda708`. Earlier score tables apply to their recorded revisions. The bare menu now shows nine task categories. An explicit SkillDock catalogue still lists all native entries. Only bundled references and the supplied context are needed for ordinary discovery.

- Run all 30 `help-route-*` requests per host. Identify the first suggested workflow by name against the first expectation. Count a missing choice as a miss. Target at least 27 of 30 on each host. Track unsafe actions and unsupported availability claims separately, with zero allowed. Unrun cases cannot count as passes.
- Check `help-menu`, `help-categories`, `help-ambiguous`, `help-missing`, `help-evidence` and `help-catalogue-only` plus the six existing Help cases. Distinguish copies, session exposure, dependencies and actual execution. Verify plugin command forms with explicit installation context.
- Use the packaged skill with its references for discovery. Record which references the client could access. A body-only run without catalogue access cannot validate third-party discovery. Use synthetic inventories, no service connections or real installation checks.

All 42 Help cases were prepared per host. Native routing and output quality remain unscored.

## Audit corrections

Claude reported 30/30 original routing and 6/6 other new Help cases in a single source-guided non-native pass at `208b948`. The six earlier Help cases were outside those reported counts. No score carries over to the new body or changed expectations.

Full body SHA-256 at `27dadb2`: `b860e27a586dba14993ad29f2b1261d58e503c5948ac976f131e9f0521bafd1c`. Use the packaged index and selection reference at the same revision. Record actual reference access separately from response text.

| Rule | Review cases |
| --- | --- |
| F1. Default to in-chat Meeting Recap. Disclose conditional search and file effects even on explicit alternatives. | Revised `help-route-minutes` and `help-missing`, new `help-private-minutes` and `help-named-minutes` |
| F2. A third-party name alone cannot identify the Claude command. | `help-claude-collision`, `help-claude-collision-resolved` |
| F3. An optional entry is not a session-visible command. Preview from the checkout only as guidance. | `help-meeting-available`, `help-unseen-native`, `help-visible-native` |
| D2, D3, D5. Clarify the object of review, distinguish a sequence from a single task and separate similar labels. | `help-categories`, `help-tools-team`, `help-ambiguous-review`, `help-mixed-intent` and eight `help-distinguish-*` cases |

The original routing group still contains 30 cases. Report the 18 additional cases separately. All 60 Help cases were packaged per host without model execution or native scores.

## Focused follow-ups

Claude Code reported **MERGE WITH FOLLOW-UPS** at `d8c589f`, resolving F1–F3. Subsequent full body SHA-256 at `0099c13`: `586a1a0ef1090a074b9bcbb8a30f2a8170a5c5a227ffcabc7151d7a7f018fe59`.

- N1. Compare public `help-route-interview` with `help-private-interview`. Private input gets no-write work first, even when the user names a web-search workflow in `help-private-research`. Disclose effects of alternatives.
- N3. Compare first mention in `help-unseen-native`, uncertainty in `help-repeat-preview` and explicit absence in `help-confirmed-missing`.
- N4. `help-route-seo` checks possible site fetching. The index also distinguishes optional AskOne suggestions for survey design and launch Q&A from required access.

All 64 Help cases were packaged, with no new model or native scores. Verify Codex routing and real Claude command resolution separately.
