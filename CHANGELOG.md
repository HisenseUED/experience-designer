# Changelog

本文件记录 experience-designer 能力包对使用者可感知的变化。开发过程、根因与实测细节写在 [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md)，不写在这里。

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号规则见 [CONTRIBUTING.md](CONTRIBUTING.md#版本规则)。

## [Unreleased]
### Changed
- 方向 A 默认起步模板更新为 hisense-common-shadcn v2.0.8（`7fcbd3f`）。传统应用去掉面包屑，页面标题、返回按钮和页面操作移到顶栏；新增演示设置、基础表单、结果页，基础列表页支持筛选面板、冻结列和项目编辑弹窗。四套模板已从标签导出，在仓库外独立 `npm ci` 并通过 `npm run gate`。

## [0.9.0] - 2026-12-29
新增三款产品，接入映射均已确认。支持范围、实测结果与限制见 [releases/0.9.0.md](releases/0.9.0.md)。
### Added
- 接入数字化门店AI+（`digistore-ai`，[HisenseUED/DigiStoreAI](https://github.com/HisenseUED/DigiStoreAI) @ `a3b3642`，hidigistore-prototype v1.0.0）。支持直接预览原样 demo，页面改动先确认方案，按角色和 540px 断点检查 PC 与移动端。原版数字化门店仍为独立候选。
- 接入海外投放助手（`hilnsight`，[HisenseUED/Hilnsight](https://github.com/HisenseUED/Hilnsight) @ `29da327`，hilnsight-prototype v1.0.0）。支持投放工作台和管理中心，包含对话内图表、全量数据与高风险操作确认。原候选“海外智能投放助手”作为别名。
- 接入 GTM 竞价策略助手（`gtm`，[HisenseUED/GTM](https://github.com/HisenseUED/GTM) @ `81232ee`，gtm-bidding-prototype v1.1.0）。支持商品价格巡检、竞品监控、每日重点工作与 AI 问数，提供 PC 与移动 H5 模板。完整工程预览需要内网私有依赖。

### Changed
- 入口按接入卡判断页面改动是否需先确认，以及能否直接预览现有演示。《快速上手》列出八款产品并链接各自的接入卡。

## [0.8.1] - 2026-12-29
问题修复：MSC 与信小递产品仓库修复后更新固定版本。发布记录见 [releases/0.8.1.md](releases/0.8.1.md)。
### Fixed
- MSC 接入卡固定到 `0efa5bc`（v1.4.1）：起步工程与样机管理中心模板的取值检查恢复通过，README 仓库地址更正。
- 信小递接入卡固定到 `295739b`：校验脚本在 `/tmp` 下不再误报图标越界；管理端场景路由的成品页清单与实际文件一致。
## [0.8.0] - 2026-12-29
能力迭代：接入 MSC；信小递改用新仓库并纳入管理端。发布记录见 [releases/0.8.0.md](releases/0.8.0.md)。
### Added
- 新增 MSC 产品接入卡（`msc`，[HisenseUED/MSC](https://github.com/HisenseUED/MSC) @ `bf8de32`，pangea-msc-vue v1.4.0）：PC 中后台（Vue 3 + Arco + Pangea，MSC 定制样式）与结算中心移动端（Vant 4），按订单、样机管理、素材、结算中心选参考模板，PM 默认交付单个 HTML。产品目录启用并移除两条 MSC 候选，盘古3.0 接入卡补充与 MSC 的区分，README 产品表与手动准备命令同步。
### Changed
- 信小递接入卡来源改为 [HisenseUED/XinXiaodi-Design](https://github.com/HisenseUED/XinXiaodi-Design) @ `1c2e562`（Skill 在仓库根目录，取代 `xueting2026/xinxiaodi_design_skill`）；管理端纳入接入范围，新增订单、运单、调度单、回单上传的列表、详情与弹窗底板和绿头筛选栏组件。校验命令路径改为 `scripts/verify-prototype.mjs`。README 产品表与手动准备命令同步。
## [0.7.0] - 2026-12-29
能力迭代：首次资料准备由入口代做，安装简化为一步；调整新产品实现方向的顺序与名称；新增快速上手。发布记录见 [releases/0.7.0.md](releases/0.7.0.md)。
### Added
- 首次资料准备：第一次用到某个产品、默认设计语言的起步模板、UEDJudge 或截图工具而本机没有时，入口先征得用户同意，再按固定版本下载到 `~/experience-designer-products/` 并写入本机登记文件；用户不再需要手动克隆和登记。不同意或下载失败时按通用规范继续。
- 新增 [快速上手](快速上手.md)：定位、架构、能力清单、安装指南与注意事项。
### Changed
- 无接入卡新产品的三个实现方向调整顺序与名称：A“使用默认设计语言”（hisense-common-shadcn，默认推荐）、B“借用已接入产品”（用户要求保持一致或形态一致时列为第二选项）、C“用 HTML 做风格探索”（原“单文件 HTML”）。各方向的做法不变。
- README 安装步骤缩为“安装入口 Skill → 使用”，并给出可直接发给 Agent 的安装提示词，手动克隆与登记移到可选的“手动准备”。
- 新增跨产品 Web 对话框高度规则 W-01，超限时用抽屉。阈值待批准，走查按设计建议记录。

## [0.6.0] - 2026-12-27
能力迭代：接入 HiMate；方向 B 起步模板改为 hisense-common-shadcn。发布记录见 [releases/0.6.0.md](releases/0.6.0.md)。

### Added
- 新增 HiMate 产品接入卡（`himate`，`HisenseUED/himate` @ `ef398da`）：企业 AI 工作台，桌面与移动两端，基于 hisense-common-shadcn v2.0.2；产品目录、README 产品表与克隆命令同步。无接入卡的新智能体产品在方向 A 中优先借用 HiMate，人资领域借用 AskHR。

### Changed
- 方向 B（风格探索）改为引用 [hisense-common-shadcn](https://github.com/HisenseUED/hisense-common-shadcn) v2.0.2（原 hisense-shadcn-react 与 pangea-design-ai 合并更名）：Tailwind v4 + shadcn（Base UI），按应用类型选 `classic-starter`、`immersive-starter`、`copilot-starter` 或 `mobile-starter`；主色改为 teal-600，白字主按钮对比度约 3.66:1，登记为已批准的 P-C6b 例外。公共资产、规则来源 S-PGA 与 README 克隆命令同步更新。

## [0.5.0] - 2026-12-06
能力迭代：方向 B（风格探索）有了标准起步工程。发布记录见 [releases/0.5.0.md](releases/0.5.0.md)。

### Added
- 方向 B（风格探索）改为从 React 通用起步工程 [hisense-shadcn-react](https://github.com/HisenseUED/hisense-shadcn-react) v0.1.0 复制起步：Vite + React 19 + Tailwind v3 + 18 个 shadcn 组件，teal 主题，自带 `npm run gate`；公共资产索引与 README 登记。

### Changed
- 异常表“无接入卡”一行改为按用户选定的实现方向构建（原写“默认形态”，与三个方向的规则不一致）；停止点汇报中的规则版本等内部信息写进任务记录，对用户转述。
- 产品目录候选表删除“负责人”一列，公开仓库不再包含个人姓名。

## [0.4.0] - 2026-12-05
能力迭代：无接入卡新产品改为三个实现方向供用户选择；使用者不再承担 Skill 与资产维护。发布记录见 [releases/0.4.0.md](releases/0.4.0.md)。

### Changed
- 无接入卡的新产品不再默认单文件 HTML：方案里给出三个实现方向由用户选择——借用形态一致的已接入产品组件（中后台用盘古3.0、智能体用 AskHR）、风格探索用 shadcn + Tailwind（主题 teal）、明确要 HTML 时用单文件 HTML。
- 不再请用户维护 Skill、规则或设计资产，也不请用户上报、登记例外或联系维护人；这类事项记入任务记录新增的“维护者事项”，对用户只说明对本次结果的影响。产品资料找不到或版本不一致时按通用基线或本机版本继续，不让用户决定；用户要求与强制规则冲突时给出符合规则的做法，不要求用户去找人批准。

### Fixed
- 给用户的回复不再出现 Skill 文件名与路径、规则编号和规则版本号，也不引用 Skill 原文解释为什么停下；这些只写在任务记录里。
- 规则来源文档读不到时只暂停依赖它的那项判断，不暂停整个任务；产品资料整体不可用时按无接入卡继续。
- UEDJudge 接入卡固定版本更新为 1.5.1（`5ae5d90`）：截图脚本支持页面内部滚动区域；README 克隆命令同步。
- 路由表“体验评测”的节号引用改为第 7 节；入口第 2 步删除与新规则矛盾的“产品不明时追问”，只在同时匹配多张接入卡时澄清。

## [0.3.0] - 2026-12-05
能力迭代：无产品场景的默认交付、独立走查的依据、体验评测接入 UEDJudge。发布记录见 [releases/0.3.0.md](releases/0.3.0.md)。

### Added
- 专业 Skill 接入卡 `references/specialists/ued-judge.md`：体验评测（打分、改版前后对比、竞品对比）路由到 UEDJudge，经入口只用诊断与成对比较，结果按“建议”回填问题记录；工具不支持隔离子智能体时退回问题清单式走查。

### Changed
- 演练发现的规则问题修正：只读与检查类任务在无产品时保持原任务类型，不改成新产品；无接入卡时验收句以需求原文和通用基线为依据；默认交付形态下 P-C2、P-C9 适用；UEDJudge 的“不得修改文件”只指被评页面；公共资产索引注明盘古通用版内容至 `5e27991` 未变；产品目录注明 SRM 仍未接入。
- 没说产品、或提到的产品没有接入卡时，统一按新产品处理，不再停下等待接入；默认交付单文件 HTML 可交互原型（Pangea 通用取值）。“产品不明”停止点收窄为“同时匹配多张接入卡”。
- 独立走查没有确认单或需求时，以质量基线和人工检查维度为依据并写明“无验收依据”；只有截图或网址时写明未验证范围。
- 仓库改为公开：调研与资产核对材料、人员姓名与原邮箱已从仓库和全部历史中移除；README 安装说明改为公开仓库无需认证。

## [0.2.2] - 2026-12-05
仓库地址修订，不改变流程与契约。发布记录见 [releases/0.2.2.md](releases/0.2.2.md)。
### Changed
- AskHR 固定 commit 更新为 `0aaf603`、盘古3.0 更新为 `5e27991`（均只多文档与仓库地址更新）。
- AskHR 与盘古3.0 两个产品仓库由 `ysredcity` 转移到 `HisenseUED` 组织（均保持公开，旧地址自动跳转）；README、接入卡、公共资产索引与规则索引中的仓库地址同步更新，固定 commit 不变。

## [0.2.1] - 2026-12-05
修订版，不改变流程与契约。发布记录见 [releases/0.2.1.md](releases/0.2.1.md)。
### Changed
- AskHR 接入卡固定 commit 更新为 `1b360be`（在 `06b94a6` 之上只多一次更新日志与上下文同步，无代码变化）；README 产品表同步。
- 冲突裁决 ⑪ 的小程序限制清单对照微信官方文档核实并修订：键盘快捷键并非小程序都不支持（`wx.onKeyDown` 仅 PC 版提供，手机端没有）；弹窗与下拉明确对应 `wx.showModal` 与 `picker`；外链与 iframe 明确为 `web-view` 的限制；新增页面栈十层、底部 tab 数量与图标限制；Tab 导航与右键标明“文档未见”。

## [0.2.0] - 2026-12-05
第一阶段交付版（含 0.1.0 骨架与 0.1.1 通用层修订的全部内容）。已验证环境、产品固定版本、已知限制与回退方法见 [releases/0.2.0.md](releases/0.2.0.md)。

### Added
- 按新电脑验证报告修订 README 安装说明：私有仓库认证与代理排障、Node 22/24、装完需新开会话、AskHR 分支命令可重复执行、Playwright 浏览器路径与终端不读 rc 的处理；验证步骤改为由用户新开会话、实现时用 `npm ci`、交互需逐条操作留证、8.1b 先校验再移除 Skill、验收须人工签收。
- README 补全安装与使用：安装入口 Skill、按固定 commit 克隆三个产品仓库为资料目录、登记本机位置；新增 `docs/clean-env-verification.md`（干净环境验证步骤与汇报格式）。
### Changed
- AskHR 接入卡固定 commit 更新为 `06b94a6`（包含任务 6 已签收的漏斗分析入口与运行中状态修复）；README 产品表同步。
- 原型构建：有 lockfile 时用 `npm ci` 安装依赖，事后用 `git status` 确认只改了授权文件（建议 H15，来自新电脑验证）。

- 按任务 7 演练采纳通用层建议 H1–H14：跨会话接续须同时核对能力包版本与产品 commit；未指定产品时只在表述唯一对应接入卡时采用该产品；检查失败分为本次导致、改动前已存在、环境故障三类，状态记“阻塞”；用户要求与强制规则冲突时由规则批准人裁决；维护人授权改产品仓库时改源文件并更新登记 commit；例外先记任务记录、经同意再写入接入卡；用户未答复时范围、结构、权限、数据不用默认值；走查用连续 Tab 实测键盘可达与焦点可见；`local-change` 的读取与走查可减量；确认单 100 行含表格、缺口报告放第 7 节末；脚本路径用 `fileURLToPath`；无独立仓库时的基线填法。
- 规则索引新增冲突裁决 ⑪：微信小程序的 HTML 原型不视同 Web，“适用：Web”的条目不适用，原型阶段须规避小程序实现不了的交互；P-C6b 对比度照常适用，产品 Token 不满足时按 G-07 登记例外。
- 盘古3.0 接入卡：固定 commit 更新为 `004978f`（产品侧新增 FilterBar 修正、G7 键盘检查与共享组件 `ActionLink`）；新增“已批准例外（G-07）”一节，登记链接文字使用主题主色（对比度约 2.88:1）对 P-C6b 的例外，范围限于盘古3.0 主题下 `a-link`。
- 七个方法补全可执行正文并标明出处；任务记录新增“简要记录（local-change）”，局部修改无问题时只产生一份记录；确认单产品字段只填通用章节未覆盖的项。
- 确认单改为 9 节（6 个通用章节 + 产品字段与判定结果 + 待确认项 + 确认记录），验收条件用“页面 / 状态 + 操作或条件 + 可观察结果”句式；问题记录改为必改 / 应改 / 建议三档并列出符合项；走查先跑产品检查工具；入口增加“对用户的说法”。

### Added（0.1.0–0.1.1 累计）

- 规则索引 73 条已批准（强制 26 条、建议 47 条），含智能体产品规则与 33 项设计自查清单；质量基线、公共资产索引、质量基线草稿、产品目录与三个产品接入卡（AskHR、盘古3.0、信小递）、《产品 Skill 接入规范》。
- 入口 Skill `experience-designer` 0.1.0 骨架：任务路由、确认单与停止点规则、产品 Skill 使用方式、七个方法模块的契约框架、确认单/任务记录/问题记录模板。方法正文、规则索引和产品接入卡尚未建立，不可用于真实任务。
- 建立仓库结构与治理文件；第一阶段开发方案迁入 `docs/plans/`，准备阶段资产核对材料（现已移出仓库）。尚无可安装的 Skill。
