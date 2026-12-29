# 公共资产索引

> 状态：草稿（任务 3，2026-11-28）。只登记路径、技术栈、版本和核对状态，不复制文件内容。**“运行状态”列的“未实测”表示本项目没有运行过它**；来源包自己声称已实测的内容不作为本表证据。资产存在不等于获准用于某个产品，选用前须确认适用范围（见 rule-index 的适用列与冲突 ①③）。

来源仓库的本机位置在任务 5.3 登记到 `~/.experience-designer/products.md` 的“来源”段；下表路径均为来源仓库内的相对路径。

| 资产 | 来源与路径 | 技术栈 | 版本 | 路径核对 | 运行状态 |
|---|---|---|---|---|---|
| Pangea 主题取值（变量、档位） | `HisenseUED/pangea-design-skill`：`skills/pangea-design-universal/references/tokens.css`、`tokens.json`；事实源为主题包 `@arco-themes/vue-pangea-3-linear` | 与技术栈无关（CSS 变量、JSON） | 主题包 v1.0.11；仓库 `c20be4a`（至 `5e27991` 该目录未变，2026-12-05 核对） | 已核对（2026-11-28） | 未实测 |
| 原生 CSS 组件样式 | 同仓库：`skills/pangea-design-universal/assets/pangea-ui.css` | 原生 CSS，无 JS | `c20be4a` | 已核对 | 未实测 |
| Hisense 标准标识（内置副本） | 同仓库：`skills/pangea-design-universal/assets/brand/`（`hisense-logo.svg`、`hisense-logo.png`、`hisense-logo-white.svg`、`hisense-logo-white.png`、`favicon.ico`） | SVG / PNG / ICO | `c20be4a` | 已核对 | 与飞书标准文件是否一致未核对 |
| Hisense 标准标识（集团文件） | 飞书“标识”页附件 `HisenseLogoWeb.zip`（token `F1uJbBFvhoHAvExo2edcIPjxn1c`，页面 revision 24） | — | — | 未下载 | — |
| 颜色 token 表 | 飞书“颜色”页附件《颜色token表.xlsx》（token `UYkAbODKRoY3coxsOrbcodvFnnd`，页面 revision 320） | 表格 | — | 已下载并核对 red-6、green-6 取值 | — |
| 取值检查脚本 | 同仓库：`skills/pangea-design-universal/scripts/lint-tokens.mjs` | Node | `c20be4a` | 已核对 | 未实测 |
| Vue 脚手架 | `HisenseUED/pangea-design-skill`：`skills/pangea-design-vue/templates/project-starter` | Vue 3 + Vite 5 + TypeScript + Arco + Pangea 主题包；`npm run gate`、`build:embed` | `c20be4a`（package.json 依赖 `@arco-themes/vue-pangea-3-linear ^1.0.11`、`@arco-iconbox/vue-pangea-mobile ^1.0.24`） | 已核对 | 未实测（任务 5 在原样副本中实测） |
| React 通用原型基础 | `HisenseUED/hisense-common-shadcn`（https://github.com/HisenseUED/hisense-common-shadcn），标签 `v2.0.2`，commit `49ab67f`（2026-12-22 由 v2.0.0 `dcaa7cc` 升级；v2.0.1 并入选中态、推荐分类与文件预览组件，v2.0.2 AI 模板首屏按需加载）；skill 目录 `skills/hisense-common-shadcn`（旧名 `pangea-design-ai`，已更名） | Vite 8 + React 19 + TypeScript + Tailwind CSS v4 + shadcn（base-nova，Base UI）+ recharts + lucide；四套模板：`classic-starter`（传统应用）、`immersive-starter`、`copilot-starter`（AI 与混合形态）、`mobile-starter`（移动独立应用）；主色 teal-600，白字主按钮约 3.66:1 为已批准的 P-C6b 例外；各模板 `npm run gate` 含类型检查、构建、色值与对比度检查 | 2.0.2 | 已核对（2026-12-22） | 已实测：v2.0.2 四套模板复制到仓库外 `npm ci && npm run gate` 退出码 0（2026-12-22）；v2.0.0 时 classic 回归 84 项、移动端 GM 清单浏览器验证通过 |
| 主题包与图标包 | npm 公共 registry：`@arco-themes/vue-pangea-3-linear`、`@arco-iconbox/vue-pangea-mobile`、`@arco-design/web-vue` | npm | 见脚手架 package.json | 未核验 registry 可用性 | 未实测 |

产品自有资产（AskHR 的组件与场景、信小递的 `ui.css` 与组件库、盘古3.0 的页面模板与组件文档）不在本表，见各产品接入卡。

## 使用限制

- Vue 脚手架只适用于 Vue 工程，不得强加给 React 工程；React 通用原型基础只用于无接入卡的新产品（方向 A，默认设计语言）；AskHR、HiMate 等已接入产品的迭代用各自工程，不使用。HiMate 的共享层也基于 hisense-common-shadcn（v2.0.2），借用 HiMate 属于方向 B。
- 采用自有 Token 体系的产品（AskHR、信小递）不引入 `pangea-ui.css` 重建组件，见 rule-index 冲突 ③。
- 标识只使用标准文件，不自行绘制或改色（F-B1）；内置副本与集团文件的一致性核对前，对外使用以集团文件为准。
