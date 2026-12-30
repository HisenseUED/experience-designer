# 产品目录（识别索引）

识别产品只读本文件。命中一个产品后，只读它那一张接入卡。验证状态与维护记录不在这里（见仓库 `docs/product-records/`）。

匹配顺序：用户点名 → 当前工程符合“工程特征” → 识别词。英文忽略大小写。明确指定 Skill 名时按名称匹配。同时命中多个产品时先问用户。

| product_id | 产品 | 识别词（可单独认定） | 工程特征 | 不能单独认定 | 智能体 |
|---|---|---|---|---|---|
| [`askhr`](products/askhr.md) | AskHR（企业人资 AI 工作台） | AskHR、HiHR、薪酬智参 | 仓库 HR-Portal 或远端 `HisenseUED/AskHR`，工程 `hihr-workbench` | 人资、招聘、薪酬等业务词 | 是 |
| [`himate`](products/himate.md) | HiMate（企业 AI 工作台） | HiMate、企业 AI 工作台、信鸿工作台、门户工作台 | 远端 `HisenseUED/himate` | 工作台、智能体、Copilot | 是 |
| [`pangea-vue`](products/pangea-vue.md) | 盘古3.0（中后台通用） | 盘古3.0、Pangea Vue、pangea-design-vue、中后台通用 | 依赖 `@arco-themes/vue-pangea-3-linear`，且不符合下面任何产品的工程特征 | “中后台”“后台系统” | 否 |
| [`msc`](products/msc.md) | MSC（全球营销技术云平台） | MSC、全球营销技术云平台、全球营销云中台、营销云中台、营销中台、pangea-msc-vue | 含 `src/components/msc/`，或由 MSC 中心模板起步 | 订单中心、结算中心、样机管理中心、素材中心（没提 MSC 时先问是不是 MSC） | 否 |
| [`digistore-ai`](products/digistore-ai.md) | 数字化门店AI+ | 数字化门店AI+、数字化门店 AI 版、数字化门店AI、DigiStoreAI、hidigistore-prototype、hidigistore、DataMind | `package.json` 名为 `hi-digistore` 且 Vite 基路径为 `/hidigistore/` | 数字化门店、门店分析、报表、AI 问答 | 是 |
| [`hilnsight`](products/hilnsight.md) | 海外投放助手 | 海外投放助手、海外智能投放助手、海外广告投放助手、广告投放 AI 助手、Hilnsight、hilnsight-prototype | `package.json` 名为 `overseas-ads-agent-starter`，且有 `src/views/WorkbenchView.vue`、`AdminView.vue` | 投放平台、图表、预算、智能体组件 | 是 |
| [`gtm`](products/gtm.md) | GTM 竞价策略助手 | GTM 竞价策略助手、竞价策略助手、Skill 名 `gtm`、gtm-bidding-prototype | 含 `gtm-tokens` 或 `GtmPage` 等专属资产 | 业务简称 GTM、竞价、竞品、AI 问数（仅说“竞价策略”时先核对业务对象） | 部分：AI 问数与 AI 总结按智能体规则，其他页面按业务页面 |
| [`xintianweng`](products/xintianweng.md) | 信天翁（桌面端 / 移动端） | 信天翁、Xintianweng、albatross-pangea-ui、albatross-mobile-component-system | 远端 `HisenseUED/xintianweng` 或含上述任一 Skill 的专属入口，目标端按接入卡判断 | PC、APP、移动端、商城、报表、盘古、订单 | 否 |
| [`xinxiaodi`](products/xinxiaodi.md) | 信小递（司机端 / 管理端） | 信小递 | 远端 `HisenseUED/XinXiaodi-Design`，或原型引用其 `references/ui.css` | 司机端、管理端、订单管理、运单管理、调度单管理、签收管理、回单上传、超期预警（只在已确定是信小递后用来判端和模块） | 否 |
