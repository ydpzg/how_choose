import template from './views/template.mjs';

const siteName = '帮我选';
const homeTitle = '拿不准？让陌生人替你选，从此不再纠结｜帮我选';
const homeDescription = '拿不准时，发起一个选择题，让陌生人帮你投票、说说理由。从此不再纠结。也可以看看首页的公开问题，参与投票。';
const titleSuffix = ' · 帮我选';
const indexPolicy = 'index, follow';
const privatePolicy = 'noindex, nofollow, nosnippet';
const markupEscapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const escape = value => String(value).replace(/[&<>"']/g, character => markupEscapes[character]);
const pollPath = id => '/p/' + encodeURIComponent(id);

export function makeSeo(uploadLimitMb) {
  const preview = process.env.VERCEL_ENV === 'preview';
  const origin = process.env.PUBLIC_ORIGIN ? new URL(process.env.PUBLIC_ORIGIN).origin : null;
  function url(req, path) {
    // Use the configured origin in production. Local URLs use the actual listening port.
    return new URL(path, origin || 'http://127.0.0.1:' + req.socket.localPort).href;
  }

  function render(req, res, { title, description, path, index = false, content = '', status = 200 }) {
    const indexed = index && !preview;
    const robots = indexed ? indexPolicy : privatePolicy;
    const canonical = !preview && path && url(req, path);
    const meta = (kind, name, value) => '<meta ' + kind + '="' + name + '" content="' + escape(value) + '">';
    const image = url(req, '/brand/social-card.png');
    const tags = [
      '<title>' + escape(title) + '</title>',
      meta('name', 'description', description),
      meta('name', 'robots', robots),
      meta('name', 'upload-limit-mb', uploadLimitMb),
      canonical && '<link rel="canonical" href="' + escape(canonical) + '">',
      meta('property', 'og:type', 'website'),
      meta('property', 'og:site_name', siteName),
      meta('property', 'og:locale', 'zh_CN'),
      meta('property', 'og:title', title),
      meta('property', 'og:description', description),
      canonical && meta('property', 'og:url', canonical),
      meta('property', 'og:image', image),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
      meta('property', 'og:image:alt', '帮我选品牌图标'),
      meta('name', 'twitter:card', 'summary_large_image'),
      meta('name', 'twitter:title', title),
      meta('name', 'twitter:description', description),
      meta('name', 'twitter:image', image),
      meta('name', 'twitter:image:alt', '帮我选品牌图标')
    ].filter(Boolean).join('\n  ');
    const pageClass = req.path === '/' ? 'home-page' : req.path === '/new' ? 'create-page' :
      req.path.startsWith('/p/') || req.path.startsWith('/manage/') ? 'poll-page' : 'utility-page';
    let html = template.replace('<!-- metadata -->', () => tags)
      .replace('<!-- page-class -->', () => pageClass)
      .replace('<!-- initial-content -->', () => content);
    if (status === 404) {
      html = html.replace(' aria-busy="true"', '').replace('  <script type="module" src="/app.js"></script>\n', '');
    }
    res.set('Cache-Control', 'private, no-store');
    if (!indexed) res.set('X-Robots-Tag', robots);
    res.status(status).type('html').send(html);
  }

  function intro(title, description, links = '') {
    return '<section class="card product-panel"><div class="card-body vstack gap-3"><h1>' + escape(title) +
      '</h1><p class="lede">' + escape(description) + '</p>' + links + '</div></section>';
  }

  return {
    preview,
    url,
    home(req, res, topics) {
      const latest = topics.length ? '<h2>最新公开问题</h2><ol class="list-group list-group-flush ranking-list">' +
        topics.map(topic => '<li class="list-group-item p-0"><a class="list-group-item list-group-item-action" href="' + escape(pollPath(topic.id)) + '">' + escape(topic.question) + '</a></li>').join('') +
        '</ol>' : '';
      render(req, res, {
        title: homeTitle, description: homeDescription, path: '/', index: true,
        content: intro('拿不准？让陌生人替你选，从此不再纠结。', homeDescription,
          '<p><a class="btn btn-primary" href="/new">发个问题</a></p>' + latest)
      });
    },
    poll(req, res, row) {
      const description = row.closed ? '这道公开问题已结束投票，打开帮我选查看结果和发题人的选择。'
        : '你会怎么选？打开帮我选，看看这道公开问题的选项并投一票。';
      render(req, res, {
        title: row.question + titleSuffix, description: row.question + ' ' + description,
        path: pollPath(row.id), index: true, content: intro(row.question, description)
      });
    },
    utility(req, res, title, description, path) {
      render(req, res, { title: title + titleSuffix, description, path, content: intro(title, description) });
    },
    notFound(req, res, title = '这道题暂时打不开。') {
      const description = '你可以回首页看看其他公开问题。';
      render(req, res, {
        title: title + titleSuffix, description, status: 404,
        content: intro(title, description, '<p><a class="btn btn-primary" href="/">回首页</a></p>')
      });
    },
    sitemap(req, polls) {
      const entries = preview ? [] : ['<url><loc>' + escape(url(req, '/')) + '</loc></url>'];
      for (const row of polls) {
        const date = new Date(row.closed || row.created).toISOString();
        entries.push('<url><loc>' + escape(url(req, pollPath(row.id))) + '</loc><lastmod>' + date + '</lastmod></url>');
      }
      return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        entries.join('\n') + '\n</urlset>\n';
    }
  };
}
