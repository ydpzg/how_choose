# 帮我选（how_choose）

用手机发起纯文本或图片选择题，转给朋友投票，收回有理由的建议。首轮从穿搭、头像、送礼切入。

当前提供可本地运行的 Web 试用版，覆盖发题、匿名投票、结果和理由、结题、举报下架及带归因的微信 H5 分享入口。

前端使用 React、Tailwind CSS 和 shadcn/ui 组件；Vite 在 `npm start` 前生成由 Express 提供的静态资源。现有 Express 页面路由、SEO 元信息和 API 保持服务端处理。

## 本地运行

需要 Node.js 22.13 或更高版本。

```sh
npm ci
npm start
```

打开 [本地创建页](http://127.0.0.1:3000/new)。用隐私窗口模拟另一位参与者。运行 `npm test` 验证服务端流程。

本地采用 Node.js、Express、SQLite 和 Sharp。图片重新编码后保存在私有数据库，通过题目状态校验后提供。服务默认只监听本机，数据目录默认为 `data/`。可通过 `HOST`、`PORT`、`DATA_DIR` 配置运行环境。部署到 HTTPS 反向代理后设置 `PUBLIC_ORIGIN` 为完整站点源地址，例如 `https://example.com`，以启用安全 Cookie 和同源校验。

启动前设置高熵 `OPERATOR_KEY` 后，可打开 [举报处理页](http://127.0.0.1:3000/ops) 输入凭证。未配置时举报仍可提交，处理接口返回 403。题主管理凭证位于管理链接片段，请由题主单独保存。

AI 已暂缓进入本轮试用，默认关闭。单独验证 AI 时，在隔离环境设置 `ENABLE_AI=true` 和 `OPENAI_API_KEY`，可选 `OPENAI_MODEL`（默认 `gpt-4o-mini`）和 `OPENAI_BASE_URL`。反馈摘要一次最多分析 100 条理由，页面分别显示总理由数和本次分析的样本量。实际供应商的数据处理和费用验收见[试用运营和隐私](docs/operations.md)。

小程序、正式部署及移动端实机验收见[上线 TODO](docs/launch-todo.md)。小红书官方入口可用性待平台权限确认。

| 文档 | 用途 |
|---|---|
| [当前版本验收报告](docs/qa-acceptance-current.md) | 本地功能验收、缺陷和待验证项 |
| [前端迁移像素验收](docs/qa-report-2026-12-18.md) | React + shadcn/ui 桌面与移动端验收 |
| [界面设计稿](docs/design/design-spec.md) · [可点击原型](docs/design/prototype.html) | 首页、发题、投票和管理的界面交付 |
| [首页发现与榜单](docs/home-discovery.md) | 公开规则、热点排序和新手示例 |
| [搜索可见性与分享预览](docs/seo.md) | 公开索引、站点地图和部署验收 |
| [邮箱登录与题目归属](docs/accounts.md) | 可选登录、旧题认领和 Supabase 配置 |
| [当前版本产品评审](docs/product-review.md) | 实现差距、试用范围和任务拆解 |
| [公开参与玩法](docs/engagement-design.md) | 陌生人参与、回访和互动激励方案 |
| [产品方向](docs/product-direction.md) | 用户、增长路径、渠道与变现 |
| [需求文档](docs/prd.md) | MVP 范围、流程和需求编号 |
| [技术规格](docs/spec.md) | 页面、数据、接口与异常处理 |
| [Vercel 与 Supabase 部署](docs/deployment.md) | 生产配置、数据库和上线验收 |
| [上线 TODO](docs/launch-todo.md) | 域名采购、部署、渠道申请与上线检查 |
| [执行计划](docs/plan.md) | 顺序、依赖和阶段交付 |
| [测试与验收](docs/acceptance.md) | 验收用例和发布条件 |
| [用户手册](docs/user-guide.md) | 发题、投票、结题和删除 |
| [冷启动和数据验证](docs/validation.md) | 招募、埋点、指标和决策门槛 |
| [隐私与运营](docs/operations.md) | 内容处理、保留期和试用运维 |
| [微信与小红书分享回流](docs/channel-sharing.md) | 双渠道入口、用户数据、归因和实机验收 |
| [产品决策记录](docs/decisions.md) | 初版假设和待决定事项 |

开工顺序见[执行计划](docs/plan.md)。需求以 PRD 为准，发布前在验收表记录实测结果。
