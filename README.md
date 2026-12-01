# experience-designer

企业内部 AI 与数字化应用的体验设计能力包。第一阶段形态是“通用入口 Skill + 产品 Skill”两级结构：用户只调用一个入口，入口识别任务和产品，按需加载产品 Skill，在产品原工程中完成原型生成、检查与验收记录。

> 当前状态：第一阶段开发中（任务 0）。入口 Skill 尚未实现，不可安装使用。进度见 [PROGRESS.md](PROGRESS.md)。

## 背景与方案

- 背景：[用户体验设计 AI 实践与推进计划](https://hisense.feishu.cn/docx/RvNDdMBuRo5WRexvXpzc7VSinLg)
- 实施指南：[体验设计专家 Agent 开发实施指南](https://hisense.feishu.cn/docx/TwSqdQS2cofcmMxCGSCcHjSjnWd)
- 第一阶段开发方案：[docs/plans/2026-11-28-phase1-development-plan.md](docs/plans/2026-11-28-phase1-development-plan.md)

## 第一阶段接入的代表产品

| 产品 | product_id | 形态 | Skill 来源 |
|---|---|---|---|
| AskHR | `askhr` | 智能体（Agent + 业务页 Copilot） | `ysredcity/AskHR` · `skills/askhr-prototype` |
| 盘古3.0（中后台通用） | `pangea-vue` | PC 中后台（Vue 3 + Arco） | `ysredcity/pangea-design-skill` · `skills/pangea-design-vue` |
| 信小递 | `xinxiaodi` | 移动端非智能体（HTML 原型） | `xueting2026/xinxiaodi_design_skill` · `skills/xinxiaodi-design` |

产品 Skill 不复制进本仓库，入口通过 `skills/experience-designer/references/products/` 下的接入卡定位它们。

## 目录

```text
experience-designer/
├── README.md / AGENTS.md / PROJECT_CONTEXT.md / PROGRESS.md / CHANGELOG.md / CONTRIBUTING.md
├── docs/          方案（plans）、调研与资产核对（research）
├── skills/        会被安装的 Skill；第一阶段只有入口 Skill experience-designer
├── tests/         本地测试区，不入 Git：用例（cases）、运行记录（runs）、合成输入（fixtures）、测试工程（projects）
├── scripts/       仓库维护脚本（check-package.mjs，任务 1 创建）
└── releases/      环境实测说明与发布记录（任务 5 创建）
```

各目录的详细说明：[docs/README.md](docs/README.md)、[skills/README.md](skills/README.md)、[docs/testing.md](docs/testing.md)（测试约定）。

## 安装与使用

尚未提供。任务 8 完成干净环境安装验证后，在此写明支持的工具、安装命令、产品 Skill 的安装方式和已知限制。

## 维护

维护流程、版本规则和文档分工见 [CONTRIBUTING.md](CONTRIBUTING.md)；变更记录见 [CHANGELOG.md](CHANGELOG.md)。
