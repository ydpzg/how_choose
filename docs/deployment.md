# Vercel 与 Supabase 试用部署

Vercel 项目为 `ydpzgs-projects/how-choose`，试用域名为 `https://how-choose.vercel.app`。数据库采用 Supabase Free 项目的 PostgreSQL。应用启动时初始化表、索引和行级安全保护。题目图片保存在私有数据库中，由应用校验题目状态后提供。云端从空库开始，本地 SQLite 继续用于开发和本地数据保管。

## 生产环境变量

在 Vercel 项目的 Production 环境配置下表变量。凭证通过项目设置管理。

| 变量 | 用途 |
|---|---|
| `DATABASE_URL` | Supabase Transaction pooler 的连接串。使用 PostgreSQL 连接密码和 SSL |
| `APP_SECRET` | 稳定的随机签名密钥。保留原值可使原有匿名会话和发题重试继续有效 |
| `OPERATOR_KEY` | 举报处理页的运营凭证 |
| `CRON_SECRET` | 每日清理任务的鉴权密钥 |
| `PUBLIC_ORIGIN` | `https://how-choose.vercel.app`。更换正式域名时一并更新并重新部署 |
| `SUPABASE_URL` | 可选。启用邮箱登录时填写 Supabase 项目的 API URL |
| `SUPABASE_ANON_KEY` | 可选。启用邮箱登录时填写 publishable 或旧版 anon key。使用 [邮箱登录配置](accounts.md) 核对模板和 SMTP |

本轮默认关闭 AI。Vercel 上图片单张限 4 MB，本地图片单张限 5 MB。部署项目仅连接 Production 数据库。需要预览环境时提供独立数据库和对应的 HTTPS 源地址。

## 发布验收

1. 运行 `npm ci`、`npm run build` 和 `npm test`，确认前端资源构建与本地流程通过。Vercel 项目已由 `vercel.json` 指定构建命令；用隔离 PostgreSQL 数据库再次跑回归测试。
2. 从已连接 Vercel 项目的工作目录执行 `vercel deploy --prod`。确认部署状态与项目域名。
3. 运行 `node scripts/smoke.mjs https://how-choose.vercel.app`。脚本创建测试题并在验证后删除，覆盖发布去重、匿名投票、微信入口标记、题主结题、原入口回访及分享撤销。
4. 用微信好友和群聊各完成一次实机测试，核对题主侧的打开数、票数和回访。记录设备、版本、测试日期和结果。
5. 运营人员用 `/ops` 核对举报和下架。验证定时清理调用及恢复流程，再邀请用户试用。[运营说明](operations.md)

## 当前状态

2026-12-17 已创建 Vercel 项目，并配置签名、运营、定时清理密钥和生产源地址。SQLite 和隔离 PostgreSQL 回归测试已通过。Vercel 云端部署达到 READY 并已切换生产域名。Supabase Free 连接串已写入 Production 环境，公网冒烟验收通过。微信真机和运营流程仍待验收。[Vercel 部署记录](https://vercel.com/ydpzgs-projects/how-choose/23A359AfBysET4h1ijYA7WugD4ov)
