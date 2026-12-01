# Changelog

本文件记录 experience-designer 能力包对使用者可感知的变化。开发过程、根因与实测细节写在 [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md)，不写在这里。

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号规则见 [CONTRIBUTING.md](CONTRIBUTING.md#版本规则)。

## [Unreleased]

### Changed

- 七个方法补全可执行正文并标明出处；任务记录新增“简要记录（local-change）”，局部修改无问题时只产生一份记录；确认单产品字段只填通用章节未覆盖的项。
- 确认单改为 9 节（6 个通用章节 + 产品字段与判定结果 + 待确认项 + 确认记录），验收条件用“页面 / 状态 + 操作或条件 + 可观察结果”句式；问题记录改为必改 / 应改 / 建议三档并列出符合项；走查先跑产品检查工具；入口增加“对用户的说法”。

### Added

- 规则索引 73 条已批准（强制 26 条、建议 47 条），含智能体产品规则与 33 项设计自查清单；质量基线、公共资产索引、质量基线草稿、产品目录与三个产品接入卡（AskHR、盘古3.0、信小递）、《产品 Skill 接入规范》。
- 入口 Skill `experience-designer` 0.1.0 骨架：任务路由、确认单与停止点规则、产品 Skill 使用方式、七个方法模块的契约框架、确认单/任务记录/问题记录模板。方法正文、规则索引和产品接入卡尚未建立，不可用于真实任务。
- 建立仓库结构与治理文件；第一阶段开发方案迁入 `docs/plans/`，准备阶段资产核对迁入 `docs/research/`。尚无可安装的 Skill。
