# 盘古3.0（中后台通用）接入记录（pangea-vue）

> 维护记录，不随 Skill 安装。入口只读 [接入卡](../../skills/experience-designer/references/products/pangea-vue.md)。

## 建立说明

状态：映射表已由用户（团队负责人）于 2026-11-28 确认。部分节只按标题归类，见缺口，任务 5 前复核。

## 版本与维护

| 字段 | 内容 |
|---|---|
| 固定 commit | `5e27991db7b56cbe7ad5bc75e5f7b92227cc15e3`（2026-12-05；在 `004978f` 之上只多一次仓库地址更新，仓库已转移到 HisenseUED），分支 main，已推送，与远端一致；在 `c20be4a`（2026-10-11）之上有 3 次提交：共享组件 `FilterBar` 修正；台账；G7 键盘检查、新增共享组件 `ActionLink`、示例页行内动作改为可键盘操作、脚手架全局焦点环（见其 CHANGELOG [Unreleased]）；CHANGELOG 最新发布 1.4.4（2026-10-10）；SKILL.md 无 metadata.version。读取时工作区干净 |
| 本机位置 | 维护者本机为 `~/Code/pangea-design-skill`（D-18，直接读取现有工作副本）；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)）；登记到 `~/.experience-designer/products.md` 由任务 5.3 完成 |
| 维护人 | 待指定。飞书清单联络线索（飞书清单登记，仅线索，未联系） |
| 映射确认 | 已确认（用户，团队负责人，2026-11-28） |
| 核验日期 | 2026-11-28 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md 约 490 行：开头至“关键约定”、PM Demo 全部章节已读；“Skill 索引”只读了标题。references 只读目录与文件名，未读正文 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过（脚手架原样副本） | 2026-12-01 @c20be4a：在 `tests/runs/20261201-pangea-env/starter-copy` 中 `npm install` 退出码 0（110 个包，12 条依赖漏洞提示未处理）、`npm run gate` 退出码 0、`npm run dev` HTTP 200；`build:embed`、`build:history` 未测。会议室预约系统工程尚未创建 |
| 体验 | 未检查 | 尚无任务 |

## 缺口（原记录）

1. **跳过条件**：本 Skill 允许“用户显式要求不用出文档直接做”时跳过需求文档；通用层已增加同类条款（用户明确要求时可跳过，任务记录写明），该缺口已关闭。
2. 确认单保存位置与产品建议的 `docs/requirement.md` 不一致，已按用户确认处理（按 D-07 位置保存）。
3. references 正文（requirement-intake、quality-gates、design.md、patterns、components 等）尚未通读，映射只依据 SKILL.md 的描述与标题；任务 5 前对本次用到的模板与门禁通读复核。
4. 产品专属业务组件目前只有 MSC，与本阶段验证无关，不会触发。
5. 命令未实测（任务 5 已实测，见接入状态）。

## 检查命令实测

检查命令（2026-12-01 在脚手架原样副本实测通过：install、gate、dev）

## 2026-12-30 补发布标签

维护者要求给固定版本打标签：`v1.5.0` 指向当前固定提交，已推送并核对。只打标签，未建 GitHub Release，未改产品 CHANGELOG 与版本号。
