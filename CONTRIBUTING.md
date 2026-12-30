# 维护约定

## 文档分工

| 文件 | 写给谁 | 写什么 | 不写什么 |
|---|---|---|---|
| `README.md` | 使用者 | 用途、支持产品、安装与使用、已知限制 | 开发过程 |
| `AGENTS.md` | 任何 Agent | 读取顺序、铁律 | 具体任务步骤（在方案里） |
| `PROJECT_CONTEXT.md` | 维护者、Agent | 已确认决策、关键结论、文件地图、阶段待办 | 逐步进度、产出正文 |
| `PROGRESS.md` | 当前阶段的执行 Agent | 当前任务与步骤、待用户提供项、阻塞 | 长期结论（写进 PROJECT_CONTEXT） |
| `CHANGELOG.md` | 使用者 | 每个版本新增、变化、修复了什么 | 同一版本内的返工、根因排查、实测流水 |
| `docs/plans/` | 维护者 | 阶段方案；方案是执行依据 | 运行证据 |
| `tests/`（不入 Git） | 维护者 | 用例、测试工程、运行摘要与证据 | 需长期保留的结论（摘录到 releases 或 PROJECT_CONTEXT） |
| `docs/testing.md` | 维护者 | 测试目录约定与记录格式 | 具体运行结果 |

一条事实只在一个地方写正文，其他地方链接过去。

## 改动顺序

1. 改动属于方案范围内的任务：按方案任务卡执行，更新 PROGRESS。
2. 改动超出方案：先在 PROGRESS“对方案的修订建议”中提出，用户批准后修订方案（含修订记录），再实施。
3. 改 `skills/` 后运行 `node scripts/check-package.mjs`（任务 1 之后可用），0 退出才算结构通过。
4. 改动影响已确认决策、规则来源或产品接入时，更新 PROJECT_CONTEXT；对使用者可感知时记入 CHANGELOG `[Unreleased]`。
5. 已安装到本机工具目录的副本，需要同步时先备份再同步，并在 PROJECT_CONTEXT 记录。

## 产品接入

每个产品有三处内容，一处只写一类：

| 位置 | 写什么 | 入口是否读取 |
|---|---|---|
| `skills/experience-designer/references/product-catalog.md` | 识别词、工程特征、不能单独认定的词、是否智能体 | 识别产品时读 |
| `skills/experience-designer/references/products/<id>.md` | 做任务要用的：固定版本、脚手架、检查命令、约束、逐节映射、影响任务的缺口 | 认定后只读这一张 |
| `docs/product-records/<id>.md` | 版本来历、实测记录、接入状态、映射确认、已解决事项 | 不读 |

- 识别词只写能单独认定产品的词。通用业务词和模块名写进“不能单独认定”。
- 按[产品接入规范第 4.1 节](docs/product-skill-contract.md#41-产品仓库版本标签必需)在产品仓库打版本标签并核对远端提交。接入卡和接入记录登记标签与固定 commit，README“手动准备”的克隆命令使用同一提交。
- 发布前运行 `node scripts/check-drift.mjs`（需联网），列出落后于产品仓库的固定版本。是否升级由维护者决定；升级要先在新版本上实测。

## 版本规则

- 能力包版本 `x.y.z` 以 `skills/experience-designer/SKILL.md` 的 `metadata.version` 为唯一来源；`x` 大版本（结构或契约不兼容），`y` 能力迭代，`z` 问题修复。首版冻结前为 `0.y.z`。
- 产品仓库版本标签和固定 commit 独立于能力包版本。Skill 自身版本如有提供，另行记录。
- 规则来源记录飞书 revision 或仓库 commit。
- 发布必须打 `vX.Y.Z` 标签并推送：使用者的版本检查只认这个格式的标签。版本段标题下写一句摘要，更新提示会展示它。
- 发布时把 `[Unreleased]` 归入版本号与日期；打包产物放 `releases/`，不入 Git。

## 入库边界

- 入库：Skill、方案、调研结论与小体积证据、测试约定（`docs/testing.md`）、维护脚本、发布记录。
- 不入库：整个 `tests/`（用例、测试工程、运行结果）、打包产物、`node_modules`、密钥与令牌。阶段结论须摘录到 `releases/` 或 PROJECT_CONTEXT。
- 调研与资产核对材料含飞书文档导出和人员信息，不入库，只在维护者本机保留（`tests/archive/`）。入库内容不得含个人姓名、用户 ID、邮箱、令牌和未公开的内部文档正文。

## 提交与推送

Agent 只修改文件，不 `git commit` / `git push`，由用户手动或明确授权后进行。分支约定在设置远端后补充。
