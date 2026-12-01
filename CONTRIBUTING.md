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
| `docs/research/` | 维护者 | 调研、资产核对、来源快照 | 规则正文（进 Skill 的 references） |
| `tests/`（不入 Git） | 维护者 | 用例、测试工程、运行摘要与证据 | 需长期保留的结论（摘录到 releases 或 PROJECT_CONTEXT） |
| `docs/testing.md` | 维护者 | 测试目录约定与记录格式 | 具体运行结果 |

一条事实只在一个地方写正文，其他地方链接过去。

## 改动顺序

1. 改动属于方案范围内的任务：按方案任务卡执行，更新 PROGRESS。
2. 改动超出方案：先在 PROGRESS“对方案的修订建议”中提出，用户批准后修订方案（含修订记录），再实施。
3. 改 `skills/` 后运行 `node scripts/check-package.mjs`（任务 1 之后可用），0 退出才算结构通过。
4. 改动影响已确认决策、规则来源或产品接入时，更新 PROJECT_CONTEXT；对使用者可感知时记入 CHANGELOG `[Unreleased]`。
5. 已安装到本机工具目录的副本，需要同步时先备份再同步，并在 PROJECT_CONTEXT 记录。

## 版本规则

- 能力包版本 `x.y.z` 以 `skills/experience-designer/SKILL.md` 的 `metadata.version` 为唯一来源；`x` 大版本（结构或契约不兼容），`y` 能力迭代，`z` 问题修复。首版冻结前为 `0.y.z`。
- 产品 Skill 版本按其自身版本号或“仓库 + commit”记录在接入卡，不随能力包版本变化。
- 规则来源记录飞书 revision 或仓库 commit。
- 发布时把 `[Unreleased]` 归入版本号与日期；打包产物放 `releases/`，不入 Git。

## 入库边界

- 入库：Skill、方案、调研结论与小体积证据、测试约定（`docs/testing.md`）、维护脚本、发布记录。
- 不入库：整个 `tests/`（用例、测试工程、运行结果）、打包产物、`node_modules`、密钥与令牌。阶段结论须摘录到 `releases/` 或 PROJECT_CONTEXT。
- `docs/research/` 含内部链接和人员信息，远端仓库必须私有。

## 提交与推送

Agent 只修改文件，不 `git commit` / `git push`，由用户手动或明确授权后进行。分支约定在设置远端后补充。
