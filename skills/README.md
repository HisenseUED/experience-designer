# skills

这里只放会被安装、在运行时被 Agent 读取的内容。开发方案、调研、用例和维护脚本都在 `skills/` 之外，不随安装分发。

第一阶段只有一个 Skill：通用入口 `experience-designer/`（名称以方案决策 D-02 为准），由方案任务 1 创建。

## 入口 Skill 的结构

```text
experience-designer/
├── SKILL.md                  # 运行时第一个读取的文件，≤150 行
├── methods/                  # 怎么做：七个专业方法模块
├── references/               # 依据什么：路由、规则索引、质量基线、公共资产、产品目录与接入卡
│   └── products/             # 每个产品一张接入卡：固定版本、检查命令、约束、逐节映射（维护记录在 docs/product-records/）
└── assets/templates/         # 确认单 design-brief、任务记录、问题记录模板
```

| 层 | 回答的问题 | 内容来源 | 谁维护 |
|---|---|---|---|
| `SKILL.md` | 这个任务走哪条路径、在哪里停下确认 | 方案第 5 节 | 通用包维护人 |
| `methods/` | 每一步怎么执行、完成标准是什么 | 方案 4.2 契约 | 通用包维护人 |
| `references/rule-index.md` 等 | 适用哪些规则、规则在哪、是否批准 | 飞书规范、Pangea universal | 规则批准人 |
| `references/product-catalog.md` | 这句话、这个工程对应哪个产品 | 各接入卡 | 通用包维护人 |
| `references/products/*.md` | 产品仓库在哪、什么版本；产品 SKILL.md 每一节属于流程、字段模板、判定规则、约束、资产还是工具 | 各产品仓库 | 通用包维护人编写，团队负责人确认映射 |
| `assets/templates/` | 记录写成什么样 | 方案 6.3 | 通用包维护人 |

## 规则

- 读取顺序由 `SKILL.md` 控制：先路由，再读命中的 method，再按需读 references。不要求一次读完。
- 方法只引用规则 ID，不复制规则正文；产品规则不进入本目录，只在接入卡里写引用。
- 工作流程与确认规则只在本 Skill 中定义一次，不执行产品 SKILL.md 中的流程；产品 Skill 的使用方式见方案 5.3，规范见 `docs/product-skill-contract.md`（任务 2 产出）。
- 新增 Skill（例如第二阶段拆出的专业 Skill）须先修订方案，并在本文件登记。
