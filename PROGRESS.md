# experience-designer 开发进度

最后更新：2026-12-30（Codex）

执行依据：[第一阶段开发方案 v2.3](docs/plans/2026-11-28-phase1-development-plan.md)。本文件只记状态与指向，格式见方案附录 C。

## 当前
- 维护事项：W-01 已于 2026-12-30 经用户批准为强制规则，上限 `min(80dvh, 640px)`。
- 当前任务：第一阶段收尾与优化：方向 A（使用默认设计语言）全流程验证
- 状态：待人工验收（门店巡店，v2.0.7 构建和走查已完成）
- 下一步：核对门店巡店原型和走查结果，记录人工验收结论。方向 B（借用已接入产品）中的 HiMate 借用场景仍待实测。之后按用户决定推进知识线（知识维护人、首批领域、React 组件基线）。
- 方案依据：飞书《用户体验设计 AI 实践与推进计划（Agent 建设与知识治理双线版）》https://hisense.feishu.cn/docx/GjYbd5vjzobYr4xgG9bcEp4Nn8c
## 待用户提供 / 确认
| 项 | 用途 | 请求日期 | 状态 |
|---|---|---|---|
| 签收 `releases/0.2.0.md`（8.4） | 任务 8 退出条件（M4） | 2026-12-05 | 已签收（2026-12-05） |
| 干净验证环境 | 任务 8.1–8.2 | 2026-12-03 | 已完成：另一台电脑 + WorkBuddy |
| D-10 未达 Target 时的处理 | 任务 8.4 | 2026-11-28 | 已确认（2026-12-05，按推荐）；Target 已达成，未启用 |
| 能力包版本号 | 任务 8.3 冻结 | 2026-12-03 | 已确认 0.2.0（2026-12-05，按推荐） |
| 是否在 8.2 复测中验证 H1–H14 新规则（任务 6、7 的结果按旧规则产生，规则变更后标记为需复核） | 回归范围 | 2026-12-03 | 待确认 |
| 是否补充其他集团规范来源（视觉规范“主题化”“响应式设计”、交互设计指南各篇、VI 手册） | 任务 3 缺口 | 2026-11-28 | 可延后 |
| 盘古3.0 链接主色（2.88:1）例外是否请规范负责人正式裁定 | 目前只由用户本人批准并登记在接入卡 | 2026-12-03 | 可延后，写入已知限制 |
| 远端仓库地址（私有） | 推送前 | 2026-11-28 | 已完成：`HisenseUED/experience-designer`，main 已推送 |
已确认并关闭：D-09 新产品场景用合成输入，Must 线“新产品”项记为“部分完成”（2026-12-01）；AskHR 需求候选已采纳为 EV-01（2026-11-30）。
## 已知限制（供 8.3、8.4 使用）
- 新产品场景是合成输入，Must 线“新产品”项只能记“部分完成”。
- 7.4 会话接续只核对了新会话首次回复，检查表 4 项中 3 通过、1 部分通过。
- 盘古3.0 链接主色对比度例外只由用户批准并登记在接入卡，未经规范负责人正式裁定。
- 《海信集团VI手册》未取得，F-B3 只能检查已知的标准标识要求。
- 规则索引 2026-11-29 批准版，2026-12-03 补充冲突裁决 ⑪（微信小程序原型不视同 Web）；其限制清单按产品经验拟定，未逐条对照微信官方文档核实。
- 浏览器检查只覆盖 Chromium，没有屏幕阅读器实测；`build:embed`、`build:history` 部署模式未测。
## 已完成步骤

| 步骤 | 产出位置 | 自检结果 | 日期 |
|---|---|---|---|
| 信天翁双端接入 | [接入卡](skills/experience-designer/references/products/xintianweng.md)与[接入记录](docs/product-records/xintianweng.md) | 产品资料已推送至 `HisenseUED/xintianweng` 的 `main`（`aff8bbe`）。入口仓库及本机结构检查均为 0 错误、0 警告。核对 4 个识别词、9 个排除样例和 28 处资料引用 | 2026-12-30 |
| 信天翁版本核验 | [接入记录](docs/product-records/xintianweng.md) | 远端标签 `v1.0.0` 与固定提交 `aff8bbe` 一致。9 个产品标签均与固定提交一致，信小递主分支仅新增更新日志。标签要求已纳入接入规范和维护检查 | 2026-12-30 |
| 信天翁发布 | [v0.14.0](releases/0.14.0.md) | 用户已确认分端映射与移动报表规则。发布前核对固定提交，信天翁与远端一致 | 2026-12-30 |
| 7.x 采纳 H1–H14：改 SKILL.md、4 个方法、2 个模板、rule-index（新增冲突 ⑪）、quality-baseline、CHANGELOG；提交推送 | `skills/experience-designer/`、`CHANGELOG.md`，提交 `36d8e02` | check-package 0 错误 0 警告；远端 SHA 与本地一致 | 2026-12-03 |
| 7.4 会话接续：核对新会话首次回复 | `tests/runs/task7-summary.md` | 检查表 4 项，3 通过、1 部分通过 | 2026-12-03 |
| 7.1 续做：设备巡检工单系统构建、走查、修复、验收；走查问题回流盘古3.0 规范（G7、ActionLink）；接入卡固定 commit 更新 | `tests/runs/20261201-newproduct-71/`；pangea-design-skill `004978f`；接入卡 `f9f0ff6` | gate 通过；20 项功能验证全过；必改 4、应改 2、建议 4，已修 8，F-003 登记例外，用户验收 | 2026-12-03 |
| 7.1–7.3 新产品、规则缺失/冲突、工具失败、局部修改、只检查演练（合成输入） | `tests/runs/20261201-newproduct-71`、`-72a/b/c`、`-73a/b`，`task7-summary.md` | 全部通过；修复 interaction 步骤编号回归 | 2026-12-01 |
| 6.x 盘古3.0、信小递真实迭代：确认单、实现、检查、走查，用户签收；AskHR 见下 | `tests/runs/20261201-pangea-01/`、`20261201-xinxiaodi-01/`，`tests/projects/` | 检查通过；用户签收 | 2026-12-01 |
| 5.x 盘古3.0 与信小递：需求入案例文件；盘古3.0 脚手架副本 install/gate/dev 通过；信小递校验脚本正负例；接入卡与 releases/README 更新 | `tests/cases/pangea-iteration.md`、`xinxiaodi-iteration.md`、`tests/runs/20261201-pangea-env/`、`20261201-xinxiaodi-env/` | gate 0；dev 200；verify 正例 0、负例 1 | 2026-12-01 |
| 6.6b F-003 修复：`ProgressiveFlow` 加 `panorama-` 判定，发送后播放运行中状态；重跑 gate、4 组合流程、回归全部通过 | `conversation-section.tsx`；`tests/runs/20261130-askhr-01/v2-*.log` | gate 0；无新增 warning | 2026-12-01 |
| 6.3–6.6 AskHR：实现（3 个文件 +31 −5，未提交）、gate 通过、4 组合流程 17/17、键盘与 700px、回归对比、走查 1 条应改 + 1 条建议 | `tests/runs/20261130-askhr-01/`、`~/Code/HR-Portal`（工作区） | gate 退出码 0；无新增 warning | 2026-12-01 |
| 6.1–6.2 AskHR：隔离子智能体按入口 Skill 出确认单（81 行）与任务记录；复核其关键发现属实；记录 7 条对通用层的修改建议（暂不改） | `tests/runs/20261130-askhr-01/` | AskHR 仓库无改动；EV-11 阶段一通过 | 2026-11-30 |
| 5.x AskHR 截图补测：定位为 dev server 被挂起，重启后原脚本 8/8 成功；撤回对 shoot.mjs 的修改 | `tests/runs/20261130-askhr-env/shots/` | AskHR 仓库 git status 0 | 2026-11-30 |
| 5.1–5.4 AskHR：需求采纳为 EV-01、基线与数据口径核对、gate 与 dev 实测、本机产品位置登记、接入卡与环境说明更新 | `tests/cases/askhr-iteration.md`、`tests/runs/20261130-askhr-env/`、`~/.experience-designer/products.md`、`releases/README.md`、`references/products/askhr.md` | gate 退出码 0；dev 200；截图失败 2 次 | 2026-11-30 |
| 4.1–4.5 七个方法正文（42–68 行，出处：实施指南、CloudAI-UI、VibeDesign Playbook v2、UEDJudge 检查项）；5 个书面演练；按演练修 5 处（走查输出、规则差异、产品字段去重、任务记录简要记录、响应式依据） | `methods/`、`assets/templates/`、三张接入卡、`tests/cases/routing-dryrun.md` | check-package 通过（0 错误、0 警告）；局部修改记录样例 29 行；通用文件产品名只出现在标明的合成示例中 | 2026-11-30 |
| D-21 借鉴 CloudAI-UI 6 项：确认单 9 节、问题记录三档、走查先机检、对用户的说法、新产品缺规范上报、P-I2 口径、接入规范写法建议 | `assets/templates/`、`methods/`、`SKILL.md`（99 行）、`task-routing.md`、`docs/product-skill-contract.md`、`scripts/check-package.mjs` | check-package 通过（0 错误、0 警告） | 2026-11-30 |
| 3.6 规则批准与冲突裁决：73 条状态更新，质量基线强制 26 条；盘古3.0、信小递标明不适用智能体规则 | `references/rule-index.md`、`quality-baseline.md`、两张接入卡 | check-package 通过（0 错误、0 警告） | 2026-11-29 |
| 3.x 补充智能体指南（23 条 A-*）与自查清单快照，Vercel 注明为上游 | `references/rule-index.md` 第 2、5、7 节、`references/checklists/agent-self-check.md`、`methods/interaction.md`、`design-review.md`、`acceptance.md` | check-package 通过（0 错误、1 警告：待批准规则） | 2026-11-29 |
| 3.1–3.5 规则索引（58 条，均待批准）、公共资产索引、质量基线草稿、冲突与推荐裁决 | `references/rule-index.md`、`public-assets.md`、`quality-baseline.md` | check-package 通过（0 错误，1 条警告：58/58 待批准）；颜色 token 表已核对，发现冲突 ⑦ | 2026-11-28 |
| 2.1–2.6 三个产品读取资产、写接入卡与映射表、产品目录、产品矩阵、`docs/product-skill-contract.md` 草案、check-package 检查 | `references/products/askhr.md`、`pangea-vue.md`、`references/product-catalog.md`、`tests/cases/product-matrix.md` | check-package 通过（0 错误、7 警告：4 条待负责人确认节 + 3 个规则文件占位）；信小递 commit 72d230c 克隆成功；产品词检查见矩阵 | 2026-11-28 |
| 1.1–1.7 入口、七个方法、路由、三个模板、check-package.mjs、书面推演 | `skills/experience-designer/`、`scripts/`、`tests/cases/skeleton-walkthrough.md` | check-package 通过（0 错误、5 警告）；临时副本负例均按预期失败；推演发现 G1–G3 已修；产品词检查无命中 | 2026-11-28 |
| 1.8 骨架精简：任务记录必填/按需分层，确认单精简规则 | `assets/templates/`、`SKILL.md`、`check-package.mjs` | check-package 通过（0 错误） | 2026-11-28 |
| 0.2b D-15、D-16 写入方案与台账 | 方案 v2.3、PROJECT_CONTEXT | 已核对 | 2026-11-28 |
| 0.2 D-02/03/04 写入方案与台账 | 方案第 3 节、PROJECT_CONTEXT | 已核对 | 2026-11-28 |
| 0.3（提前执行） 建仓、治理文件、迁移方案与调研 | 仓库根目录、`docs/` | 方案内相对链接已更新；`git init` 完成、未提交 | 2026-11-28 |

## 阻塞

| 事项 | 影响任务 | 恢复条件 |
|---|---|---|
| — | — | — |

## 对方案的修订建议（待用户批准）

| 建议 | 理由 | 状态 |
|---|---|---|
| D-16 通用层接管流程，产品 Skill 经映射读取，并产出接入规范 | 用户选择 B + 规范 | 已批准并写入方案 v2.3（2026-11-28） |

## 进展日志（按日期，只增不改；当前状态以上方各节为准）
- 2026-12-01 任务 6：盘古3.0 与信小递两份确认单经用户确认，已实现并自检：`tests/projects/meeting-room-booking/`、`tests/projects/xinxiaodi-sign/`；记录在 `tests/runs/20261201-pangea-01/`、`20261201-xinxiaodi-01/`。
- 两份确认单已由用户确认（Q 全按推荐），已实现并自检：`tests/projects/meeting-room-booking/`、`tests/projects/xinxiaodi-sign/`；记录在 `tests/runs/20261201-pangea-01/`、`20261201-xinxiaodi-01/`（含 summary.md）。
- 2026-12-01 盘古3.0、信小递均由用户签收；验收措辞已订正。任务 6 三个产品全部完成。下一步：汇总评估通用层建议 S1–S12 + S-P*/S-X*，再进任务 7。
- 2026-12-01 通用层修订 0.1.1 完成（G1–G11），check-package 0/0。G15（信小递产品缺口）已写入接入卡，是否转达产品由用户决定。下一步：任务 7。
- 2026-12-01 D-09 已确认：新产品场景用合成输入，Must 线新产品项记为“部分完成”。任务 7 开始：先向用户确认合成场景与演练设计。
- 2026-12-01 任务 7：7.1、7.2a/b/c、7.3a/b 演练完成并通过（汇总见 `tests/runs/task7-summary.md`）；修复 interaction 步骤编号回归；通用层建议 H1–H9 当时待确认（已于 2026-12-03 采纳）；7.4 当时待开新会话（已于 2026-12-03 完成）。
- 2026-12-02 7.1 续做完成：`20261201-newproduct-71`（设备巡检工单系统）按用户确认走完构建、走查（必改 4、应改 2、建议 4）、修复与验收，F-003 登记为接入卡例外。盘古3.0 接入卡固定 commit 更新为 `112189a`（产品仓库 FilterBar 修正，用户为维护人，已推送）；走查问题已回流到 pangea-design-skill 规范（G7 键盘检查、表格操作列、焦点环，**未提交**）。本仓库已提交推送 `f34b640`。新增通用层建议 H10–H13（见 `tests/runs/task7-summary.md`），H1–H13 后于 2026-12-03 采纳。
- 2026-12-03 7.4 完成：核对新会话首次回复，检查表 4 项中 3 通过、1 部分通过（未核对能力包版本），新增建议 H14。任务 7 全部演练完成。
- 2026-12-03 用户确认 H1–H14 全部采纳（H7 改为“微信小程序原型不视同 Web，须规避小程序实现不了的交互”）。已改 SKILL.md、requirements / product-assets / prototype-build / design-review、确认单与任务记录模板、rule-index（新增冲突裁决 ⑪）、quality-baseline；CHANGELOG [Unreleased] 已记。check-package 0/0；已提交推送 `36d8e02`。
- 2026-12-03 任务 8 准备：README 补全安装与使用；新增 `docs/clean-env-verification.md`（新电脑上的验证步骤，用 WorkBuddy）；三张接入卡的本机位置改为示例，信小递检查命令改用 products.md 路径。check-package 0/0。**未提交**，新电脑需先推送才能克隆。
- 2026-12-05 收到新电脑（macOS / WorkBuddy / Node 22.23.4）验证汇总：8.1 通过（能力包 `a506245`、三个产品仓库 HEAD 与固定 commit 一致、check-package 0/0、Skill 目录仅入口）；README 问题 12 条待取回；8.2 用隔离子代理模拟新会话，确认单停下、实现限 3 个授权文件、gate 0、A1–A5 22/22、走查 0 必改 0 应改 5 建议，待人工签收；8.1b 部分通过（热安装后 Skill 工具找不到，流程与 verify 退出码 0）；截图用系统 Chrome 包装（用户批准的例外）。F-001 与本机 6.6b 已修问题相同，修复只在 `~/Code/HR-Portal` 未提交工作区。待办：取回 README 12 条、WorkBuddy 真实新会话补测 EV-11、用户签收 8.2、决定 HR-Portal 修复是否提交。
- 2026-12-05 按 REPORT.md 的 README 问题 12 条修订 README 与 `docs/clean-env-verification.md`（12 条均已处理，第 9 条另提通用层建议 H15：有 lockfile 时用 `npm ci`）。2026-12-05 用户采纳 H15，已改 prototype-build 步骤 7，已提交推送。
- 2026-12-05 EV-11 由用户在 WorkBuddy 真实新会话补测：会话一只装入口，触发 `experience-designer`；会话二装信小递 Skill 后按其自身流程执行。8.2 用户签收；5 条建议按推荐处理（F-001、F-002 随 AskHR 提交解决，F-003–F-005 只记录）。PAT 已由用户撤销。AskHR 任务 6 的实现与 6.6b 修复提交推送到 `user/yangshuo`（`06b94a6`，gate 0），接入卡、README、本机 products.md 的固定 commit 更新为它。待办：D-10、版本号，之后写 8.3 发布记录与 8.4 分级核对。
- 2026-12-05 8.3、8.4 完成：版本 0.2.0，写 `releases/0.2.0.md`（版本、产品固定版本、已验证环境、完成分级、用例结果、命令与退出码、12 条已知限制、回退方法）。停在 8.4 等用户签收。
- 2026-12-05 用户签收 0.2.0；授权推送、打标签 `v0.2.0`、创建 GitHub Release，不生成 ZIP。第一阶段完成。
- 2026-12-05 第二阶段候选两项（用户指定）：① 对照微信官方文档核实冲突裁决 ⑪ 的小程序限制清单并修订（`rule-index.md`，记入 CHANGELOG [Unreleased]；发布记录 0.2.0 的已知限制第 7 条因此已处理，发布记录原文保持签收时状态）；② AskHR 的 `CONTEXT.md`、`CHANGELOG.md` 补同步 `06b94a6`（在 `~/Code/HR-Portal` 工作区，未提交；发布记录已知限制第 10 条因此已处理）。check-package 0/0。**两处均未提交**。
- 2026-12-05 用户确认提交与发布：AskHR 文档同步提交推送（`1b360be`）；接入卡与 README 固定 commit 更新；能力包 0.2.1，写 `releases/0.2.1.md`，打标签 `v0.2.1` 并创建 GitHub Release。
- 2026-12-05 AskHR、盘古3.0 仓库转移到 HisenseUED 组织（用户要求，均保持公开）：转移后 Star、Release、标签保留，旧地址跳转，固定 commit 核对一致；本机 origin 已改；引用更新三仓库均**未提交**，待用户确认。待确认：Cloudflare Pages 重新授权。
- 2026-12-05 AskHR 引用更新提交推送（`0aaf603`）、盘古3.0（`5e27991`）；用户要求 experience-designer 改为公开并发 0.2.2。0.2.2 已准备；改公开前核对发现 CONTRIBUTING 规定该仓库因 docs/research 含内部链接和人员信息必须私有，已向用户确认，未改可见性。
- 2026-12-05 仓库准备公开：调研材料与人员姓名已从仓库及全部历史移除（原材料备份在本机 `tests/archive/` 与 `experience-designer/_local/backups/experience-designer-backup-20261205.bundle`），作者与标签邮箱统一为 GitHub noreply；历史重写后提交编号全部变化，文档中引用的旧编号已替换，标签 v0.2.0–v0.2.2 重新指向新提交并强制推送，Release 保留。
- 2026-12-05 采纳 N1–N4（N2 并入 N1）与 UEDJudge 纳入（D-23、D-24）；UEDJudge 转移到 HisenseUED 并提交推送 README（`293e064`）。新增 `references/specialists/ued-judge.md`，改 SKILL、task-routing、product-assets、prototype-build、design-review、requirements、public-assets。演练由 Codex（`gpt-6.1-sol`，ChatGPT 内置 CLI）在隔离上下文执行，记录在 `tests/runs/20261205-n1-srm`、`-n3-url-review`、`-n4-score`：N1 判 new-product、未采用产品规则、默认单文件 HTML、停在确认单；N3 保持 review、按通用基线、浏览器被 Codex 沙箱拦截后记阻塞；N4 识别评测、读 UEDJudge 接入卡并核对 commit、截图失败后降级、未打分。演练暴露 4 处规则问题已改：检查类任务不应改成 new-product；无接入卡时验收句的依据；默认形态下 P-C2/P-C9 是否适用；UEDJudge“不得修改文件”的范围。限制：Codex 无法关闭本机已装 Skill，只能用指令约束；Chromium 在 Codex 沙箱内无法启动，评论员盲评未实际运行。**未提交**。
- 2026-12-05 发布 0.3.0（`aa63b8e`，标签 `v0.3.0`，GitHub Release）。用户授权 Codex 无沙箱补跑 UEDJudge 完整评测（`tests/runs/20261205-n4b-score-full`）：路由到 UEDJudge、截图 9 张成功、2 次全新上下文评论员（fork_turns=none，模型标识工具未返回）、硬检查、诊断后停下；回填问题记录必改 1（菜单键盘不可达，对应已批准强制规则）、建议 6；四个仓库前后改动数一致，未越权写入。发现：路由表节号引用错误、入口第 2 步残留“产品不明时追问”与新规则矛盾，已修（未发布）；UEDJudge 截图脚本未覆盖页面内部滚动区域，主控补图但未追加评论员，分数只代表首屏；Codex 会自动读取仓库根的 AGENTS.md，演练目录放在仓库内会被注入维护者指令。
- 2026-12-05 用户反馈两点并确认改法（D-25）：① 使用者不承担 Skill 与资产维护，删去请用户上报、提供资产、决定 commit 差异、去找批准人等说法，任务记录模板新增“维护者事项”；② 无接入卡新产品改为确认单给三个实现方向（A 借用盘古3.0/AskHR、B shadcn+Tailwind teal、C 单文件 HTML）。Codex 演练（`/tmp/ed-drills`，仓库外，避免注入维护者 AGENTS.md）：SRM 供应商准入推荐 A 盘古3.0，门店客服 Agent + 风格探索推荐 B，均列三方向、停在确认单、无维护类请求。发现给用户的回复里仍出现 SKILL.md 路径、规则批准版等内部说法，已在“对用户的说法”补明确禁止项并复跑确认；“资料失效”与无接入卡继续的措辞歧义已澄清。发布 0.4.0。
- 2026-12-06 方案调整为双线并写成飞书文档；开始方向 B 真实构建验证。待用户：知识维护人、首批领域、React 组件基线；撤销 gh 的 delete_repo 权限、新电脑重新克隆、Cloudflare Pages 授权、公开仓库中的飞书链接是否保留。
- 2026-12-06 方向 B 真实构建验证（合成输入“门店巡店”，Codex 执行，目录 `~/ed-drills/b-build`，仓库外）：第一轮按无接入卡新产品出确认单并推荐 B、停下；第二轮模拟新会话接续（核对能力包 0.4.0 与规则来源 commit）、设计师确认后构建 Vite 8 + React 19 + Tailwind 4 + 9 个 shadcn 组件工程，主色 teal-700，类型检查、构建通过，走查 0 必改、2 应改已修、1 建议，停在待人工验收。维护者复核：独立复跑 build 退出码 0，三页截图正常，无手写基础控件与业务代码硬编码色值，其他仓库无改动。发现：① shadcn CLI 与组件源下载超时，Codex 改为从官方源码手工导入，工程结构是平铺的、没有 components.json——方向 B 缺少一个像盘古3.0 project-starter 那样的起步模板，记为知识线资产缺口（建议做一个 React + Tailwind + shadcn + teal 的脚手架登记到公共资产）；② 入口两处措辞不一致（异常表“默认形态”、停止点汇报规则版本与对用户说法），已修，未发布。**未提交**。
- 2026-12-06 新建 React 通用起步工程 `HisenseUED/hisense-shadcn-react`（公开，v0.1.0，`38bcb41`；用户确认名称、teal、Tailwind v3）。Codex 按规格搭建，维护者复核：`npm ci`、`npm run gate` 退出码 0，Tailwind 3.4.19，18 个组件均取自官方 new-york registry，标识与标准文件一致，业务代码无写死色值；修正了路由切换后内容区出现整块焦点环的问题。已登记到公共资产，方向 B 改为以它起步。主 JS 包 573 kB 超过默认提示阈值，未拆包。
- 2026-12-06 发布 0.5.0（`a98b5e6`）。方向 B 用 hisense-shadcn-react v0.1.0 重跑（同一“门店巡店”确认单，Codex，`~/ed-drills/b-build2`）：从固定标签复制起步，`npm ci`、`npm run gate` 退出码 0，开始构建到 gate 首次通过约 4 分钟；18 个组件与起步工程一致，无手写基础控件、无写死色值；走查必改 2（类型、色值，均由 gate 拦截后修复）、应改 1、建议 1，覆盖加载 / 空 / 错误 / 无权限与纯键盘主链，停在待人工验收；维护者复跑 gate 通过、截图核对。对比首轮手工搭建：不再下载组件和手搭工程，工程结构标准（components.json），检查命令统一，状态覆盖更全。起步工程源目录无改动。
- 2026-12-18 HiMate 仓库整体转移到 HisenseUED（保持公开，`0141358` 推送地址更新）；新建 HiMate 接入卡 `references/products/himate.md`（固定 `ef398da`，Skill 0.2.0；gate 退出码 0），映射已于 2026-12-22 由用户确认，references 多数只按标题归类。方向 A 智能体优先借用 HiMate。公共资产缺口已在 0.6.0 解决。

- 2026-12-27 发布 0.6.0。公共资产 React 通用原型基础由 hisense-common-shadcn v2.0.0（`dcaa7cc`）升到 v2.0.2（`49ab67f`），与 HiMate 基准一致；维护者把 v2.0.2 四套模板（classic / immersive / copilot / mobile）复制到仓库外，`npm ci && npm run gate` 均退出码 0。旧“智能体产品脚手架”（pangea-design-ai）的使用限制改为 React 通用原型基础的适用范围。HiMate 接入卡映射已确认。未用 v2.0.2 重跑方向 B 真实构建，也未实测借用 HiMate 的方向 A。
- 2026-12-28 按用户要求将对话框超限改用抽屉写入规则索引、质量基线和走查方法。建议上限 `min(80dvh, 640px)`，待批准。
- 2026-12-27 按用户要求新增根目录 `快速上手.md`（定位、架构、能力清单、安装、注意事项），内容取自 SKILL.md、task-routing 与 README，README 加链接、CHANGELOG [Unreleased] 记录。
- 2026-12-29 用户确认：入口代做首次资料准备。改 SKILL.md（产品 Skill 的使用方式、异常表）、methods/product-assets.md 步骤 1（资料清单、征得同意、固定版本克隆、登记文件格式、失败回退）、prototype-build 方向 B、四张产品接入卡与 UEDJudge 卡的“本机位置”、AskHR/HiMate 截图工具说明；版本 0.7.0（已提交，未发布）。README 安装缩为两步 + 可选手动准备，快速上手同步。实测（Codex，临时移走本机登记文件，无 `~/experience-designer-products/`）：第一轮只询问、未下载；回复“可以”后按固定 commit 克隆 HiMate `ef398da`、pangea-design-skill `5e27991`、hisense-common-shadcn `49ab67f`，装 Playwright 到 `tools/`，新建登记文件（产品 / 公共资产 / 规则来源 / 本机工具），随后完成 HiMate 首页走查（10 条问题，含截图）。发现：走查运行工程时在资料目录 `npm ci`，原写“不在资料目录装依赖”不准确，已改为“准备阶段不装，运行时按原型构建规定”；询问时未单独点名 hisense-common-shadcn。测试后已还原维护者登记文件、删除测试下载目录，记录在 `tests/runs/20261229-prep-test/`。
- 2026-12-29 快速上手与 README 安装一节加入可直接发给 Agent 的安装提示词（随后精简为一句：仓库地址、安装为用户级 Skill、只装这一个）；提示词未在真实工具中实测。
- 2026-12-29 用户要求调整无接入卡新产品的实现方向：A 使用默认设计语言（原 B 风格探索，默认推荐）、B 借用已接入产品（原 A）、C 用 HTML 做风格探索（原 C 单文件 HTML）；改 task-routing 第 6 节（顺序、名称、推荐顺序、机检对应）、prototype-build、product-assets 资料表、public-assets、HiMate 卡、README、快速上手。各方向做法不变。历史记录（CHANGELOG 已发布版本、releases/、PROGRESS 旧条目）中的 A/B/C 仍是旧含义。
- 2026-12-29 用户确认信小递以 `HisenseUED/XinXiaodi-Design` 为准（D-26，取代 D-06），管理端纳入范围。克隆到 `~/Code/XinXiaodi-Design`（`1c2e562`，main，2 个提交，Skill 在仓库根目录）。与旧仓库 `72d230c` 比：SKILL.md 只改管理端页型对照几行；新增 9 个管理端成品页与 `list-header` 组件，`Design-admin.md`、`scenario-map-admin.json`、`ui.css`、`card.json` 等更新；校验脚本逐字相同。实测：15 个管理端成品页与 `demo-list` 0 ERROR；仓库外原型绝对引用、任意 cwd 运行 0 ERROR；放 `/tmp` 下误报图标路径（符号链接）。通读 Design-admin.md 与 scenario-map-admin.json，重写接入卡管理端映射（7 行），映射待用户确认；发现产品 knownGaps 列出 3 个不存在的成品页。README、clean-env 文档、PROJECT_CONTEXT、方案决策表、本机登记已改。
- 2026-12-29 新建 MSC 接入卡 `references/products/msc.md`（`HisenseUED/MSC` @ `bf8de32`，唯一提交，pangea-msc-vue v1.4.0，Skill 在仓库根目录；克隆到 `~/Code/MSC`）。读 SKILL.md 全文、centers 总览与 README、mobile/GUIDE.md 主要章节，建 33 行映射，待用户确认。实测（仓库外副本）：PC 脚手架 npm ci、vue-tsc、vite build、build:embed 通过，单个 HTML file:// 打开无错误；`npm run gate` 因脚手架 Dashboard KPI 芯片圆角 10px（MSC 定制样式）被 check-tokens 拦截，退出码 1；移动端 npm ci、typecheck、build、build:embed 通过。产品目录启用 `msc` 并移除两条 MSC 候选，盘古3.0 卡加区分规则，README、本机登记同步。发现：README 安装地址写 `HisenseUED/pangea-msc-vue`；`preview.sh` 默认目标目录按 `.kiro/skills/` 推算。中心模板与素材中心预览未运行。
- 2026-12-29 用户确认信小递管理端映射与 MSC 映射（素材中心先问是否预览现有页面）；发布 0.8.0。
- 2026-12-29 用户（组织管理员）授权修改产品仓库：MSC v1.4.1（`0efa5bc`，KPI 芯片与样机中心模板取值、审批弹窗宽度、README 地址）、信小递 `295739b`（校验脚本真实路径、knownGaps 清单），均已推送；签收管理、超期预警成品页因无设计稿未补。接入卡与本机登记更新，发布 0.8.1。
- 2026-12-29 本机入口 Skill 从 0.3.0 更新至 0.8.1，逐文件核对与标签一致，Kiro 软链接指向新版。按 0.7.0 起的命名修正本台账“当前”部分的方向编号。
- 2026-12-29 按用户要求接入数字化门店AI+（`digistore-ai`，`HisenseUED/DigiStoreAI` @ `a3b3642`，hidigistore-prototype v1.0.0）。已更新接入卡、目录、路由、README、快速上手与本机登记，同步本机入口的三份未发布文件。映射待用户确认。产品仓库外副本初始化、`npm ci`、`npm run gate`、`preview.sh` 均退出 0。预览进程随命令会话结束退出，改用本机 Vite 服务核对 Chromium 首页，375/539px 走移动端、540/1440px 走 PC，无控制台报错或横向溢出。未跑真实需求。产品主色与 F-C1 差异、白字对比度见接入卡。仓库和本机结构检查均为 0 错误、1 警告（W-01 待批准）。
- 2026-12-29 接入海外投放助手（`hilnsight`，`HisenseUED/Hilnsight` @ `29da327`，hilnsight-prototype v1.0.0）。旧候选地址返回 Repository not found，保留“海外智能投放助手”别名。已更新接入卡、目录、README、快速上手和本机登记，同步本机入口，映射待用户确认。仓库外模板副本 `npm ci` 与 `npm run gate` 退出 0，有 Sass 旧 API 与分包体积警告。Chromium 验证直接指定付费 ROI 的执行过程、结论、折线图及全量数据，1440/850px 并排、700/375px 全屏。先澄清口径再提交直接给结果，未播放过程。预算与出价确认时输入禁用，取消后恢复并回写。未验证管理中心及真实需求。仓库和本机结构检查均为 0 错误、1 警告（W-01 待批准）。
- 2026-12-29 接入 GTM 竞价策略助手（`gtm`，`HisenseUED/GTM` @ `81232ee`，gtm-bidding-prototype v1.1.0），更新接入卡、产品目录、使用说明和本机登记。映射待用户确认。临时副本初始化与 55 项 token 检查通过。pnpm 9.15.9 严格安装因移动端锁文件差异失败，普通安装受 `@jhkfe/ant-design-vue` 公共源 404 阻塞。仅含 mobile 和 shared 的副本安装及 demo 构建通过，Chromium 375px 打开每日重点工作、我品价格巡检、竞品价格监控、AI 问数首屏，无控制台报错或页面横向溢出。PC 与双端预览待内网环境验证。价格巡检 98% 和等于底价两处边界与模拟判定不一致，已登记。
- 2026-12-29 更新《快速上手》已接入产品列表，核对 8 款产品与目录一致，接入卡链接均可解析。标明 0.8.1 发布后新增的三款产品及预览条件。
- 2026-12-29 用户确认数字化门店AI+、海外投放助手、GTM 竞价策略助手三张接入卡映射，授权发布 0.9.0、打标签、创建 GitHub Release 并更新本机入口。三处产品资料 commit 与接入卡一致。GTM 预警边界仍待确认。发布验证范围见 `releases/0.9.0.md`。
- 2026-12-29 方向 A 验证（EV-04），沿用“门店巡店”合成输入，按 0.9.0 重新出确认单。公共资产仓库 HEAD 为 `3debf8a`，指定标签 v2.0.2 为 `49ab67f`，按标签取用。记录在 `tests/runs/20261229-new-product-01/`，待确认后构建。
- 2026-12-29 用户确认方案后执行方向 A，初轮 v2.0.2 结果保存在 `tests/runs/20261229-new-product-01/`。用户修正版本为 v2.0.7，重新按标签 `2c1ac69` 创建独立工程 `tests/projects/store-inspection-a-v2.0.7/`，确认模板树一致。安装、gate、Chromium 六组走查通过，模板三条 lint 警告。实测低分整改、失败重试、只读回跳、纯键盘、亮暗主题和五档宽度。记录在 `tests/runs/20261229-new-product-02/`。按 D-09 仍为合成输入，待人工验收。公共资产默认登记仍为 v2.0.2。
- 2026-12-29 推送 hisense-common-shadcn main 的 `3debf8a`，根 `npm run gate` 通过。更新本机独立安装及 Kiro，校验 571 个文件。方向 A 默认资产及 S-PGA 实现参考改用标签 v2.0.7（`2c1ac69`），四套模板仓库外独立 `npm ci` 和 `npm run gate` 均退出 0。同步 README、本机登记和入口副本。
- 2026-12-29 hisense-common-shadcn 发布 v2.0.8（`7fcbd3f`），创建 GitHub Release 并附安装包。方向 A 默认资产、S-PGA 实现参考与 README 克隆命令改用 v2.0.8；四套模板从标签导出到仓库外，`npm ci` 与 `npm run gate` 均退出 0。门店巡店走查仍是 v2.0.7 的结果，未针对 v2.0.8 重跑；HiMate 未升级。
- 2026-12-30 整理 `设计规范/`：本项目的本机过程材料移入仓库内 `_local/`（不入库：backups、sessions、docs、drafts），其余分到仓库外的 `docs/`、`智能体规范/`、`归档/`；只移动未删除。方案与实施指南里提到的旧 `work/` 路径指 `智能体规范/work/`。
- 2026-12-30 用户确认架构优化 1–7：已有工程无接入卡时在原工程改（SKILL.md、task-routing、prototype-build、product-assets）；信小递通用模块名不再单独认定；commit 不一致处理统一；产品目录改为识别索引（识别词、工程特征、不可单独认定、智能体）；8 张接入卡拆出维护记录到 `docs/product-records/`，卡总字符约 5 万降到 4.2 万；`check-package.mjs` 增目录、记录、识别词重复、README 固定版本一致性检查（4 个反例均报错）；新增 `check-drift.mjs`（需联网）。当次结果：HiMate 落后（`ef398da` → `98621e3`），AskHR 固定在个人分支 `user/yangshuo`、默认分支 `2e201aa`，其余 6 个产品与 shadcn v2.0.8、UEDJudge 1.5.1 一致。固定版本未升级。
- 2026-12-30 HiMate 固定版本 `ef398da` → `98621e3`（仓库外副本 `npm ci`、`npm run gate`（指定 `HCS_BASE`）、`check-context` 通过，桌面首页打开无错误）。
- 2026-12-30 用户要求：AskHR `user/yangshuo` 快进合并到 `main`（`0aaf603`）；发布 0.10.0。
- 2026-12-30 实现版本检查与更新（`skills/experience-designer/scripts/update.mjs`、SKILL.md“版本检查”、product-assets“版本对齐”）。脚本 10 个场景实测通过（复制安装、软链干净/有改动/其他分支、离线、不存在版本、主目录为仓库、真实仓库 0.9.0→0.10.0）；Codex 实测旧版本先询问更新、代下载的 MSC 从 v1.4.0 切到固定版本且其他资料不动。未测：用户拒绝更新后继续、Windows、Kiro/WorkBuddy。
- 2026-12-30 用户要求：7 个产品仓库固定版本补标签并推送（远端核对一致）；发布 0.11.0。
- 2026-12-30 方向 A 和 S-PGA 对齐 hisense-common-shadcn v2.1.0（`cf53efe`）。本机资料目录切到该标签，已安装技能从发布包更新，旧版备份。同步入口副本与本机登记，核对 Kiro 软链接和发布包 575 个文件。结构检查通过，1 条规则仍待批准。

- 2026-12-30 用户正式批准 W-01 为强制规则，阈值为 `min(80dvh, 640px)`。同步规则索引、质量基线、走查方法与本地安装副本。仓库结构检查 0 错误、0 警告。本地旧入口与新版检查器存在 9 条既有结构错误，更新前后结果一致；规则文件逐字一致，Kiro 软链接核验通过。按用户要求提交并推送。
- 2026-12-30 发布 0.12.0，纳入 W-01 强制规则和 hisense-common-shadcn v2.1.0 引用，详见 [发布记录](releases/0.12.0.md)。
- 2026-12-30 按用户确认更新数字化门店AI+（`18a0f43`）、GTM（`13682d4`）、海外投放助手（`2ef4865`）和 MSC（`6c3c8f3`）的接入卡、识别索引和 README。四个标签均与各自 main 一致。同步本机 0.12.0 安装副本，资产登记指向 `~/experience-designer-products/` 下的四份独立检出。仓库和本机结构检查均为 0 错误、0 警告，27 份文件逐项一致。数字化门店AI+、海外投放助手和 MSC PC 脚手架的 `npm ci`、`npm run gate` 通过。GTM 初始化、55 项 token 检查及独立移动端 demo 构建通过，PC 端需内网依赖，本次未验证。版本检查仅信小递有预期差异，按用户要求保留 v1.0.0（`295739b`），main 的 `d00296a` 仅补充更新日志。
- 2026-12-30 发布 0.13.0，同步四个产品的接入卡、固定提交与识别索引，详见 [发布记录](releases/0.13.0.md)。
- 2026-12-30 用户确认信天翁双端映射。移动报表采用集团指标语义与图表规则，布局和控件按移动端规范执行。详见 [0.14.0 发布记录](releases/0.14.0.md)。
