# GTM 竞价策略助手接入卡（gtm）

> 2026-12-29 建立。产品入口、脚手架、路由、组件索引和检查脚本已核对，映射已由用户确认。

| 字段 | 内容 |
|---|---|
| product_id | `gtm` |
| display_name | GTM 竞价策略助手 |
| aliases | GTM 竞价策略助手、GTM竞价策略助手、竞价策略助手、gtm-bidding-prototype。英文忽略大小写。明确指向本产品的 GTM 工程、`gtm-tokens` 或 `GtmPage` 等专属资产也可识别。单独的 GTM、竞价、竞品、AI 问数等词不足以确定产品 |
| 形态 | 营销中心价格监测与经营分析应用，含业务看板、查询列表和 AI 问数。Vue 3 + TypeScript + Vite，PC 用 Naive UI、Arco 图标，移动 H5 用 Vant 4，两端用 ECharts 和共享数据层 |
| 端/角色范围 | PC 与移动端双工程，默认双端。产品经理看交互演示，开发人员复用页面和样式。覆盖我品价格巡检、竞品价格监控、重点产品表现、竞品上新、每日重点工作和 AI 问数 |
| 来源仓库 | https://github.com/HisenseUED/GTM ，Skill 在仓库根目录，名称 `gtm-bidding-prototype` |
| 固定 commit | `81232ee50f1c0ad37468bbd87c4e20823419d8ff`（main，2026-12-29，CHANGELOG 记为 v1.1.0，未见版本标签） |
| 本机位置 | 维护者本机为 `~/Code/GTM`。其他机器按[资料准备](../../methods/product-assets.md)下载登记 |
| 依赖的其他 Skill | 无。Node ≥18、pnpm 9，PC 依赖内网私有包 `@jhkfe/ant-design-vue`、`@jhkfe/op-ui` |
| 交付位置 | 用户指定的独立工作目录，完整复制 `assets/templates/gtm-starter/`。已有工程按授权范围迭代。交付可运行工程与页面直达链接 |
| 检查命令 | 从资料目录运行 `bash scripts/scaffold.sh <目标目录> --no-install`，在工程内锁定安装并运行 `node scripts/gen-gtm-tokens.mjs --check`。从资料目录执行 `bash scripts/preview.sh <工程目录> both`，按范围改用 `pc` 或 `mobile`。依赖限制见下表 |
| 产品约束摘要 | 复用既有页面、组件和 shared 数据层。PC 与移动端分别实现视图，共用筛选口径、数据请求和导出逻辑。默认 demo 模拟数据，纯前端 |
| 维护人 | 映射由用户确认（D-19） |
| 映射确认 | 已确认（用户，2026-12-29） |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 已核对 | 已读入口、需求、页面目录、扩展、门禁和预览文档。设计系统按端与页面选读 |
| 资源 | 可解析 | 已定位 62 份参考文档、脚手架、共享数据层与两端路由 |
| 工程 | 部分通过 | 仓库外副本初始化和 55 项 token 同步检查通过。pnpm 9.15.9 严格安装因移动端锁文件差异失败，普通安装在公共源获取 `@jhkfe/ant-design-vue` 时返回 404。仅含 mobile、shared 的临时副本安装及 demo 构建通过，有 Tailwind 内容配置、分包体积等警告 |
| 体验 | 部分检查 | Chromium 375px 验证每日重点工作、我品价格巡检、竞品价格监控及 AI 问数首屏，无控制台报错或页面横向溢出。未验证完整问答、PC、双端预览与真实需求 |

## 逐节映射表

路径相对产品仓库。下表中的 `packages/` 和工程脚本相对 `assets/templates/gtm-starter/`。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| 产品识别 | SKILL.md 定位、references/overview/page-catalog.md | 判定规则 | 商品到手价、月度底价、零售渠道巡检和竞品上新属于 GTM 业务。广告投放预算、广告系列、CPA 和平台出价按[海外投放助手](hilnsight.md)核对。仅说“竞价策略”时先核对工程和业务对象，无法唯一识别时按通用路由处理 |
| 任务路径 | SKILL.md 两阶段强制门、references/overview/requirement-intake.md | 流程（替代） | 原样预览整套 demo 可直接准备副本和预览。新建系统、模块、页面或调整结构先出统一确认单，确认后下一轮实施。已确认范围内的增量、纯样式或文案微调按局部修改处理 |
| 需求规格化 | references/overview/requirement-intake.md | 产品字段模板 | 先查已有页面，最多两轮集中澄清。第 1–6 节写用户、端、页面结构、导航权限、筛选、明细、AI 总结、导出和弹层。第 7 节补页面、路由、模式、复用或新建、参考页、数据口径和演示量。新增组件说明理由，假设写入第 8 节 |
| 工程模板 | SKILL.md 模板、assets/templates/gtm-starter/ | 资产索引 | 工程识别以 `packages/shared/src/constants/gtm.ts` 的 `GTM_AGENT_NAME` 与两端 `src/views/gtm/` 为准。入口为 `packages/web`、`packages/mobile`，共享代码在 `packages/shared` |
| 页面清单 | references/overview/page-catalog.md、两端 `src/router/index.ts` | 资产索引 | 首页 `#/daily-work`，列表 `#/price-inspection`、`#/competitor-monitor`、`#/key-model`、`#/launch`，问数 `#/chat`。移动另有 `#/evidence` 和 `#/launch-detail`。按实际路由核对入口 |
| 页面模式 | references/design-system/patterns/README.md、references/design-system/mobile/patterns/README.md | 判定规则 | 多模块共用筛选选每日重点工作看板，筛选加明细选价格巡检列表，无筛选分页参考历史对话。优先复用同端页面，默认 PC 每页 15 条、移动每页 10 条 |
| 业务口径 | references/overview/page-catalog.md、packages/shared/src/api/gtm/mock-data.ts | 判定规则 | 模拟数据中到手价除以月度底价，≤95% 严重，>95% 且 <98% 紧急，≥98% 且 <100% 一般，≥100% 正常。仅待处理项可忽略。真实口径以业务确认结果为准 |
| 数据与扩展 | references/overview/new-page-guide.md、packages/shared/src/composables/gtm/ | 产品约束 | 复用 shared 的类型、接口、`demo-api.ts`、筛选与导出工具。按端注册路由和菜单，核对权限开关，移动端按需保留页面状态。新增组件同步文档和画廊 |
| PC 组件 | references/design-system/components/README.md、references/design-system/components/gtm-modal.md | 产品约束 | 使用 `GtmPage`、`GtmSection`，标题栏按刷新、导出、页面操作排列。弹窗用 `GtmModal`，表单带分割线，纯文字用 xs。沿用全局主题尺寸 |
| 移动组件 | references/design-system/mobile/README.md、references/design-system/mobile/patterns/sheets-and-flows.md | 产品约束 | `GtmSubBar`、滚动区与下拉刷新。按 375px 设计稿写 px，图表用 `useRemScale().px`。弹层用 `GtmSheet` 或 `GtmPagePopup`，图标用 `gtm-icon` |
| 查询与状态 | references/design-system/patterns/data-flow.md、references/design-system/mobile/patterns/data-flow.md | 产品约束 | 数据块用 `GtmState` 表达加载、失败重试和空态，业务页底部用 `GtmDataSource`。筛选草稿与已提交值分离，PC 点查询、移动点确定后回到第 1 页。导出沿用已提交条件 |
| AI 问数 | packages/shared/src/composables/gtm/use-gtm-qa-chat.ts、两端 `src/views/gtm/chat/` | 资产索引 | 按实际场景核对澄清、引用追问、执行过程和数据结果块。问数和 AI 总结按适用的智能体规则走查，常规列表按业务页面核对 |
| 主题取值 | references/design-system/components/tokens.md、packages/shared/src/styles/gtm-tokens.less | 产品约束 | Less 用 `@gtm-*`，JS 用 `GTM_COLORS`。PC 主色 #00AAA6，移动主色 #22BBB3，移动 JS 用 `primary5`。改源 token 后运行 `pnpm gen:tokens`，核对生成文件 |
| 初始化与安装 | scripts/scaffold.sh、scripts/_pnpm.sh、assets/templates/gtm-starter/.npmrc.example | 专项工具 | 只在空目录初始化。优先用 pnpm 9 执行 `pnpm install --frozen-lockfile`。模板锁文件落后于移动端依赖，确认可更新交付副本后用 `--no-frozen-lockfile` 并记录差异。配置已授权的公司包源，避免写入仓库 |
| 检查与交付 | references/overview/quality-gates.md、references/overview/preview-and-delivery.md、scripts/preview.sh | 专项工具 | 默认静态预览检查 token 和所选端 demo 构建。按实际端口核对 `/gtm/#/daily-work`、`/gtm/m/#/daily-work` 和改动页。用 `preview.sh status <工程目录>` 查状态，`preview.sh stop <工程目录>` 停止本次服务。按端检查新增类型错误和浏览器交互 |
| 模板维护 | references/overview/maintenance-and-publish.md、scripts/sync-template.sh | 不适用 | 仅作维护参考。模板同步、发布和产品仓库修改须单独授权 |

## 缺口

- `preview.sh` 即使选 mobile 也会检查 PC 依赖。完整预览需要公司内网包源。移动端独立验证时使用仅含 mobile 与 shared 的临时副本，在 `packages/mobile` 执行 `./node_modules/.bin/vite build --config vite.config.ts --mode demo`。
- 价格巡检页 `packages/mobile/src/views/gtm/price-inspection/inspection-rules.vue` 和共享常量 `packages/shared/src/constants/gtm.ts` 将 98% 归为紧急，且未覆盖恰好等于月度底价的情况。模拟数据 `judgeLevel` 分别判为一般和正常。涉及预警判定时将这两个边界列入确认单，不自行改业务口径。
- 移动主色用于文字或浅色背景时须核对 P-C6b。
