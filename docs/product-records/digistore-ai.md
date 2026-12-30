# 数字化门店AI+ 接入记录（digistore-ai）

> 维护记录，不随 Skill 安装。入口只读 [接入卡](../../skills/experience-designer/references/products/digistore-ai.md)。

## 建立说明

2026-12-29 建立。已核对产品入口、模板、脚本和路由，映射已由用户确认。

## 版本与维护

| 字段 | 内容 |
|---|---|
| 固定 commit | `a3b36422aa2faddb7f7d3470374ad13278c66c9a`（main，2026-12-29，CHANGELOG 记为 v1.0.0，未见版本标签） |
| 本机位置 | 维护者本机为 `~/Code/DigiStoreAI`；其他机器按[资料准备](../../methods/product-assets.md)首次使用时下载登记 |
| 维护人 | 映射由用户确认（D-19） |
| 映射确认 | 已确认（用户，2026-12-29） |
| 核验日期 | 2026-12-29 |

## 接入状态

| 维度 | 状态 | 说明 |
|---|---|---|
| 资料 | 已核对 | 入口、四份 overview、三份 conventions、脚本和模板已定位。组件细则按任务读取 |
| 资源 | 可解析 | 模板和七份引用文档均存在，已核对路由、角色、主题和组件目录 |
| 工程 | 通过 | 仓库外副本初始化、`npm ci`、`npm run gate`、`preview.sh` 均退出 0。构建有分包体积等警告。预览脚本返回链接后，当前终端结束时后台进程退出，改用同一会话内的 Vite 本地服务完成浏览器检查 |
| 体验 | 部分检查 | Chromium 默认角色首页 375/539px 到达 `/app-home`，540/1440px 到达 `/new-home`，无控制台错误或页面横向溢出。未验证其他角色、业务链路、单测或真实需求 |

## 2026-12-30 补发布标签

维护者要求给固定版本打标签：`v1.0.0` 指向当前固定提交，已推送并核对。只打标签，未建 GitHub Release，未改产品 CHANGELOG 与版本号。

## 2026-12-30 更新固定版本

远端标签 `v1.0.0` 现指向 `18a0f43604ccda487dcba7d0c761fe1878d480ad`，与 main 一致。接入卡从 `a3b3642` 更新到该提交。Skill 名由 `hidigistore-prototype` 改为 `digistoreai`，Kiro 安装目录为 `.kiro/skills/digistoreai/`。
