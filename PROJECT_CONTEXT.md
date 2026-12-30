# experience-designer 项目上下文

更新于 2026-12-30。当前版本为 v0.14.1。后续执行从 [当前进度](PROGRESS.md) 开始，按 [仓库约定](AGENTS.md) 和[第一阶段方案](docs/plans/2026-11-28-phase1-development-plan.md)第 0、3 节执行。用户当轮指令优先。

## 当前目标

维护企业内部体验设计入口，验证新产品从确认方案到人工验收的完整流程。当前先收尾方向 A 的门店巡店，再验证方向 B 借用 HiMate。知识治理另行推进。

## 关键决策

- [入口 Skill](skills/experience-designer/SKILL.md) 统一识别任务、组织确认、构建、走查和验收。按[识别索引](skills/experience-designer/references/product-catalog.md)定位产品后，只读对应接入卡，按映射取用资产、约束、判定规则和工具。产品知识留在各自仓库。接入映射和规则变更由用户批准。
- [任务路由](skills/experience-designer/references/task-routing.md)区分已有工程与从零新建。已有工程沿用原技术栈、组件和样式。新增页面、关键流程或新产品先出一份确认单，等用户确认后实施。局部修改按最小路径执行。用户明确要求跳过确认单时，记录原话并继续遵守产品约束和走查要求。体验评分和对比评测交给 [UEDJudge](skills/experience-designer/references/specialists/ued-judge.md)。
- 无接入卡且从零新建时，由用户选方向。A 默认推荐 [React 通用原型基础](skills/experience-designer/references/public-assets.md)，固定 hisense-common-shadcn v2.1.0（`cf53efe`）。B 借用匹配产品的工程与组件，移除原业务内容。C 用 Pangea 通用取值做单文件 HTML 演示。
- [规则索引](skills/experience-designer/references/rule-index.md)采用 2026-12-30 批准版，共 74 条，27 条强制、47 条建议。按产品形态筛选，智能体规则只用于适用场景。例外按接入卡和公共资产记录执行。
- [W-01](skills/experience-designer/references/quality-baseline.md#web-对话框高度与抽屉)适用于桌面和移动 Web 自定义对话框。完整高度超过 `min(80dvh, 640px)` 时用抽屉，标题与操作区保持可见，内容区独立滚动。视口、校验或内容变化后重新检查，保留填值、校验状态和操作位置。系统原生弹窗和微信小程序原型除外。

## 信天翁接入

2026-12-30 将两端资料推送至 `HisenseUED/xintianweng` 的 `main`（`aff8bbe`）。[接入卡](skills/experience-designer/references/products/xintianweng.md)按端读取两个独立 Skill。桌面端交付 Vue 3 页面，移动端按现有 HTML/CSS 工程校准。用户已确认分端映射与移动报表规则，核验范围见[接入记录](docs/product-records/xintianweng.md)。

本机产品表已登记两端资料。Codex 与 Kiro 共用的入口已同步识别索引和接入卡，结构检查通过。信天翁接入随 [v0.14.0](releases/0.14.0.md) 发布。

信天翁产品仓库已发布 `v1.0.0`，标签指向 `aff8bbe`。[v0.14.1](releases/0.14.1.md) 纳入版本标签。本机 Codex 与 Kiro 共用的入口按发布标签更新，更新前备份旧版。接入与升级按[产品接入规范](docs/product-skill-contract.md)核对远端版本标签和固定提交。

## 核心约束

- 从本机 `~/.experience-designer/products.md` 获取资料路径，核对接入卡固定提交。入口管理的资料按需对齐，用户工作副本保留原版本并记录差异。首次下载先征得同意。改动前检查工作区，保护已有改动。
- 接续任务先读记录，比对需求、代码、规则和版本。只复核受影响的结论。构建通过、浏览器走查和人工签收分别记录。合成输入不能代替真实需求验收。
- 维护时按 [贡献约定](CONTRIBUTING.md)更新台账。修改 `skills/` 后运行 `node scripts/check-package.mjs`，发布前运行 `node scripts/check-drift.mjs` 并核对差异。提交、推送、发布、外部文档改动和消息发送须有当轮授权。
- `tests/` 和 `_local/` 仅限本机，内部材料与个人信息不得入库。按[测试约定](docs/testing.md)保留证据，阶段结论写入发布记录。版本变化查 [CHANGELOG](CHANGELOG.md)，产品实测查[接入记录](docs/product-records/)。
