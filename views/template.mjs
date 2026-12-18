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
  <header class="site-header"><a href="/" class="brand"><img src="/brand/logo.svg" alt="" width="32" height="32">帮我选</a><nav class="site-nav" aria-label="主导航"><a href="/account" id="account-entry">登录</a><a href="/new" class="header-action">发个问题</a></nav></header>
  <main id="app" aria-busy="true"><!-- initial-content --></main>
  <footer><a href="/privacy">隐私说明</a></footer>
</body>
</html>
`;
