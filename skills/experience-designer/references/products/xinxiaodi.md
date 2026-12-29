# 信小递接入卡（xinxiaodi）

> 状态：映射表已由用户（团队负责人）于 2026-11-28 确认；2026-12-29 来源改为 `HisenseUED/XinXiaodi-Design`（D-26），管理端纳入范围，管理端各节按全文重新映射，2026-12-29 用户确认。司机端规范部分节仍只按标题归类，见缺口。

| 字段 | 内容 |
|---|---|
| product_id | `xinxiaodi` |
| display_name | 信小递（海信物流微信小程序，司机端 + 管理端） |
| aliases | 信小递、司机端、管理端（及管理端六模块名：订单管理、运单管理、调度单管理、签收管理、超期预警）。两端有重名入口（回单上传、拖车业务、签收、异常/预警），只提入口名而未说端时必须消歧，不得默认某一端 |
| 形态 | 移动端微信小程序的 HTML 原型（375px 手机框 demo），非智能体产品，没有构建工程、依赖安装或 dev server；纯 HTML/CSS/JS，引用 `references/ui.css` |
| 端/角色范围 | 司机端（司机本人执行）与管理端（业务方对司机、单据管理）。**两端都在范围内**（2026-11-28 先验证司机端；2026-12-29 用户确认纳入管理端） |
| 来源仓库 | https://github.com/HisenseUED/XinXiaodi-Design ；Skill 在仓库根目录（`SKILL.md`、`references/`、`scripts/`）。2026-12-29 起为权威来源（D-26，取代 D-06 的 `xueting2026/xinxiaodi_design_skill`，旧仓库不再作为来源）；新仓库重新建立，不含旧仓库的提交历史 |
| 固定 commit | `1c2e5627f94619e917109e3fed909948b08dd9a4`（2026-12-29，`main`，“管理端订单/运单/调度单/签收/回单页面示例与组件更新”）；SKILL.md 无 metadata.version，`Design-admin.md` 为 version 1.1，`scenario-map-admin.json` 为 version 2；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/XinXiaodi-Design`；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)）。旧克隆 `~/Code/xinxiaodi_design_skill`、`~/Code/hx_design_system` 都不使用 |
| 依赖的其他 Skill | 无。非智能体产品，不参照 `pangea-design-ai` 与《智能体产品交互设计指南》（规则索引 A-* 不适用） |
| 交付位置 | 用户指定的工作目录下的原型 HTML 文件，**不写入 skill 目录**。原型用相对或绝对路径回指资料目录的 `references/ui.css` 与 `references/assets/` |
| 检查命令（2026-12-29 @1c2e562 实测） | `node <本机路径>/scripts/verify-prototype.mjs <原型HTML绝对路径>`（`<本机路径>` 取 `~/.experience-designer/products.md` 中 xinxiaodi 一行；零依赖 Node，默认 `--ds references`，在任意工作目录运行都可；有 ERROR 退出码 1）。SKILL.md 与 Design.md 里写的 `.kiro/skills/xinxiaodi-design/...` 假定 Skill 已安装，按 D-16 改用资料目录路径。资料目录放在 `/tmp` 下会误报“图标未落在 assets 下”（macOS `/tmp` 是链接），放用户目录下正常。页面查看用浏览器在 375px 下打开 HTML，无服务可启动 |
| 产品约束摘要 | 值只取 tokens.json；颜色用语义 token；间距 4 的倍数；圆角只用既定档位；所有原型引用 ui.css 并用其 class；不自造组件和图标；两端共用一份核心、不另存副本；默认 demo 模式；HTML 不留过程注释；产物不写进 skill 目录。管理端另有：列表卡片必带承运司机/车牌/客户，详情页默认只读 + 审核（回单上传除外），选择类动作用 sheet 不用居中 dialog，标签色语义与司机端一致。全文见映射表 |
| 维护人 | 联络线索（飞书清单登记，未联系；映射由用户确认，见 D-19） |
| 映射确认 | 司机端与共用部分已确认（用户，团队负责人，2026-11-28）；管理端各节 2026-12-29 重新映射并经用户确认 |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md、Design-admin.md 全文已读，scenario-map-admin.json 已读各节；Design.md（949 行，司机端）只读了标题和“Agent 消费速查”“Figma/PRD 还原前置流程”“产出后强制校验”；scenario-map.json（司机端）只读了顶层结构 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过（校验脚本） | 2026-12-29 @1c2e562：`verify-prototype.mjs` 对 15 个管理端成品页和 `demo-list.html` 退出码 0（0 ERROR，WARN 3–22）；把 `admin-order-list.html` 复制到仓库外、引用改为绝对路径后在 `/` 下运行，0 ERROR。2026-12-01 @72d230c 的负例（外链样式、自造 class、裸色值、外部图片报 ERROR）沿用，脚本两版逐字相同。375px 浏览器查看未测 |
| 体验 | 未检查 | 尚无任务 |

## 逐节映射表

类别取值：流程（替代）/ 产品字段模板 / 判定规则 / 产品约束 / 资产索引 / 专项工具 / 不适用 / 待负责人确认（当前无）。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| frontmatter 触发描述 | SKILL.md 头部 | 不适用 | 面向工具的触发描述 |
| 开头定位与基准 | SKILL.md 开头 | 产品约束 | 微信小程序；设计宽度 375px、内容宽度 343px（左右各 16px）；品牌色 `#00AAA6`；字体唯一 PingFang SC，按钮文字 Regular(400)；产出可交付开发的移动端 HTML 原型；执行规范，不自由发挥 |
| 两阶段门 流程 | SKILL.md“最高优先级：两阶段门” | 流程（替代） | 由确认单与停止点替代；“已确认”标准一致；违反表现“同一轮既给方案又写 HTML”由通用规则覆盖 |
| 两阶段门 《原型方案》必含项 | SKILL.md“两阶段门”；“场景匹配评估流程”末尾格式示例 | 产品字段模板 | 只把通用章节没有的项填入确认单第 7 节：端（含判定依据）、模式（默认 demo）、每屏“页型 · 复用底板 · 重合度档位（高/低/零）”、零重合项的《缺口报告》。页面清单与每屏关键内容写入第 2 节（管理端须写承运司机、车牌、客户与管理动作），待确认项写入第 8 节，不重复 |
| 两阶段门 评估结论不写进 HTML | SKILL.md“两阶段门”“产出后强制校验 第 4 条” | 产品约束 | 评估与路由过程只在确认单和对话里，原型 HTML 不留过程注释 |
| 两阶段门 跳过情形 | SKILL.md“两阶段门” | 流程（替代） | 已确认方案下的增量、纯数据/文案/图标/单点样式微调、用户显式要求不用出方案，分别对应 task-routing 的 `local-change`、已确认确认单下的增量、通用层“用户要求跳过确认单”条款，不另设 |
| 闸门 0 端识别 | SKILL.md“闸门 0” | 判定规则 | 调用点：product-assets 步骤 4。显式声明优先，其次关键词路由；金刚区入口归属表和两端重名入口消歧表（回单上传、拖车业务、签收、异常/预警）按原文使用；信号不明或命中重名入口时必须问用户，不得默认某一端。结果写入确认单“判定结果”；判定后加载对应端的规范与场景路由 |
| 一条铁律 | SKILL.md | 产品约束 | 值只从 `references/tokens.json` 取；颜色只用语义 token；间距、圆角、字号、控件尺寸只用既定档位；不裸写像素、不自造色、不自造组件、不加规范外装饰 |
| 组件复用铁律 | SKILL.md | 产品约束 | 原型必须引用 `references/ui.css` 并用其 class 构建组件；禁止用纯内联样式重写已有组件；不确定用什么组件必须问用户；两端共用同一份核心，不另存副本 |
| 消费顺序 | SKILL.md“消费顺序” | 资产索引 | tokens.json → 对应端 Design 文档 → components/*.json 与 preview → assets → 对应端 scenario-map → examples。端识别见上一条 |
| 闸门 1 输出模式 | SKILL.md“闸门 1” | 产品字段模板 | 确认单“产品字段”写明模式：默认 demo，不再询问；只有用户显式要求“交付开发/响应式/出 rpx”才改为交付开发 |
| 闸门 1 demo 模式的 fixed 浮层 | SKILL.md“闸门 1” | 产品约束 | demo 里 `position:fixed` 的浮层（`.dialog-overlay`、`.fab`、`.sheet-overlay`）在 `#app` 作用域改成 `position:absolute`，收敛到 375px 手机框内。交付开发模式的响应式写法同该节原文 |
| 闸门 2 入口与动作归属歧义 | SKILL.md“闸门 2” | 判定规则 | 调用点：interaction。司机端：新功能在首页是新增功能球还是在现有球里改；管理端：新模块接入是新增入口还是进现有列表加筛选，管理动作是页面级还是卡片级、是否需二次确认。没说清必须列为确认单待确认项并问用户；两端首页都不整块重画 |
| 场景匹配评估流程 | SKILL.md；references/Design.md“场景匹配评估流程”（与 SKILL.md 重复） | 判定规则 | 调用点：product-assets 步骤 4 与 interaction。依据 scenario-map 逐屏判高/低/零重合，高重合复制底板微调，低重合用组件逐块拼装，零重合停止生成并输出《缺口报告》、询问用户 (A) 补齐 (B) 同意自由发挥并标非规范；未得答复不擅自发挥。结果写入确认单“产品字段”的重合度 |
| 产物落位 | SKILL.md | 产品约束 | 原型 HTML 写入用户当前工作目录，绝不写入 skill 目录（只读知识包）；原型用相对或绝对路径回指资料目录的 `references/ui.css` 与 `references/assets/` |
| 产出后强制校验 | SKILL.md；references/Design.md“产出后强制校验”（重复）；scripts/verify-prototype.mjs | 专项工具 | 调用点：prototype-build 步骤 4、design-review 步骤 3：权威源、class 白名单、图标路径、无过程注释；有 ERROR 退出码 1 必须返工，WARN 需人工确认。命令见检查命令字段 |
| 产出前自查清单 | SKILL.md | 产品约束 | 调用点：design-review 的依据。其中“《原型方案》已经用户明确确认”一条由确认单替代；其余（引用 ui.css、class 复用、图标用素材、颜色来自 token、间距 4 的倍数、圆角档位、按钮整行、按钮文字 400、标签颜色语义、禁用态、placeholder、卡片内嵌区底色、管理端专项、产物落位）原样遵守 |
| 页型速查 | SKILL.md“页型速查” | 资产索引 | 司机端与管理端页型对应的参考成品 |
| 索引表 | SKILL.md“索引” | 资产索引 | references 下各文件用途与所属端 |
| 司机端规范：概述至 Logo | references/Design.md 约 264–510 行（概述、颜色、排版、布局、形状、层级与深度、组件、按钮组规范、图标、分割线、导航组件、列表页构成规范、Logo） | 产品约束 | 司机端设计规范；取值以 tokens.json 为准。按标题归类，本次未逐条读取，任务 5 前对司机端本次用到的页型通读复核 |
| 司机端规范：页型与对应关系 | references/Design.md“页面类型与使用场景”“卡片与功能模块对应关系”“拖车业务页面流程（导航映射）” | 资产索引 | 按标题归类 |
| 司机端规范：该做与不该做 | references/Design.md | 产品约束 | 按标题归类 |
| 司机端规范：Agent 消费速查 | references/Design.md“Agent 消费速查（落地补充）” | 产品约束 | 品牌与基准、颜色使用规则、首页“待办任务”区非用户明确要求不得改动等落地细则；按标题归类，局部读取 |
| Figma/PRD 还原前置流程 | references/Design.md“Figma/PRD 还原前置流程” | 产品约束 | 调用点：interaction、prototype-build。收到 Figma、PRD、截图时先查 tokens.json（含旧别名迁移对照）、再查 assets/ 有无现成 SVG、再查 components/*.json；有现成 SVG 必须 `<img>` 引用不手画，没有则告知用户缺失，不擅自替代 |
| 管理端：定位与内容差异 | references/Design-admin.md §0 | 产品约束 | 仅管理端任务读取。管理端看跨司机、跨车辆的全局单据，动作是下达、派发、改派、审核、监管、介入；列表卡片必须显式带承运司机、车牌、所属网点或客户；详情页以只读 + 审核/处置为主 |
| 管理端：共用核心与标签色 | references/Design-admin.md §1、§2 | 产品约束 | 与司机端共用 tokens.json、ui.css、components、assets，不另存副本；§1 速记色值仅供核对，以 tokens.json 为准。标签色蓝/橙/紫语义两端一致，不为区分模块改色；单据状态用文字 + 功能色，不与业务标签色混用 |
| 管理端：页型语义 | references/Design-admin.md §3（金刚区首页、功能选择页、列表页、详情页、弹窗/面板） | 产品约束 | 首页沿用 `admin-home` 骨架，6 个业务入口 + “预警预控”分组，入口图标只用 `assets/shortcuts/icon/home/oa/` 彩色版；列表页用绿头筛选栏 `list-header--admin`，排序、绿头下拉、350px 筛选面板三种展开交互，预约主弹窗与两个 sheet 选择器按原文结构；选择类动作用 `.sheet`，不用居中 dialog |
| 管理端：六大模块业务规则 | references/Design-admin.md §4 | 产品约束 | 订单、运单、调度单、签收、回单上传、拖车业务各自的卡片字段、动作、详情卡片与 Tab 分组建议，按原文使用。调度单展开必须用 `XUI.initExpand('.card__toggle-pill[data-expand-target]')` |
| 管理端：Agent 消费速查 | references/Design-admin.md §5 | 资产索引 | 找底板优先用管理端自有成品页，签收管理、超期预警等尚无成品页的模块才退回司机端底板 |
| 管理端：常见错误 | references/Design-admin.md §6 | 产品约束 | 调用点：design-review 的依据，出现即返工 |
| 管理端场景路由 | references/scenario-map-admin.json（overlapRules、moduleRoutes、actionPlacementRule、homeEntryRule、sourceUsageRules、knownGaps） | 判定规则 | 调用点：product-assets 步骤 4 与 interaction。逐屏判高/低/零重合；管理动作放页面级还是卡片级、是否需二次确认，不清楚时列为确认单待确认项 |
| 取值与样式 | references/tokens.json；ui.css；ui.js；css.json；library-consumption.json | 资产索引 | tokens.json 是单一事实源；ui.css 是组件 class 权威来源 |
| 组件元数据与预览 | references/components/*.json（含管理端绿头筛选栏 `list-header.json`，`card.json` 的管理端卡片结构）；references/preview/*.html | 资产索引 | cssClasses 白名单与 usageScenarios |
| 场景路由（司机端） | references/scenario-map.json | 判定规则 | 页型、示例页、重合度档位规则、首页入口规则、导航流程、已知缺口；供场景匹配评估流程使用。管理端见“管理端场景路由” |
| 页型成品与素材 | references/examples/*.html（33 个：司机端 `demo-*` 17 个；管理端 `admin-*` 15 个，含首页、订单/运单/调度单/回单四模块的列表、详情与弹窗、拖车业务 5 个；`login`）；references/assets/ | 资产索引 | 高重合时作为底板复制；图标只用 assets 下的 SVG |
| 预览索引页 | references/index.html | 不适用 | 人工浏览用 |
| 仓库说明 | .gitignore | 不适用 | 新仓库没有 README、AGENTS、CONTRIBUTING、CHANGELOG |

## 缺口

1. 司机端 Design.md 与 scenario-map.json 多节只按标题或结构归类，首次做司机端任务前对用到的页型通读复核。
2. SKILL.md 与 Design.md 里的校验命令写成 `.kiro/skills/...`，资料目录模式下改用检查命令字段的写法。
3. `scenario-map-admin.json` 的 knownGaps 写“已补齐 12 个 admin 成品页”，列出的 `admin-dispatch-reassign`、`admin-receipt-detail`、`admin-receipt-upload` 在仓库里不存在；订单、运单、调度单、回单四模块实有 9 个。以实际文件为准，属产品侧事项。
4. 签收管理、超期预警没有管理端自有成品页，按产品规则退回司机端底板或复用管理端订单/运单卡片。
5. 管理端尚未经入口做过真实任务验证。
6. 新仓库不含 2026-10-10 之前的提交历史，旧历史只在 `xueting2026/xinxiaodi_design_skill`。

## 实测注意（2026-12-01，EV 信小递）
- 文字 Token 编号与直觉相反：`--text-1` 是最浅的灰（占位符），`--text-2` 为辅助色，`--text-3` 才是主文字深色。校验脚本不会拦截误用。
- `verify-prototype.mjs` 要求 `ui.css`、`ui.js` 与图标从 skill 数据目录相对引用，复制到项目内会报 ERROR。
- 页面私有样式写成 class 会被报“疑似自造 class”；需要时用内联样式并取 Token。
- 产品缺少：带上传与提交的 sheet 变体、列表内即时搜索示例；首页“待签收”球调用通用 `navigateToList()`。已作为对产品的反馈记录，阶段一不改产品 Skill（2026-12-29 新仓库仍如此，未复核）。
