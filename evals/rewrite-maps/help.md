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
