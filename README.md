# experience-designer

企业内部 AI 与数字化应用的体验设计能力包。第一阶段形态是“通用入口 Skill + 产品 Skill”两级结构：用户只调用一个入口，入口识别任务和产品，按需加载产品 Skill，在产品原工程中完成原型生成、检查与验收记录。

> 当前状态：第一阶段，入口 Skill 0.1.1 已实现，正在做干净环境安装验证（任务 8）。进度见 [PROGRESS.md](PROGRESS.md)。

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
> 状态：0.1.1，正在干净环境验证（任务 8），未完成前不保证所有工具可用。已在 macOS + Kiro IDE 上使用过。

**只安装入口 Skill。** 产品仓库只克隆为资料目录，不要安装成 Skill，否则产品 Skill 会按自己的描述被自动触发，绕过入口。

**前提**：macOS、Git、Node.js（本机验证用 24.x）、能访问下表四个 GitHub 仓库。AskHR 的截图脚本另需 Playwright，通过环境变量 `PLAYWRIGHT_PATH` 指向它；不需要截图可不装。

### 1. 克隆能力包并安装入口 Skill
```bash
git clone https://github.com/HisenseUED/experience-designer.git
cd experience-designer && node scripts/check-package.mjs   # 应为 0 个错误
```
把 `skills/experience-designer/` 整个目录复制或软链到你所用工具的 Skill 目录，目录名保持 `experience-designer`：

| 工具 | 用户级 Skill 目录 |
|---|---|
| Kiro | `~/.kiro/skills/` |
| WorkBuddy | `~/.workbuddy/skills/`（也会读 `~/.agents/skills/`；以工具文档为准） |
| 其他 | 查阅该工具对 Agent Skills（`<name>/SKILL.md`）的说明 |

### 2. 克隆产品仓库为资料目录（按固定 commit）
放在任意目录，例如 `~/experience-designer-products/`。commit 以各产品接入卡为准（`skills/experience-designer/references/products/`），下表是 2026-12-03 的值。

| product_id | 仓库 | 固定 commit | Skill 路径 |
|---|---|---|---|
| `askhr` | `https://github.com/ysredcity/AskHR.git` | `2e201aa449a4d523041a009c01155a7287fdc1c3` | `skills/askhr-prototype` |
| `pangea-vue` | `https://github.com/ysredcity/pangea-design-skill.git` | `004978f13c69c10ccc437ec505a51dc30df17627` | `skills/pangea-design-vue` |
| `xinxiaodi` | `https://github.com/xueting2026/xinxiaodi_design_skill.git` | `72d230c12a00509bc57c2aa6bd6675dcf35e3980` | `skills/xinxiaodi-design` |

```bash
mkdir -p ~/experience-designer-products && cd ~/experience-designer-products
git clone https://github.com/ysredcity/AskHR.git && git -C AskHR checkout -b verify/clean-env 2e201aa449a4d523041a009c01155a7287fdc1c3
git clone https://github.com/ysredcity/pangea-design-skill.git && git -C pangea-design-skill checkout 004978f13c69c10ccc437ec505a51dc30df17627
git clone https://github.com/xueting2026/xinxiaodi_design_skill.git && git -C xinxiaodi_design_skill checkout 72d230c12a00509bc57c2aa6bd6675dcf35e3980
```
AskHR 的改动要在个人分支上做（产品约束）；上面的 `verify/clean-env` 只用于验证，日常使用请建 `user/<你的名字>`。

### 3. 登记本机位置
新建 `~/.experience-designer/products.md`，只在本机，不入任何仓库。入口按 `product_id` 查路径，并核对 commit 与接入卡一致，不一致会停下问你。

```markdown
# experience-designer 本机产品资料位置
## 产品
| product_id | 本机路径 | Skill 路径（相对仓库） | 登记时 commit | 分支 | 登记日期 |
|---|---|---|---|---|---|
| askhr | <绝对路径>/AskHR | skills/askhr-prototype | 2e201aa449a4d523041a009c01155a7287fdc1c3 | verify/clean-env | YYYY-MM-DD |
| pangea-vue | <绝对路径>/pangea-design-skill | skills/pangea-design-vue | 004978f13c69c10ccc437ec505a51dc30df17627 | detached | YYYY-MM-DD |
| xinxiaodi | <绝对路径>/xinxiaodi_design_skill | skills/xinxiaodi-design | 72d230c12a00509bc57c2aa6bd6675dcf35e3980 | detached | YYYY-MM-DD |
## 本机工具
| 工具 | 路径或说明 |
|---|---|
| Playwright（截图，可选） | PLAYWRIGHT_PATH=<Playwright 包绝对路径> |
```

### 4. 使用
在会话里直接描述任务并说明产品，例如“在 AskHR 的团队洞察页加一个入口……”。新增页面或流程、新产品会先给你一份方案并停下等你确认，确认后才动手。已知限制与验证状态见 [PROGRESS.md](PROGRESS.md)。干净环境验证步骤见 [docs/clean-env-verification.md](docs/clean-env-verification.md)。

## 维护

维护流程、版本规则和文档分工见 [CONTRIBUTING.md](CONTRIBUTING.md)；变更记录见 [CHANGELOG.md](CHANGELOG.md)。
