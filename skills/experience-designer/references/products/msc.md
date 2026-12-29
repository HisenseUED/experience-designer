# MSC 接入卡（msc）

> 状态：2026-12-29 建立，映射经用户确认，未经真实任务验证。SKILL.md、`centers/_index.md`、各中心 README、`mobile/GUIDE.md` 主要章节已读；references 下的组件与模式文档按标题归类，见缺口。

| 字段 | 内容 |
|---|---|
| product_id | `msc` |
| display_name | MSC（全球营销技术云平台 / 全球营销云中台） |
| aliases | MSC、全球营销技术云平台、全球营销云中台、营销云中台、营销中台、pangea-msc-vue。仅在用户提到以上名称，或工程含 `src/components/msc/`、由 MSC 中心模板起步时匹配。只说“订单中心”“结算中心”“样机管理中心”“素材中心”而没提 MSC 时，先问是不是 MSC 的中心；只说“中后台”不匹配本卡（那是盘古3.0） |
| 形态 | PC 中后台 Web（Vue 3 + Vite + TypeScript + Arco Design Vue + Pangea 主题包，在标准 Pangea 上叠加 MSC 定制样式）；结算中心另有移动端 H5（Vue 3 + Vant 4，`--m-*` token）。非智能体产品，纯前端 mock |
| 端/角色范围 | 按中心划分：订单中心、样机管理中心、素材中心、结算中心（PC 暂无代码模板），其他新中心走通用流程。移动端只支持结算中心。使用者两类：PM（mock 高保真 demo，默认交付单个 HTML）与开发工程师（对接既有接口） |
| 来源仓库 | https://github.com/HisenseUED/MSC ；Skill 在仓库根目录（`SKILL.md` 的 name 为 `pangea-msc-vue`）。取代产品目录候选中的 `xueting2026/pangea-msc-vue` 与“MSC-结算中心（移动端）”（后者已并入本仓库 v1.4.0） |
| 固定 commit | `bf8de326daa0c080dcf31d4c92f66ae9e3850d09`（2026-12-29，`main`，仓库唯一提交，Skill 版本 v1.4.0，见其 CHANGELOG；SKILL.md 无 metadata.version）；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/MSC`；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)） |
| 依赖的其他 Skill | 无运行依赖，自包含。由 `pangea-design-vue`（盘古3.0）派生并叠加 MSC 定制样式；脚手架拿不到本地副本时的备选下载地址指向 `HisenseUED/pangea-design-skill`。两张卡不同时采用：MSC 任务只按本卡 |
| 交付位置 | 用户指定的目标目录：PC 从 `templates/project-starter/` 复制完整工程；结算中心移动端从 `mobile/templates/project-starter/` 复制。PM 场景默认再交付单个 HTML（`npm run build:embed` 产出的 `dist/index.html` 复制为 `<目标目录>/<需求名>.html`）。不写入资料目录 |
| 检查命令（2026-12-29 @bf8de32 在仓库外副本实测） | PC：`npm ci`；`npm run gate`（check-tokens + vue-tsc --noEmit + vite build）；交付 `npm run build:embed`，再用浏览器 `file://` 打开逐个路由点一遍；预览 `npm run dev`。移动端：`npm ci`；`npm run typecheck`；`npm run build:embed`；无取值机检。素材中心预览：`bash <本机路径>/centers/material-center/preview.sh <目标目录>`（必须传目标目录，默认值按 `.kiro/skills/` 安装位置推算） |
| 产品约束摘要 | 颜色只用语义 token / 调色板变量，圆角用 `var(--border-radius-*)`，主色 `#00AAA6`；只用 Arco Vue 组件，业务图标从 `@arco-iconbox/vue-pangea-mobile` 命名导入，组件内建图标不替换；页面是全局 Layout 的子路由，不重写 Layout；MSC 定制样式默认套用；对话框宽度只用 520/720/1000（确认类 400）；表单附件上传用 `MscAttachmentUpload`；模板内不写 TS 注解，派生用 `computed`；纯前端不写后端；移动端只用 Vant 4 与 `--m-*`，不与 PC 混用。全文见映射表 |
| 维护人 | 联络线索（飞书清单登记，不入库）；映射由用户确认（D-19） |
| 映射确认 | 已确认（用户，2026-12-29） |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md 全文、`centers/_index.md`、订单中心与结算中心 README、素材中心 `preview.sh`、`mobile/GUIDE.md` 主要章节已读；`references/` 的组件、模式、design.md、design-tokens.md，各模板卡片 `template.md`，结算中心业务资料只按标题归类 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 部分通过 | PC 脚手架：`npm ci`、`vue-tsc --noEmit`、`vite build`、`build:embed` 退出码 0，单个 HTML（约 1.4 MB）用 `file://` 打开正常、无脚本错误；但 `npm run gate` 退出码 1，`check-tokens` 拦截脚手架自带 `src/pages/Dashboard/index.vue:420` 的 `border-radius: 10px`（MSC 定制样式规定 KPI 图标芯片圆角 10px，与机检冲突），见缺口。移动端脚手架：`npm ci`、`npm run typecheck`、`npm run build`、`build:embed` 退出码 0，单个 HTML 用 `file://` 打开无脚本错误。中心模板与素材中心预览未运行 |
| 体验 | 未检查 | 尚无任务 |

## 逐节映射表

类别取值：流程（替代）/ 产品字段模板 / 判定规则 / 产品约束 / 资产索引 / 专项工具 / 不适用 / 待负责人确认（当前无）。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| frontmatter 触发描述 | SKILL.md 头部 | 不适用 | 面向工具的触发描述；其中“默认交付单个 HTML”“结算中心手机端”见下方对应行 |
| 第 0 步 开场提问 | SKILL.md“第 0 步：PM 开场提问” | 产品字段模板 | 写入确认单第 7 节：中心（订单 / 结算 / 样机管理 / 素材 / 其他）；端（电脑 / 手机，手机只支持结算中心）；参考模板及用法。MSC 的模板用法也叫 A/B/C（A 基于它改 / B 参考风格结构 / C 不参考），确认单里写成“模板用法：基于它改 / 参考 / 不参考”，不与入口的实现方向编号混用。能从对话确定的项不再问，与澄清问题一并打包 |
| 开场分流规则 | SKILL.md“分流规则” | 判定规则 | 调用点：product-assets 步骤 5。按中心与端决定读哪个中心 README、模板卡片或 `mobile/GUIDE.md`；其他中心选手机端时说明暂不支持并问是否改做电脑端 |
| 素材中心特例 | SKILL.md“素材中心特例” | 流程（替代） | 入口按 `existing-iteration` 处理素材中心改动。产品要求先展示现有全部页面：这一步要复制模板并安装依赖，先问用户是否需要先看现有页面（例如“素材中心已经有一套现成页面，要不要先打开看看？需要在本地复制一份并安装依赖，大约一两分钟”），同意后运行检查命令字段里的 `preview.sh`（传目标目录）并给出预览链接和页面清单；用户提出修改后再出确认单。不同意预览时直接出确认单 |
| 模板使用边界 | SKILL.md“模板使用边界”；centers/_index.md“通用约束” | 产品约束 | 基于模板改：确认后才把模板 `src/` 覆盖进工程；参考：只借页型、布局、交互，业务字段、文案、mock、状态枚举按新需求重写；模板与规范冲突以规范为准并告诉用户；确认单写明“参考模板 + 页面映射” |
| 两阶段强制门 | SKILL.md“最高优先级：两阶段强制门”；mobile/GUIDE.md 同名节 | 流程（替代） | 由确认单与停止点替代，“已确认”标准一致；跳过情形对应 `local-change`、已确认确认单下的增量、用户要求跳过确认单 |
| MSC 定制样式 | SKILL.md“MSC 定制样式” | 产品约束 | 弹窗、KPI 指标卡、筛选区栅格、看板外框、表单分区 `PageSection`、标题栏锁顶 `FormPageShell`、侧栏折叠按钮、AI 场景视觉与状态 tag、抽屉覆盖、整页外壳变体，生成时默认套用；细则见各自 `references/patterns/msc-*.md` |
| 定位与受众 | SKILL.md“定位与适用范围”“核心目的与受众” | 产品约束 | B 端信息密集界面，规范执行为先；PM demo 用 mock，开发交付对接既有接口，结构一致 |
| 纯前端铁律 | SKILL.md“纯前端铁律” | 产品约束 | 不产出后端代码或服务 |
| 工程结构与生成层级铁律 | SKILL.md 同名节；references/overview/project-structure.md | 产品约束 | 始终从 `templates/project-starter/` 复制起步（不先用 degit）；主题包与 `theme.css` 引入；图标分工；页面放 `src/pages/<PageName>/index.vue` 并注册为 Layout 子路由、加进所属模块菜单；单 / 多模块按层级判断 |
| 需求规格化 | SKILL.md“生成前：需求规格化”；references/overview/requirement-intake.md | 流程（替代） | 由需求解读与确认单替代；其中“命中页面模板时逐区块以模板“页面结构”为基准，偏离显式标注”作为产品约束，写入确认单各页说明 |
| 页面生成决策树 | SKILL.md 同名节 | 判定规则 | 调用点：product-assets 步骤 5 与 interaction。按页型选 `page-*.md` 模板（高匹配套用 / 部分匹配增补 / 低匹配用组件与 token 自主设计），结果写入确认单第 7 节 |
| 产品专属业务组件 | SKILL.md 同名节；references/components-business/msc/ | 产品约束 | 本卡任务即 MSC 场景：表单附件上传用 `MscAttachmentUpload`，不用原生 `a-upload`；源码在脚手架 `src/components/msc/` |
| 图表 | SKILL.md“图表（VChart）” | 产品约束 | 用 VChart，按需安装 `@visactor/vchart`，经 `LazyChart` 引用；系列色取 Pangea 调色板 -6 阶字面值。安装依赖写进确认单 |
| 关键约定 | SKILL.md“关键约定” | 产品约束 | Vue 3 `<script setup>`、`a-` 前缀、kebab-case、`dayjs`；模板内不写 TS 注解；派生用 `computed` |
| 全局设计规则 | SKILL.md“全局设计规则”；references/design.md | 产品约束 | 表单承载容器决策、对话框宽度三档（硬约束）、页面背景分层、按钮组、控件密度、状态双通道、主题取值、响应式（兼容到约 1024）。按标题归类，用到时通读 |
| 主题与 Token | references/theme/design-tokens.md；references/overview/theming.md | 产品约束 | 取值事实源；按标题归类 |
| MSC 中心与参考模板 | centers/_index.md；centers/*/README.md；centers/*/templates/*/template.md | 资产索引 | 订单中心 3 个、样机管理中心 1 个、素材中心 1 个（完整工程）、结算中心移动端 1 个；模板只含 `src/` 与需求文档（素材中心除外），依赖以脚手架为准，额外依赖见模板卡片 |
| 结算中心业务资料 | centers/settlement-center/docs/；screenshots/ | 产品约束 | 业务口径（名词、规则、状态）事实源，结算中心任务读取；PC 端 Axure 原型（`UX file/...`）不在仓库内 |
| 组件文档 | references/components/**；references/component-selection/；references/components-shared/（FilterBar） | 资产索引 | Arco Vue 组件 API 与选型元数据；列表类页头筛选统一复用 FilterBar |
| 页面模板与模式 | references/patterns/page-*.md、*-patterns.md、responsive-design.md | 资产索引 | 10 个页面模板（简单列表、基础列表、卡片列表、左树右表、对话框表单、基础表单、分组表单、分步表单、详情、审批详情）与通用模式；审批场景必须用审批详情页 |
| 机读索引 | references/_generated/catalog.json；scripts/build-catalog.mjs | 资产索引 | 选型时可读 catalog；生成器面向 Skill 维护者，入口不运行 |
| 质量门禁 | references/overview/quality-gates.md | 专项工具 | G0 由确认单替代；G1–G9 作为 prototype-build 自检与 design-review 依据；先类型检查再依赖 dev server。命令见检查命令字段 |
| 部署配置 | references/overview/deployment.md | 专项工具 | 默认 / 单文件嵌入 / History 三种构建按部署目标由入口选择，不让用户选；PM 默认单个 HTML |
| 其他安装与配置文档 | references/overview/getting-started.md、config-provider.md、internationalization.md、architecture.md、metadata-schema.md | 资产索引 | 按需查阅 |
| PM Demo 模式 | SKILL.md“PM Demo 模式”（职责清单、话术、初始化流程、多页路由提示、注意事项） | 产品约束 | 工程生命周期由入口负责，不让用户执行命令、不转述编译报错；给出具体路由地址；交付时实测单个 HTML。初始化必须在确认单确认之后；其中“架构变化时自行安装依赖、不问用户”受入口约束：确认单之外的新依赖先说明 |
| Kiro Hooks 协作 | SKILL.md“与 Kiro Hooks 协作” | 不适用 | 面向直接安装产品 Skill 的场景；入口不安装 hook，也不新增会话开始即执行的 hook |
| 后续补充 | SKILL.md“后续补充” | 不适用 | 产品路线 |
| 移动端：定位与技术栈 | mobile/GUIDE.md“定位与边界”“技术栈铁律”“设计 Token”“页面骨架” | 产品约束 | 仅结算中心；Vant 4 全量注册、hash 路由、直接写 px、只用 `--m-*` 变量、图标只用 Arco 图标与 Figma 导出 SVG；视觉听 Figma、流程字段听原型、业务口径听 PRD，冲突写进待确认。Figma fileKey 为产品提供的参考，入口无 Figma 访问时记为未核对 |
| 移动端：组件与模板 | mobile/GUIDE.md“组件选型决策”“页面模板”；mobile/references/ | 资产索引 | 先用 M* 公共组件，没有才用 Vant 原生；12 个页面模式 |
| 移动端：生成流程与易错点 | mobile/GUIDE.md“生成流程”“关键约定”“PM Demo 模式”；mobile/scripts/ | 专项工具 | 复制脚手架 → typecheck → 三宽度截图与关键流程点击 → `build:embed` 单个 HTML；弹层不 teleport 到 body、单一滚动区、金额用 `MAmount`、按钮高 ≥44 等易错点按原文遵守 |
| 仓库说明 | README.md；CHANGELOG.md | 不适用 | 面向维护者。README 的安装地址写的是 `HisenseUED/pangea-msc-vue`，与实际仓库不符，见缺口 |

## 缺口

1. references 下的组件、模式、design.md、design-tokens.md 与各模板卡片只按标题归类，首次经入口任务前对用到的部分通读复核。
2. PC 脚手架 `npm run gate` 不通过：MSC 定制的 KPI 图标芯片圆角 10px 不在 token 档位，被产品自带的 `check-tokens` 拦截。走查时这一处按产品已定的定制样式处理，不记为本次改动的问题；其余页面仍以 gate 为准（属产品侧事项）。
3. README 写的仓库地址 `HisenseUED/pangea-msc-vue` 与实际 `HisenseUED/MSC` 不一致；`preview.sh` 与 SKILL.md 里的路径假定安装在 `.kiro/skills/pangea-msc-vue/`，资料目录模式下按检查命令字段改写。
4. 移动端没有取值机检；Figma 参考未核对。
5. 中心模板、素材中心预览、结算中心移动端模板均未实际运行；未经入口做过真实任务。
6. 与盘古3.0 都依赖 `@arco-themes/vue-pangea-3-linear`，工程依赖不能区分两者，以 aliases 中的判定为准。
