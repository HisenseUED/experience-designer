# 数字化门店AI+ 接入卡（digistore-ai）

> 2026-12-29 建立。已核对产品入口、模板、脚本和路由，映射已由用户确认。

| 字段 | 内容 |
|---|---|
| product_id | `digistore-ai` |
| display_name | 数字化门店AI+（数字化门店的 AI 版本） |
| aliases | 数字化门店AI+、数字化门店 AI 版、数字化门店AI、DigiStoreAI、hidigistore、hidigistore-prototype、DataMind。忽略英文大小写、空格及全半角加号。工程识别用 `package.json` 的 `hi-digistore` 与 Vite 基路径 `/hidigistore/` 共同核对。仅提到“数字化门店”、门店分析、报表、AI 问答或组件库时不匹配。原版数字化门店仍为独立候选 |
| 形态 | 经营分析智能体，PC Web 与移动 H5 共用 Vue 3 + Vite + TypeScript + Pinia 工程。PC 有业务页和对话面板，移动端有独立问答页。按实际页面判定内容形态 |
| 端/角色范围 | ≥540px 为 PC，<540px 为移动端。默认演示角色为营销中心总经理。按角色和端分流首页，其他页面按路由表确认可见范围 |
| 来源仓库 | https://github.com/HisenseUED/DigiStoreAI ，Skill 在仓库根目录，名称 `hidigistore-prototype` |
| 固定 commit | `a3b36422aa2faddb7f7d3470374ad13278c66c9a`（main，2026-12-29，CHANGELOG 记为 v1.0.0，未见版本标签） |
| 本机位置 | 维护者本机为 `~/Code/DigiStoreAI`；其他机器按[资料准备](../../methods/product-assets.md)首次使用时下载登记 |
| 依赖的其他 Skill | 无。Node ≥20，模板自带 lockfile 与本地模拟数据 |
| 交付位置 | 用户指定的工程目录。仅预览新副本时默认工作区根目录下 `hidigistore/`。已有工程按授权范围修改，初始化目标非空时先确认，不覆盖。资料目录只读 |
| 检查命令 | 从资料目录执行 `bash scripts/init-project.sh <目标目录>`。目标工程内执行 `npm ci`、`npm run gate`，修改带 spec 的组件时加 `npm test`。预览与双端检查见下表 |
| 产品约束摘要 | PC 用 Element Plus，移动用 Vant 4。沿用 `--dm-*` 与 Tailwind，数据放 `src/mock`，保留 API 签名与 SSE 协议。单工程双端，纯前端演示 |
| 维护人 | 映射由用户确认（D-19） |
| 映射确认 | 已确认（用户，2026-12-29） |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 已核对 | 入口、四份 overview、三份 conventions、脚本和模板已定位。组件细则按任务读取 |
| 资源 | 可解析 | 模板和七份引用文档均存在，已核对路由、角色、主题和组件目录 |
| 工程 | 通过 | 仓库外副本初始化、`npm ci`、`npm run gate`、`preview.sh` 均退出 0。构建有分包体积等警告。预览脚本返回链接后，当前终端结束时后台进程退出，改用同一会话内的 Vite 本地服务完成浏览器检查 |
| 体验 | 部分检查 | Chromium 默认角色首页 375/539px 到达 `/app-home`，540/1440px 到达 `/new-home`，无控制台错误或页面横向溢出。未验证其他角色、业务链路、单测或真实需求 |

## 逐节映射表

以下路径相对产品仓库，`src/` 相对 `assets/templates/hidigistore-starter/`。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| 触发描述 | SKILL.md 头部 | 不适用 | 使用本卡别名与工程识别条件，通用业务词不能单独触发 |
| 定位与范围 | SKILL.md 定位 | 资产索引 | 完整 demo 含首页、指标、门店分析、报表、报告、预警、推送、问题跟踪和 AI 问答 |
| 仅预览 | SKILL.md 流程 A | 判定规则 | 只要求生成或预览原样 demo 时直接按下方工具操作，已存在的授权工程可直接预览。交付链接和双端查看方式，无需确认单。涉及页面改动则进入迭代 |
| 页面迭代 | SKILL.md 流程 B | 流程（替代） | 新增或修改页面、模块均按 `existing-iteration`。用入口的一份确认单，确认前只读分析，确认后再初始化、安装、实现和预览 |
| 确认内容 | SKILL.md 流程 B | 产品字段模板 | 第 1–6 节覆盖目标页、端、入口与路由、结构与交互、按端组件及复用点、模拟数据、现有页面影响和验收条件。第 7 节补角色可见性、首页分流、双端差异和新增数据来源，已写过的字段只引用 |
| 固定约定 | SKILL.md 固定约定 | 产品约束 | 共享工程，页面壳与分端实现分离。示例数据集中维护，保留接口与流式协议 |
| 文档入口 | SKILL.md 索引 | 资产索引 | 依下列七份文档按需读取，优先核对当前模板源码 |
| 工程与页面 | references/overview/project-structure.md | 资产索引 | 查端、路由和模块，按 `src/router/index.ts` 与 `src/views/` 核实。普通页面用 `MainLayout` 子路由，独立布局按已有路由处理 |
| 首页分流 | src/router/index.ts、src/mock/org.ts | 判定规则 | 网格经理、办事处经理走双端 `/home`，其他角色 PC 走 `/new-home`、移动走 `/app-home`。角色不明且影响方案时在确认单中澄清 |
| 演示数据 | references/overview/demo-mode.md | 产品约束 | 使用 demo 模式与 `VITE_USE_MOCK=true`，在 `src/mock/index.ts` 注册模拟接口。角色、指标、内容、对话分别查 `org.ts`、`metrics.ts`、`content.ts`、`chat.ts` |
| 扩展入口 | references/overview/extension-map.md | 资产索引 | 页面壳在 `src/views/`，分端实现查 `src/components/<模块>/pc`、`app`、`shared`。导航查 `src/layouts/MainLayout.vue`，对话查 `src/components/LangGraph/` 与 `src/stores/chat.ts` |
| 工程约定 | references/conventions/project-conventions.md | 产品约束 | 按任务读取命名、路由、样式、接口、权限和图标规范。演示模式使用本地模拟身份，沿用现有权限组件 |
| 双端组件 | references/conventions/responsive-components.md | 产品约束 | 以 540px 和 `useDevice()` 为准。同一视口同类组件只用一套，移动端禁用 `el-table`、`el-dialog`、`el-date-picker`，PC 禁用 `van-popup`。移动弹层优先复用 `Common/MobPopup.vue` |
| 界面取值 | references/conventions/ui-design-spec.md | 产品约束 | 按页面查卡片、指标、对话、筛选等对应章节。取值核对 `src/styles/index.css` 和 `src/styles/vant-theme.css`，断点以工程实值为准 |
| 初始化与预览 | scripts/init-project.sh、scripts/preview.sh | 专项工具 | 目标目录用绝对路径。先锁定安装，再从资料目录执行 `bash scripts/preview.sh <目标目录>`，核对实际端口与 `/hidigistore/`。脚本监听全部网卡，需仅限本机或后台退出时用持久会话在工程内运行 `npm run dev -- --host 127.0.0.1`。交付前复查链接，结束时只停止本次启动的服务 |
| 检查 | references/overview/quality-gates.md | 专项工具 | 构建与适用单测通过后，确认首页无白屏及控制台错误，分别在 ≥540px 和 <540px 检查改动页。单端页面检查另一端入口与可见性。`npm run type-check` 有历史问题，新增类型错误需修复 |
| 维护 | SKILL.md 维护、README.md、CHANGELOG.md | 不适用 | 仅核对来源、版本及模板差异，产品仓库变更须单独授权 |

## 缺口

- 产品主色 `--dm-primary: #2DBDB6` 与 F-C1 的 `#00AAA6` 不同，白字配产品主色的对比度约 2.32:1。涉及主题或文字时按 G-07 记录差异，核对 P-C6b，受影响的取值先确认。现有其他产品的例外不适用于本卡。
- 产品的 `gate` 只验证 demo 构建。双端交互、智能体回复过程、权限及取值仍需按任务走查。
