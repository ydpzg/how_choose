import { analyze } from './ai.mjs';
import { registerAccounts } from './auth.mjs';
import express from 'express';
import sharp from 'sharp';
import { openDatabase } from './database.mjs';
import { makeSeo } from './seo.mjs';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const directory = resolve(process.env.DATA_DIR || 'data');
const connectionString = process.env.DATABASE_URL;
const onVercel = process.env.VERCEL === '1';
const uploadLimitMb = onVercel ? 4 : 5;
const seo = makeSeo(uploadLimitMb);
if (onVercel && (!connectionString || !process.env.APP_SECRET || !process.env.PUBLIC_ORIGIN || !process.env.CRON_SECRET)) {
  throw new Error('Vercel requires DATABASE_URL, APP_SECRET, PUBLIC_ORIGIN and CRON_SECRET');
}
if (!connectionString || !process.env.APP_SECRET) mkdirSync(directory, { recursive: true, mode: 0o700 });
const random = () => randomBytes(24).toString('base64url');
const secretPath = resolve(directory, 'secret');
if (!process.env.APP_SECRET) {
  try { writeFileSync(secretPath, random(), { flag: 'wx', mode: 0o600 }); }
  catch (error) { if (error.code !== 'EEXIST') throw error; }
}
const secret = process.env.APP_SECRET || readFileSync(secretPath, 'utf8');
const hash = value => createHash('sha256').update(value).digest('hex');
const sign = value => createHmac('sha256', secret).update(value).digest('base64url');
const equal = (a, b) => typeof a === 'string' && a.length === b.length &&
  Buffer.byteLength(a) === Buffer.byteLength(b) && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const { get, all, run, atomic } = await openDatabase(resolve(directory, 'app.sqlite'), connectionString);
const day = 86400000;
async function clean() {
  const now = Date.now();
  await atomic(async () => {
    await run('DELETE FROM images WHERE poll IS NULL AND created < ?', now - day);
    await run("DELETE FROM polls WHERE expires < ? OR (removal = 'delete' AND removed < ?) OR (removal = 'moderation' AND removed < ?)", now - 7 * day, now - 7 * day, now - 30 * day);
    await run('DELETE FROM account_sessions WHERE expires<=?', now);
    await run('DELETE FROM account_login_attempts WHERE expires<=?', now);
    await run('DELETE FROM limits WHERE "window" < ?', Math.floor(now / 600000) - 1);
  });
}

function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
function field(value, max, label, required = false) {
  if (value === undefined && !required) return '';
  if (typeof value !== 'string') fail(400, label + '格式无效');
  const result = value.trim();
  if ((required && !result) || [...result].length > max) fail(400, label + '须为' + (required ? ' 1–' : ' 0–') + max + ' 字');
  return result;
}
function maskedAccountName(email) {
  const localPart = typeof email === 'string' ? email.split('@')[0] : '';
  const characters = [...localPart];
  if (!characters.length) return '';
  if (characters.length === 1) return '*';
  if (characters.length === 2) return characters[0] + '*';
  return characters[0] + '**' + characters.at(-1);
}

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' blob:; style-src 'self'; frame-ancestors 'none'; base-uri 'none'"
  });
  if (/^\/(api|s|p|manage)(\/|$)/.test(req.path)) res.set('Cache-Control', 'private, no-store');
  if (/^\/(api|s)(\/|$)/.test(req.path)) res.set('X-Robots-Tag', 'noindex');
  next();
});
app.use(express.static('public', { index: false }));
app.get('/robots.txt', (req, res) => {
  res.set('Cache-Control', 'no-cache').type('text').send(
    'User-agent: *\nDisallow: /api/\nSitemap: ' + seo.url(req, '/sitemap.xml') + '\n');
});
app.get('/sitemap.xml', async (req, res) => {
  const polls = seo.preview ? [] : await all(
    'SELECT id, created, closed FROM polls WHERE public_listing=1 AND removed IS NULL AND expires>? ORDER BY created DESC, id LIMIT 49999',
    Date.now()
  );
  res.set('Cache-Control', 'no-store').type('application/xml').send(seo.sitemap(req, polls));
});
app.get('/api/cron/cleanup', async (req, res) => {
  const key = process.env.CRON_SECRET;
  if (!key || !equal(req.get('authorization'), 'Bearer ' + key)) fail(403, '需要清理凭证');
  await clean();
  res.sendStatus(204);
});
app.use(async (req, res, next) => {
  const isWrite = !['GET', 'HEAD'].includes(req.method);
  if (isWrite) {
    const expected = process.env.PUBLIC_ORIGIN || req.protocol + '://' + req.get('host');
    if (req.get('origin') !== expected) fail(403, '请求来源无效');
    const window = Math.floor(Date.now() / 600000);
    const forwarded = onVercel ? req.get('x-vercel-forwarded-for') : undefined;
    const clientIp = forwarded && isIP(forwarded) ? forwarded : req.ip;
    req.clientIp = clientIp;
    const key = hash(clientIp) + (req.path === '/api/uploads' ? ':upload' : ':write');
    const { count } = await get('INSERT INTO limits VALUES (?, ?, 1) ON CONFLICT (key, "window") DO UPDATE SET count=limits.count+1 RETURNING count', key, window);
    if (count > (req.path === '/api/uploads' ? 40 : 120)) fail(429, '操作过于频繁，请稍后再试');
  }
  const cookie = /(?:^|;\s*)hc=([\w-]{32})\.([\w-]{43})(?:;|$)/.exec(req.get('cookie') || '');
  let browser = cookie?.[1];
  if (!browser || !equal(cookie[2], sign(browser))) {
    browser = random();
    res.cookie('hc', browser + '.' + sign(browser), {
      httpOnly: true, sameSite: 'lax', secure: req.secure || process.env.PUBLIC_ORIGIN?.startsWith('https:'),
      maxAge: 37 * day
    });
  }
  req.person = hash(browser);
  req.environment = /MicroMessenger/i.test(req.get('user-agent') || '') ? 'wechat-h5' : req.get('user-agent') ? 'browser' : 'unknown';
  next();
});
app.use(express.json({ limit: '32kb' }));
const accounts = registerAccounts(app, {
  get, all, run, atomic, fail, random, hash, sign, equal,
  callbackUrl: req => seo.url(req, '/auth/callback')
});
app.use('/api/polls', accounts.load);

async function poll(id) {
  const row = await get('SELECT * FROM polls WHERE id=? AND removed IS NULL AND expires>?', id, Date.now());
  if (!row) fail(404, '这道题已不可用');
  return row;
}
function hasManagementToken(req, row) {
  const token = /^Bearer ([\w-]{43})$/.exec(req.get('authorization') || '')?.[1];
  return token && equal(hash(token), row.token);
}
function authorized(req, row) {
  if (req.get('authorization')) return hasManagementToken(req, row);
  return Boolean(req.account && row.account_id === req.account.account_id);
}
function manage(req, row) {
  if (!authorized(req, row)) fail(403, '请使用有效的管理链接');
}
async function shareFor(row, id) {
  return typeof id === 'string' && await get('SELECT * FROM shares WHERE id=? AND poll=? AND revoked IS NULL', id, row.id);
}
async function event(req, id, kind, share = '') {
  await run('INSERT INTO events VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING', id, req.person, kind, share, req.environment, Date.now());
}

app.post('/api/uploads', express.raw({ type: 'application/octet-stream', limit: uploadLimitMb + 'mb' }), async (req, res) => {
  if (!Buffer.isBuffer(req.body) || !req.body.length) fail(400, '请选择一张图片');
  let encoded;
  try {
    const input = sharp(req.body, { limitInputPixels: 24000000 });
    const { format } = await input.metadata();
    if (!['jpeg', 'png', 'webp'].includes(format)) fail(400, '图片须为 JPEG、PNG 或 WebP');
    encoded = await input.rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toBuffer();
  } catch (error) {
    if (error.status) throw error;
    fail(400, '图片损坏或尺寸过大');
  }
  const id = random();
  await run('INSERT INTO images (id, owner, created, data) VALUES (?, ?, ?, ?)', id, req.person, Date.now(), encoded);
  res.status(201).json({ id });
});
app.post('/api/polls', async (req, res) => {
  const idem = req.get('idempotency-key');
  if (!idem || !/^[\w-]{16,100}$/.test(idem)) fail(400, '发布标识无效');
  const token = sign('manage:' + req.person + ':' + idem);
  const accountId = req.account?.account_id ?? null;
  const result = await atomic(async () => {
    const existing = await get('SELECT id, account_id FROM polls WHERE owner=? AND idem=?', req.person, idem);
    if (existing) {
      await poll(existing.id);
      return { id: existing.id, accountOwned: Boolean(accountId && accountId === existing.account_id) };
    }
    const { options, question, source, authorName, publicListing } = req.body || {};
    if (publicListing !== undefined && typeof publicListing !== 'boolean') fail(400, '公开设置无效');
    const name = field(authorName, 30, '发起人昵称');
    const title = field(question, 80, '问题', true);
    if (!Array.isArray(options) || options.length < 2 || options.length > 4) fail(400, '请填写 2–4 个选项');
    const ids = new Set();
    const imagePoll = options.some(option => option?.uploadId !== undefined);
    const entries = [];
    for (const [index, option] of options.entries()) {
      const label = field(option?.label, 30, '选项 ' + 'ABCD'[index], !imagePoll) || 'ABCD'[index];
      if (!imagePoll) {
        entries.push({ id: random(), label });
        continue;
      }
      const id = option?.uploadId;
      if (typeof id !== 'string' || ids.has(id) ||
          !await get('SELECT id FROM images WHERE id=? AND owner=? AND poll IS NULL AND created>?', id, req.person, Date.now() - day)) {
        fail(400, '选项 ' + 'ABCD'[index] + ' 的图片不可用，请重新上传');
      }
      ids.add(id);
      entries.push({ id, label });
    }
    const original = typeof source === 'string' && await get('SELECT id FROM polls WHERE id=? AND removed IS NULL AND expires>?', source, Date.now());
    const id = random();
    const now = Date.now();
    await run('INSERT INTO polls (id, owner, idem, token, question, source, created, expires, author_name, public_listing, account_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, req.person, idem, hash(token), title, original ? original.id : null, now, now + 30 * day, name, publicListing === true ? 1 : 0, accountId);
    for (const [index, option] of entries.entries()) {
      if (imagePoll) await run('UPDATE images SET poll=?, position=?, label=? WHERE id=?', id, index, option.label, option.id);
      else await run('INSERT INTO images (id, owner, created, poll, position, label) VALUES (?, ?, ?, ?, ?, ?)',
        option.id, req.person, now, id, index, option.label);
    }
    return { id, accountOwned: Boolean(accountId) };
  });
  res.status(201).json({ ...result, token });
});
const aiEnabled = process.env.ENABLE_AI === 'true';

app.get('/api/home/rankings', async (req, res) => {
  const now = Date.now();
  const ranked = await all(`
    WITH eligible AS (
      SELECT id, question, closed, created FROM polls
      WHERE public_listing = 1 AND removed IS NULL AND expires > ?
    ), reason_counts AS (
      SELECT poll, COUNT(*) AS reasons FROM votes WHERE reason <> '' GROUP BY poll
    ), visit_counts AS (
      SELECT poll, COUNT(*) AS visits FROM events WHERE kind = 'open' GROUP BY poll
    ), scores AS (
      SELECT e.id, e.question, e.closed, e.created,
        COALESCE(r.reasons, 0) AS reasons, COALESCE(v.visits, 0) AS visits
      FROM eligible e
      LEFT JOIN reason_counts r ON e.id = r.poll
      LEFT JOIN visit_counts v ON e.id = v.poll
    ), ranks AS (
      SELECT *, 'popular' AS list, ROW_NUMBER() OVER (ORDER BY visits DESC, created DESC, id) AS rank
      FROM scores WHERE visits > 0
      UNION ALL
      SELECT *, 'discussed', ROW_NUMBER() OVER (ORDER BY reasons DESC, created DESC, id)
      FROM scores WHERE reasons > 0
      UNION ALL
      SELECT *, 'latest', ROW_NUMBER() OVER (ORDER BY created DESC, id)
      FROM scores
    )
    SELECT id, question, closed, list FROM ranks WHERE rank <= 10 ORDER BY list, rank
  `, now);
  const lists = { popular: [], discussed: [], latest: [] };
  for (const entry of ranked) {
    lists[entry.list].push({ question: entry.question, path: '/p/' + entry.id, closed: Boolean(entry.closed) });
  }
  res.json(lists);
});

app.get('/api/polls/:id', async (req, res) => {
  const row = await poll(req.params.id);
  const managing = Boolean(req.get('authorization') || req.query.manage === '1');
  const manager = managing && authorized(req, row);
  if (managing && !manager) {
    if (!req.get('authorization') && !req.account) fail(401, '登录后可管理你名下的题目，也可以打开原来的管理链接。');
    fail(403, '请使用有效的管理链接，或登录题目所属账号。');
  }
  const vote = await get('SELECT id, choice FROM votes WHERE poll=? AND person=?', row.id, req.person);
  const visible = manager || vote || row.closed;
  const shares = manager ? await all('SELECT id, channel, created, revoked FROM shares WHERE poll=? ORDER BY created DESC', row.id) : undefined;
  const source = await shareFor(row, req.query.share);
  if (!manager) {
    if (typeof req.query.share === 'string' && await get('SELECT id FROM shares WHERE id=? AND poll=? AND revoked IS NOT NULL', req.query.share, row.id)) {
      fail(404, '分享入口已失效');
    }
    await event(req, row.id, 'open', source?.id);
    if (visible) await event(req, row.id, 'result', source?.id);
    if (row.closed && await get("SELECT 1 FROM events WHERE poll=? AND person=? AND kind='open' AND created<?", row.id, req.person, row.closed)) {
      await event(req, row.id, 'closed-result', source?.id);
    }
  }
  const options = (await all('SELECT id, label, data IS NOT NULL AS "hasImage" FROM images WHERE poll=? ORDER BY position', row.id))
    .map(option => ({ ...option, hasImage: Boolean(option.hasImage) }));
  const data = { id: row.id, question: row.question, authorName: row.author_name, closed: row.closed, final: row.final, expires: row.expires, options, vote, aiEnabled };
  const reactionCounts = await get(`SELECT
    SUM(CASE WHEN value=1 THEN 1 ELSE 0 END) AS likes,
    SUM(CASE WHEN value=-1 THEN 1 ELSE 0 END) AS dislikes
    FROM poll_reactions WHERE poll=?`, row.id);
  data.questionLikes = reactionCounts.likes || 0;
  data.questionDislikes = reactionCounts.dislikes || 0;
  data.questionReaction = (await get('SELECT value FROM poll_reactions WHERE poll=? AND person=?', row.id, req.person))?.value || 0;
  if (visible) {
    const counts = await all('SELECT choice, count(*) AS n FROM votes WHERE poll=? GROUP BY choice', row.id);
    data.total = counts.reduce((total, choice) => total + choice.n, 0);
    for (const option of options) {
      option.count = counts.find(count => count.choice === option.id)?.n || 0;
      option.percent = data.total ? Math.round(option.count * 100 / data.total) : 0;
    }
    data.reasons = (await all(`
      SELECT v.id, v.choice, v.reason, v.created, v.author_name,
        (SELECT count(*) FROM reason_reactions r WHERE r.vote=v.id AND r.value=1) AS likes,
        (SELECT count(*) FROM reason_reactions r WHERE r.vote=v.id AND r.value=-1) AS dislikes,
        (SELECT value FROM reason_reactions r WHERE r.vote=v.id AND r.person=?) AS my_reaction,
        v.person
      FROM votes v WHERE v.poll=? AND v.reason<>'' ORDER BY v.created
    `, req.person, row.id)).map(({ person, author_name, my_reaction, ...reason }) => ({
      ...reason, authorName: author_name || null, myReaction: my_reaction ?? 0,
      removable: manager || person === req.person
    }));
    data.questionFeedback = (await all(`
      SELECT f.id, f.message, f.created, f.author_name,
        (SELECT count(*) FROM question_feedback_reactions r WHERE r.feedback=f.id AND r.value=1) AS likes,
        (SELECT count(*) FROM question_feedback_reactions r WHERE r.feedback=f.id AND r.value=-1) AS dislikes,
        (SELECT value FROM question_feedback_reactions r WHERE r.feedback=f.id AND r.person=?) AS my_reaction,
        f.person
      FROM question_feedback f WHERE f.poll=? ORDER BY f.created
    `, req.person, row.id)).map(({ person, author_name, my_reaction, ...entry }) => ({
      ...entry, authorName: author_name || null, myReaction: my_reaction ?? 0,
      removable: manager || person === req.person
    }));
  }
  if (manager && aiEnabled) {
    const analyses = await all('SELECT kind, version, result FROM analyses WHERE poll=?', row.id);
    const version = analyses.some(item => item.kind === 'feedback') ? (await feedbackInput(row.id)).version : null;
    data.ai = analyses.map(item => ({
      kind: item.kind, ...JSON.parse(item.result),
      stale: item.kind === 'feedback' && item.version !== version
    }));
  }
  if (manager) {
    data.publicListing = Boolean(row.public_listing);
    data.accountOwned = Boolean(req.account && req.account.account_id === row.account_id);
    data.claimable = Boolean(accounts.enabled && !row.account_id && hasManagementToken(req, row));
    data.canClaim = Boolean(req.account && data.claimable);
    data.shares = shares;
    data.channels = await all(`
      WITH metrics AS (
        SELECT coalesce(s.channel, 'unknown') channel, e.kind kind, e.person person, '' choice
        FROM events e LEFT JOIN shares s ON e.share=s.id WHERE e.poll=?
        UNION ALL
        SELECT coalesce(s.channel, 'unknown'), 'vote', v.person, v.choice
        FROM votes v LEFT JOIN shares s ON v.share=s.id WHERE v.poll=?
      )
      SELECT channel, kind, choice, count(DISTINCT person) n FROM metrics GROUP BY channel, kind, choice
    `, row.id, row.id);
  }
  res.json(data);
});
app.get('/api/polls/:id/images/:image', async (req, res) => {
  const row = await poll(req.params.id);
  const image = await get('SELECT data FROM images WHERE id=? AND poll=? AND data IS NOT NULL', req.params.image, row.id);
  if (!image) fail(404, '图片不可用');
  res.type('webp').send(Buffer.from(image.data));
});
app.post('/api/polls/:id/votes', async (req, res) => {
  const vote = await atomic(async () => {
    const row = await poll(req.params.id);
    const existing = await get('SELECT id, choice FROM votes WHERE poll=? AND person=?', row.id, req.person);
    if (existing) return existing;
    if (row.closed) fail(409, '题目已结题');
    const { choice, reason, share } = req.body || {};
    if (typeof choice !== 'string' || !await get('SELECT id FROM images WHERE id=? AND poll=?', choice, row.id)) fail(400, '请选择一个候选项');
    const message = field(reason, 120, '理由');
    const source = await shareFor(row, share);
    const id = random();
    await run('INSERT INTO votes (id, poll, person, choice, reason, share, environment, created, author_name, account_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      id, row.id, req.person, choice, message, source?.id || null, req.environment, Date.now(), maskedAccountName(req.account?.email), req.account?.account_id || null);
    return { id, choice };
  });
  res.json(vote);
});
app.post('/api/polls/:id/reaction', async (req, res) => {
  const value = req.body?.value;
  if (![1, -1, 0].includes(value)) fail(400, '请选择赞、踩或取消评价。');
  await atomic(async () => {
    const row = await poll(req.params.id);
    if (value === 0) {
      await run('DELETE FROM poll_reactions WHERE poll=? AND person=?', row.id, req.person);
    } else {
      await run(`INSERT INTO poll_reactions (poll, person, value, created) VALUES (?, ?, ?, ?)
        ON CONFLICT (poll, person) DO UPDATE SET value=excluded.value, created=excluded.created`,
      row.id, req.person, value, Date.now());
    }
  });
  res.sendStatus(204);
});
app.post('/api/polls/:id/claim', async (req, res) => {
  if (!req.account) fail(401, '请先登录，再把题目加进你的账号。');
  await atomic(async () => {
    const row = await poll(req.params.id);
    if (!hasManagementToken(req, row)) fail(403, '请打开原管理链接来认领这道题。');
    if (row.account_id && row.account_id !== req.account.account_id) fail(409, '题目已归属其他账号。');
    if (!row.account_id) await run('UPDATE polls SET account_id=? WHERE id=?', req.account.account_id, row.id);
  });
  res.sendStatus(204);
});
app.post('/api/polls/:id/close', async (req, res) => {
  await atomic(async () => {
    const row = await poll(req.params.id);
    manage(req, row);
    const choice = req.body?.choice;
    if (typeof choice !== 'string' || !await get('SELECT id FROM images WHERE id=? AND poll=?', choice, row.id)) fail(400, '请选择最终选项');
    if (row.closed && row.final !== choice) fail(409, '题目已结题');
    if (!row.closed) await run('UPDATE polls SET final=?, closed=? WHERE id=?', choice, Date.now(), row.id);
  });
  res.sendStatus(204);
});
app.delete('/api/polls/:id/public-listing', async (req, res) => {
  await atomic(async () => {
    const row = await poll(req.params.id);
    manage(req, row);
    await run('UPDATE polls SET public_listing=0 WHERE id=?', row.id);
  });
  res.sendStatus(204);
});
app.delete('/api/polls/:id', async (req, res) => {
  await atomic(async () => {
    const row = await poll(req.params.id);
    manage(req, row);
    await run("UPDATE polls SET removed=?, removal='delete' WHERE id=?", Date.now(), row.id);
    await run('DELETE FROM analyses WHERE poll=?', row.id);
  });
  res.sendStatus(204);
});
app.delete('/api/polls/:id/votes/:vote/reason', async (req, res) => {
  await atomic(async () => {
    const row = await poll(req.params.id);
    const vote = await get('SELECT person FROM votes WHERE poll=? AND id=?', row.id, req.params.vote);
    if (!vote) fail(404, '理由不可用');
    if (vote.person !== req.person) manage(req, row);
    await run("UPDATE votes SET reason='' WHERE id=?", req.params.vote);
    await run("DELETE FROM analyses WHERE poll=? AND kind='feedback'", row.id);
  });
  res.sendStatus(204);
});
app.post('/api/polls/:id/votes/:vote/reaction', async (req, res) => {
  const value = req.body?.value;
  if (![1, -1, 0].includes(value)) fail(400, '请选择赞成、反对或取消评价。');
  await atomic(async () => {
    const row = await poll(req.params.id);
    const visible = row.closed || authorized(req, row) || await get('SELECT 1 FROM votes WHERE poll=? AND person=?', row.id, req.person);
    if (!visible) fail(403, '投票后即可评价这条理由。');
    const reason = await get("SELECT id FROM votes WHERE poll=? AND id=? AND reason<>''", row.id, req.params.vote);
    if (!reason) fail(404, '这条理由已不可用。');
    if (value === 0) {
      await run('DELETE FROM reason_reactions WHERE vote=? AND person=?', reason.id, req.person);
    } else {
      await run(`INSERT INTO reason_reactions (vote, person, value, created) VALUES (?, ?, ?, ?)
        ON CONFLICT (vote, person) DO UPDATE SET value=excluded.value, created=excluded.created`,
      reason.id, req.person, value, Date.now());
    }
  });
  res.sendStatus(204);
});
app.post('/api/polls/:id/feedback', async (req, res) => {
  const message = field(req.body?.message, 200, '反馈内容', true);
  await atomic(async () => {
    const row = await poll(req.params.id);
    if (!row.closed && !authorized(req, row) && !await get('SELECT 1 FROM votes WHERE poll=? AND person=?', row.id, req.person)) {
      fail(403, '投票后即可反馈这道问题。');
    }
    const id = random();
    await run(`INSERT INTO question_feedback (id, poll, person, message, author_name, created)
      VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (poll, person) DO UPDATE SET
      message=excluded.message, author_name=excluded.author_name, created=excluded.created`,
    id, row.id, req.person, message, maskedAccountName(req.account?.email), Date.now());
  });
  res.sendStatus(204);
});
app.post('/api/polls/:id/feedback/:feedback/reaction', async (req, res) => {
  const value = req.body?.value;
  if (![1, -1, 0].includes(value)) fail(400, '请选择赞成、反对或取消评价。');
  await atomic(async () => {
    const row = await poll(req.params.id);
    const visible = row.closed || authorized(req, row) || await get('SELECT 1 FROM votes WHERE poll=? AND person=?', row.id, req.person);
    if (!visible) fail(403, '投票后即可评价这条反馈。');
    const feedback = await get('SELECT id FROM question_feedback WHERE poll=? AND id=?', row.id, req.params.feedback);
    if (!feedback) fail(404, '这条反馈已不可用。');
    if (value === 0) {
      await run('DELETE FROM question_feedback_reactions WHERE feedback=? AND person=?', feedback.id, req.person);
    } else {
      await run(`INSERT INTO question_feedback_reactions (feedback, person, value, created) VALUES (?, ?, ?, ?)
        ON CONFLICT (feedback, person) DO UPDATE SET value=excluded.value, created=excluded.created`,
      feedback.id, req.person, value, Date.now());
    }
  });
  res.sendStatus(204);
});
const analysisInFlight = new Map();
async function feedbackInput(id) {
  const counts = await all('SELECT choice, count(*) AS n FROM votes WHERE poll=? GROUP BY choice ORDER BY choice', id);
  const reasons = await all("SELECT id, choice, reason FROM votes WHERE poll=? AND reason<>'' ORDER BY created, id", id);
  return { counts, reasons, version: hash(JSON.stringify([counts, reasons])) };
}

app.post('/api/polls/:id/ai/:kind', async (req, res) => {
  if (!aiEnabled) fail(404, 'AI 功能尚未开放');
  const row = await poll(req.params.id);
  manage(req, row);
  const { kind } = req.params;
  if (!['judgment', 'feedback'].includes(kind)) fail(404, '分析类型不可用');
  if (req.body?.consent !== true) fail(400, '请确认同意提交所列信息');
  const judgment = kind === 'judgment';
  const context = judgment ? field(req.body.context, 500, '补充条件') : '';
  const includeImages = judgment && req.body.includeImages === true;
  const options = await all('SELECT id, label FROM images WHERE poll=? ORDER BY position', row.id);
  const feedback = judgment ? null : await feedbackInput(row.id);
  const version = judgment ? hash(JSON.stringify([context, includeImages])) : feedback.version;
  const cached = await get('SELECT result FROM analyses WHERE poll=? AND kind=? AND version=?', row.id, kind, version);
  if (cached) return res.json(JSON.parse(cached.result));

  const input = { question: row.question, options: options.map(option => option.label) };
  const snapshot = { timestamp: Date.now() };
  if (judgment) {
    input.context = context;
    input.imagesIncluded = includeImages;
  } else {
    const redact = text => text.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|(?:\+?\d[ .()-]*){7,}/g, '[已隐去]');
    input.counts = options.map(option => feedback.counts.find(count => count.choice === option.id)?.n || 0);
    input.reasons = feedback.reasons.slice(0, 100).map(item => ({
      option: options.findIndex(option => option.id === item.choice) + 1, text: redact(item.reason)
    }));
    Object.assign(snapshot, {
      counts: input.counts, total: input.counts.reduce((sum, count) => sum + count, 0),
      reasonCount: feedback.reasons.length, analyzedCount: input.reasons.length,
      references: input.reasons.map(item => item.text)
    });
  }

  const flightKey = row.id + ':' + kind;
  const pending = analysisInFlight.get(flightKey);
  if (pending) {
    if (pending.version !== version) fail(409, '当前分析正在进行，请稍后重试');
    return res.json(await pending.task);
  }
  const noReasons = !judgment && !input.reasons.length;
  if (!noReasons && !process.env.OPENAI_API_KEY) fail(503, 'AI 服务尚未配置，投票与结题可继续使用');
  if (!noReasons) {
    const window = Math.floor(Date.now() / 600000);
    for (const limit of ['ai:poll:' + row.id, 'ai:session:' + req.person]) {
      const { count } = await get('INSERT INTO limits VALUES (?, ?, 1) ON CONFLICT (key, "window") DO UPDATE SET count=limits.count+1 RETURNING count', limit, window);
      if (count > 8) fail(429, 'AI 调用次数已达上限，请稍后重试');
    }
  }
  const images = includeImages ? (await all('SELECT position, data FROM images WHERE poll=? AND data IS NOT NULL ORDER BY position', row.id))
    .map(item => ({ number: item.position + 1, data: item.data })) : [];
  const task = (async () => {
    let result;
    try {
      result = noReasons ? { themes: [], disagreements: [] } : await analyze(kind, input, images);
    } catch {
      fail(503, 'AI 暂时无法完成分析，请稍后重试');
    }
    return await atomic(async () => {
      await poll(row.id);
      const stale = !judgment && (await feedbackInput(row.id)).version !== version;
      if (stale) fail(409, '投票或理由已更新，请重新生成摘要');
      const output = { ...snapshot, ...result };
      await run('INSERT INTO analyses VALUES (?, ?, ?, ?) ON CONFLICT (poll, kind) DO UPDATE SET version=excluded.version, result=excluded.result', row.id, kind, version, JSON.stringify(output));
      return output;
    });
  })();
  analysisInFlight.set(flightKey, { version, task });
  try { res.json(await task); }
  finally { analysisInFlight.delete(flightKey); }
});

app.post('/api/polls/:id/reports', async (req, res) => {
  const row = await poll(req.params.id);
  const reason = field(req.body?.reason, 200, '举报原因', true);
  const id = random();
  await run('INSERT INTO reports (id, poll, reason, created) VALUES (?, ?, ?, ?)', id, row.id, reason, Date.now());
  res.status(201).json({ id });
});
app.post('/api/polls/:id/share-links', async (req, res) => {
  const row = await poll(req.params.id);
  manage(req, row);
  const { channel } = req.body || {};
  if (!['wechat', 'generic'].includes(channel)) fail(400, '此渠道入口尚未开通');
  const id = random();
  await run('INSERT INTO shares (id, poll, channel, created) VALUES (?, ?, ?, ?)', id, row.id, channel, Date.now());
  await event(req, row.id, 'generated', id);
  res.status(201).json({ id, path: '/s/' + id });
});
app.post('/api/polls/:id/share-links/:share/copy', async (req, res) => {
  const row = await poll(req.params.id);
  manage(req, row);
  if (!await shareFor(row, req.params.share)) fail(404, '分享入口已失效');
  await event(req, row.id, 'copied', req.params.share);
  res.sendStatus(204);
});
app.delete('/api/polls/:id/share-links/:share', async (req, res) => {
  const row = await poll(req.params.id);
  manage(req, row);
  await run('UPDATE shares SET revoked=? WHERE poll=? AND id=? AND revoked IS NULL', Date.now(), row.id, req.params.share);
  res.sendStatus(204);
});
app.get('/s/:share', async (req, res) => {
  const share = await get('SELECT * FROM shares WHERE id=? AND revoked IS NULL', req.params.share);
  if (!share) return seo.notFound(req, res, '这个分享链接已经失效了。');
  try { await poll(share.poll); }
  catch (error) {
    if (error.status !== 404) throw error;
    return seo.notFound(req, res, '这个分享链接已经失效了。');
  }
  res.redirect('/p/' + share.poll + '?share=' + share.id);
});
function operator(req, res, next) {
  const key = process.env.OPERATOR_KEY;
  if (!key || !equal(req.get('authorization'), 'Bearer ' + key)) fail(403, '需要运营凭证');
  next();
}
app.get('/api/ops/reports', operator, async (req, res) => {
  res.json(await all('SELECT * FROM reports ORDER BY created DESC LIMIT 200'));
});
app.post('/api/ops/polls/:id/takedown', operator, async (req, res) => {
  await atomic(async () => {
    const row = await poll(req.params.id);
    if (!await get('SELECT id FROM reports WHERE poll=? AND handled IS NULL', row.id)) fail(409, '没有待处理的举报');
    const now = Date.now();
    await run("UPDATE polls SET removed=?, removal='moderation' WHERE id=?", now, row.id);
    await run('UPDATE reports SET handled=? WHERE poll=? AND handled IS NULL', now, row.id);
    await run('DELETE FROM images WHERE poll=?', row.id);
    await run('DELETE FROM analyses WHERE poll=?', row.id);
  });
  res.sendStatus(204);
});
app.get('/index.html', (req, res) => res.redirect(308, '/'));
app.get('/', async (req, res) => {
  const topics = await all(
    'SELECT id, question FROM polls WHERE public_listing=1 AND removed IS NULL AND expires>? ORDER BY created DESC, id LIMIT 10',
    Date.now()
  );
  seo.home(req, res, topics);
});
app.get('/p/:id', async (req, res) => {
  const row = await get('SELECT id, question, public_listing, closed FROM polls WHERE id=? AND removed IS NULL AND expires>?', req.params.id, Date.now());
  if (!row) return seo.notFound(req, res);
  if (typeof req.query.share === 'string' && await get(
    'SELECT id FROM shares WHERE id=? AND poll=? AND revoked IS NOT NULL', req.query.share, row.id
  )) return seo.notFound(req, res, '这个分享链接已经失效了。');
  const share = typeof req.query.share === 'string' && await get(
    'SELECT id FROM shares WHERE id=? AND poll=? AND revoked IS NULL', req.query.share, row.id
  );
  if (!row.public_listing && !share) return seo.utility(req, res, '收到一个投票邀请', '打开投票链接，选出你支持的选项。');
  seo.poll(req, res, row, share?.id);
});
app.get('/manage/:id', async (req, res) => {
  if (!await get('SELECT id FROM polls WHERE id=? AND removed IS NULL AND expires>?', req.params.id, Date.now())) {
    return seo.notFound(req, res);
  }
  seo.utility(req, res, '管理问题', '通过你保存的管理链接查看结果、公布选择或删除问题。');
});
app.get('/new', (req, res) => seo.utility(req, res, '发个问题', '填写问题和选项。你可以分享投票链接，也可以在首页展示，让看到的人参与。', '/new'));
app.get('/auth/callback', (req, res) => seo.utility(req, res, '邮箱登录', '正在确认你的登录链接。'));
app.get('/account', (req, res) => seo.utility(req, res, '我的题目', '用邮箱验证码登录后，可以跨设备管理你的题目。', '/account'));
app.get('/ops', (req, res) => seo.utility(req, res, '处理举报', '供运营人员查看和处理收到的举报。'));
app.get('/privacy', (req, res) => seo.utility(req, res, '隐私说明', '了解投票、公开展示和分享中会用到哪些信息。', '/privacy'));
app.use((req, res) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && req.accepts('html') && !/^\/api(?:\/|$)/.test(req.path)) return seo.notFound(req, res);
  res.set('X-Robots-Tag', 'noindex').status(404).json({ error: '入口不可用' });
});
app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status >= 500) console.error('request failed', error.code || error.name);
  res.status(status).json({ error: status === 413 ? '图片不能超过 ' + uploadLimitMb + ' MB' : status >= 500 ? '服务暂时不可用，请重试' : error.type === 'entity.parse.failed' ? '请求格式无效' : error.message });
});
export default app;

if (!onVercel && process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await clean();
  setInterval(() => clean().catch(() => console.error('database cleanup failed')), 3600000).unref();
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, process.env.HOST || '127.0.0.1', () => {
    console.log('帮我选已启动，端口 ' + server.address().port);
  });
}
