# experience-designer

企业内部 AI 与数字化应用的体验设计能力包。第一阶段形态是“通用入口 Skill + 产品 Skill”两级结构：用户只调用一个入口，入口识别任务和产品，按需加载产品 Skill，在产品原工程中完成原型生成、检查与验收记录。

> 当前状态：0.14.1（第一阶段交付版 0.2.0 已签收，之后为能力迭代）。进度见 [PROGRESS.md](PROGRESS.md)。

## 背景与方案

- 背景：[用户体验设计 AI 实践与推进计划](https://hisense.feishu.cn/docx/RvNDdMBuRo5WRexvXpzc7VSinLg)
- 实施指南：[体验设计专家 Agent 开发实施指南](https://hisense.feishu.cn/docx/TwSqdQS2cofcmMxCGSCcHjSjnWd)
- 第一阶段开发方案：[docs/plans/2026-11-28-phase1-development-plan.md](docs/plans/2026-11-28-phase1-development-plan.md)

## 已接入产品

| 产品 | product_id | 形态 | Skill 来源 |
|---|---|---|---|
| AskHR | `askhr` | 智能体（Agent + 业务页 Copilot） | `HisenseUED/AskHR` · `skills/askhr-prototype` |
| HiMate（企业 AI 工作台） | `himate` | 智能体（沉浸式工作台，桌面 + 移动） | `HisenseUED/himate` · `skills/himate-prototype` |
| 盘古3.0（中后台通用） | `pangea-vue` | PC 中后台（Vue 3 + Arco） | `HisenseUED/pangea-design-skill` · `skills/pangea-design-vue` |
| MSC（全球营销技术云平台） | `msc` | PC 中后台（Vue 3 + Arco，MSC 定制）+ 结算中心移动端 | `HisenseUED/MSC` · 仓库根目录 |
| 数字化门店AI+ | `digistore-ai` | 经营分析智能体（Vue 3，PC + 移动 H5） | `HisenseUED/DigiStoreAI` · 仓库根目录 |
| 海外投放助手 | `hilnsight` | 沉浸式投放工作台 + 管理中心（Vue 3 + Element Plus + ECharts） | `HisenseUED/Hilnsight` · 仓库根目录 |
| GTM 竞价策略助手 | `gtm` | 价格巡检、竞品监控与 AI 问数（PC + 移动 H5） | `HisenseUED/GTM` · 仓库根目录 |
| 信天翁 | `xintianweng` | PC 业务页与报表（Vue 3）+ 移动页面与组件（HTML/CSS） | `HisenseUED/xintianweng` · `skills/` 下的两个独立 Skill |
| 信小递 | `xinxiaodi` | 移动端非智能体（HTML 原型，司机端 + 管理端） | `HisenseUED/XinXiaodi-Design` · 仓库根目录 |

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
> 第一次使用先看 [快速上手](快速上手.md)：定位、架构、能力清单、安装与注意事项。

> 安装验证记录：已在 macOS + Kiro IDE（维护者本机）和 macOS + WorkBuddy（另一台电脑，2026-12-05）上安装并跑通 AskHR 流程；首次资料准备于 2026-12-29 在无登记文件的环境实测（Codex，HiMate 走查）。

**前提**：macOS、Git、Node.js 22 或 24。相关仓库目前都是公开的，克隆不需要认证。

### 1. 安装入口 Skill（只装这一个）

让 Agent 帮你装时，把下面这段话发给它：

```text
请把 https://github.com/HisenseUED/experience-designer 里的 skills/experience-designer 安装为你的用户级 Skill，只装这一个。装好后告诉我。
```

自己装：

```bash
git clone https://github.com/HisenseUED/experience-designer.git
cd experience-designer && node scripts/check-package.mjs   # 应为 0 个错误
```

把 `skills/experience-designer/` 整个目录复制或软链到工具的 Skill 目录，目录名保持 `experience-designer`：

| 工具 | 用户级 Skill 目录 |
|---|---|
| Kiro | `~/.kiro/skills/` |
| WorkBuddy | `~/.workbuddy/skills/`（也会读 `~/.agents/skills/`；以工具文档为准） |
| 其他 | 查阅该工具对 Agent Skills（`<name>/SKILL.md`）的说明 |

装好后**新开一个会话**再使用。WorkBuddy 只在会话开始时扫描 Skill 目录，已打开的会话里找不到新装的 Skill（实测返回 `Can not find skill`）。

### 2. 使用

每个会话第一次使用时，入口会检查有没有新的发布版本。有的话告诉你变化并问要不要更新，同意后更新并请你新开会话；离线时直接继续。装的是 0.10.0 或更早版本时没有这个功能，需要按上面的步骤重装一次。也可以手动执行：在 Skill 目录运行 `node scripts/update.mjs check`。

直接描述任务并说明产品，例如“在 AskHR 的团队洞察页加一个入口……”。

第一次用到某个产品、起步模板、评测工具或截图工具时，入口会问你能否下载。同意后，它按固定版本下载到 `~/experience-designer-products/`，并把位置记在本机文件 `~/.experience-designer/products.md`。之后再用不会重复询问。不同意时按通用规范继续，并告诉你这次没有用到该产品的规范。

新增页面或流程、新产品会先给你一份方案并停下，确认后才动手。已知限制与验证状态见 [PROGRESS.md](PROGRESS.md)。

### 手动准备（可选：离线环境，或想提前准备）

产品仓库只克隆为资料目录，**不要安装成 Skill**，否则产品 Skill 会被自动触发，绕过入口。固定 commit 以各产品接入卡为准（`skills/experience-designer/references/products/`）；登记文件格式见 [产品资产读取](skills/experience-designer/methods/product-assets.md) 的“资料准备”。

```bash
mkdir -p ~/experience-designer-products && cd ~/experience-designer-products
git clone https://github.com/HisenseUED/AskHR.git && git -C AskHR checkout 0aaf603ecf3662538029c73a11de655bb149a470
git clone https://github.com/HisenseUED/himate.git HiMate && git -C HiMate checkout 98621e36840b427a26f5e091edcd29e425d7cee5
git clone https://github.com/HisenseUED/pangea-design-skill.git && git -C pangea-design-skill checkout 5e27991db7b56cbe7ad5bc75e5f7b92227cc15e3
git clone https://github.com/HisenseUED/MSC.git && git -C MSC checkout 6c3c8f3e21d2a42b05cca751a049acc8ffe6a4b9
git clone https://github.com/HisenseUED/DigiStoreAI.git && git -C DigiStoreAI checkout 18a0f43604ccda487dcba7d0c761fe1878d480ad
git clone https://github.com/HisenseUED/Hilnsight.git && git -C Hilnsight checkout 2ef4865ebdd55bb6d8c2b63767705b2851caa6c4
git clone https://github.com/HisenseUED/GTM.git && git -C GTM checkout 13682d4be0ced8acdd5e43cbadb1395ce2d6c0c5
git clone https://github.com/HisenseUED/xintianweng.git && git -C xintianweng checkout aff8bbea1dea4579fc7cca73dbf9ba1cb4990ac1
git clone https://github.com/HisenseUED/XinXiaodi-Design.git && git -C XinXiaodi-Design checkout 295739b77a10f00807c56f47fcf7fbb7fbde0e7a
git clone https://github.com/HisenseUED/hisense-common-shadcn.git && git -C hisense-common-shadcn checkout v2.1.0   # 默认设计语言方向
git clone https://github.com/HisenseUED/UEDJudge.git && git -C UEDJudge checkout 1.5.1                               # 体验评测
```

- 克隆 `github.com` 失败（如代理返回 `CONNECT 502`）时，`git -c http.proxy= -c https.proxy= clone …` 可临时绕过 Git 的全局代理。
- 截图用 Playwright：`npm install --prefix ~/experience-designer-products/tools playwright`，再在该目录运行 `npx playwright install chromium`，在登记文件“本机工具”写 `PLAYWRIGHT_PATH`。部分 Agent 工具的终端不读 `~/.zshrc`（WorkBuddy 实测如此），运行截图命令时要在同一行设置变量。
- AskHR 的改动要在个人分支 `user/<你的名字>` 上做（产品约束）。
- 信天翁按[接入卡](skills/experience-designer/references/products/xintianweng.md)选择桌面端或移动端资料。构建业务页面时需提供对应工程。
- GTM 的完整工程预览需要公司内网 npm 源与 `@jhkfe/*` 私有依赖。安装前核对[接入卡](skills/experience-designer/references/products/gtm.md)中的锁文件和双端预览要求。

干净环境验证步骤见 [docs/clean-env-verification.md](docs/clean-env-verification.md)。

## 维护

维护流程、版本规则和文档分工见 [CONTRIBUTING.md](CONTRIBUTING.md)；变更记录见 [CHANGELOG.md](CHANGELOG.md)。
