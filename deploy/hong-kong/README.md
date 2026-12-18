# 香港服务器部署

此配置在单台 Linux 服务器上运行应用容器和 Caddy。Caddy 自动申请并续期 HTTPS 证书。题目、投票、理由和账号数据继续保存在现有 Supabase PostgreSQL；`app_data` 卷用于保存本地运行密钥和后续文件。

## 服务器准备

- Ubuntu 24.04 LTS，建议至少 2 核、2 GB 内存。
- 安装 Docker Engine 和 Docker Compose Plugin。
- 云防火墙开放 TCP 80、443 和 UDP 443；SSH 仅允许管理设备访问。
- 域名 A 记录指向服务器公网 IPv4。不要启用代理或 CDN，先直接验证源站。

## 环境配置

在 `deploy/hong-kong/` 目录复制 `.env.example` 为 `.env`，设置：

- `PUBLIC_HOST`：正式域名。
- `PUBLIC_ORIGIN`：对应的 `https://` 源地址。
- `DATABASE_URL`：现有 Supabase Transaction Pooler 连接串。
- `APP_SECRET`：从 Vercel Production 原值复制，维持现有签名会话和管理链接有效。
- `OPERATOR_KEY`：从 Vercel Production 原值复制。
- `SUPABASE_URL` 和 `SUPABASE_ANON_KEY`：沿用邮箱登录配置；未启用邮箱登录可留空。

不要提交 `.env` 或将密钥发送到聊天。设置权限：`chmod 600 .env`。

## 启动和更新

```sh
cd deploy/hong-kong
docker compose --env-file .env up -d --build
docker compose ps
docker compose logs --tail=100 app caddy
```

更新代码后，在同一目录运行：

```sh
docker compose --env-file .env up -d --build
```

## 运维

- `docker compose down` 不删除数据卷；不要加 `-v`。
- 备份 Supabase PostgreSQL，并定期备份 Docker `app_data` 卷。
- 先通过域名检查首页、登录、发布、投票、管理链接和分享预览，再切换正式用户入口。
- 这只是香港源站部署；跨境体验受线路和运营商影响，需用大陆网络实测。
