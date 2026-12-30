# 信天翁接入卡（xintianweng）

| 字段 | 内容 |
|---|---|
| product_id | `xintianweng` |
| display_name | 信天翁 |
| 形态 | 桌面端为 Vue 3 业务页面与报表，移动端为 HTML/CSS 页面与组件校准。两端使用各自的组件和主题 |
| 端/角色范围 | PC 商城、列表、详情、表单、经营看板与报表。APP 移动页面、组件与移动报表。按任务选端，双端任务共用一份确认单 |
| 来源仓库 | https://github.com/HisenseUED/xintianweng ，两个 Skill 均在 `skills/` 下 |
| 固定 commit | `aff8bbea1dea4579fc7cca73dbf9ba1cb4990ac1`（分支 `main`，标签 `v1.0.0`） |
| 依赖的其他 Skill | 无。PC 按目标工程实际接入情况使用盘古组件，移动端引用项目 CSS 变量 |
| 交付位置 | 用户指定的目标工程。PC 在现有路由与组件目录交付 Vue 页面，移动端在现有页面及对应样式中修改。双端分别注明入口和预览方式 |
| 检查命令 | PC 从目标工程读取并执行已有类型检查、构建和测试脚本。移动端按项目预览方式打开目标页面，核对 CSS、资源加载、交互和截图。记录实际命令、结果与缺口 |
| 产品约束摘要 | PC 还原 Figma 先确认图层与组件映射。移动端只使用已核实的变体和资源。报表先核对集团报表规则，各端按自己的工程实现 |

## 选端与交付

- 先按用户指定的端或 Skill 名选取。未指定时，在已确认属于信天翁的目标工程内核对页面。Vue 3 业务页与全局壳层指向 PC，移动端 `demo/index.html`、`demo/design-tokens.css` 与组件索引一致时指向 APP。
- 两端都存在、证据冲突或只有资料仓库时，先确认目标端。用户指定双端时，在同一份确认单分别列出入口、组件、变量、交互差异和验收项。按端分别验证。
- PC 根目录为 `skills/albatross-pangea-ui/`，APP 根目录为 `skills/albatross-mobile-component-system/`。下表路径相对各端根目录。只读目标端的入口和相关章节。移动报表额外读取 PC 报表资料。
- PC 按 Figma 还原页面或组件时，即使是局部修改也走 `existing-iteration`，先确认识别清单。APP 按通用任务路由区分局部修改和新增页面。
- 先核对目标工程的组件、样式和运行方式。仅有设计资料时可做方案和规范走查。需要构建时先落实目标工程，缺失文件只暂停依赖它的步骤。

## 逐节映射表

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| PC 目标与执行顺序 | PC `SKILL.md` | 流程（替代） | 统一入口组织确认和交付。还原 Figma 时先读设计节点、截图与工程，局部还原也须确认后再改代码。交付附还原差异报告 |
| PC 图层识别 | PC `SKILL.md` 执行顺序、检查清单 | 产品字段模板 | 在确认单第 4、7 节列出节点层级、来源、变体、尺寸、颜色原值与 Token、字号、行高、字重、圆角、间距、图标和图片。差异及未确定项列入第 8 节 |
| PC 组件来源 | PC `SKILL.md` 组件来源决策 | 判定规则 | 优先复用业务组件，按实际 API 使用已接入盘古组件，保留现有手写结构。缺失时标记 `[手写组件]`。新增公共组件或替换现有组件先确认 |
| PC 全局壳层 | PC `references/global-shell.md` | 产品约束 | 复用 PageHeader、Nav、Footer。核对 1188px 内容最大宽度和各区高度 |
| PC 组件索引 | PC `references/common-components.md`、`references/business-components.md`、`references/checkout-components.md`、`references/display-components.md`、`references/feedback-components.md`、`references/form-components.md` | 资产索引 | 按通用、业务、结算、展示、反馈或表单场景查组件，核对项目中真实的导入路径和属性 |
| PC 图标 | PC `references/icon-components.md`、`references/icon/` | 资产索引 | 按图标名与尺寸查原文件，缺失时登记待补资源 |
| PC 样式与输出 | PC `SKILL.md` Token 规则、Vue 输出规范 | 产品约束 | 优先使用工程变量，按产品规则核对浅绿 `#E4F8F7`。Vue 3 使用 `<script setup>`，沿用 JS/TS 约定和图层顺序。仅在组件属性不足时补局部样式。新增依赖、模拟数据、接口和动画须有明确授权 |
| 报表适用范围 | PC `references/report-ui-components.md`、`references/report-ui/report-spec.md` | 判定规则 | 报表、经营看板、会议大屏、移动报表和使用 Pangea 3 的页面先读报表组件规范。报表与商城规则冲突时按报表规范处理 |
| 报表语义与布局 | PC `references/report-ui-components.md` | 产品约束 | 红色表示改善，蓝色 `#1890FF` 表示恶化，反向指标注明反向。核对指标语义、图表条数、筛选器和标签层级。PC 使用 24 列栅格，边距与槽宽默认 12px。移动报表沿用指标语义和图表规则，控件与布局按移动端资料核对，冲突项先确认 |
| 报表资源 | PC `references/report-ui/data-index.md`、`references/report-ui/icons/`、`references/report-ui/集团报表UI组件库.html` | 资产索引 | 按索引查看变体、颜色和图标，浏览器打开 HTML 查看组件示例。PC 交付 Vue 页面 |
| APP 使用方式与检查 | APP `SKILL.md`、`references/README.md` | 流程（替代） | 在统一流程中按任务选读资料，交付前核对变体、图标、样式来源和页面校准结果 |
| APP 组件与状态 | APP `references/component-specifications.md`、`references/source-index.md` | 判定规则 | 按已核实的 Figma 节点与工程文件匹配合法组合。事件由业务代码提供，未核实的交互、状态和数值列为待确认 |
| APP 页面与主题 | APP `references/design-tokens.md`、`references/implementation-guidelines.md` | 产品约束 | 对照目标工程 `demo/design-tokens.css` 与现有页面 CSS。主题用 `--primary-5`，按校准规则最小修改。核对底部按钮间距及安全区，Demo 避免重复留白 |
| APP 图标 | APP `references/icon-index.md`、`references/icons/` | 资产索引 | 按索引确认用途与路径，引用真实资源 |
| APP 图标维护 | APP `references/update-icon-index.py` | 专项工具 | 仅在获准维护产品资料并修改图标后运行，复核新增图标用途。页面任务只读索引 |

## 走查与缺口

- Web 对话框执行 W-01，正文对比度执行 P-C6b。P-C2 仅用于采用 Pangea 的工程，P-C9 仅用于采用 Pangea 主题包的工程。产品规则与强制项冲突时记录差异并按冲突流程处理。
- 两端资料均缺少可直接构建的业务工程。PC 需要实际项目组件、路由与脚本。APP 需要目标项目的 `demo/index.html`、`demo/design-tokens.css`、`demo/app.js` 和页面样式。缺失时记录受影响的检查项。
- 集团报表规范引用的 48 张图片未随包提供。涉及这些示例时，先核对文字规则与组件库，缺少的视觉依据标为待核实。
