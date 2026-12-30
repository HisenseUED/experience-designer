# MSC 接入记录（msc）

> 维护记录，不随 Skill 安装。入口只读 [接入卡](../../skills/experience-designer/references/products/msc.md)。

## 建立说明

状态：2026-12-29 建立，映射经用户确认，未经真实任务验证。SKILL.md、`centers/_index.md`、各中心 README、`mobile/GUIDE.md` 主要章节已读；references 下的组件与模式文档按标题归类，见缺口。

## 版本与维护

| 字段 | 内容 |
|---|---|
| 固定 commit | `0efa5bc5714128f9c076c02056da68cd1d9bf381`（2026-12-29，`main`，标签 `v1.4.1`，见其 CHANGELOG；SKILL.md 无 metadata.version）。在 v1.4.0 `bf8de32` 之上只修了取值检查不通过与 README 地址，由维护者经组织管理员授权修改；读取时工作区无未提交改动 |
| 本机位置 | 维护者本机为 `~/Code/MSC`；其他机器由入口在首次使用时征得用户同意后下载并登记（[资料准备](../../methods/product-assets.md)） |
| 维护人 | 联络线索（飞书清单登记，不入库）；映射由用户确认（D-19） |
| 映射确认 | 已确认（用户，2026-12-29） |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 有缺口 | SKILL.md 全文、`centers/_index.md`、订单中心与结算中心 README、素材中心 `preview.sh`、`mobile/GUIDE.md` 主要章节已读；`references/` 的组件、模式、design.md、design-tokens.md，各模板卡片 `template.md`，结算中心业务资料只按标题归类 |
| 资源 | 可解析 | 路径存在；未在目标工具中加载验证 |
| 工程 | 通过 | PC 脚手架（@0efa5bc）：`npm ci`、`npm run gate`（check-tokens + vue-tsc + build）、`build:embed` 退出码 0，单个 HTML（约 1.4 MB）用 `file://` 打开正常、无脚本错误；把订单中心 3 个模板与样机管理中心模板（另装 `@visactor/vchart`）套进脚手架后取值检查通过，样机管理中心整套 gate 通过。移动端脚手架：`npm ci`、`npm run typecheck`、`npm run build`、`build:embed` 退出码 0，单个 HTML 用 `file://` 打开无脚本错误。素材中心预览与结算中心移动端模板未运行 |
| 体验 | 未检查 | 尚无任务 |

## 缺口（原记录）

1. references 下的组件、模式、design.md、design-tokens.md 与各模板卡片只按标题归类，首次经入口任务前对用到的部分通读复核。
2. 已解决（v1.4.1）：脚手架与样机管理中心模板的取值检查不通过、README 仓库地址不符。
3. `preview.sh` 与 SKILL.md 里的路径假定安装在 `.kiro/skills/pangea-msc-vue/`，资料目录模式下按检查命令字段改写。
4. 移动端没有取值机检；Figma 参考未核对。
5. 素材中心预览、结算中心移动端模板未运行；订单中心模板只做了取值检查；未经入口做过真实任务。
6. 与盘古3.0 都依赖 `@arco-themes/vue-pangea-3-linear`，工程依赖不能区分两者，以 aliases 中的判定为准。

## 检查命令实测

检查命令（2026-12-29 在仓库外副本实测，gate 为 @0efa5bc）

## 2026-12-30 更新固定版本

远端标签 `v1.4.1` 现指向 `6c3c8f3e21d2a42b05cca751a049acc8ffe6a4b9`，与 main 一致。接入卡从 `0efa5bc` 更新到该提交。Skill 名由 `pangea-msc-vue` 改为 `msc`，Kiro 安装目录为 `.kiro/skills/msc/`。 素材中心预览命令采用新目录。资料目录模式仍需显式传入目标目录。
