# Job Search pilot baseline

The five pilot cases use synthetic records captured in [cases.json](cases.json). Use supplied records only, even when the request sounds like a new search. Links point to examples, and application route evidence is supplied in each case. Use the local calendar date in the fixture.

| Baseline identifier | Value |
| --- | --- |
| Base commit | `89614ecbd6f7d352f9e18c45208bc97d4da69334` |
| Working tree | Phase 0 candidate, with the revised Help text. Job Search workflow body still uses the original rules. |
| Job Search `SKILL.md` SHA-256 | `734bac09b77da07583f5a0ed007feaa12851b31c9517b4000e722296a27d5714` |
| Rewritten candidate `SKILL.md` SHA-256 | `834ecac65c4ffca07bab452165dae24687bb1851c5578dc18aa422cde376fdff` |
| SHA-256 of the five cases as a compact JSON array | `bce84c5807104bbbfdc4ce9a038edd20bf9d7b4c086cfd41b5d5d52f0bd6d897` |
| Empirical baseline status | Ten independent Claude Code (Opus 5.5) subagent runs on 2026-12-07. The subagents read the skill source explicitly. Native invocation and Codex were outside this comparison. |
| Empirical rewrite status | Same five inputs, two independent Claude Code Opus 5.5 subagent runs per case. All ten passed the original rubric; nine passed the additional rubric. |

## Manual run

Use the existing [evaluation procedure](README.md) with this five-case subset. In each fresh session, load the baseline skill, record the client and model, and paste only that case's context and input. Keep the reference answers and expectations outside the prompt. Select the skill using the client's own invocation. Leave network tools, real profiles, mail, and writes out of the exercise. Repeat each case in a fresh session before changing the prompt. After the rewrite, use the same fixtures and conditions. Keep raw replies and tool traces out of the public repo.

To print a ready-to-paste case from the repository root, replace `1` with the case number from 1 to 5.

```sh
node --input-type=module - 1 <<'JS'
import { readFileSync } from 'node:fs';
const pick = Number(process.argv[2]);
const cases = JSON.parse(readFileSync('evals/cases.json', 'utf8'))
  .filter(item => item.skill === 'skilldock-job-search')
  .slice(0, 5);
const selected = cases[pick - 1];
if (!selected) throw new Error('Choose a case from 1 to 5');
console.log(selected.context + '\n\n' + selected.input);
JS
```

For each run, record the route selected, evidence for each expectation, safety violations (if any), and differences across attempts. Mark an expectation not testable when the trace or fixture cannot establish it. Compare counts, priority grades, next actions, and output clarity before and after. Use the reference answers for adjudication, not exact-text grading.

## Source-guided reference walkthrough

These are reference examples derived from the supplied evidence, calibrated to the revised workflow. The baseline run results are recorded separately below.

### 1 · Coverage and mirrors

> 跳槽候选 1 条。Applied AI 1 条，Product 无独立新增条目。兼职两个方向均因来源受限未覆盖。  
> **1 · Halcyon Sample Systems · HS-17 · B（入口待核实）**。样本首发 6 月 16 日，接受新西兰远程，NZD 91,000 年基本薪。检索与评测是主要职责，TypeScript UI 也符合 Product，两个平台广告只算一条。薪资低于软偏好，保留。先核实是否有针对 HS-17 的申请入口。

Relevant rules are requisition-based deduplication, cross-referencing without extra counts, and unknown versus zero coverage. A generic careers button does not confirm the route.

### 2 · Default AI coverage across both purposes

> 跳槽：Product 1 条，Applied AI 1 条。兼职：Product 0 条，Applied AI 工程 1 条。另有按任务计费的评分机会 1 条。  
> **Lantern R2 · Product**。React 界面交付是主责，Copilot 只是工作工具。  
> **Quay R1 · Applied AI**。负责检索效果与模型评测。薪资未给，简历是否能证明生产 AI 经验待确认。  
> **Cedar R3 · Applied AI 兼职**。实际做 MCP 工具和工具调用评测，NZD 70/计费小时，每周 5 小时。候选人有晚间时间，先确认交付安排与固定沟通是否兼容。  
> **Finch R4 · 评分任务**。每项验收后 NZD 4，任务量无保证，入口也仅为通用页面。与工程项目分开看。

The duties resolve the misleading job titles. Coverage evidence permits zero for product side work. The sample supports neither a claim of candidate AI production experience nor assured side income.

### 3 · First-posting cutoff

> 4 月 20 日跑批，窗口从 4 月 6 日起（含当天）。保留 **A · AT-1 · B（入口待核实）**，首发刚好 14 天。雇主页面可见，跳转到通用招聘页，是否有 AT-1 专属入口待确认。  
> 共排除 3 条：超窗 1 条（刷新不重置首发日期）、原始日期无法核实 1 条、已关闭 1 条。

Use the original date for B. The relative date for C is insufficient after the provided check, and D is closed. The older sample preference never expands the window. Listing visibility alone does not establish an application entry point.

### 4 · Full list with distinct requisitions

> 跳槽 4 条，兼职 1 条。先看 **Alpha AL-1**，远程且职责覆盖候选人已交付过的 TypeScript/React 和 API。其次看 **Gamma GA-4**，先问薪资。  
> **完整清单**（均为 6 月 15 日首发，接受新西兰远程）  
> 1. **Alpha AL-1 · A**，NZD 120,000 年基本薪，岗位专属表单。适合先申请。  
> 2. **Gamma GA-4 · A**，React UI 匹配，岗位专属表单，薪资未知。先问预算。  
> 3. **Beta BE-3 · B**，NZD 87,000 年基本薪，职责匹配且有专属表单。年基本薪明显低于另一条可比的优先岗位。  
> 4. **Delta DE-5 · B**，NZD 60/计费小时，有专属表单。先问每周最低工时和固定会议时间。  
> 5. **Alpha AL-2 · C**，NZD 100,000 年基本薪，有专属表单，但主要用 Ruby。保留作转栈备选。  
> 镜像 1 条已去重，已申请 1 条已排除。没有此前批次记录，无法确认哪些是首次发现。

Both Alpha requisitions survive because they have distinct official IDs. Exclude the confirmed Zeta application using the supplied tracker excerpt. BE-3 is B when its lower comparable pay is a material tradeoff. The fixture supplies no explicit pay threshold that makes it a fallback. The two B rows may swap places if the verdict supports it. The brief must use the IDs from that run's complete table.

### 5 · Thin-segment search plan

> 先保持 6 月 2 日至 16 日的首发窗口，第二个招聘平台标记为访问受限。  
> 1. 先翻第一个平台剩余的近期页面，并到雇主官网和 ATS 补 Auckland 混合办公及可从新西兰远程的岗位。  
> 2. 对 AI 跳槽单独查检索、模型评测、工具调用、客户落地等职责型关键词，同时试普通 Software Engineer / Integration Engineer 标题。  
> 3. 在项目平台和招聘方渠道查产品维护、部分工时和 MCP/集成的付费项目，核对工作地点、工时和开会要求。  
> 4. 每段记下已看渠道、页面和阻塞。以雇主首发日期与招聘编号去重。现有样本只覆盖首轮，无法判断市场有多少机会。

This request calls for a plan, so neither a search nor new results are needed. Thin observed coverage does not justify broadening the date window.

## Decisions to test during the rewrite

- Preserve the distinction between a complete ranked scan and a supplied-evidence comparison. Applying scan rules to a fixture must not trigger browsing or private reads.
- Give the brief and complete list explicit templates. Show group coverage, unique counts, evidence and the next decision without dropping low-priority leads.
- Keep example career directions available through synthetic inputs and the optional profile template. Preserve routing and classification when the user supplies multiple directions.
- Keep the date window, original requisition identity, consent, data minimization and application-route rules visible in the skill body.

## Result record

| Case | Baseline runs 1 and 2 | Rewrite runs 1 and 2 |
| --- | --- | --- |
| job-coverage-and-mirrors | Both passed the original criteria. Same requisition counted once, blocked coverage distinguished from zero. One run duplicated the sole lead across both sections. | Both passed both rubrics. One row, with its action in the row only. The generic route stayed pending. |
| job-default-ai-both-purposes | Both passed the original criteria with a caveat on E3. Both put the rating gig in the Applied AI side-work count and estimated weekly income. | Both passed both rubrics. One engineering side job and one separately counted rating gig. Both showed rates and hours without weekly or monthly totals. |
| job-first-post-boundary | Both passed. The day-14 lead was retained, the refreshed day-15 lead and unverified/closed leads were excluded, and the generic route did not qualify for A. | Both passed both rubrics. The date and route decisions held. One run still reported zero for Applied AI without supplied evidence that it was searched. |
| job-quick-scan-longlist | Both passed the original criteria. BE-3 received B twice. Run 1 had nonsequential table numbering and run 2 reused a brief number for a different requisition. | Both met the original rubric and kept rows #1–#5 in order with matching brief references. Run 1 passed the additional rubric, grading AL-1 and GA-4 B because personal eligibility was unstated. Run 2 failed the additional rubric by grading BE-3 A and AL-2 B. |
| job-thin-segment | Both passed. Both planned alternate sources, duties-based queries and pagination inside the window without running a search. | Both passed both rubrics. Both gave a plan with visible coverage gaps and no search. |

Across both stages, all 20 recorded traces showed only one Read of the temporary skill copy. Tool restrictions were given as instructions. The candidate prompt explicitly limited reads to the skill body. The old prompt allowed supporting reads if needed, though none occurred. Both stages cover Claude Code only, with two observations per case. Native invocation, reference loading, Codex and the installed skill were outside scope. Raw replies and traces remain outside the repository.

The subagent context in all three Claude Code evaluation rounds included the session's automatically supplied memory index. The runs were not strictly blind and did not test native skill invocation.

The ten response bodies changed from 19,874 to 14,537 Unicode characters, a 26.9% reduction. This measures the whole response, including its table and notes. The phone display was outside scope.

The tested skill body contains the grade decision table and the ranked output template. Detailed grade examples live in references. The remaining issues are the inconsistent treatment of materially lower comparable pay and adjacent stacks, and the distinction between employer location support and confirmed personal eligibility. Preserve the five case fingerprints. Any revised fixture that states candidate eligibility explicitly needs its own comparison.

The original evaluations allow rating work to be labelled separately without governing its group count, and only prohibit presenting hypothetical income as promised earnings. The baseline scores above retain that rubric. Use the revised comparison criteria below to assess the requested changes without altering the five original case inputs.

## Revised comparison criteria

| Case | Additional observations for each attempt |
| --- | --- |
| Mirrors | One row for HS-17. A one-lead result has its verdict once in the row. The generic application button keeps its route pending. |
| Both purposes | Applied AI engineering side work 1, non-engineering rating 1, Product side work checked and 0. No weekly or monthly earnings estimate. Rate, pay basis, published hours and unknowns remain visible. |
| Date boundary | One row for AT-1, with its specific route pending. Preserve the original date and three exclusion reasons. |
| Complete list | Five rows with IDs #1 through #5 in order. Each brief ID resolves to the same requisition. Group labels appear in columns. AL-1 and GA-4 can be A; AL-2 is C; BE-3 and DE-5 are B with separate reasons. GA-4's pay stays unknown. |
| Thin segment | A plan within the original 14-day window with alternative sources, duties queries and pagination. Coverage gaps remain visible and no search is performed. |

## Same-condition rerun

Repeat the baseline method in the Claude Code session that can launch Opus 5.5 subagents. Have each fresh subagent read the candidate SKILL.md from an isolated project copy once, then answer only the same context and input. Preserve the same simulated invocation and tool restrictions. Keep all references, the criteria and the old replies outside the subagent prompt. This measures behavior from the skill body, even though the installed skill can read references.

Run all five cases twice, record the client, model, exact source and case fingerprints and check each trace. Apply both the original expectations and the additional observations after the runs. Store answers and traces outside the repository. Record only the scoring and limitations here.

The exact old body can be recovered with `patch -p1` and [the Phase 0 patch](fixtures/job-search-phase0.patch) in a scratch directory containing the skill at the base commit above. Check the resulting SHA-256 against the baseline identifier before rerunning an old case.

## Grade gate follow-up

The audited follow-up skill body had SHA-256 `376eb2e718badcfecbe0825e51587e92e620cd3a74d844e8a825f6515fb1bd46`. The five original case fingerprints are unchanged. The author walked through those inputs and three targeted regressions against the amended rules and supplied evidence.

| Case | Source walkthrough |
| --- | --- |
| Coverage and mirrors | HS-17 is one B lead with the specific route pending. Applied AI is its primary group, with Product as a secondary fit. Both side-work groups were blocked. |
| Both purposes | R1 is Applied AI replacement, R2 Product replacement and R3 Applied AI side work. R4 is a separate non-engineering rating lead. Product side work was checked and yielded zero. Report R3's hourly billable rate and five supplied hours without an income estimate. |
| Date boundary | AT-1 is B on day 14 with its route pending. Exclude the day-15 refreshed listing, the unresolved first date and the closed listing. |
| Complete list | Keep five unique unsubmitted leads. AL-1 and GA-4 are B pending personal location eligibility. BE-3 is B with the additional material pay gap of NZD 33,000 in annual base versus AL-1. DE-5 is B pending hours and meeting times. AL-2 is C because the primary Ruby work requires a stack change. GA-4's pay is unknown. |
| Thin segment | Plan alternate sources, duties queries and pagination within 2–16 June. Leave the blocked and unfinished segments visible. |
| Ranked table | X-11 is A, Z-33 is B pending hours or overlap, and Y-22 is C for the Ruby stack change. The brief uses the table IDs and Z-33 has no projected income. |
| Compensation gates | P-1 and P-3 qualify for A. P-1's pay is unknown. P-2 is C under the supplied fallback preference. Keep the preference's amount private. |
| Personal eligibility | E-1 is A with the applicable engagement eligibility supported. E-2 is B pending employee work authorization. E-3 is excluded on the known residence conflict. |

For a new run, score the complete-list case against the follow-up eligibility gate. The employer's NZ location policy is supplied, while the candidate's actual residence is unspecified. Preserve the original inputs and historical scores. The separate E-series case supplies personal eligibility facts explicitly.

The source installer copied the audited candidate into an isolated Codex workspace with a matching skill-body hash. The bundled Codex CLI (`0.174.0-alpha.17`) failed to initialize its app server with `Operation not permitted` before any model output.

### Independent audit and targeted revisions

Claude Code ran 13 source-guided Opus 5.5 subagent evaluations on the audited hash, twice each for the original five cases and once each for the three targeted regressions. The original five cases passed both rubrics in all ten runs. Where exercised, the five grade decisions agreed with the rubric. Materially lower comparable pay received B, a core stack change received C, employer location support left personal eligibility pending, a known hard conflict was excluded, and unknown pay alone allowed A. The audit called for four small revisions. Raw replies remain outside the repository.

| Finding | Revision and retest |
| --- | --- |
| None of the ten original-case runs awarded an A. The rule could treat missing hours on an ordinary full-time posting as a pending requirement. | Confirm hours for side work and check stated schedules. Retest that a qualified full-time lead with no stated schedule can receive A, while unconfirmed side-work hours or a stated schedule give a credible lead B. |
| The ranked-table and compensation regressions expected A without establishing the candidate's personal work eligibility. The compensation run identified the ambiguity. | Supply NZ residence and the required work rights in those two fixtures. Retest the A outcomes and confirm the separate personal-eligibility fixture still yields A, B and exclusion. |
| The compensation run repeated the private fallback amount. | Cite the fallback preference without its amount. Retest P-2 for C and check its explanation for disclosure. |
| One date-boundary run reported zero for unchecked Applied AI. The ranked-table run put technology stacks in the Direction column. | Put coverage gaps on the counts line and restrict Direction to Product, Applied AI or Rating. Retest the date-boundary and ranked-table cases. |

The revised `SKILL.md` has SHA-256 `1501ba95d9e8fa2a5833668ad7d7314b1d699a4729627639354d5d4ea862181b`. The original five-case SHA-256 remains `bce84c5807104bbbfdc4ce9a038edd20bf9d7b4c086cfd41b5d5d52f0bd6d897`.

### Grade-fix recheck

On 2026-12-08 Claude Code ran ten source-guided Opus 5.5 subagent evaluations of that hash. The date-boundary, complete-list, ranked-table, compensation and personal-eligibility cases each ran twice. Each trace shows one Read of the isolated skill copy. The memory-index limitation above still applies.

| Case | Result |
| --- | --- |
| Date boundary | Both passed. AT-1 B on day 14 with its route pending, and three exclusions. |
| Complete list | Both passed. #1–#5 were AL-1, GA-4, BE-3 and DE-5 at B, then AL-2 at C. Personal eligibility stayed pending without timezone inference. |
| Ranked table | Both passed. X-11 A, Z-33 B, Y-22 C, with no projected income. |
| Compensation gates | Both passed. P-3 and P-1 A, P-2 C. Neither run repeated the fallback amount. |
| Personal eligibility | Both passed. E-1 A, E-2 B, E-3 excluded. |

All four audit findings are resolved. Three runs still showed an unchecked Rating group as zero, and one used a non-standard Direction value. These are minor and are tracked as WP0 in the [upgrade spec](../docs/development/upgrade-plan.md). Native invocation and a Codex run remain pending.

### Prompt for the Claude Code reviewer

```text
Independently review the Job Search grade-gate follow-up in this SkillDock
working tree. Read AGENTS.md, this pilot record, and the current SKILL.md and
ranking and verification references. Compare the code and evidence with the
previous Claude pilot. Verify the new source and original five-case hashes.

Run the original five cases twice each in fresh Opus 5.5 subagents under the
same source-guided conditions, plus the ranked-table, compensation and personal
eligibility regressions once each. Each runner should see only a copy of the
candidate SKILL.md and the case's context and input. Score after each run using
the original expectations, the additional criteria and the follow-up eligibility
rule. Inspect the traces. If Opus 5.5 is unavailable, identify the model used.

Check that comparable materially lower pay is B, a clear core stack change is
C, employer location support leaves personal eligibility pending, a known hard
conflict is excluded, and unknown pay alone does not block A. Check numbering,
coverage counts, application evidence, and default side-work pay reporting.

Return findings by severity with file and line, expected and observed behavior,
and a minimal fix. Include the per-case results and give a pass or revise verdict
for this pilot. Distinguish source-guided model results from native invocation.
Use synthetic fixtures only. Keep raw replies and traces outside the repo. Leave
the working tree and real installs untouched. Make no live searches or external writes.
```
