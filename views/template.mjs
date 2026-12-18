export default `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#F5F1E8">
  <!-- metadata -->
  <link rel="icon" href="/brand/favicon.svg" type="image/svg+xml" sizes="any">
  <link rel="stylesheet" href="/vendor/bootstrap.min.css">
  <link rel="stylesheet" href="/style.css">
  <script type="module" src="/app.js"></script>
</head>
<body>
  <header class="site-header border-bottom"><div class="container d-flex align-items-center justify-content-between gap-3 navbar-shell"><a href="/" class="brand d-inline-flex align-items-center gap-2"><img src="/brand/logo.svg" alt="" width="32" height="32">帮我选</a><nav class="site-nav d-flex align-items-center gap-2" aria-label="主导航"><a href="/account" class="nav-link" id="account-entry">登录</a><a href="/new" class="btn btn-primary header-action">发个问题</a></nav></div></header>
  <main id="app" class="container app-main <!-- page-class -->" aria-busy="true"><!-- initial-content --></main>
  <footer class="border-top"><div class="container footer-inner"><a class="nav-link" href="/privacy">隐私说明</a></div></footer>
</body>
</html>
`;
