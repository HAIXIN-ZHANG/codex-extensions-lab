# SkillDock 专业化升级方案

- 日期：2026-12-06。作者：Claude（Opus 5.5）。供讨论，不是执行授权。
- 方向（你已决定）：SkillDock 是你的个人工具，不拆仓库、不对外产品化。目标是把现有提示词和工具升级到专业水准。
- 这份方案取代 `SkillDock-Claude-Review.md` 里的 T21–T23。评审报告其余部分仍然有效，作为问题来源。
- 本轮没有修改任何源码，也没有提交。

## 1. 「专业」具体指什么

不靠感觉判断，用五条可以检查的标准：

| 标准 | 含义 | 怎么检查 |
| --- | --- | --- |
| 可预测 | 同一类请求总是进入同一个模式，输出格式固定 | 每个模式有触发条件和输出模板 |
| 可验证 | 每条重要规则都有用例；改动前后能对比 | 用例可以真正运行，有测试数据 |
| 好维护 | 一个事实只写在一处；单个文件读得完 | 体积上限、段落长度上限、静态检查 |
| 不混个人 | 公开技能是通用规则；你的偏好在私有档案 | 公开技能里没有你的方向、地域、薪资 |
| 首次就顺 | Claude Code 和 Codex 里的调用、安装、更新都没有坑 | 新环境从零装一次 |

## 2. 诊断：为什么现在读起来像笔记

### 2.1 根因：按事故打补丁

每次技能出错，修复方式都是往对应段落追加一句规则，再加一条评测用例。三周下来：

- Job Search 有 16 行超过 500 字符，English 有 17 行。单个段落塞了 8–10 条规则，优先级不清楚。
- 正文里留着历史痕迹，例如 `skills/skilldock-job-search/SKILL.md:43`：「these workflow defaults supersede older profile instructions about 30-day expansion, mandatory inbox-first checks…」。新读者看不懂「旧规则」是什么。
- 353 条期望里有 94 条是「不要……」形式。禁令越多，模型越难判断哪条最重要。

**结论：** 继续在原文上修修补补，只会越来越长。正确做法是**把现有规则当作需求清单，按新结构重写，再用评测保证没有丢东西**。这就是软件里的「重构 + 回归测试」。

### 2.2 样板重复

| 重复的句子 | 出现在几个技能里 |
| --- | --- |
| Help 段落（“When the user explicitly asks for help…”） | 13 |
| 数据根目录解析（“`SKILLDOCK_HOME` when set; otherwise legacy…”） | 9 |
| 数字菜单规则（“Resolve a numeric answer only against…”） | 4 |
| “A number alone cannot authorize…” | 4 |
| Hub 读取/保存/同步四步流程 | 2（Learning、English，几乎逐字） |
| `references/hub-git.md` | 4 份完全相同，而且 Learning 和 English 里的那份用的是 Career 的示例路径 |

改一处要改十几处，漏改一处就产生不一致。

### 2.3 结构缺失

现在多数技能是「主题段落」结构（「Search broadly…」「Rank and present」），不是「模式」结构。缺这几样：

- **模式表**：什么请求进哪个模式、读什么、写什么、输出什么。
- **输出模板**：Job 的「Chat brief」用了一整段文字描述格式，没有一个模板或示例。
- **个人设置清单**：技能会读私有档案，但除了 `product-workflow-profile.md`，Job、Property、English、Writing 都没有公开的字段模板。你的个人设置因此只能写进技能正文里。

### 2.4 评测跑不了

`evals/cases.json` 有 150 条用例，但很多引用了不存在的数据。例如：

- `job-first-post-boundary` 的输入只有「把这批职位按默认快速搜索规则列出来。」，期望却是「Retains A at day 14 and excludes B despite the refresh」。A、B 的数据不在用例里。
- `job-quick-scan-longlist` 期望里提到 “two Alpha IDs” 和 “Delta”，同样没有数据。

**结论：** 在补测试数据之前，「改写后有没有变好」无法衡量。这是整个升级的前置条件。

### 2.5 其他已知问题（来自评审，仍需修）

- Help 和示例全用 Codex 的 `$skill` 语法，Claude Code 里应该是 `/skill`。
- 安装器不带 `--target` 时默认写 `~/.codex/skills`。
- 「安装全部」包含 `skilldock-update`，与插件冲突。
- 更新提示会推荐你没装的技能。
- 没有 TypeScript 类型检查；部分脚本是压缩的一行写法；English CLI 没有 `--help`。
- `hub-sync.ts` 拒绝中文文件名；重复导入无变化时修订号仍然增加。

## 3. 目标结构

### 3.1 每个技能统一骨架

```markdown
---
name: skilldock-<purpose>
description: <什么时候用；不超过 300 字符>
---

# <Name>

<一段话：解决什么问题，不做什么>

## Always
<不超过 10 条，任何模式都必须遵守的规则：隐私、同意、不对外操作、不编造>

## Modes
| Mode | Use when | Reads | Writes | Returns |
| --- | --- | --- | --- | --- |
| Menu | 空调用或问选项 | nothing | nothing | 短菜单 |
| ... | ... | ... | ... | ... |

### <Mode name>
- Inputs: <必需 / 可选>
- Steps: <不超过 7 步>
- Output: <模板，见下>
- Stop: <什么时候停下等用户>

## Settings
<从私有档案读取哪些字段；没有时的默认值>

## References
<哪些长流程放在 references/，什么时候读取>
```

规则：
- `SKILL.md` 目标不超过 8 KB。单段不超过约 400 字符。
- **铁律内联**，长流程外置。模型可能不读引用文件，所以「绝不提交申请」这类规则必须留在 `SKILL.md`。
- 不写历史（「取代旧规则……」）。历史放在 git 和 `docs/validation.md`。
- 每个模式至少一个输出示例。

### 3.2 共享片段

- 新建 `runtime/fragments/`，放 Help 行为、菜单与数字选择规则、数据根目录解析和 Hub 协议。
- 已有的 `sync-runtime.ts` 机制会把 `hub-sync.ts` 复制进技能。同样的办法可以把片段复制进各技能的 `references/`，安装后仍然自包含。
- `SKILL.md` 里只写一行指向，并保留最关键的一两句。
- `hub-git.md` 改成通用示例路径，不再用 Career 的路径。

### 3.3 个人设置外置

为每个有个人偏好的技能提供公开的字段模板（`docs/examples/*-profile.md`），你的真实值放在私有目录。**私有文件名保持不变**（`job-opportunity-search.md` 等是兼容标识符，`AGENTS.md` 要求不改）。

Job Search 档案字段示例：

```markdown
directions:            # 例：[Full Stack Product, Applied AI]
purposes:              # replacement / side-income / both
geographies:           # 地点 + 工作模式 + 是否可搬迁
office_days_max:       # 每周最多到岗天数
compensation:          # min, currency, basis；只在本地使用
exclusions:            # 硬性排除
overseas_contracting:  # 是否接受、可接受的签约方式
role_definitions:      # 可选：你对 AI Engineer / FDE 的判定标准
```

这样公开技能只写「按档案里的每个方向分别搜索和报告」，你的「Full Stack Product + Applied AI」只出现在私有档案里。

### 3.4 评测体系

1. **补测试数据。** 每条用例加 `fixtures`（合成的职位、房源、笔记、交接文件），或者放在 `evals/fixtures/<case-id>/`。
2. **期望分三类：** `boundary`（不能做的事）、`behaviour`（进了哪个模式、读写了什么）、`quality`（输出是否满足模板和要点）。现在几乎只有前两类。
3. **对比流程：** 同一组用例，旧提示词跑一次，新提示词跑一次，必要时加无技能基线。每组至少跑两次，看稳定性。
4. **运行方式（需要你决定，见第 7 节）：**
   - 手动：在 Claude Code 里逐条贴入，人工记录。
   - 半自动：用 `claude -p` 和 `codex exec` 批量跑，会消耗你的订阅额度。
5. **结果存放：** 原始输出放私有目录；公开仓库只放脱敏的结果表。

## 4. 各技能改法

### 4.1 Job Search（试点）

现状：18 KB，12 个主题段落，个人方向写在正文，输出格式靠文字描述。

新结构（估计 `SKILL.md` 约 7 KB）：

| 部分 | 内容 |
| --- | --- |
| Always | 不提交申请、不联系招聘方；私人薪资只在本地使用；不编造日期、薪资和工作时间；14 天窗口含第 14 天且不放宽；按招聘编号去重；申请入口未验证不能评 A |
| Modes | Menu · Compare supplied · Quick scan · Deep check · Applications / history · Mail review（需明确授权） · Career Hub sync |
| Quick scan | 7 步：定范围与截止日 → 按方向和地域分组搜索 → 补薄弱分组 → 核对首发日期 → 去重 → 核对入口 → 排名输出 |
| 输出模板 | Chat brief（结论 + 计数行 + 3–5 个决定，每个含雇主、薪资、工作模式、一个取舍、下一步）；Full list 列定义；A/B/C 评级定义 |
| Settings | 第 3.3 节的字段 |
| References | `search-coverage.md`（来源、查询变体、AI/FDE 分类方法）、`verification.md`（日期、镜像、入口核实）、`career-hub.md` |

试点验收：
- 23 条 Job 用例补齐数据，改前改后各跑两次。
- 没有任何铁律被削弱：列一张「旧规则 → 新位置」对照表。
- 你亲自看 5 条输出，判断是否更好读、更好用。

### 4.2 其他技能

| 技能 | 现状 | 主要改法 | 目标大小 |
| --- | --- | --- | --- |
| English | 23 KB，17 行超长 | 拆成 Menu、Quick question、Lesson、Rehearsal、Feedback、Collect、Review、Save/Sync、Listen 九个模式；Hub 流程用共享片段；双语教学偏好进档案；课程设计规则移到 `references/curriculum.md` | ≤9 KB |
| Learning | 12 KB | 与 English 共用 Hub 片段；模式表已有，补输出模板 | ≤7 KB |
| Agent Handoff | 14 KB | 把「内联交接」设为默认快速路径；「读取项目 AGENTS/README」只在写入项目记录时才做；并发和历史规则移到引用文件 | ≤7 KB |
| Property Search | 6 KB | 补档案模板和输出模板；去掉具体区域示例 | ≤6 KB |
| Polish | 4.7 KB，结构干净 | 作为其他写作技能的范本；只修调用语法 | 不变 |
| Work Messages / PR Comms | 7–12 KB | 套骨架；示例已在 `references/`；统一写作档案字段 | ≤7 KB |
| Prompt Rewrite | 5 KB，改编自上游 | 只做骨架对齐，保留上游署名 | 不变 |
| Product Discovery / UX Brief / Tech Design | 6–9 KB | 套骨架；统一三者之间的交接格式 | ≤7 KB |
| Help | 4 KB | 由 `catalog.ts` 生成，按宿主显示 `$` 或 `/` | 自动生成 |
| Update | 8 KB | 通知默认只提示已安装技能；doctor 区分信息和需注意 | ≤6 KB |

预计全部 `SKILL.md` 从约 137 KB 降到约 90 KB，内容不减少，只是分层。

## 5. 工程侧改动

按优先级：

1. **宿主调用语法**：Help、示例和 `agents/openai.yaml` 按宿主生成。
2. **安装器**：不带 `--target` 时报错并提示；「全部」在插件已提供时排除 `skilldock-update`；`--managed-only` 报错说明具体原因。
3. **静态检查**：新增骨架、体积、段落长度、禁用历史措辞和共享片段一致性的检查，并入 `scripts/check.ts`。
4. **评测工具**：`prepare-evals.ts` 支持 fixtures 和三类期望；新增 `record` 子命令记录结果。
5. **类型检查**：开发期加 `tsc --noEmit`，运行时仍然零依赖。
6. **小修复**：English CLI 加 `--help` 和字段级报错；无变化导入不加修订号；`hub-sync.ts` 支持中文路径；doctor 标明离线状态。
7. **代码风格**：把 `cli.ts`、`install-skills.ts`、`prepare-evals.ts` 改成 `store.ts` 的写法，行为不变。

## 6. 分阶段执行

| 阶段 | 内容 | 产出 | 预计 |
| --- | --- | --- | --- |
| 0. 地基 | 第 5 节 1–3；写 `docs/prompt-style.md`；建共享片段机制 | 0.7.0 | 2–3 天 |
| 1. 试点 | Job Search 补数据、基线、重写、对比 | 0.7.x | 约 1 周 |
| **检查点** | 你看对比结果，决定方法是否有效、要不要调整骨架 | — | — |
| 2. 学习类 | English、Learning（共用 Hub）、Handoff | 0.8.0 | 1–2 周 |
| 3. 其余 | Property、写作四件套、产品三件套、Help、Update | 0.9.0 | 1–2 周 |
| 4. 工程收尾 | 第 5 节 4–7 | 0.9.x | 3–5 天 |

每个阶段结束都走现有的发布流程（改版本号 → 生成清单 → 检查 → 你授权后提交推送），你的已装副本通过更新器拿到新版本。

预计时间按「Codex 执行、你每阶段花 30–60 分钟审阅」估算，只是参考。

## 7. 需要你决定的事

1. **评测怎么跑？** 手动（慢，不额外消耗），还是用 `claude -p` / `codex exec` 半自动（快，消耗订阅额度）？我建议试点阶段手动跑 5 条，确认用例本身合理后再考虑半自动。
2. **试点选哪个？** 我推荐 Job Search，因为问题最典型、用例最多（23 条）。如果你每天用得最多的是 English，也可以先改 English。
3. **公开仓库里的个人内容。** 仓库是公开的。把求职方向、地域等移进私有档案后，公开技能会变得通用，但你在新电脑上需要单独带上档案。能接受吗？
4. **技能正文语言。** 建议正文英文（模型遵循更稳定，仓库约定也是英文优先），触发词和菜单保留中英双语。你同意吗？
5. **谁来执行？** 我可以在这里先做阶段 0 的风格指南和 Job Search 的新结构草稿，供你审阅；也可以把任务交给 Codex。

## 8. 风险与对策

| 风险 | 对策 |
| --- | --- |
| 重写时丢掉过去纠正过的边界情况 | 先列「旧规则 → 新位置」对照表；用例作为回归测试 |
| 模型输出波动，单次结果不可信 | 每条至少跑两次；只看明显的改善或退化 |
| 模型不读引用文件 | 铁律始终内联；引用只放流程细节 |
| 共享片段机制增加构建复杂度 | 复用现有 `sync-runtime.ts`，不引入新工具 |
| 改名破坏兼容 | 技能名和私有档案文件名都不改 |
| 改动面太大，半途而废 | 试点后设检查点；每阶段都能单独发布 |

## 9. 不做的事

- 不拆仓库，不移出任何技能。
- 不新增技能、服务、MCP 或云同步。
- 不迁移私有数据目录。
- 不为了验证去真实搜索职位、房源，或联系第三方。
