const assetVersion = process.env.VERCEL_GIT_COMMIT_SHA || process.env.VERCEL_URL || 'local';

export default `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#F5F1E8">
  <!-- metadata -->
  <link rel="icon" href="/brand/favicon.svg" type="image/svg+xml" sizes="any">
  <link rel="stylesheet" href="/build/ui.css?v=${assetVersion}">
  <script type="module" src="/build/ui.js?v=${assetVersion}"></script>
</head>
<body>
  <header class="site-header"><div class="page-shell nav-shell"><a href="/" class="brand"><img src="/brand/logo.svg" alt="" width="32" height="32">帮我选</a><nav aria-label="主导航" class="site-nav"><a href="/account" class="account-link" id="account-entry">登录</a><a href="/new" class="header-action"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>发个问题</a></nav></div></header>
  <div id="app" aria-busy="true"><!-- initial-content --></div>
  <footer class="page-footer"><div class="page-shell"><a href="/privacy">隐私说明</a></div></footer>
</body>
</html>
`;
