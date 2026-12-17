# 搜索可见性与分享预览

首页帮助从搜索进入的人理解产品用途，并提供公开题目的链接。发题页的「在首页展示」默认勾选；题主取消后，该题不会进入首页、站点地图和搜索收录范围。已结题的公开题保留结果入口。

| 地址或状态 | 搜索与分享处理 |
|---|---|
| 首页 `/` | 服务端提供中文标题、摘要、规范网址和最新公开题链接。正文无需执行 JavaScript 即可阅读 |
| 有效公开题 `/p/:id` | 独立标题、摘要和 Open Graph 预览。规范网址省略分享归因和查询参数 |
| 私密题及从首页撤下的题 | 保留原投票链接，返回通用预览及 `noindex`，从首页和站点地图移除 |
| 管理、发题、隐私说明及运营页 | `noindex`。管理页元数据只用通用文案，凭证保留在浏览器链接片段或请求认证头 |
| 未知、到期、删除或下架的题 | HTTP 404 和 `noindex`。失效的分享链接同样返回 404 |
| Vercel Preview | HTML 页面使用 `noindex`，省略 canonical 与 `og:url`，站点地图不发布网址 |

`/robots.txt` 指向 `/sitemap.xml`，并限制 API 路径的抓取。题目与管理页仍允许爬虫看到 `noindex`。旧的 `/index.html` 永久跳转到首页。站点地图读取实时公开状态，每次最多返回首页与 49,999 道公开题。创建时间及结题时间用于更新 `lastmod`。`noindex` 用于控制搜索收录，私密题仍适用原先的持链接访问规则。[Google 的 noindex 说明](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [地图提交说明](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## 验收

- 本地 HTTP 回归覆盖首页元数据与规范网址、站点地图内容类型、公开题独立标题、结题时间、撤榜后的索引状态、404、私密与管理元数据、品牌分享图。验证管理凭证和分享查询参数未出现在公开页规范网址或 HTML。
- JavaScript 加载前，首页有标题、描述和最新公开题链接，公开题有题目标题和参与说明。投票和管理交互由原页面脚本接管。
- Vercel 的 HTML 模板位于 `views/template.mjs` 并随 Express 函数打包。CSS、JavaScript、Logo 和分享图通过 `public/` 提供；这样首页和题目地址都经过模板渲染。 [Vercel Express 部署说明](https://vercel.com/docs/frameworks/backend/express)

## 生产部署后

1. 把 `PUBLIC_ORIGIN` 配成对外使用的 HTTPS 域名，核对首页与公开题的规范网址，确认地图使用同一域名。更换域名时一起更新该变量。
2. 检查生产 `/robots.txt`、`/sitemap.xml`、公开题和撤榜题，确认没有 Preview 的 `noindex` 配置误落到生产。再以真实外部链接检查分享预览。
3. 域名所有权验证后，在搜索站长后台提交 `https://正式域名/sitemap.xml`，抽查首页和公开题的索引状态。
