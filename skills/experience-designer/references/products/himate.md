# HiMate 接入卡（himate）

> 状态：2026-12-18 建立，映射由用户（HiMate 维护人）要求建立，未经真实任务验证。SKILL.md 全文已读，references 按标题归类，见缺口。

| 字段 | 内容 |
|---|---|
| product_id | `himate` |
| display_name | HiMate（企业 AI 工作台） |
| aliases | HiMate、企业 AI 工作台、信鸿工作台（门户工作台）。仅在用户指定，或当前仓库为 `HisenseUED/himate` 时匹配 |
| 形态 | 智能体产品：沉浸式 AI 工作台（首页 · 新对话、对话与制品、专家目录、Composer），桌面网页 `apps/desktop-web` 与独立移动网页 `apps/mobile` 两个应用，不共享源码；React 19 + TypeScript + Vite 8 + Tailwind v4 + shadcn（Base UI，base-nova）；纯前端 Mock |
| 端/角色范围 | 桌面与移动（含飞书宿主预览）两端；页面与到达路径以 `skills/himate-prototype/references/product-map.md` 为准 |
| 来源仓库 | https://github.com/HisenseUED/himate ；Skill 路径 `skills/himate-prototype`（同仓库另有运营用 `skills/himate-banner`，本入口不使用） |
| 固定 commit | `ef398da63721d5472dc7c2cb98b2130b4ecb4d33`（2026-12-18，`main`，已推送；共享层对齐 hisense-common-shadcn v2.0.2）；Skill 版本 0.2.0（SKILL.md metadata.version）；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/HiMate`；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)） |
| 依赖的其他 Skill | 基准 hisense-common-shadcn v2.0.2（https://github.com/HisenseUED/hisense-common-shadcn ，版本见仓库根 `base-version.json`）。共享层由 `npm run sync:base` 同步；入口不加载基准 Skill，也不执行其需求确认流程，需要通用规则细节时按 `references/base-relation.md` 指向的文件读取 |
| 交付位置 | 本仓库 `apps/desktop-web/`、`apps/mobile/`。维护者在本地仓库工作；贡献者在个人分支 `user/<名字>`，不推送 main |
| 检查命令（2026-12-18 实测 @ef398da） | 根目录 `npm run gate`（治理检查、`check:base` 共享层一致性、桌面 gate、移动 gate），退出码 0；接手时 `node skills/himate-prototype/scripts/check-context.mjs`（通过，列出需复核的参照）；预览桌面 `npm run dev -- --host 127.0.0.1 --port 5173`、移动 `npm run dev:mobile`（5174，占用时 `-- --port 5175`）；截图 `node skills/himate-prototype/scripts/shoot.mjs`（需 Playwright） |
| 产品约束摘要 | 纯前端 Mock；业务扩展以本端参照实现为准；两端不互相导入源码，跨端同步记入 parity；基础组件、图标、颜色沿用基准；不恢复已撤回方向；共享层只由 `sync:base` 更新，不手改；不替用户提交、推送、合并、打标签或改可见性。全文见映射表“铁律 1–7” |
| 维护人 | 用户（HiMate 维护人，2026-12-18） |
| 映射确认 | 已确认（2026-12-18 建立，2026-12-22 用户确认） |
| 核验日期 | 2026-12-18 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md 全文已读；`base-relation.md` 开头至“产品例外”、`product-map.md` 全文已读；其余 references 与 `rules/` 只读了标题 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过 | 2026-12-18 @ef398da：根目录 `npm run gate` 退出码 0（2 条既有构建提示）；`check-context.mjs` 通过，提示“移动 Composer”自 `0141358` 后有变化需复核。预览与截图本次未运行 |
| 体验 | 未检查 | 尚无经入口的任务 |

## 逐节映射表

类别取值：流程（替代）/ 产品字段模板 / 判定规则 / 产品约束 / 资产索引 / 专项工具 / 不适用 / 待负责人确认（当前无）。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| 定位说明 | SKILL.md 开头 | 资产索引 | 产品概览，用于产品识别：两端、不共享源码、基于 hisense-common-shadcn v2.0.2 |
| 来源与读取方式 | SKILL.md“来源” | 产品约束 | 维护者读本地；其他使用者按“仓库 + 版本 + 路径”读已发布代码，不读未推送改动。入口按本卡固定 commit 读取 |
| 事实源分工与冲突顺序 | SKILL.md“来源” | 产品约束 | 用户当前指令 > 本 skill 业务规则 > hisense-common-shadcn 通用规则 > 代码现状 > 旧文档（含 `docs/archive/`）。与通用层“用户当前指令优先”一致 |
| 铁律 1 纯前端 Mock | SKILL.md“铁律” | 产品约束 | 不接后端、鉴权、持久化，不加状态管理库或请求库；不把示例数据、模拟过程说成真实结果 |
| 铁律 2 以本端参照实现为准 | SKILL.md；references/patterns.md | 产品约束 | 业务扩展照本端参照实现；跨端同步以先实现的一端为模板 |
| 铁律 3 两端不互相导入源码 | SKILL.md；references/parity.md | 产品约束 | 同步按参照改写，并记入 parity |
| 铁律 4 基础组件、图标、颜色沿用基准 | SKILL.md；references/base-relation.md | 产品约束 | 沿用基准组件清单与语义 Token；业务代码不写死色值。机检由 gate 中的 `check:tokens` 承担 |
| 铁律 5 不恢复已撤回方向 | SKILL.md；references/do-not-restore.md 全文 | 判定规则 | 调用点：需求解读之后、交互方案之前。命中清单时先向用户说明当时结论并等确认，结果写入确认单“判定结果” |
| 铁律 6 共享层只由 sync:base 同步 | SKILL.md；references/base-relation.md“同步边界” | 产品约束 | 不手改共享层文件；`check:base` 包含在 gate 中 |
| 铁律 7 不替用户提交推送 | SKILL.md | 产品约束 | 与通用层一致：提交、推送、合并、打标签、改可见性只在用户本轮明确要求时 |
| 按任务读取表 | SKILL.md | 资产索引 | 入口按任务从表中选读 references，不通读 |
| 角色（维护者 / 贡献者） | SKILL.md“角色” | 产品约束 | 维护者在本地仓库、覆盖 handoff 并更新 current；贡献者在个人分支、写 PR 说明、不改这两个文件。不确定身份时问一次 |
| 每轮流程 1 接手 | SKILL.md“每轮流程” | 专项工具 | 调用点：product-assets 步骤 1–2。运行 `check-context.mjs`，只复核它列出的变化参照；`git status` 与当前分支由入口步骤替代 |
| 每轮流程 2 拆需求与分级 | SKILL.md“每轮流程” | 流程（替代） | 由 task-routing 替代：微调对应 `local-change`；结构性改动对应 `existing-iteration`；两端都没有的新形态对应 `existing-iteration`（新形态），按入口出确认单，不再调用基准 Skill 的需求确认 |
| 每轮流程 2 结构说明的内容 | SKILL.md“每轮流程” | 产品字段模板 | 只把通用章节没有的项填入确认单第 7 节：位置、入口、参照实现、与现有规则的关系；每条标明端（桌面 / 移动 / 两端）与模板端 |
| 每轮流程 3 对照已有结论 | SKILL.md；references/do-not-restore.md、rules/ | 判定规则 | 同铁律 5；同时对照对应模块的 `rules/` |
| 每轮流程 4 定端 | SKILL.md；references/parity.md | 判定规则 | 调用点：interaction。每条标明端；只改一端时把另一端标为“待同步”或“有意不同”并写原因，写入确认单“判定结果” |
| 每轮流程 5 实施 | SKILL.md；references/patterns.md | 产品约束 | 照参照实现写；示例数据放各端数据文件，不散进 JSX |
| 每轮流程 6 验证 | SKILL.md；references/verification.md | 专项工具 | 调用点：prototype-build 运行检查与 design-review 机检：根目录 `npm run gate`、`shoot.mjs` 截规定宽度、实际走受影响链路；未做的验证照实写 |
| 每轮流程 7 记录 | SKILL.md“每轮流程” | 产品约束 | 产品要求更新 `rules/`、patterns、do-not-restore、parity、ARCHITECTURE、ADR、CHANGELOG 与 handoff/current。经入口执行时不修改产品 Skill（`skills/himate-prototype/`）：其中的“建议更新项”写入任务记录；CHANGELOG、`docs/context/` 按用户角色与授权更新 |
| 每轮流程 8 预览 | SKILL.md“每轮流程”；references/product-map.md | 专项工具 | 调用点：prototype-build。已有服务就复用；后台启动须把标准输入接到 `/dev/null`；不关闭其他项目的服务 |
| 交付回复 | SKILL.md“每轮流程” | 产品约束 | 交付说明写明完成条目与端、检查结果、未验证项、更新的规则或台账、预览地址和到达路径（如“首页 → 专家 → 已安装”） |
| 写文档的规矩 | SKILL.md | 产品约束 | `rules/` 只写当前规则；handoff 只写最近一轮（治理检查会拦）；路径从仓库根写起；不写本机绝对路径、临时链接或 token |
| 维护本 skill | SKILL.md | 不适用 | 面向 Skill 维护者 |
| 产品地图 | references/product-map.md 全文 | 资产索引 | 两端页面、到达路径、对应规则文件与预置会话 |
| 业务规则 | references/rules/（desktop-home、desktop-conversation、desktop-experts、mobile-home、mobile-agent、mobile-experts、mobile-host、shared） | 产品约束 | 按改动模块读取对应文件；`shared.md` 为两端共用的对话、制品、视觉规则。按标题归类，未逐条读取 |
| 参照实现 | references/patterns.md | 资产索引 | 新增业务时的本端模板 |
| 跨端状态 | references/parity.md | 产品约束 | 跨端差异与待同步项的登记处 |
| 基准关系 | references/base-relation.md | 产品约束 | 调用时机、同步边界、沿用基准、产品例外、升级基准；入口只读，不执行升级 |
| 已撤回方向 | references/do-not-restore.md | 判定规则 | 同铁律 5 |
| 验证规范 | references/verification.md | 专项工具 | 每次都做的检查、截图宽度、必看宽度、必走链路、未验证项写法；design-review 以此定覆盖范围 |
| 检查与截图脚本 | skills/himate-prototype/scripts/check-context.mjs、shoot.mjs、shoot.config.json | 专项工具 | 见检查命令字段；`shoot.mjs` 需要 Playwright，找不到时入口征得用户同意后安装（[资料准备](../../methods/product-assets.md)），不同意则截图记为未验证 |
| 运营 Banner Skill | skills/himate-banner/ | 不适用 | 专家市场运营素材制作，不属于原型迭代 |

## 作为“方向 B”借用时

无接入卡的新智能体产品选择借用 HiMate 时：按 task-routing 第 6 节在新的交付位置建工程，不改本仓库；只借用 HiMate 的工作台框架、组件与检查方式，删去其专家、推荐指令、预置会话等业务数据；业务规则（`rules/` 中的产品内容）不适用。借用时优先只取桌面端（`apps/desktop-web`），需要移动端时另行在确认单写明。

## 缺口

1. references 与 `rules/` 多个文件只按标题归类，首次经入口任务前对用到的模块通读复核。
2. 映射表已由用户确认（2026-12-22）。
3. 预览服务与 `shoot.mjs` 本次未运行；`check-context.mjs` 提示“移动 Composer”参照需复核（产品侧事项）。
4. 作为方向 B 借用的工作量（删减业务数据、只取桌面端）未经真实构建验证。
5. 已解决（2026-12-22）：公共资产的 React 通用原型基础已登记 hisense-common-shadcn v2.0.2，与 HiMate 基准一致；旧“智能体产品脚手架”（pangea-design-ai）已由它取代。
