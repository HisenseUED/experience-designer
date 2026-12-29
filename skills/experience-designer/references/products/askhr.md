# AskHR 接入卡（askhr）

> 状态：映射表已由用户（团队负责人）于 2026-11-28 确认。部分节只按标题归类，见缺口，任务 5 前复核。

| 字段 | 内容 |
|---|---|
| product_id | `askhr` |
| display_name | AskHR（HiHR 企业人资 AI 工作台） |
| aliases | AskHR、HiHR、薪酬智参（薪酬智参是其逻辑子应用）。仅在用户指定，或仓库为 HR-Portal、工程为 hihr-workbench 时匹配 |
| 形态 | 智能体产品：主对话 Agent + 业务页触发的右侧 Copilot；React 19 + TypeScript + Tailwind v4 + shadcn（Base UI）；纯前端预设数据 |
| 端/角色范围 | 桌面端。角色与页面范围以 `references/product-map.md` 为准（本次未逐项读取） |
| 来源仓库 | https://github.com/HisenseUED/AskHR ；Skill 路径 `skills/askhr-prototype` |
| 固定 commit | `0aaf603ecf3662538029c73a11de655bb149a470`（2026-12-05，已推送 `user/yangshuo`；在 `2e201aa` 之上 4 次提交（`06b94a6` 功能、`1b360be` 同步更新日志与上下文、其后为文档与仓库地址更新；仓库 2026-12-05 转移到 HisenseUED）；功能部分：漏斗卡片「分析转化瓶颈」入口、卡片级快照、全景场景播放运行中状态，即任务 6 已签收的实现），分支 `user/yangshuo`；Skill 版本 0.3.0（SKILL.md metadata.version）；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/HR-Portal`（D-18，直接读取现有工作副本）；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)）；登记到 `~/.experience-designer/products.md` 由任务 5.3 完成。本机三个工具目录中的已安装 askhr-prototype 都是指向该目录的软链，工作副本变化会直接影响已安装 Skill |
| 依赖的其他 Skill | 无运行依赖。pangea-design-ai 的采纳规则已摘录进 `references/pangea-baseline.md`；需要细节时才读 pangea-design-ai 的 design.md，且不套用其新建产品流程 |
| 交付位置 | `HR-Portal/hihr-workbench/`，在个人分支 `user/<名字>` 上改动 |
| 检查命令（2026-11-30 实测通过） | `cd hihr-workbench && npm run gate`（lint、check:tokens、check:scripts、check:askhr、tsc 与构建）；预览 `npm run dev -- --host 127.0.0.1 --port 5174`；截图 `node ../skills/askhr-prototype/scripts/shoot.mjs --only <页面>`。已知：lint 有 2 条既有 warning，不得新增 |
| 产品约束摘要 | 纯前端预设数据；业务页触发 AI 只预填不执行；对话与产物组件一套；颜色只用语义 Token；不恢复已撤回方向；个人分支，不合并 main，commit/push 仅在用户明确要求时。全文见映射表“铁律 1–10” |
| 维护人 | 待指定。飞书清单联络线索（飞书清单登记，仅线索，未联系） |
| 映射确认 | 已确认（用户，团队负责人，2026-11-28） |
| 核验日期 | 2026-11-28 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md 全文已读；references 只读了标题，以及 scene-authoring“动手前先写场景说明”、release“分支/验证/截图自检/提交/发版”、pangea-baseline 开头、interaction-rules“业务页面触发 AI” |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过 | 2026-11-30 @2e201aa：`npm run gate` 退出码 0（lint 2 条既有 warning、chunk 体积提示）；`npm run dev -- --host 127.0.0.1 --port 5174` HTTP 200；`shoot.mjs` 8/8 张成功（需 `PLAYWRIGHT_PATH`；后台 dev server 必须加 `< /dev/null`，否则会被挂起），见 `tests/runs/20261130-askhr-env/` |
| 体验 | 未检查 | 尚无任务 |

## 逐节映射表

类别取值：流程（替代）/ 产品字段模板 / 判定规则 / 产品约束 / 资产索引 / 专项工具 / 不适用 / 待负责人确认（当前无）。

| 节 | 位置 | 类别 | 处理 |
|---|---|---|---|
| 定位说明 | SKILL.md 开头 | 资产索引 | 产品概览，用于产品识别；不重复摘录 |
| 事实源分工与冲突优先级 | SKILL.md | 产品约束 | 规则与代码冲突时先按代码现状理解，再向用户确认；旧文档（`docs/`、`hihr-workbench/docs/`）优先级最低。与通用层“用户当前指令优先”一致 |
| 铁律 1 纯前端预设数据 | SKILL.md | 产品约束 | 不接后端、不引入请求库或状态管理库、不做鉴权与持久化 |
| 铁律 2 业务页触发 AI 只预填不执行 | SKILL.md；references/interaction-rules.md“业务页面触发 AI” | 产品约束 | 打开右侧 Copilot 并预填，用户发送后才执行。D-13 的 Copilot 场景以此为准 |
| 铁律 3 对话与产物组件只有一套 | SKILL.md | 产品约束 | 主对话、Copilot、薪酬智参复用同一套组件和数据，不复制第二套 |
| 铁律 4 颜色只用语义 Token | SKILL.md；references/visual-system.md | 产品约束 | 不写裸 hex/rgb；Glass 样式只写在 `liquid-glass.css`，选择器挂在 `:root[data-askhr-appearance="glass"]` 下。机检由 `check:tokens`、`check:askhr` 承担 |
| 铁律 5 主题改动不改布局逻辑 | SKILL.md | 产品约束 | 组件只为样式补 `data-slot` 挂钩 |
| 铁律 6 不恢复已撤回方向 | SKILL.md；references/do-not-restore.md 全文 | 判定规则 | 调用点：需求解读之后、交互方案之前。需求命中清单时，先向用户说明历史结论并等确认，结果写入确认单“判定结果” |
| 铁律 7 界面用真实业务语言 | SKILL.md | 产品约束 | 界面不出现“原型演示”“演示数据”之类字样 |
| 铁律 8 未接通的入口可不跳转 | SKILL.md | 产品约束 | 不为“每个都能点”补业务弹窗或假流程 |
| 铁律 9 恢复上一版只撤回对应改动 | SKILL.md | 产品约束 | 不回退其他业务成果 |
| 铁律 10 个人分支，不合并 main | SKILL.md；references/release.md“分支” | 产品约束 | 在 `user/<名字>` 上工作（本机为 `user/yangshuo`）；不合并 main；commit、push、合并、发版只在用户明确要求时做，也不主动提醒或建议。比通用层更严：汇报中不写“建议提交” |
| 按任务读取表 | SKILL.md | 资产索引 | 入口按任务从表中选读 references，不通读 |
| 改动流程 1 了解现状（读 CONTEXT 基线） | SKILL.md；仓库根 CONTEXT.md 顶部“当前基线” | 资产索引 | 在产品资产读取步骤读取 |
| 改动流程 1 了解现状（git status、当前分支） | SKILL.md | 流程（替代） | 由 product-assets 步骤 2 和 SKILL.md“开始前”替代 |
| 改动流程 2 判断改动大小 | SKILL.md | 流程（替代） | 由 task-routing 替代。产品的“较大改动”信号（新增页面、Tab、对话场景，改变入口或信息结构）作为 `existing-iteration` 的判定参考；样式、文案、单点交互微调对应 `local-change` |
| 改动流程 2 结构说明的内容 | SKILL.md；references/scene-authoring.md“动手前先写场景说明” | 产品字段模板 | 只把通用章节没有的项填入确认单第 7 节：页面类写“放在哪、专家与上下文、与现有规则的关系”；对话场景类写 scene-authoring 的触发提示词、各轮执行步骤、业务卡、产物与是否自动打开、澄清字段、结束条件。入口与进出路径写入第 2 节，不重复 |
| 改动流程 3 确认分支 | SKILL.md；references/release.md“分支” | 产品约束 | 每位用户固定一个个人分支；在 main 上先切到个人分支，本地没有就查远端，都没有再创建；不知道名字问一次；不修改别人的分支 |
| 改动流程 4 改代码 | SKILL.md；references/file-map.md | 资产索引 | 按任务读取表和文件索引定位文件；新增玻璃表面按 glass-theme.md 写法 |
| 改动流程 5 验证 | SKILL.md；references/release.md“验证”“截图自检” | 专项工具 | 调用点：prototype-build 步骤 4 与 design-review 步骤 3：`npm run gate`、`shoot.mjs`、实际走一遍相关交互链路 |
| 改动流程 6 自动启动预览 | SKILL.md | 专项工具 | 调用点：prototype-build。先用 curl 检查 5174 是否已有服务；没有则后台启动；缺 node_modules 先 `npm ci`；最后告知地址和到达路径。不终止其他进程 |
| 改动流程 7 记录 | SKILL.md；references/release.md“提交” | 产品约束 | 该节要求更新 skill reference 与仓库 CONTEXT.md、CHANGELOG.md。经入口执行时不修改产品 Skill：只把“建议更新项”写入任务记录；改 CONTEXT.md、CHANGELOG.md 前先问用户（用户 2026-11-28 确认） |
| 维护本 skill | SKILL.md | 不适用 | 面向 Skill 维护者 |
| 产品结构与导航 | references/product-map.md 全文 | 资产索引 | 产品结构、页面与 Tab、三类对话入口、薪酬智参子应用、访问地址 |
| 文件索引 | references/file-map.md 全文 | 资产索引 | 改什么去哪里 |
| 交互规则 | references/interaction-rules.md 全文 | 产品约束 | 专家与上下文、Copilot 面板、首页与 Composer、一次回复结构、产物、布局与面板行为。仅读取了“业务页面触发 AI”一节，其余按标题归类，任务 6 前通读复核 |
| 场景放置与写法 | references/scene-authoring.md“场景放在哪里”至“复杂流程” | 资产索引 | 按标题归类，未逐条读取 |
| 场景自查清单 | references/scene-authoring.md“自查清单” | 产品约束 | 作为新增场景的走查依据，调用点：design-review；按标题归类，未逐条读取 |
| 场景示例 | references/scene-authoring.md“新员工成长计划” | 资产索引 | 按标题归类 |
| 视觉规则 | references/visual-system.md 全文 | 产品约束 | 主题机制、Token、按钮与图标、页面骨架、卡片、无障碍与动效。按标题归类，未逐条读取 |
| Liquid Glass 主题 | references/glass-theme.md 全文 | 产品约束 | 仅涉及 Glass 主题的任务读取；含写法约定与挂钩属性清单。按标题归类 |
| pangea 基线 | references/pangea-baseline.md 全文 | 产品约束 | AskHR 实际采纳的 pangea-design-ai 规则与 AskHR 的例外；其中“不要套用 pangea 的新建产品流程”与本映射一致。代码与基线不一致时以代码为准 |
| 分支与验证 | references/release.md“分支”“验证” | 专项工具 | 分支规则同铁律 10；验证命令同改动流程 5 |
| 提交约定 | references/release.md“提交” | 产品约束 | 只在用户明确要求时 commit；只 add 本次改动文件，不用 `git add -A`；不提交 node_modules、dist、截图、凭据。合并后同步 CHANGELOG/CONTEXT 的要求见“改动流程 7”，待负责人确认 |
| 发版 | references/release.md“发版” | 不适用 | 只在用户明确要求发版时由管理员执行，通用入口不执行发版 |
| 检查脚本 check-askhr | scripts/check-askhr.mjs；`npm run check:askhr` | 专项工具 | Glass 选择器挂载、已撤回功能与禁用文案；已包含在 `npm run gate` 中 |
| 截图脚本 shoot | scripts/shoot.mjs | 专项工具 | 需要 Playwright，通过环境变量 `PLAYWRIGHT_PATH` 或全局安装提供；找不到时入口征得用户同意后安装（[资料准备](../../methods/product-assets.md)），不同意则截图记为未验证 |

## 缺口

1. references 的多个节只按标题归类、未逐条读取正文，任务 6 之前通读复核。
2. “改动流程 7 记录”与方案“不修改产品 Skill”冲突，已按用户确认处理（只记建议，不改产品 Skill）。
3. 个人分支：已由用户指定 `user/yangshuo`（2026-11-30），缺口关闭。
4. 命令与 Playwright 路径未实测。
