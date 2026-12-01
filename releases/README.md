# 运行环境与实测记录

本文件记录各产品在本机的实测环境与命令结果，供发布时整理“已验证环境”。打包产物放在本目录，不入 Git。

## 本机环境（2026-11-30）

| 项 | 值 |
|---|---|
| 系统 | macOS |
| 运行工具 | Kiro IDE（D-03） |
| Node / npm | v24.17.0 / 11.13.0 |
| Playwright | 1.63.0，`PLAYWRIGHT_PATH=/Users/yangshuo/.npm/_npx/e41f203b7505f1fb/node_modules/playwright`，浏览器 chromium-1243 |
| 网络 | Git 全局代理 127.0.0.1:7890 不可用，访问 GitHub 时临时绕过；系统 HTTP 代理 127.0.0.1:7897 开启，对本机截图无影响 |
| 后台服务 | 由 Agent 在后台启动 dev server 时必须重定向标准输入：`nohup npm run dev … < /dev/null > 日志 2>&1 &`，否则进程会被挂起（状态 `TN`），端口监听但不响应 |

## 产品实测

| 产品 | commit | 命令 | 结果 | 日期 |
|---|---|---|---|---|
| AskHR | 2e201aa | `cd hihr-workbench && npm run gate` | 退出码 0；lint 2 条既有 warning；vite 8.2.2 构建，chunk 体积提示 | 2026-11-30 |
| AskHR | 2e201aa | `npm run dev -- --host 127.0.0.1 --port 5174` | 启动成功，HTTP 200 | 2026-11-30 |
| AskHR | 2e201aa | `PLAYWRIGHT_PATH=… node ../skills/askhr-prototype/scripts/shoot.mjs --only team …` | 8/8 张成功（团队洞察、Copilot × 经典、Glass × 1440、920）；此前两次失败系 dev server 被挂起，非代理问题 | 2026-11-30 |
| 盘古3.0 | c20be4a | 在 `project-starter` 原样副本中：`npm install`；`npm run gate`；`npm run dev -- --host 127.0.0.1 --port 5191` | 退出码 0（110 个包，12 条依赖漏洞提示）；gate 退出码 0（取值检查、vue-tsc、vite build 4.1s，chunk 体积提示）；dev HTTP 200；依赖版本：vite 5.4.21、vue 3.5.40、@arco-design/web-vue 2.58.0、主题包 1.0.11、图标包 1.0.24、typescript 5.9.3 | 2026-12-01 |
| 信小递 | 72d230c | `node skills/xinxiaodi-design/scripts/verify-prototype.mjs <HTML绝对路径>` | 正例 `demo-list.html`、`demo-trailer-fanzhonggui-form.html` 退出码 0（0 ERROR，WARN 13 / 2）；负例（外链样式、自造 class、裸色值、外部图片）退出码 1（2 ERROR） | 2026-12-01 |

详细日志在本机 `tests/runs/20261130-askhr-env/`（不入 Git）。
