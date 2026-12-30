# 信小递接入记录（xinxiaodi）

> 维护记录，不随 Skill 安装。入口只读 [接入卡](../../skills/experience-designer/references/products/xinxiaodi.md)。

## 建立说明

状态：映射表已由用户（团队负责人）于 2026-11-28 确认；2026-12-29 来源改为 `HisenseUED/XinXiaodi-Design`（D-26），管理端纳入范围，管理端各节按全文重新映射，2026-12-29 用户确认。司机端规范部分节仍只按标题归类，见缺口。

## 版本与维护

| 字段 | 内容 |
|---|---|
| 固定 commit | `295739b77a10f00807c56f47fcf7fbb7fbde0e7a`（2026-12-29，`main`；在 `1c2e562` 之上修了校验脚本的 `/tmp` 误报与管理端 knownGaps 清单，由维护者经组织管理员授权修改）；SKILL.md 无 metadata.version，`Design-admin.md` 为 version 1.1，`scenario-map-admin.json` 为 version 2；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/XinXiaodi-Design`；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)）。旧克隆 `~/Code/xinxiaodi_design_skill`、`~/Code/hx_design_system` 都不使用 |
| 维护人 | 联络线索（飞书清单登记，未联系；映射由用户确认，见 D-19） |
| 映射确认 | 司机端与共用部分已确认（用户，团队负责人，2026-11-28）；管理端各节 2026-12-29 重新映射并经用户确认 |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md、Design-admin.md 全文已读，scenario-map-admin.json 已读各节；Design.md（949 行，司机端）只读了标题和“Agent 消费速查”“Figma/PRD 还原前置流程”“产出后强制校验”；scenario-map.json（司机端）只读了顶层结构 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过（校验脚本） | 2026-12-29 @295739b：`verify-prototype.mjs` 对 33 个成品页（资料目录在用户目录与 `/tmp` 下各一遍）退出码 0；仓库外原型用绝对引用、在 `/` 下运行 0 ERROR；图标指向素材目录以外时仍报 ERROR、退出码 1。2026-12-01 的负例（外链样式、自造 class、裸色值、外部图片）沿用。375px 浏览器查看未测 |
| 体验 | 未检查 | 尚无任务 |

## 缺口（原记录）

1. 司机端 Design.md 与 scenario-map.json 多节只按标题或结构归类，首次做司机端任务前对用到的页型通读复核。
2. SKILL.md 与 Design.md 里的校验命令写成 `.kiro/skills/...`，资料目录模式下改用检查命令字段的写法。
3. 已解决（`295739b`）：`scenario-map-admin.json` 的 knownGaps 成品页清单已与实际 9 个文件一致；校验脚本 `/tmp` 下误报已修复。
4. 签收管理、超期预警没有管理端自有成品页，按产品规则退回司机端底板或复用管理端订单/运单卡片；补做需要对应的 Figma 设计稿。
5. 管理端尚未经入口做过真实任务验证。
6. 新仓库不含 2026-10-10 之前的提交历史，旧历史只在 `xueting2026/xinxiaodi_design_skill`。

## 检查命令实测

检查命令（2026-12-29 @295739b 实测）

## 2026-12-30 补发布标签

维护者要求给固定版本打标签：`v1.0.0` 指向当前固定提交，已推送并核对。只打标签，未建 GitHub Release，未改产品 CHANGELOG 与版本号。
