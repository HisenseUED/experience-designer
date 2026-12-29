# 盘古3.0（中后台通用）接入卡（pangea-vue）

> 状态：映射表已由用户（团队负责人）于 2026-11-28 确认。部分节只按标题归类，见缺口，任务 5 前复核。

| 字段 | 内容 |
|---|---|
| product_id | `pangea-vue` |
| display_name | 盘古3.0（中后台通用，Pangea Design Vue） |
| aliases | 盘古3.0、Pangea Vue、pangea-design-vue、中后台通用。仅在用户指定，或工程依赖 `@arco-themes/vue-pangea-3-linear` 时匹配；不因“中后台”字样自动匹配。用户提到 MSC 及其别名、或工程含 `src/components/msc/` 时按 [MSC](msc.md) 接入卡，不按本卡 |
| 形态 | 通用 B 端/中后台 Web 前端：Vue 3 + Vite + TypeScript + Arco Design Vue + Pangea 主题包；纯前端，不涉及后端；不是某个具体业务产品 |
| 端/角色范围 | PC 端。使用者两类：PM（mock 数据的高保真 demo）与开发工程师（对接既有接口） |
| 来源仓库 | https://github.com/HisenseUED/pangea-design-skill ；Skill 路径 `skills/pangea-design-vue` |
| 固定 commit | `5e27991db7b56cbe7ad5bc75e5f7b92227cc15e3`（2026-12-05；在 `004978f` 之上只多一次仓库地址更新，仓库已转移到 HisenseUED），分支 main，已推送，与远端一致；在 `c20be4a`（2026-10-11）之上有 3 次提交：共享组件 `FilterBar` 修正；台账；G7 键盘检查、新增共享组件 `ActionLink`、示例页行内动作改为可键盘操作、脚手架全局焦点环（见其 CHANGELOG [Unreleased]）；CHANGELOG 最新发布 1.4.4（2026-10-10）；SKILL.md 无 metadata.version。读取时工作区干净 |
| 本机位置 | 维护者本机为 `~/Code/pangea-design-skill`（D-18，直接读取现有工作副本）；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)）；登记到 `~/.experience-designer/products.md` 由任务 5.3 完成 |
| 依赖的其他 Skill | 无硬依赖。**非智能体产品：不参照 `pangea-design-ai` 与《智能体产品交互设计指南》的约束**（用户 2026-11-29 明确；规则索引 A-* 不适用）。同仓库的 `pangea-design-universal`（技术栈无关版）与本 Skill 共用 `references/design-core.md`；通用 rule-index 只引用 universal 的规则正文，Vue 组件、模板、门禁留在本接入卡 |
| 交付位置 | 由 `templates/project-starter` 复制到目标目录的完整 Vue 工程。本阶段验证对象为“会议室预约系统”，位置 `tests/projects/meeting-room-booking/`（D-15）；该系统属 Skill 自带测试场景 S3，见方案 F13 |
| 检查命令（2026-12-01 在脚手架原样副本实测通过：install、gate、dev） | `npm install`；`npm run gate`（check-tokens + vue-tsc --noEmit + vite build）；`npm run dev`；`npm run build:embed`（单文件 HTML，aily/妙搭 等嵌入式环境）；`npm run build:history` |
| 产品约束摘要 | 只产出前端；基于 project-starter 起步；不重写全局 Layout；颜色只用语义 token；功能性图标用 Arco 默认、业务图标用图标包；模板里不写 TS 类型注解；先类型检查再依赖 dev server；命中模板的页面照抄模板结构。全文见映射表 |
| 维护人 | 待指定。飞书清单联络线索（飞书清单登记，仅线索，未联系） |
| 映射确认 | 已确认（用户，团队负责人，2026-11-28） |
| 核验日期 | 2026-11-28 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md 约 490 行：开头至“关键约定”、PM Demo 全部章节已读；“Skill 索引”只读了标题。references 只读目录与文件名，未读正文 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过（脚手架原样副本） | 2026-12-01 @c20be4a：在 `tests/runs/20261201-pangea-env/starter-copy` 中 `npm install` 退出码 0（110 个包，12 条依赖漏洞提示未处理）、`npm run gate` 退出码 0、`npm run dev` HTTP 200；`build:embed`、`build:history` 未测。会议室预约系统工程尚未创建 |
| 体验 | 未检查 | 尚无任务 |

## 逐节映射表

类别取值：流程（替代）/ 产品字段模板 / 判定规则 / 产品约束 / 资产索引 / 专项工具 / 不适用 / 待负责人确认（当前无）。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| frontmatter 触发描述 | SKILL.md 头部 | 不适用 | 面向工具的触发描述 |
| 两阶段强制门 | SKILL.md“最高优先级：两阶段强制门” | 流程（替代） | 由 SKILL.md“确认单与停止点”替代；“已确认”标准一致。该节第三个跳过条件“用户显式要求不用出文档直接做”入口未定义，见缺口 1（已关闭） |
| 定位与适用范围 | SKILL.md | 产品约束 | 面向海信集团 B 端/中后台；规范执行为先，不做规范外自由发挥；组件 API 与 Arco Design Vue 一致；取值以 references/theme 为准，不使用 Arco 默认蓝 |
| 核心目的与受众 | SKILL.md | 资产索引 | PM（mock 数据）与开发工程师（既有接口）两类使用者，产物结构一致 |
| 纯前端铁律 | SKILL.md | 产品约束 | 只产出前端：页面、路由、组件、样式、前端状态、mock 或既有接口；不涉及后端 |
| 工程结构与生成层级铁律 | SKILL.md；references/overview/project-structure.md | 产品约束 | Vue 3 + Vite + TS + Router + Arco + Pangea 主题包；始终基于 project-starter 起步；功能性图标用 Arco 默认、业务图标从图标包命名导入、不启用 iconBox；不重写全局 Layout；页面放 `src/pages/<PageName>/index.vue` 并注册为 Layout 子路由、加入所属模块菜单 |
| 需求规格化 步骤 1–2 | SKILL.md“生成前：需求规格化” | 流程（替代） | 理解意图与有限轮澄清由 requirements 替代；只问影响界面架构的模糊点、一次性打包问、最多 1–2 轮，可作为 requirements 步骤 4 的参考 |
| 需求规格化 步骤 3 需求文档结构 | SKILL.md；references/overview/requirement-intake.md 的文档模板与澄清问题清单 | 产品字段模板 | 只把通用章节没有的项填入确认单第 7 节：模块划分（对应顶部模块）、菜单与导航（对应左侧菜单）、每页套用的模板及 [基准]/[增补]/[删减] 标注、全局约定（含部署目标）。概述、页面清单、待确认假设分别写入确认单第 1、2、8 节，不重复 |
| 需求规格化 命中模板的页面须照抄模板结构 | SKILL.md；各 references/patterns/page-*.md 的“## 页面结构” | 产品字段模板 | 确认单页面部分逐区块照抄模板的页面结构，只允许显式标注 [增补]/[删减]；无模板时写“自定义页型（无模板）” |
| 需求规格化 步骤 4 确认闸门与文档留存 | SKILL.md；requirement-intake.md | 产品约束 | 确认闸门由 SKILL.md 替代。确认单按 D-07 位置保存，不另写工程里的 docs/requirement.md（用户 2026-11-28 确认） |
| 页面生成决策树 | SKILL.md“页面生成决策树”；references/patterns/ 页面模板索引与 references/_generated/catalog.json | 判定规则 | 调用点：product-assets 步骤 4；结果（套用/增补/自主设计及所选模板）写入确认单“判定结果”。自主设计也只用 Arco 组件与 Pangea token |
| 产品专属业务组件 | SKILL.md；references/components-business/ | 判定规则 | 调用点：product-assets 步骤 4。需求命中某产品触发词才用其业务组件（当前仅 MSC），命中后在确认单写明“产品线：<产品名>”；拿不准问用户 |
| 图表（VChart） | SKILL.md | 产品约束 | 优先 VChart，按需安装，用脚手架 LazyChart 封装；系列色取 Pangea 调色板 -6 阶字面色值 |
| 关键约定 | SKILL.md“关键约定” | 产品约束 | Vue 3 `<script setup lang="ts">`、`a-` 前缀、kebab-case 属性；模板里不写 TS 类型注解；响应式派生用 computed |
| 全局设计规则表 | SKILL.md；references/design-core.md；references/design.md | 产品约束 | 表单承载容器决策、对话框宽度档位、页面背景分层、按钮组、控件密度、状态不只靠颜色、主题取值铁律、响应式适配。规则正文与通用版 pangea-design-universal 同源，由任务 3 登记到 rule-index；登记并批准前按产品约束遵守 |
| Skill 索引：组件与模式 | SKILL.md“Skill 索引”；references/components/、components-shared/、patterns/、component-selection/、theme/design-tokens.md | 资产索引 | 按需读取；索引小节按标题归类 |
| 组件选型元数据 | SKILL.md；references/overview/metadata-schema.md；references/_generated/catalog.json | 资产索引 | 用于更精细的选型判断 |
| PM Demo 模式 总则 | SKILL.md“PM Demo 模式”开头与“注意事项” | 产品约束 | “PM 不接触终端、不把报错抛给 PM、预览地址带具体路由”只对 PM 类用户遵守；失败仍如实记录，不因此隐瞒（用户 2026-11-28 确认） |
| PM Demo 职责清单 | SKILL.md“Agent 职责清单” | 专项工具 | 调用点：prototype-build。顺序：复制 project-starter → npm install → 写页面 → `vue-tsc --noEmit` 或 `npm run gate` → 后台 `npm run dev` → 告知预览地址；会话结束按部署目标选构建命令并实测产物能打开 |
| PM Demo 交互话术约定 | SKILL.md | 产品约束 | 示例话术面向 PM，只对 PM 类用户使用（用户 2026-11-28 确认） |
| PM Demo 工程初始化 第一回合 | SKILL.md“工程初始化流程” | 流程（替代） | 出需求文档并停下，由确认单替代；“顺便问目标目录”由确认单 project_location 替代 |
| PM Demo 工程初始化 第二回合与起步方式 | SKILL.md | 专项工具 | 确认后：首选把 `templates/project-starter` 复制到目标目录，`npm install`，类型检查，起 dev；degit 仅在拿不到本地模板时用。本阶段会议室预约系统目录为 `tests/projects/meeting-room-booking/`（D-15） |
| PM Demo 多页面路由提示 | SKILL.md | 产品约束 | 完成后告知所有可访问路由 |
| PM Demo 与 Kiro Hooks 协作 | SKILL.md；templates/project-starter/.kiro/hooks/ | 专项工具 | pm-compile-check（保存时校验，只读 dev 输出与 vue-tsc）为可选；不新增会话开始即执行安装或起服务的 hook |
| 后续补充 | SKILL.md | 不适用 | 路线说明 |
| 质量门禁 G0 | references/overview/quality-gates.md | 流程（替代） | “需求文档已确认”由确认单与停止点替代 |
| 质量门禁 G1–G9 | references/overview/quality-gates.md | 专项工具 | 调用点：design-review 与 acceptance：编译、Token、组件与图标、响应式、背景分层、交互四态、可访问性、生成层级、AI 代码常见陷阱。先类型检查，再依赖 dev server |
| 部署目标判定 | references/overview/deployment.md | 判定规则 | 调用点：确认单“全局约定”；按环境识别信号表自动判断默认 / `build:embed` / `build:history`，不让用户选 |
| 脚手架 | templates/project-starter/；`scripts/check-tokens.mjs` | 专项工具 | 含全局 Layout、示例页、`npm run gate`、`build:embed`、`build:history` |
| 生成目录脚本 | scripts/build-catalog.mjs | 不适用 | 面向 Skill 维护者生成 catalog.json |

## 缺口

1. **跳过条件**：本 Skill 允许“用户显式要求不用出文档直接做”时跳过需求文档；通用层已增加同类条款（用户明确要求时可跳过，任务记录写明），该缺口已关闭。
2. 确认单保存位置与产品建议的 `docs/requirement.md` 不一致，已按用户确认处理（按 D-07 位置保存）。
3. references 正文（requirement-intake、quality-gates、design.md、patterns、components 等）尚未通读，映射只依据 SKILL.md 的描述与标题；任务 5 前对本次用到的模板与门禁通读复核。
4. 产品专属业务组件目前只有 MSC，与本阶段验证无关，不会触发。
5. 命令未实测（任务 5 已实测，见接入状态）。

## 已批准例外（G-07）
| 例外 | 冲突的规则 | 依据 | 范围 | 批准 |
|---|---|---|---|---|
| 链接文字使用主题主色 `--primary-6`（`#00AAA6`），白底对比度约 2.88:1；危险色链接约 3.71:1 | P-C6b（正文对比度不低于 4.5:1，主色不用于正文文字） | 盘古3.0 主题与 `design-core.md` C6 规定链接按组件规格用主色；设计系统维护人认为影响不大 | 仅限盘古3.0 主题下 `a-link` 的链接文字；正文、标签、说明文字仍按 P-C6b | 用户（盘古3.0 维护人），2026-12-01，任务 20261201-newproduct-71 的 F-003 |

## 实测注意（2026-12-01，EV 盘古3.0）
- Arco 栅格断点 `lg` 为 ≥992px：模板的 `:xs="24" :sm="12" :lg="8"` 在 1024 宽仍是 3 列，小于 992px 才收为 2 列。验收句写断点时以此为准。
- `a-empty` 的默认插槽会覆盖 `description`，需要按钮时把文案和按钮都放进默认插槽。
- `FilterBar` 搜索框固定 300px，与其他控件并排时放进同一个 flex 容器，避免右缘超出表格。
