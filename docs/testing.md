# 测试约定

所有测试用例、测试工程和测试结果都放在仓库根目录 `tests/`，**该目录不入 Git**（D-15）。本文件是测试约定的版本化正文；`tests/` 下不另放说明文件。

第一阶段的验证以任务演练和真实运行为主，不为文档写镜像单元测试。结构检查由 `scripts/check-package.mjs` 负责，它不扫描 `tests/`。

| 目录 | 内容 | 命名 |
|---|---|---|
| `cases/` | 用例定义：产品矩阵、路由演练、各产品迭代用例、新产品、异常与接续 | `<产品或主题>.md`，例如 `askhr-iteration.md`、`routing-dryrun.md` |
| `runs/<run-id>/` | 一次运行的摘要与证据索引 | `run-id` = `YYYYMMDD-<product_id>-<序号>`，例如 `20261215-askhr-01` |
| `fixtures/` | 合成输入 | 文件名必须以 `synthetic-` 开头 |
| `projects/<name>/` | 验证时生成的测试工程，例如 `meeting-room-booking/`（盘古3.0 用 `project-starter` 生成） | 每个工程在自身目录 `git init`，只在本地用于查看改动差异，不推送 |

## 每次运行的 `summary.md` 至少包含

- 覆盖的用例编号（EV-01…EV-10）、需求来源（真实 / 回放 / 合成）。
- 基线：能力包版本、产品 Skill 版本或 commit、规则 revision、工程 commit 与未提交改动。
- 实际触发的 Skill、采用与跳过的方法及原因。
- 命令、退出码、日志位置；页面操作路径与截图位置。
- 问题清单位置、修复与复核状态、人工签收结果。
- 对通用入口或方法的修改建议（只记录，任务结束后统一评估）。

AskHR、信小递等已有产品的代码与需求留在各自工程里，运行摘要只记路径。截图放 `runs/<run-id>/evidence/`。

## 不入 Git 带来的约束

- `tests/` 只存在于本机，换机器或误删即丢失。阶段验收与发布所需的结论（用例结果、命令与退出码、签收人与时间）必须摘录进 `releases/` 的发布记录或 `PROJECT_CONTEXT.md`，不能只留在 `tests/`。
- 需要备份或交给他人复核时，打包 `tests/`（排除 `node_modules/`、`dist/`）单独传递。
- 测试工程有自己的 `.git`，只用于本地 `git diff` 留证，不设远端。
