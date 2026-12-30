# AskHR 接入记录（askhr）

> 维护记录，不随 Skill 安装。入口只读 [接入卡](../../skills/experience-designer/references/products/askhr.md)。

## 建立说明

状态：映射表已由用户（团队负责人）于 2026-11-28 确认。部分节只按标题归类，见缺口，任务 5 前复核。

## 版本与维护

| 字段 | 内容 |
|---|---|
| 固定 commit | `0aaf603ecf3662538029c73a11de655bb149a470`（2026-12-05，已推送 `user/yangshuo`；在 `2e201aa` 之上 4 次提交（`06b94a6` 功能、`1b360be` 同步更新日志与上下文、其后为文档与仓库地址更新；仓库 2026-12-05 转移到 HisenseUED）；功能部分：漏斗卡片「分析转化瓶颈」入口、卡片级快照、全景场景播放运行中状态，即任务 6 已签收的实现），分支 `user/yangshuo`；Skill 版本 0.3.0（SKILL.md metadata.version）；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/HR-Portal`（D-18，直接读取现有工作副本）；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)）；登记到 `~/.experience-designer/products.md` 由任务 5.3 完成。本机三个工具目录中的已安装 askhr-prototype 都是指向该目录的软链，工作副本变化会直接影响已安装 Skill |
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

## 缺口（原记录）

1. references 的多个节只按标题归类、未逐条读取正文，任务 6 之前通读复核。
2. “改动流程 7 记录”与方案“不修改产品 Skill”冲突，已按用户确认处理（只记建议，不改产品 Skill）。
3. 个人分支：已由用户指定 `user/yangshuo`（2026-11-30），缺口关闭。
4. 命令与 Playwright 路径未实测。

## 检查命令实测

检查命令（2026-11-30 实测通过）

## 2026-12-30 合并到 main

维护者要求把 `user/yangshuo` 合并到 `main`：快进合并（`2e201aa` → `0aaf603`，3 个提交），固定版本不变，接入卡分支改为 `main`。合并前在仓库外副本 `npm ci`、`npm run gate` 退出 0（2 条既有 lint 警告）。

## 2026-12-30 补发布标签

维护者要求给固定版本打标签：`v1.2.0` 指向当前固定提交，已推送并核对。只打标签，未建 GitHub Release，未改产品 CHANGELOG 与版本号。
