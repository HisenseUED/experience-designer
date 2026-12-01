# AGENTS.md — experience-designer

本仓库开发“体验设计能力包”：一个通用入口 Skill，按需调用 AskHR、盘古3.0（中后台通用）、信小递等产品 Skill。

## 开始工作前

1. 读 [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md)：项目目标、已确认决策、关键结论、文件地图。
2. 读 [PROGRESS.md](PROGRESS.md)：当前任务、步骤和待用户提供的内容。
3. 读第一阶段方案 [docs/plans/2026-11-28-phase1-development-plan.md](docs/plans/2026-11-28-phase1-development-plan.md) 的第 0 节（执行协议）、第 3 节（决策表）和当前任务卡。

方案第 0 节优先于本文件之外的其他说明。与用户当前指令冲突时，以用户为准，完成后更新台账。

## 铁律

1. **只做当前任务**：一次会话只推进 PROGRESS 中的当前任务；到达方案中标记 ⏸ 的停止点，按方案 0.4 格式汇报并结束本轮，等用户答复。
2. **不自由发挥**：不新增方案 4.1 未列出的文件、目录、模块或依赖；不改已确认决策；需要时先提出，用户同意后先改方案再动手。
3. **不复制产品知识**：产品 Skill 留在各自仓库，本仓库只写接入卡和引用；不修改产品 Skill 本身。
4. **不虚报**：失败、未执行、无证据分别记录；构建成功或 HTTP 200 不等于体验通过；合成输入文件名以 `synthetic-` 开头并在记录中标注。
5. **不越权**：不 `git commit` / `git push`、不改飞书文档、不发消息，除非用户当轮明确要求。产品仓库中先 `git status` 确认现有改动，不覆盖、不清理。

## 改完之后

- 更新 PROGRESS.md（每个步骤、停止点、会话结束）。
- 长期事实变化时更新 PROJECT_CONTEXT.md；用户可感知的能力变化记入 CHANGELOG.md 的 `[Unreleased]`。
- 任务 1 之后，每次改动 `skills/` 都运行 `node scripts/check-package.mjs`，0 退出才算结构通过。
