# 海外投放助手接入卡（hilnsight）

> 2026-12-29 建立。产品入口、模板、检查命令和工作台关键交互已核对，映射已由用户确认。

| 字段 | 内容 |
|---|---|
| product_id | `hilnsight` |
| display_name | 海外投放助手（Hilnsight） |
| aliases | 海外投放助手、海外智能投放助手、海外广告投放助手、广告投放 AI 助手、Hilnsight、hilnsight-prototype。英文忽略大小写。工程用 `package.json` 的 `overseas-ads-agent-starter` 和 `src/views/WorkbenchView.vue`、`src/views/AdminView.vue` 共同识别。仅提及投放平台、图表、预算或通用智能体组件时不自动匹配 |
| 形态 | 沉浸式对话工作台，含会话侧栏、对话区、按需打开的产物面板。管理中心为独立后台视图。Vue 3 + TypeScript + Vite + Element Plus + ECharts，响应式 Web |
| 端/角色范围 | 投放优化人员使用工作台，管理人员配置用户、智能体、权限、数据源和元数据。覆盖 Google Ads、Meta Ads、TikTok Ads 的诊断、优化和素材场景 |
| 来源仓库 | https://github.com/HisenseUED/Hilnsight ，Skill 在仓库根目录，名称 `hilnsight-prototype`。原候选“海外智能投放助手”沿用为别名 |
| 固定 commit | `29da32791396e28376d297e97cb167a05bace5a0`（main，2026-12-29，CHANGELOG 记为 v1.0.0，未见版本标签。模板 package 版本为 0.1.0） |
| 本机位置 | 维护者本机为 `~/Code/Hilnsight`。其他机器按[资料准备](../../methods/product-assets.md)下载登记 |
| 依赖的其他 Skill | 无。交互参考智能体指南 V1.4，按当前质量基线核对适用规则 |
| 交付位置 | 用户指定的独立 Vue 工程。新建时复制 `assets/templates/vue-starter/`，保留完整工作台和管理中心，避免覆盖已有工程 |
| 检查命令 | 在交付工程运行 `npm ci`、`npm run gate`、`npm run dev`。按实际输出给出预览链接。详见下表 |
| 产品约束摘要 | 本地模拟数据，Vue 组合式 API，Element Plus 组件、Arco 图标、Pangea 映射变量、SCSS scoped、vue-echarts。写操作按风险确认。复用已有对话与数据结果组件 |
| 维护人 | 映射由用户确认（D-19） |
| 映射确认 | 已确认（用户，2026-12-29） |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 已核对 | 已读入口、需求、交互、工程、扩展、门禁及页面索引，组件、主题与业务文档按任务选读 |
| 资源 | 可解析 | 18 份参考文档、模板及检查脚本均已定位。核对了工作台、管理中心、对话剧本、图表与确认卡 |
| 工程 | 通过 | 仓库外副本 `npm ci`、`npm run gate` 退出 0，Vite 预览正常。构建有 Sass 旧 API 和分包体积警告 |
| 体验 | 部分检查 | Chromium 验证付费 ROI 诊断、运行态、结果、折线图和全量数据。1440/850px 面板并排，700/375px 全屏。调整预算与出价时输入禁用，取消后恢复并回写结果。无控制台错误。未验证管理中心、完整无障碍检查及真实需求 |

## 逐节映射表

路径相对产品仓库，`src/` 相对 `assets/templates/vue-starter/`。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| 触发描述 | SKILL.md 头部 | 不适用 | 由本卡别名和工程特征识别，业务词仅用于定位已识别产品内的场景 |
| 定位与交付 | SKILL.md 定位、第二道门、预览与交付 | 产品约束 | 交付可运行工作台，首屏可发起委托，至少走通一次执行、结论与可查看产物。图表在对话内展示，数据用 mock |
| 维护说明 | SKILL.md 维护说明 | 产品约束 | 涉及共用模板、规则、主题或预置剧本的维护，须先取得产品仓库修改授权，再改源文件、验证并同步到交付工程。普通原型在授权副本中实现，维护事项单独记录 |
| 两阶段确认 | SKILL.md 两阶段强制门、references/overview/requirement-intake.md | 流程（替代） | 新建工作台、页面或场景按入口确认单执行。最多两轮集中澄清，确认单在回复中展示，用户明确确认后下一轮才初始化、安装或写代码。已确认范围内的纯样式或文案微调按局部修改处理 |
| 确认内容 | references/overview/requirement-intake.md | 产品字段模板 | 第 1–6 节写明助手名称、能力边界、会话区、对话区、产物区、每个场景的输入、反馈、过程、风险和验收。第 7 节补平台、账户、指标口径、图表类型、配置与 mock 覆盖情况及需扩展项。假设列入第 8 节 |
| 技术与视觉 | SKILL.md 固定技术约定、references/theme/design-tokens.md | 产品约束 | 使用 `<script setup lang="ts">`、ref/reactive 与 provide-inject。复用 Element Plus，Arco 仅按需导入图标。取值走 `--el-*` 与 `--ads-*`，主色 #00AAA6，业务样式用语义类与 scoped SCSS |
| 四层模型 | SKILL.md 四层信息模型、references/overview/interaction-design.md | 判定规则 | 需求先归入委托、对话、过程或产物，明确每层入口与结果。首屏给 3–5 个推荐场景，每轮有身份标识。执行中展开，完成后收起，按复杂度展示层级 |
| 澄清与风险 | references/overview/interaction-design.md §§3–5、references/domain/ad-scenarios.md | 产品约束 | ≤2 项用自然语言，>2 项或枚举用表单。产品澄清卡仅提交，按产品约束记录与 A-3.3 建议的差异。只读诊断直接执行，素材采用需确认。预算、出价、暂停、发布、批量操作用强确认卡，列明对象、动作、影响范围、后果和操作人。待决定时阻断新指令，决定后同轮回写 |
| 业务口径 | references/domain/ad-glossary.md、references/domain/ad-platforms.md | 判定规则 | 按平台核对账户层级、指标定义、单位和时间范围。口径不明先澄清，避免跨平台套用同一字段 |
| 工程与扩展 | references/overview/project-structure.md、references/overview/extension-map.md | 资产索引 | 优先用 `src/data/scenarios.ts` 配剧本，`src/data/charts.ts` 配数据，`src/i18n/index.ts` 管中英文。新增类型查 `src/types/conversation.ts` 和对应组件 |
| 根视图 | references/pages/README.md、references/pages/workbench.md、references/pages/admin.md | 判定规则 | 通过 `useAppView` 切换工作台和管理中心。管理中心以内部页状态切换列表和二级页，权限及元数据保留上级对象上下文。未实现菜单用 `StubPage`，不得算已实现 |
| 布局 | references/components/shell/README.md、src/views/WorkbenchView.vue | 产品约束 | 面板打开时 ≥980px 侧栏停靠，740–979px 侧栏为抽屉，<740px 产物全屏。面板关闭时 ≥660px 可停靠侧栏。切换对话时清理上轮产物 |
| 对话与过程 | references/components/conversation/README.md、references/components/process/README.md | 资产索引 | 查 `Composer`、`WelcomeScreen`、`AssistantMessage`、澄清与确认卡、`ExecutionProcess` 和错误兜底。状态按当前轮次呈现，防止历史消息保留待处理提示 |
| 图表与产物 | references/components/artifact/README.md、references/theme/echarts-theme.md | 资产索引 | 轻量图表用 `ChartBlock`，表图切换用 `DataResultBlock`。全量数据入口打开 `FullDataPanel`。图表使用主题色、标题与文字摘要。通用 `ArtifactPanel` 尚未接入 |
| 管理中心 | references/components/admin/README.md | 资产索引 | 查 `AdminView`、用户、智能体、权限、数据源、元数据组件，复用 `adminStore.ts` 模拟状态与 `admin.scss` |
| 质量检查 | references/overview/quality-gates.md、scripts/check-tokens.mjs、assets/templates/vue-starter/package.json | 专项工具 | 工程内 `npm run gate` 运行颜色检查、vue-tsc 和 Vite 构建。按产品 G0–G9 逐项走查，另做通用智能体自查。检查过程、产物、风险阻断、四档宽度、键盘、对比度与图表替代说明 |

## 缺口

- 直接指定付费 ROI 口径时能看到执行过程。先问“为什么 ROI 下降了”再提交口径时，`onClarifyResolve` 直接展示结果，未播放执行过程。涉及澄清时须分别验证这两条路径。
- 产品文档注明侧栏尚未同步待批准状态。当前验证只覆盖确认卡与输入区，侧栏状态需单独检查。
- 产品文档对区块和示例剧本的描述以对应模板源码为准。借用组件时按方向 B 清理投放业务内容，产品维护仍须单独授权。
