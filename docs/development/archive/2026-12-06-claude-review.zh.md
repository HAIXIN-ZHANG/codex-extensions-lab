# SkillDock 独立评审（Claude Code）

本文保留评审时的 Linux 和 macOS CI 记录。当前配置见[验证文档](../../validation.md#current-ci-and-local-handoff)。

- 评审对象：`HAIXIN-ZHANG/codex-extensions-lab`，`main` @ `89614ec`（0.6.1），与 `origin/main` 一致，工作区干净。
- 评审日期：2026-12-06。评审者：Claude（Sonnet 5.5），在 Claude Code 桌面版中完成。
- 语言：正文为中文，便于阅读；末尾「Codex 执行任务清单」为英文，便于直接交给 Codex（符合仓库 English-first 约定）。
- 本轮只改了 Claude Code 的安装状态（结果：无需改动）。没有修改项目源码、没有提交、没有部署。所有实验文件都在临时目录，未访问 `.private/`、私有 Hub 仓库或真实个人档案。

## 0. 必须先说明的限制

1. **你提到的「附件第六章 SkillDock 专项评审」我没有收到。** 本次对话里没有任何附件。以下评审完全基于仓库、实际运行和公开 GitHub 元数据。如果附件里有特定评审标准，请贴出来，我再补一轮对照。
2. 证据分三类，正文用标记区分：
   - **［运行］** 我在本机实际执行并观察到结果。
   - **［阅读］** 只读了代码或文档得出的判断。
   - **［未验证］** 无法在本会话验证（真实 hook 送达、第二台设备、模型行为质量等）。
3. 「体验技能」时，我是在 Claude Code 里用 Skill 工具加载技能，然后按其指令回答模拟输入。这能检验**提示词是否清晰、边界是否被遵守**，但不是独立的模型行为评测，也没有无技能基线对照。同一个模型既写评审又执行技能，存在自我印证风险。
4. 我没有逐字读完所有 SKILL.md、`evals/cases.json`、English 技能全文和 `perth-property-intelligence` 的内部逻辑。结论里涉及这些部分的地方已标注为抽样。
5. 对 Codex/Claude 原生能力演进的判断是我的推断，没有核对厂商路线图。

## 1. 总体结论

**工程质量明显高于同类个人技能仓库，但产品定位不清、证据不足，对 Claude Code 用户还是二等公民。**

| 维度 | 判断 |
| --- | --- |
| 工程纪律 | 强。原子写入、乱序写入拒绝、修订号冲突、锁恢复、固定 commit 的发布清单、零运行时依赖、CI 双平台、73 个测试全过。 |
| 产品定位 | 弱。14 个技能 + 132 个第三方技能目录 + 3 个 Hub + 音频 + 地产数据库，服务四类不同用户，没有一个明确的主场景。 |
| 价值证据 | 弱。150 条行为用例全部 `not-run`；没有「有技能 vs 无技能」对照；GitHub 0 star、0 fork、0 release。 |
| 跨设备可靠性 | 本地数据层可靠；跨设备同步靠提示词编排，机械保证只覆盖漂移检测，从未在第二台真实设备上验证。 |
| Claude Code 体验 | 能用，但示例是 Codex 语法，裸命令装进 `~/.codex`，14 个技能里只有 2 个（English、Update）能走原生市场。 |
| 与原生能力重叠 | 更新器、安装器、Help、Handoff 的大部分都在与原生能力重叠，是最该瘦身的地方。 |

**我的核心判断（可以反驳）：** SkillDock 现在是「一个人的个人工具箱，被包装成了通用技能库」。它真正独特、值得继续投入的只有一件事：**可验证的私有数据连续性**（修订号、冲突拒绝、Hub 漂移检测、显式同意）。其余大部分是提示词模板，原生 agent 加普通提问就能达到相近效果。建议在两个方向里明确选一个，不要继续横向扩张：

- **方向 A：个人工具箱。** 承认它主要服务你自己，公开面缩到最小，停止「发布列车」节奏，把精力放在你真正每天用的 3–4 个技能上。
- **方向 B：连续性套件（推荐）。** 公开定位为「让 Codex 和 Claude Code 共享私有、可验证、可恢复的工作状态」。保留 Handoff、Hub 验证、Learning/English 归档作为核心，Job/Property/写作类降为「示例应用」或移出。

## 2. 阶段一：安装与更新结果

| 步骤 | 结果 | 证据 |
| --- | --- | --- |
| 阅读文档 | 已读 `AGENTS.md`、README、`docs/development/current.md`、`docs/cross-agent.md`。 | ［阅读］ |
| Git 状态 | 分支 `main`，工作区干净，`HEAD == origin/main == 89614ec`。无需拉取，没有需要保护的修改。 | ［运行］`git status`、`git fetch` |
| 已装版本 | 13 个独立技能在 `~/.claude/skills`；`skilldock-updates@codex-extensions-lab` 插件 0.6.1，`gitCommitSha` 为 `89614ec`。 | ［运行］读取 `installed_plugins.json` |
| dry-run | 逐个对 13 个技能执行 `--target claude --update --managed-only --dry-run`，全部 `unchanged`。 | ［运行］ |
| 安装/更新 | **未执行。没有需要更新的内容**，避免重复安装。备份、回执、个人配置均未触碰。 | ［运行］ |
| doctor | `npm run doctor`：4 个仓库 `matching`；Claude 13/14 匹配，`skilldock-update` 为 `plugin-unverified`（它由插件提供，属预期）。`scripts/doctor.ts` 重复检测无重复。`updates.ts doctor --host claude`：缓存发布 0.6.1，上次 hook 记录 `ok`。 | ［运行］ |
| 重启 | **不需要重启。** 没有任何文件变化。 | — |
| Codex | 全程没有写入 `~/.codex`。`skilldock-help` 的无 `--target` dry-run 显示会写 `~/.codex/skills`，我只预览没有执行。 | ［运行］ |

**阶段一发现的体验问题：**

1. 不带名称的 `install-skills.ts --target claude --update --managed-only` 会报 `Refusing unmanaged, locally changed or older-version update: skilldock-update`。原因是「全部技能」默认包含 `skilldock-update`，但你是用插件提供它的。这个报错对新用户没有指向性。
2. 在我这台机器上，我最初把 13 个名字放进 zsh 变量展开，得到 `Unknown skill name`。这是 zsh 不分词导致的，不是仓库缺陷，但报错没有说明是哪个名字未知。
3. `doctor` 的 `matching` 默认比较本地远程跟踪引用，不是实时远程（`scripts/health.ts:29`，`comparison: local-remote-tracking-ref`）。`fetch` 之后才准确，输出里没有显眼提示。

## 3. 阶段二：实际体验记录

### 3.1 逐项体验

| 功能 | 做法 | 观察 | 类型 |
| --- | --- | --- | --- |
| Help / 首次使用 | 以新用户身份调用 `skilldock-help` | 目录清晰、示例可复制。但**所有示例用 `$skilldock-…`（Codex 语法）**；Claude Code 里是 `/skilldock-…`。`skilldock-update` 在 Claude 里的真实名称带插件命名空间。 | ［运行］ |
| Learning Copilot | 读技能全文；对 Hub 辅助脚本做模拟实验 | 菜单与动作选择的设计清楚。同步与恢复规则严谨，但全部是提示词规则。没有调用真实 Hub。 | ［阅读］+［运行］ |
| English | 隔离目录下对归档存储做 保存 / 过期写入 / 导出 / 导入 / 冲突 / 语音 | 见 3.2。本机 `say` 实际合成了 WAV，写在临时目录。 | ［运行］ |
| Job Search | 提供两条模拟岗位（A：TypeScript + 每周 2 天到岗；B：Python + 全远程） | 正确地只用提供的信息比较，没有搜索、没有读档案、没有读邮件，并指出了决定性的缺口。技能全文约 18 KB。 | ［运行］ |
| Property Search | 提供两条虚构房源 | 正确地只做对比并列出需核实事项（B 的土地面积缺失等），没有替缺失数据估值。 | ［运行］ |
| Agent Handoff | 用三行笔记生成内联交接 | 正确地内联输出且没有写文件；指出分支、提交、未提交改动缺失。**但技能第一步要求读取项目的 AGENTS/README**，在本仓库运行会把无关项目的指令读进来，我跳过了。 | ［运行］ |
| Update / 版本检测 | 用临时 `SKILLDOCK_HOME` 和空目标目录运行真实检查与模拟 hook | 访问了 GitHub API 和固定 commit 的 manifest，返回 `ok`、0.6.1；模拟 hook 输出了合法的 `hookSpecificOutput.additionalContext`；同一 session 的第二次调用无输出；缺少 session id 无输出。 | ［运行］ |
| Hub 跨设备接续 | 在模拟 Git 仓库上跑 `hub-sync.ts` 的 capture / compare / verify | 见 3.3。 | ［运行］ |
| 全新用户安装 | 临时 `CLAUDE_CONFIG_DIR`，装 `skilldock-help` | 一条命令成功；回执写在 `skills.skilldock-state`（在发现目录之外）；再次运行为 `unchanged`，幂等。 | ［运行］ |

### 3.2 English 归档实验（模拟两台设备）

- 过期写入：用旧修订号保存，被拒绝：`Revision conflict: reread status before updating`。**好。**
- A 设备保存、编辑、导出；B 设备导入到空目录成功；B 再编辑同一课程后重新导入 A：`Import conflict for standup-update; choose which version to retain or give the incoming lesson a new id`。**不静默合并，符合设计。** 但「给导入课程新 id」没有命令支持，只能手改 JSON。
- 把同一份导出重复导入空目录两次：第二次**文档没变，全局修订号却从 1 升到 2**（`store.ts:118` `state.revision++` 无条件执行）。幂等导入应是空操作。
- 目录权限 `0700`、文件 `0600`，`state.previous.json` 保留上一版。**好。**
- 注意：最初我用错了输入格式，得到 `Invalid document id`，说明 CLI 的输入契约只能靠读源码得知，没有 `--help`。

### 3.3 Hub 辅助脚本实验

| 场景 | 结果 |
| --- | --- |
| capture 三个路径（含一个尚不存在的） | 成功，缺失文件记为 `null`。 |
| compare（未变） | `unchanged`，退出码 0。 |
| 远端改了 `index.md` 后 compare | `changed: ["index.md"]`，退出码 2。**这是核心价值，工作正常。** |
| 传入错误的仓库 ID | 拒绝：`Baseline does not belong to this repository`。 |
| 对已有基线文件再次 capture | 拒绝 `EEXIST`（`wx` 标志，保护历史）。 |
| 用本地草稿内容 verify 与远端不一致 | 拒绝：`Published files do not match the selected draft`。 |
| **中文文件名 `笔记.md`** | **拒绝**：`Expected unique, repository-relative file paths`（`runtime/hub-sync.ts:28` 只允许 ASCII）。 |
| 传分支名 `main` 而非 40 位 SHA | 拒绝。 |
| 非 GitHub 的 origin | 拒绝。 |

**机械保证的边界**：这个脚本只证明「这个 checkout 的 origin 名字与基线一致、指定文件的字节与基线一致」。仓库 ID 由调用者提供，脚本不会向 GitHub 核实该 ID 是否真属于这个仓库，也不检查仓库是否私有（`runtime/hub-sync.ts:45` 只校验 ID 是数字）。「验证私有可见性」完全依赖模型按提示词去做。

## 4. 阶段三：四个角色的独立审查

### 4.1 产品负责人

**事实：** 0 star、0 fork、0 release、无 topics、无主页；仓库描述仍写 “An open-source collection of reusable Codex skills and plugins.”，与 SkillDock/Claude Code 定位不符。创建于 2026-11-15，3 周内 40 次提交，其中 12-05 一天 14 次；发布了 0.2 到 0.6.1 六个版本线。

**判断：**

1. **用户是谁？** 文档同时面向学习者、求职者、购房者、PM、开发者、Codex/Claude 用户。每个群体需要的东西不同，没有一个人能用上超过三四个技能。README「Twelve task skills」读起来像功能清单，不是价值主张。
2. **个人需求被写进了「通用」技能。** Job Search 技能里有「Full Stack Product 与 Applied AI 双方向、FDE、海外 B2B 合同」（`skills/skilldock-job-search/SKILL.md`），Property Search 示例是具体区域，`learning-records/plans/` 下有公开的个人学习计划，`docs/roadmap.md` 链接作者的其他项目（AreaScope、DraftWise AI 已退役）。这些不是泄密（AGENTS.md 明确允许公开英语学习记录），但它们让仓库看起来像私人笔记，而不是产品。
3. **「路线图」大量是未来假设。** Anki 导出、FSRS、远程 MCP/API、多设备云架构，都没有用户需求证据。这是下一步最容易膨胀的地方。
4. **缺少「第一个 5 分钟」叙事。** 新人需要克隆仓库、装 Node 24、知道 `--target`、再去聊天里输入 Codex 语法的提示。没有一个「30 秒看懂价值」的演示。

### 4.2 AI Agent 架构师

**做对的：**

- 技能作为分发单元合理；描述总量仅约 3.7 KB，常驻上下文开销小。
- 「Hub = 私有 Git 仓库 + 固定 commit 读取 + 本地草稿 + 显式同步」是一个有道理的低运维方案，不需要自建服务。
- 同意优先、读与写分离、拒绝用时间戳解决冲突，这些原则正确。
- 更新器只检查不安装，且读取固定 commit 的清单（`engine.ts:56-59`：先解析 `main` 到 SHA，再读该 SHA 下的 manifest），避免了检查期间分支移动。

**有问题的：**

1. **行为合同在提示词里，而不是在代码里。** 每个技能 4–23 KB 的散文规则：Learning 的保存/同步流程、Handoff 的「合作式写入规则，不是事务」（技能自己承认）、Job 的 14 天窗口与去重规则。只要换一个模型或模型更新，这些规则的遵守度就会变，而 150 条用例一条都没跑过。
2. **三个 Hub 重复同一模式。** Learning、Career、Property 各有一份 reference 文档，`hub-sync.ts` 在 4 个技能里逐字拷贝（4 份 md5 相同），`paths.ts` 2 份。生成脚本保证一致，但抽象本该是「一个 Hub 协议 + 一个验证器」。
3. **自建的发布/更新体系与原生市场并行。** 市场清单 `.claude-plugin/marketplace.json` 只发布 `skilldock-english` 和 `skilldock-updates` 两个插件，其余 12 个技能没有原生分发路径，所以才需要自定义安装器、回执、清单哈希、SessionStart hook 和锁。`plugins/skilldock-updates` 约 1000 行代码加 342 行测试，主要是在复刻插件市场本该提供的更新能力。
4. **SessionStart hook 为 `async: true`**（`hooks/claude.json`）。异步 hook 的输出能否在 Claude Code 里及时进入上下文，我**没有在真实会话里验证**，`validation.md` 自己也这么说。若不能可靠送达，整个 hook 就是「写了回执但用户看不到」。
5. **对只装子集的用户会被打扰。** 模拟 hook 对空目录输出 `available to add: skilldock-polish (+12 more)`（`adapters.ts:8`）。故意只装 3 个技能的用户，每个新版本都会被提示一次其余技能。

### 4.3 开源项目维护者

- **有：** MIT 许可、CONTRIBUTING、SECURITY、第三方署名文件、固定到 SHA 的 GitHub Actions、Linux + macOS 矩阵、测试全过。**这点比大多数个人项目好。**
- **缺：** 0 个 release / tag；没有「安装一个版本」的方法，只能跟 `main`。没有 issue 模板、没有截图/演示、没有 topics、仓库描述过期、仓库名 `codex-extensions-lab` 与品牌 SkillDock 不一致（README 自己也要解释）。
- **文档体量：** `docs/` 约 179 KB，比全部 SKILL.md（约 137 KB）还大。多份评审、PRD、路线图、验证历史并存，外部贡献者很难知道哪份是现行规范。`docs/development/current.md` 是简短的好例子，其余需要归档或合并。
- **社区风险：** 公开记录里提到的是「作者」「Jar & Prince Explore the World」，没有任何协作者治理说明。对外部人来说，「贡献一个技能」的路径不清晰（要同时改 `catalog.ts`、清单、evals、README、roadmap、validation）。

### 4.4 资深软件工程师

**强项：**

- `store.ts`：严格校验、符号链接拒绝、`0600/0700` 权限、临时文件 + `rename` 原子写、独占锁目录、修订号比较、上一版备份。**可读性好，值得当作范例。**
- `hub-sync.ts`：路径白名单、`wx` 写基线、拒绝分支名、拒绝非 GitHub origin。
- 测试覆盖了锁恢复、时钟回拨、并发 hook 单次抓取。

**问题：**

1. **没有静态类型检查。** 约 3600 行 TypeScript 靠 Node 的类型剥离运行，没有 `tsc`。AGENTS.md 和路线图自己也承认。Hub、更新引擎这类数据完整性代码，应该最先拥有类型检查。
2. **代码风格不一致。** `store.ts`、`engine.ts` 清晰；`cli.ts`、`prepare-evals.ts`、`install-skills.ts` 大量压缩一行写法（`if(!x)throw…`、一行内多语句），可维护性明显更低。
3. **CLI 没有帮助与输入契约。** English 的 `learning.ts` 输入是 stdin JSON，字段只能读 `store.ts` 得知；错误信息 `Invalid document id` 不指出是哪一个字段。
4. **幂等性缺口：** 重复导入无变化时仍递增全局修订号（3.2）。
5. **ASCII 路径限制**（3.3）与用户双语场景冲突：Hub 里不能追踪中文文件名。
6. **三处「默认」令人意外：**
   - 不带 `--target` 的安装命令默认写 `~/.codex/skills`（`scripts/install-skills.ts` + `targets.ts`）。Claude 用户少写一个参数就改到了 Codex。
   - 「全部技能」包含 `skilldock-update`，与插件互斥。
   - `doctor` 的 `attention` 把预期状态 `plugin-unverified` 列为需要注意。
7. **生成物与手写物同在源码树**：`hub-sync.ts` ×4、`paths.ts` ×2。`check.ts` 会验证一致，所以不是风险，但是贡献者体验上的噪音。

## 5. 对你九个问题的直接回答

**1. 当前定位和方向是否正确？** 方向「私有、可验证、同意优先的 agent 工作流」正确；定位「十几个技能的通用库」不正确。见第 1 节，建议选方向 B。

**2. 是否过度设计、功能膨胀？** 是，但**不均匀**。
- 过度设计：自建更新体系（回执、哈希清单、SessionStart hook、锁、`plugin-review` 状态）；三套 Hub 文档；132 个第三方技能目录（`integrations/`，不属于 SkillDock 自己的价值）；路线图里的 Anki/FSRS/MCP/云。
- 设计恰当：English 归档的数据模型与冲突策略、Hub 漂移检测器。
- 不足：行为证据、类型检查、Claude 首次使用体验。

**3. Codex/Claude Code 原生能力会替代哪些功能？**（推断，未核对厂商路线图）

| 功能 | 被替代的风险 | 理由 |
| --- | --- | --- |
| 更新器 + 安装器 + hook | **高** | 原生插件市场已有安装与更新；两个宿主都在往这个方向走。你只需把全部技能做成一个或少数几个插件。 |
| Help | **高** | 宿主有技能列表；Help 目录与 README 表重复。 |
| Polish / Work Messages / PR Comms / Prompt Rewrite | **中高** | 本质是写作提示词；普通对话加几句偏好就能达到。其中 `check` 脚本（链接格式、PR 摘要校验）是少数有机械价值的部分。 |
| Product Discovery / UX Brief / Tech Design | **中高** | 与 `integrations/` 里的 PM 技能重叠，更像提示词模板。 |
| Agent Handoff | **中** | 会话恢复、压缩、项目记忆（CLAUDE.md/AGENTS.md）覆盖了一部分；**跨 agent** 的检查点格式仍有价值。 |
| Job / Property Search | **中** | 搜索与研究能力来自宿主的浏览/深度研究；你的增量是去重、验证规则、追踪器快照。 |
| English 归档（修订号 + 音频 + 导入导出） | **低** | 本地数据模型是原生没有的。 |
| Hub 漂移检测与草稿同步 | **低** | 同上；需要更强的机械验证。 |

**4. Skills、Plugins、Hooks、Hub 的架构是否合理？**
- Skills：合理，是核心单元。
- Plugins：目前只有 2/14 在市场里，不一致；应统一。
- Hooks：当前仅 SessionStart 更新检查；价值低于成本，且送达未验证。
- Hub：概念合理，实现偏轻。应把「Hub 协议」抽成一个规范加一个验证器，并让机器检查「私有可见」「仓库 ID 属实」。

**5. 跨设备同步和私人数据管理是否可靠？**
- 本地：可靠［运行］。
- 跨设备：**未经证实。** `docs/validation.md` 自己写了「No physical second computer was used」。同步由模型按提示词执行，机械验证只覆盖「事后字节一致/漂移」。
- 私人数据：边界规则清晰（`AGENTS.md`、`.gitignore` 忽略 `.private/`）。我没有打开 `.private/`。注意 `doctor` 会读取并输出 3 个私有 Hub 本地仓库的分支和 commit ID，只是元数据，但输出若被贴到公开 issue 里会暴露私有仓库的存在与指纹。

**6. 用户体验和首次安装是否足够简单？** 对开发者勉强，对普通用户不够。
- 好：一条命令、幂等、有 `--dry-run`、回执在发现目录外。
- 差：需要克隆仓库和 Node 24；示例是 Codex 语法；默认装到 Codex；全量安装与插件冲突；没有一条原生 `/plugin marketplace add … && /plugin install …` 覆盖全部技能的路径。

**7. 哪些继续、简化、合并或删除？** 见第 7 节表格。

**8. 商业化或进一步开源的机会？** 见第 8 节。

**9. 如何提升 GitHub 与简历价值？** 见第 9 节。

## 6. 问题清单（P0 / P1 / P2）

**优先级定义：** P0 = 在公开推广或下一版本发布前必须处理，否则核心主张站不住；P1 = 下个版本处理；P2 = 之后再说。

### P0

| # | 问题 | 依据 | 建议 |
| --- | --- | --- | --- |
| P0-1 | **没有任何实证说明技能优于普通对话。** 150 条行为用例全部 `not-run`；验证记录只有作者自己的「source-guided」运行。 | `evals/README.md`；`scripts/prepare-evals.ts:21,25`（`status:'not-run'`）；`docs/validation.md`；本评审的 3.1 也属于同类自我检验 | 选 10–15 条最关键用例，在 Claude Code 和 Codex 各跑一次，必须包含**无技能基线**，保存原始输出与评分，公开结果（包括失败）。 |
| P0-2 | **跨设备「连续性」是核心承诺，但从未在第二台真实设备上验证，且机械保证很薄。** 同步靠提示词；`hub-sync.ts` 不核实仓库 ID 真伪、不核实私有可见性；中文路径被拒。 | `runtime/hub-sync.ts:28,45`；`docs/validation.md`（无第二台设备）；`skills/skilldock-agent-handoff/SKILL.md:79`（自述非事务） | 在真实第二台设备做一次端到端演练并记录；把「仓库 ID 与私有性」做成可脚本验证的步骤；放开路径白名单到 UTF-8 安全子集，或明确要求 ASCII 路径并在报错里说明。 |
| P0-3 | **Claude Code 首次使用路径有缺陷。** Help 全用 `$skill`；无 `--target` 写 `~/.codex`；全量安装与插件冲突；仓库描述仍是 “Codex skills”；没有 release。 | `skills/skilldock-help/SKILL.md:16-`；`scripts/targets.ts`、`scripts/install-skills.ts:17`；GitHub API；`prepare-evals.ts:21` 已区分 `/` 与 `$`，说明有能力却没用在 Help 上 | 统一用「按宿主显示调用语法」；让缺省 `--target` 报错并提示选择，或自动探测；全量安装默认排除 `skilldock-update` 并说明原因；更新 GitHub 描述/topics，打第一个 release。 |

### P1

| # | 问题 | 依据 | 建议 |
| --- | --- | --- | --- |
| P1-1 | 自建分发与更新体系与原生插件市场并行；2/14 技能在市场里。 | `.claude-plugin/marketplace.json`；`plugins/skilldock-updates/…`；`engine.ts` | 把全部技能做成 1–3 个插件；先评估原生更新是否够用；够用就把更新器降级为可选诊断。 |
| P1-2 | SessionStart hook 为异步，送达未验证；对子集安装者产生「available to add」打扰。 | `hooks/claude.json`；`adapters.ts:8`；3.1 | 先在真实会话验证；默认不提示未安装技能，仅提示已安装技能的更新。 |
| P1-3 | SKILL.md 过长且混合个人策略与通用规则（Job 18 KB、English 23 KB、Handoff 14 KB）。Help 的内容在三处重复（每个技能的 Help 段、`skilldock-help`、`docs/examples/prompts.md`）。 | 字节统计；各 SKILL.md | 把个人方向、地域、薪资等规则移出公开技能到私有 profile；SKILL.md 保留决策规则，长流程移到 `references/` 按需读取；Help 只保留一处事实来源，其余自动生成。 |
| P1-4 | 三套 Hub 重复；`hub-sync.ts` 四份拷贝。 | md5 相同 ×4；`references/*-hub.md` | 抽象为一份 Hub 协议规范 + 一个验证器；技能只引用。 |
| P1-5 | 没有类型检查；风格不一致；CLI 无 `--help`。 | `docs/roadmap.md`「Next」第 4 项；`cli.ts` 对比 `store.ts` | 加仅开发期的 `tsc --noEmit`（`devDependencies` 即可，不影响零运行时依赖）；统一格式；为 `learning.ts` 加 `--help` 与字段级错误。 |
| P1-6 | 导入幂等性缺口；冲突后没有「重命名导入」命令。 | `store.ts:118,193` | 无变化导入返回空操作；提供 `import --rename <old>=<new>`。 |
| P1-7 | 公开仓库混入个人叙事。 | `docs/roadmap.md:7-8`；`learning-records/plans/…` | 路线图只写与本仓库有关的决定；个人项目链接移到私有笔记；公开学习记录放到独立仓库或明确标注为「示例」。 |
| P1-8 | 「Options」类菜单、Help、README 三处示例需手动同步，易漂移。 | README、`prompts.md`、各 SKILL.md | 单一事实来源 + `check.ts` 校验。 |

### P2

| # | 问题 | 建议 |
| --- | --- | --- |
| P2-1 | 文档体量大于技能本体；多份历史评审并存。 | 把 `docs/reviews/` 与旧 PRD 归档到 `docs/archive/`，保持一份现行规范。 |
| P2-2 | 仓库名与品牌不一致。 | 评估改名为 `skilldock`（GitHub 会重定向旧 URL）；同步更新器里的常量。 |
| P2-3 | `doctor` 默认比较本地远程跟踪引用；`attention` 把预期状态列为注意项。 | 默认先 `fetch`（或显示「离线/可能过期」）；把 `plugin-unverified` 分类为信息而不是注意。 |
| P2-4 | 音频仅 macOS。 | 在 README 前段标注；暂不扩展。 |
| P2-5 | 贡献路径复杂。 | 提供「新增一个技能」的脚手架或检查清单。 |
| P2-6 | 第三方目录（132 个技能）与 SkillDock 主题无关。 | 移到独立仓库或标注为「个人推荐」。 |

## 7. 继续 / 简化 / 合并 / 删除

| 项目 | 建议 | 说明 |
| --- | --- | --- |
| Agent Handoff | **继续并强化** | 做成「跨 agent 检查点」的标准格式，配验证器与示例。 |
| Hub 验证 + Learning/English 归档 | **继续** | 这是护城河。加类型、加机械验证、做真实双设备演练。 |
| English | **继续，但拆分** | 技能提示词太大；数据层与「教学规则」分开。 |
| Learning | **继续并与 English 合并成「学习」入口** | 两者共用 Hub 与菜单，用户心智上是一件事。 |
| Update / 更新器 / hook | **简化** | 先看原生能否替代；至少把默认行为改成静默只提示已安装技能。 |
| Help | **合并** | 并入 README 与宿主技能列表，保留一个自动生成的目录。 |
| Polish + Work Messages + PR Comms + Prompt Rewrite | **合并为「写作」一个技能** | 四个技能共享检查器与偏好；分开只增加选择负担。保留机械校验脚本。 |
| Product Discovery + UX Brief + Tech Design | **合并或移出** | 与第三方 PM 技能重叠；若保留，合成「产品工作流」一个技能带三个阶段。 |
| Job Search / Property Search | **移出为示例应用或私有包** | 个人性强、依赖实时浏览，评估成本高。保留其「追踪器快照/去重」脚本作为 Hub 的示例负载。 |
| `perth-property-intelligence` | **移出** | 是独立工具，不属于技能库。 |
| `integrations/`（132 个第三方技能） | **移出** | 与 SkillDock 价值无关，维护成本高。 |
| 路线图中的 Anki / FSRS / MCP / 云 | **删除**，直到有用户请求 | 目前没有证据支持需求。 |

目标形态（供参考）：**5 个对外技能**——Continuity（Handoff + Hub）、Study（Learning + English）、Writing、Product Workflow、Update/Doctor（可选）。

## 8. 商业化与开源发展

**直白结论：近期商业化机会很小。**

- 技能是文本，可复制，没有网络效应；宿主平台自己在做分发；当前 0 用户，没有付费意愿证据。
- 不建议为了「商业化」去建托管服务。仓库目前的强项恰恰是零服务、零依赖、同意优先。

**更现实的机会：**

1. **作为开放规范 + 参考实现：** 「跨 agent 私有检查点与 Hub 协议」。如果能被 Codex 和 Claude Code 之外的宿主采用，价值在于规范本身。需要写一页 spec、两个独立实现者能照着做。
2. **作为专业信号：** 比起「产品」，更像「一个严肃的工程作品」。第 9 节展开。
3. **垂直人群：** 在澳洲工作的双语职场人的英语学习（English 技能已有工作场景素材）。可以作为一个独立的小产品验证，需要先找 5 个真实学习者做访谈和试用，再决定是否需要托管；**不要先建系统。**
4. **咨询/内容：** 把「如何给 agent 加私有状态且保持可验证」的经验写成文章或演讲，比卖技能更可行。

## 9. 提升 GitHub 与简历展示价值

**GitHub（一周内可做）：**

1. 仓库描述改成一句话价值主张，加 topics（`agent-skills`、`claude-code`、`codex`、`mcp`、`typescript`）。
2. README 顶部放 30–60 秒演示（GIF 或终端录屏）：安装 → 用 Hub 检测漂移 → 冲突被拒绝。
3. 打第一个带说明的 release（建议 `v0.7.0`），附 doctor 输出与验证命令。
4. 一页「证据」表：测试数、CI 矩阵、实测的 10–15 条行为用例通过率（含失败）、有无基线。
5. 一篇 `docs/design/continuity.md`：为什么拒绝时间戳合并、修订号如何工作、Hub 如何验证。这是最能展示功力的文档。
6. 把路线图里的个人项目链接移除，给第三方技能目录单独仓库。

**简历（只写能被代码证明的内容）：**

- 「设计并实现面向 Codex 与 Claude Code 的跨 agent 技能分发与更新体系：内容哈希发布清单、固定 commit 解析、回执与备份、锁恢复；零运行时依赖；Linux/macOS CI；73 个自动化测试。」
- 「设计带修订号与冲突拒绝的本地学习归档（原子写、导入导出、历史保留），并实现基于 Git 的私有 Hub 漂移检测器。」
- 不要写「用户数」「提升效率 X%」，目前没有数据。如果完成 P0-1 的评测，才能写「在 N 条用例上相对基线提升/持平」。
- 面试叙事：**你主动收窄范围、删除了什么、为什么**，比「做了多少功能」更有说服力。

## 10. 下一版本路线图

**0.7 — 证据与 Claude 首次使用（建议 2 周）**
- 完成 P0-1 评测（10–15 条，含基线）。
- 修复 P0-3（调用语法、`--target`、全量安装、描述/topics/release）。
- 在真实第二台设备跑一次 Hub 端到端，并记录（P0-2）。
- 修复导入幂等；`hub-sync` 的 UTF-8 路径策略；`doctor` 提示离线状态。
- 加 `tsc --noEmit`。

**0.8 — 合并与瘦身**
- 合并写作四技能；合并 Learning/English 入口；Help 自动生成。
- 抽出 Hub 协议规范与单一验证器；删除重复拷贝。
- 评估原生更新；决定是否保留 hook。
- 把 `integrations/`、`perth-property-intelligence`、Job/Property 移出或标注为示例。

**0.9 — 选定主场景**
- 根据 0.7 的评测与 5 个真实用户试用，选方向 A 或 B。
- 如选 B：发布 Continuity spec 初稿，邀请一位外部人按 spec 实现一个小适配器。

**1.0 — 只在满足以下条件时发布：** 有评测结果、有真实第二设备验证、有至少一名外部用户成功安装并完成一个流程。

---

# Codex 执行任务清单（English）

Scope rules for every task: follow `AGENTS.md`; do not touch private data, `.private/`, or installed profiles; do not commit, push, or deploy unless the owner explicitly asks; run `node scripts/check.ts`, `ruby scripts/check-yaml.rb`, `node --test tests/*.test.ts` and `git diff --check` after each task; report what was run and what was not.

## Direction decision (owner, 2026-12-06, revised): personal tooling, professional-grade upgrade

The owner first chose Option B, then revised it: this is personal tooling, so there is no repository split and no external productisation. Everything stays in this repository. The goal is professional quality of the existing prompts and tooling. This supersedes the earlier B-only scoping.

**Effect on the task list**
- Withdrawn: T15, T16, T17 (merge/move proposals), T19 (public presentation), T20 (spec and external adapter), and the external-user gate for 1.0.
- Reframed: T4 becomes an internal before/after prompt evaluation (same cases, old prompt versus new prompt, plus a no-skill baseline where useful). T12 is folded into the prompt upgrade below.
- Kept as is: T1, T2, T3 (the owner uses Claude Code), T6, T7, T8, T9, T10, T11, T13, T14. T5 stays but is optional until the owner has a second device to test on.

**Execution order**
1. T1, T2, T3 (Claude Code first-use fixes).
2. T21 (prompt style guide and static checks).
3. T22 (Job Search pilot rewrite, measured before and after).
4. T6 and T11 (Hub verifier and protocol).
5. T23 (roll out to the other skills in the order given there).
6. T7, T9, T10, T8, T13, T14.

**T21. Prompt style guide and static checks.**
- Files: new `docs/prompt-style.md`, `scripts/check.ts`, tests.
- Do: define one structure for task skills: (1) purpose and one-line trigger; (2) invariants, at most ten lines (privacy, consent, no external side effects); (3) modes, each with trigger, required inputs, steps and an output template; (4) one worked example per mode; (5) long procedures in `references/` loaded on demand; (6) personal settings only in the private profile template, never in the public skill. Forbid patch-history phrasing such as "these defaults supersede older instructions about X". Set a size budget (target 8 KB for `SKILL.md`) and a limit on paragraph length. Add static checks for required sections, size and the forbidden phrasing; allow a documented exception list.
- Done when: the checks run in `scripts/check.ts` and the current skills are listed with their gaps; no skill text is rewritten in this task.

**T22. Job Search pilot rewrite.**
- Files: `skills/skilldock-job-search/SKILL.md`, new `references/` files, the private profile template under `docs/examples/`, `evals/cases.json`.
- Do: (a) before editing, run five existing Job Search cases with the current prompt and save the outputs; (b) split the skill into modes: menu, supplied-only comparison, quick scan, deep check of selected roles, history review, Career Hub sync; (c) move career directions, geography, compensation preferences and the AI/FDE definitions to a private-profile template with named fields; (d) give the chat brief, the full list and the priority grades explicit output templates with one worked example each; (e) move the ranking, verification and de-duplication procedures into `references/`; (f) keep the safety invariants (no submitting, no external use of private pay, date and route verification) verbatim in meaning; (g) rerun the same five cases and compare.
- Done when: `SKILL.md` is at most 8 KB, no safety invariant is weakened (listed and diffed in the PR note), and the before/after outputs are saved with a short human assessment per case. Do not run live searches; use supplied fixtures.

**T23. Roll-out order.** English, Agent Handoff, Learning, Property Search, then Polish, Work Messages, PR Comms, Prompt Rewrite, Product Discovery, UX Brief, Tech Design. For each: before/after on three cases, the T21 checks, and no change to safety rules without the owner's approval. Prompt Rewrite keeps its upstream attribution.

## Batch 1 — release blockers (P0)

**T1. Host-aware invocation syntax in Help and examples.**
- Files: `skills/skilldock-help/SKILL.md`, `docs/examples/prompts.md`, `README.md`, each skill's `## Help` block, `scripts/check.ts`.
- Do: stop hard-coding `$skilldock-…`. Show `$name` for Codex and `/name` for Claude Code standalone, and the namespaced form for plugin skills (for example `/skilldock-updates:skilldock-update`). Reuse the host-aware logic already in `scripts/prepare-evals.ts:21`.
- Done when: a Claude Code user sees only valid invocations; a static check fails if a Help block uses only one syntax.

**T2. Make the install target explicit.**
- Files: `scripts/install-skills.ts`, `scripts/targets.ts`, `docs/setup.md`, tests.
- Do: with no `--target`, print an explanation and exit non-zero (or require `--target`), instead of silently writing `~/.codex/skills`. Keep the legacy behaviour only behind an explicit flag. Add a test using temporary homes.
- Done when: a bare `node scripts/install-skills.ts skilldock-help` writes nothing and tells the user which flag to add.

**T3. Exclude the standalone Update skill from "install everything" when the plugin owns it.**
- Files: `scripts/install-skills.ts`, `scripts/targets.ts`, `docs/updates.md`.
- Do: the no-names default must not include `skilldock-update` for a host whose receipt or plugin inventory shows the Updates plugin. Print one line explaining why. Make `--managed-only` errors name the skill's real reason (not installed vs locally changed vs older).
- Done when: `node scripts/install-skills.ts --target claude --update --managed-only --dry-run` succeeds on a machine with the plugin installed.

**T4. Real-client behavioural evidence.**
- Files: `evals/`, `docs/validation.md`, new `evals/results/` (sanitised).
- Do: choose 10–15 cases from `evals/cases.json` covering menu behaviour, supplied-only comparison, handoff boundaries, Hub conflict handling and update consent. Use `scripts/prepare-evals.ts`. Run each on Claude Code and Codex with the skill and with no skill. Save unedited outputs, model, client, skill revision and a per-expectation pass/fail. Publish failures too.
- Done when: `docs/validation.md` links a results table with a baseline column. Do not claim a pass rate that was not measured.

**T5. Second-device Hub drill (requires the owner).**
- Do: prepare a written step list and a recording template only. The owner runs it on a second computer with synthetic notes in a throwaway private repository. Record repository ID, branch, commit, observed conflicts and recovery.
- Done when: `docs/validation.md` contains the dated result. Do not use real private Hubs.

**T6. Harden the Hub verifier.**
- Files: `runtime/hub-sync.ts` (then run `node scripts/sync-runtime.ts` to regenerate copies), `tests/`.
- Do: (a) support UTF-8 path segments, rejecting control characters, `..`, backslashes and leading `-`, or document the ASCII-only rule in the error text; (b) add an optional `--expect-private` step that the caller feeds from the GitHub connector response, and fail when it is missing for a `sync` flow; (c) return field-specific errors.
- Done when: a Chinese-named file can be captured and compared in a test, and every existing negative test still passes.

## Batch 2 — next release (P1)

**T7. Static typing.** Add a dev-only `tsc --noEmit` configuration with pinned dev dependency metadata. Fix reported errors in `runtime/`, `plugins/skilldock-english/…/scripts/`, `plugins/skilldock-updates/…/scripts/` and `scripts/`. Keep zero runtime dependencies. Add the step to CI.

**T8. Format and readability pass.** Rewrite the dense one-line code in `plugins/skilldock-updates/…/cli.ts`, `scripts/install-skills.ts`, `scripts/prepare-evals.ts` to the style used in `store.ts`. No behaviour change; existing tests must pass unchanged.

**T9. English CLI usability.** Add `--help` and field-level validation messages to `plugins/skilldock-english/…/scripts/learning.ts`. Make a no-change `import` a no-op that does not advance the revision. Add `import --rename <old>=<new>`. Add tests for each.

**T10. Update hook behaviour.** Default the notice to updates for installed skills only; show "available to add" only on an explicit check. Add a quiet option. Mark `plugin-unverified` in `doctor` as informational. Verify in a real Claude Code session whether async SessionStart `additionalContext` reaches the model; record the result in `docs/validation.md`. If it does not, switch the hook to synchronous or remove it.

**T11. Single Hub protocol.** Write `docs/hub-protocol.md` covering identity, private visibility, immutable-commit reads, drafts, stale-write rejection and verification. Make the three hub reference docs short pointers to it. Keep one generated `hub-sync.ts` source in `runtime/`; confirm the four bundled copies stay generated.

**T12. Trim skill prompts.** For `skilldock-job-search`, `skilldock-english` and `skilldock-agent-handoff`: move personal career/location/salary rules to the private profile template; move long procedures into `references/`; keep each `SKILL.md` under 8 KB. Re-run the T4 cases afterwards to check for regressions.

**T13. Consolidate duplicates.** Generate the Help catalogue and prompt examples from a single data file and check them in `scripts/check.ts`.

**T14. Public-repo hygiene.** Remove links to the owner's other repositories from `docs/roadmap.md`; move or label `plugins/skilldock-english/learning-records/` as sample material; keep AGENTS.md's explicit rule that curated English records are public.

## Batch 3 — consolidation (P2, only after Batch 1 passes)

**T15.** Propose (do not implement) merging Polish, Work Messages, PR Comms and Prompt Rewrite into one Writing skill. Provide a migration table, name changes, and receipts impact. Wait for owner approval.

**T16.** Propose merging Learning and English entry points. Same format.

**T17.** Propose moving `integrations/`, `perth-property-intelligence/` and Job/Property skills out of the main catalogue. List affected docs, manifest entries and tests.

**T18.** Archive `docs/reviews/*` and superseded PRD sections under `docs/archive/`; keep one current spec.

**T19.** GitHub presentation (owner to approve before any push): repository description, topics, a 60-second demo, first tagged release, evidence table in README. Prepare drafts only.

## Do not do (this round)

- No cloud service, MCP server, Anki export, FSRS scheduler or multi-device hosting.
- No new skills.
- No automatic installation of third-party skills.
- No migration of private data between `CODEX_HOME` and `SKILLDOCK_HOME`.
- No claim of "verified" for anything not run on a real client.

---

## 附录 A：本评审运行过的命令与结果摘要

| 命令 | 结果 |
| --- | --- |
| `git status`、`git fetch origin`、`git rev-parse HEAD origin/main` | 干净；两者均为 `89614ec…` |
| `node scripts/check.ts` | 元数据、链接、运行时副本、发布清单 0.6.1 全部通过；150 条行为用例仅作为数据校验，**未运行模型** |
| `ruby scripts/check-yaml.rb` | 通过 |
| `node --test tests/*.test.ts` | 73 通过 / 0 失败 |
| `git diff --check` | 干净 |
| `install-skills.ts <name> --target claude --update --managed-only --dry-run`（13 个技能逐个） | 全部 `unchanged` |
| `npm run doctor`；`scripts/doctor.ts ~/.claude/skills`；`updates.ts doctor --host claude` | 见第 2 节 |
| 英语归档实验、Hub 脚本实验、更新器检查与 hook 模拟 | 见第 3 节；均在临时目录 / 临时 `SKILLDOCK_HOME`，未改真实数据 |
| GitHub 公共 API（无需认证） | 0 star / 0 fork / 0 release / 无 topics；最近 3 次 CI 成功 |

## 附录 B：尚未验证的事项

- 真实 Claude Code / Codex 会话中 SessionStart hook 的送达与信任流程。
- 第二台设备上的 Hub 读写与冲突恢复。
- 150 条行为用例的实际模型表现；有无技能的差异。
- 其余 SKILL.md（Learning 之外）与 `evals/cases.json` 的逐条内容审查。
- Codex 一侧的安装与行为（本轮按要求没有触碰）。
