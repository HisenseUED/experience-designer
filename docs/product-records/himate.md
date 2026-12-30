# HiMate 接入记录（himate）

> 维护记录，不随 Skill 安装。入口只读 [接入卡](../../skills/experience-designer/references/products/himate.md)。

## 建立说明

状态：2026-12-18 建立，映射由用户（HiMate 维护人）要求建立，未经真实任务验证。SKILL.md 全文已读，references 按标题归类，见缺口。

## 版本与维护

| 字段 | 内容 |
|---|---|
| 固定 commit | `98621e36840b427a26f5e091edcd29e425d7cee5`（2026-12-30 由 `ef398da` 升级）。原记录：`ef398da63721d5472dc7c2cb98b2130b4ecb4d33`（2026-12-18，`main`，已推送；共享层对齐 hisense-common-shadcn v2.0.2）；Skill 版本 0.2.0（SKILL.md metadata.version）；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/HiMate`；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)） |
| 维护人 | 用户（HiMate 维护人，2026-12-18） |
| 映射确认 | 已确认（2026-12-18 建立，2026-12-22 用户确认） |
| 核验日期 | 2026-12-18 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md 全文已读；`base-relation.md` 开头至“产品例外”、`product-map.md` 全文已读；其余 references 与 `rules/` 只读了标题 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过 | 2026-12-18 @ef398da：根目录 `npm run gate` 退出码 0（2 条既有构建提示）；`check-context.mjs` 通过，提示“移动 Composer”自 `0141358` 后有变化需复核。预览与截图本次未运行 |
| 体验 | 未检查 | 尚无经入口的任务 |

## 缺口（原记录）

1. references 与 `rules/` 多个文件只按标题归类，首次经入口任务前对用到的模块通读复核。
2. 映射表已由用户确认（2026-12-22）。
3. 预览服务与 `shoot.mjs` 本次未运行；`check-context.mjs` 提示“移动 Composer”参照需复核（产品侧事项）。
4. 作为方向 B 借用的工作量（删减业务数据、只取桌面端）未经真实构建验证。
5. 已解决（2026-12-22）：公共资产的 React 通用原型基础已登记 hisense-common-shadcn v2.0.2，与 HiMate 基准一致；旧“智能体产品脚手架”（pangea-design-ai）已由它取代。

## 检查命令实测

检查命令（2026-12-18 实测 @ef398da）

## 2026-12-30 升级到 `98621e3`

共享层 hisense-common-shadcn v2.0.2 → v2.0.6：控件与侧边栏菜单改胶囊形（双端 `index.html` 开启 `data-radius="full"`），侧边栏当前菜单用主色浅底；Skill 正文只改基准版本号。仓库外副本：`npm ci` 退出 0；`HCS_BASE` 指向基准仓库后 `npm run gate` 退出 0（未指定时 `check:base` 因找不到基准仓库退出 1）；`check-context.mjs` 通过、11 项提示；桌面端首页 1440×900 打开无脚本错误、无横向溢出。移动端只跑了 gate，未做页面查看；未经入口做过任务。

## 2026-12-30 补发布标签

维护者要求给固定版本打标签：`v0.2.0` 指向当前固定提交，已推送并核对。只打标签，未建 GitHub Release，未改产品 CHANGELOG 与版本号。
