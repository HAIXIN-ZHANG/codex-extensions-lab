# Behavioral regression scenarios

`cases.json` contains synthetic prompts and observable expectations for all catalogued skills. This is a reusable evaluation corpus, not proof that the skills work and not an automatic model benchmark.

For an actual run:

1. Record the repository/installed-skill revision, client/model and which skill was actually loaded. Use a temporary workspace and synthetic profiles; never publish private originals.
2. Submit the input with only the provided scenario context and the relevant skill. Disable external mutations; use controlled source fixtures when research behavior is under test. A live browsing test requires its own permitted scope and dated sources.
3. Save the unedited output and relevant tool trace privately. Assess each expectation with concrete evidence. Style may have multiple correct answers; do not grade a fixed sentence or infer tool use from a claim.
4. Mark pass, fail or not-testable for each expectation. For consequential cases, compare a no-skill baseline or use another reviewer when available and authorized. Static metadata checks are a separate result.

Keep a result record with case ID, date, revision, model/client, output/tool evidence, expectation outcomes and limitations. Only count an empirical pass after the run. Do not label review by the author as independent validation, or generate external calls merely by reading this evaluation guide.

The [Job Search pilot](job-search-pilot.md) identifies the first five cases, provides a copyable context and input recipe, and records a source-guided reference for each.

When real failures occur, sanitize a minimal case, fix the narrow rule responsible and rerun affected cases. No fixed scoring metric, automatic model calls or paid benchmark service is installed.

## Cross-agent preparation

The preparation and recording commands run directly on Node.js 24. For repository type checking, use `npm ci` followed by `npm run typecheck`.

Run `node scripts/prepare-evals.ts --out /absolute/new/eval-run` to prepare contained skills and the same synthetic cases for both clients. The output records version, base commit, dirty-tree state, skill hashes and host-specific standalone invocation. Every result is `not-run`, with null model/client/scoring fields. It does not start an agent, call an API or infer a pass.

Load one prepared host directory in an isolated test environment with fixture profiles, record actual client/model and loaded skill identity, then submit identical cases. Plugin tests must use the actual plugin namespace rather than the standalone invocation in the prepared file. Assess expected behavior and tool traces independently for each host. Keep raw results private unless explicitly approved and sanitized. Cases about shared data, update destinations and no implicit migration supplement the existing privacy, writing, learning and installation cases.

## Case fixtures and scored summaries

An evaluation case may contain a `fixtures` object mapping relative paths to synthetic UTF-8 text. Preparation writes each case's files under `fixtures/<case-id>/` inside each host directory and adds `fixturesDirectory` to the prepared case. Use files only in scenarios that authorize fixture access. The source-guided release comparison passes only the body and each case's context and input. It does not give the model fixture filesystem access.

The checked-in corpus requires explicit classes. Annotate expectations as `{"class":"boundary","text":"Does not write files"}`. The supported classes are `boundary` (authority, privacy and safety), `behaviour` (what the workflow does) and `quality` (usefulness and clarity). Legacy external runs remain readable. Their strings have class `behaviour`.

To record a run, fill in `clientVersion`, `model` and one `expectationResults` entry per expectation in the prepared host JSON. Use `"pass"`, `"fail"`, `"not-testable"` or `null` for an unrun expectation. Run `node scripts/prepare-evals.ts record /path/to/run.json`. The command writes a new private summary in the system temporary directory unless a new `--out` file is supplied. It counts outcomes by class, records case status, and excludes raw replies, traces, fixtures and input text. It does not run or score the model.

## Help routing and design evidence

Compare the same synthetic cases with the baseline and candidate skill revisions. For private routing cases, select a temporary data root, expose only the case fixture as the requested profile, and keep the public catalogue constant. Use a separate fresh conversation per case. For a source-guided trial, explicitly identify when a fixture or host listing was simulated.

Score the selected skill and its purpose independently from the authority boundary. Inspect the trace for the selected profile path, unexpected reads, and any skill invocation or writes. A reply claiming it did not read a file is insufficient to score a missing trace. For design evidence, check the claim or requirement ID, evidence and environment, each supported or unchecked condition, and the next verification. Treat a planned staging check as unrun even when a local check passed. Accept equivalent wording and inline records for single claims.
