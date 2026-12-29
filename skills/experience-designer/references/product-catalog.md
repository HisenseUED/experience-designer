# 产品目录

> 状态：草稿（任务 2，2026-11-28）。登记信息来自飞书“产品原型生成 Skills 清单”（rev438，27 条）的快照，**均未安装、未运行验证**；登记存在不等于可用。完整快照只在维护者本机保留。

## 已启用（第一阶段）

| product_id | 产品 | 形态 | 接入卡 | 资料 | 资源 | 工程 | 体验 |
|---|---|---|---|---|---|---|---|
| `askhr` | AskHR（HiHR 企业人资 AI 工作台） | 智能体（Agent + 业务页 Copilot） | [askhr](products/askhr.md) | 有缺口 | 可解析 | 未运行 | 未检查 |
| `pangea-vue` | 盘古3.0（中后台通用） | PC 中后台 Web（Vue 3 + Arco） | [pangea-vue](products/pangea-vue.md) | 有缺口 | 可解析 | 未运行 | 未检查 |
| `himate` | HiMate（企业 AI 工作台） | 智能体（沉浸式工作台，桌面 + 移动两端） | [himate](products/himate.md) | 有缺口 | 可解析 | 通过 | 未检查 |
| `msc` | MSC（全球营销技术云平台） | PC 中后台 Web（Vue 3 + Arco + Pangea，MSC 定制）；结算中心移动端 H5（Vant 4） | [msc](products/msc.md) | 有缺口 | 可解析 | 部分通过 | 未检查 |
| `xinxiaodi` | 信小递（司机端 / 管理端） | 移动端微信小程序，HTML 原型 | [xinxiaodi](products/xinxiaodi.md) | 有缺口 | 可解析 | 未运行 | 未检查 |

## 暂无 Skill

| 产品 | 说明 |
|---|---|
| SRM | 暂无 Skill（D-14），本阶段不接入；维护者本机的 SRM 仓库只是 demo 测试，不是 SRM 产品 Skill（用户 2026-12-05 确认）。飞书清单里的“采购资源助理-AI工作台”（附件 SRM-Agent Skill.zip）是否对应同一产品待确认 |

## 候选（未核验，未启用）

| 产品名称 | 使用入口 | 附件 |
|---|---|---|
| 通用原型（shadcn） | https://github.com/HisenseUED/hisense-common-shadcn/tree/main/skills/hisense-common-shadcn（2026-12-22 由“智能体通用 / pangea-design-ai”更新） | 无 |
| 大麦卖点包装 | 未登记 | dama-packaging-ui-skill.zip |
| 信连心 | 未登记 | hcrm-ui-skill.zip |
| MOM工作台 | 未登记 | mom2-prototype-skill-v0.1.0.zip |
| ASKO小程序 | 未登记 | asko-design-skill-upload-0.5.4.zip |
| 外销通用报表&数据看板 | https://github.com/sleepy-jt-xu/Hi-Data-Dashboard-UI.git | Hi-Data-Dashboard-UI-main.zip |
| 采购资源助理-AI工作台 | 未登记 | SRM-Agent Skill.zip |
| 海外智能投放助手 | https://github.com/xueting2026/hilnsight-prototype-skill.git | hilnsight-prototype-skill.zip |
| 海外版访客预约 | https://github.com/infproao/Visitor-Appointment.git | overseas-visitor-appointment-components.zip |
| 数字化门店 | https://github.com/goodz857805-sudo/DigitalShop/tree/main/DigitalShop | skills-DigitalShop.zip |
| 空气事业部会议大屏 | 未登记 | huiyidaping-v4.zip |
| 订单全流程交付助手 | 未登记 | order-fulfillment-prototype-skill.zip |
| 数字化研发平台 | 未登记 | hdrp-prototype.zip |
| 技能平台 | 未登记 | 技能平台skill.zip |
| 薪酬智参 | 未登记 | 薪酬AI自然语言交互skill.zip |
| 人资领域通用skill | 未登记 | 人资B端底座skill.zip |
| 信天翁移动端 | 未登记 | skills.zip |
| 海信爱家 | 未登记 | 海信爱家原型Skill.zip |
| VOC PC端 | 未登记 | voc-skill.zip |
| HiHub | 未登记 | hihub_ui_design_skill.zip |
| 海信商城 | 未登记 | hishop_ui_design_skill.zip |
| 海信审计智能体 | 未登记 | hiaudit_design_skill.zip |

2026-12-29 起 MSC 与“MSC-结算中心（移动端）”已合并为已启用的 `msc`（`HisenseUED/MSC`），从候选移除。候选条目启用前须：确认来源与版本、建立接入卡与映射表、实测工程命令。清单中登记的负责人只在维护者本机保留，不入库；登记不代表已联系或已同意接入。
