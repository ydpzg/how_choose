import { analyze } from './ai.mjs';
import express from 'express';
import sharp from 'sharp';
import { DatabaseSync } from 'node:sqlite';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const app = express();
const directory = resolve(process.env.DATA_DIR || 'data');
mkdirSync(directory, { recursive: true, mode: 0o700 });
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
const db = new DatabaseSync(resolve(directory, 'app.sqlite'));
db.exec(`
PRAGMA foreign_keys=ON;
PRAGMA journal_mode=WAL;
PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS polls (
  id TEXT PRIMARY KEY, owner TEXT, idem TEXT, token TEXT, question TEXT, source TEXT,
  created INTEGER, expires INTEGER, final TEXT, closed INTEGER, removed INTEGER,
  removal TEXT, UNIQUE(owner, idem)
);
CREATE TABLE IF NOT EXISTS images (
  id TEXT PRIMARY KEY, owner TEXT, created INTEGER, poll TEXT REFERENCES polls(id) ON DELETE CASCADE,
  position INTEGER, label TEXT, data BLOB
);
CREATE INDEX IF NOT EXISTS images_poll ON images(poll);
CREATE TABLE IF NOT EXISTS shares (
  id TEXT PRIMARY KEY, poll TEXT REFERENCES polls(id) ON DELETE CASCADE, channel TEXT,
  created INTEGER, revoked INTEGER
);
CREATE INDEX IF NOT EXISTS shares_poll ON shares(poll);
CREATE TABLE IF NOT EXISTS votes (
  id TEXT PRIMARY KEY, poll TEXT REFERENCES polls(id) ON DELETE CASCADE, person TEXT,
  choice TEXT, reason TEXT, share TEXT, environment TEXT, created INTEGER, UNIQUE(poll, person)
);
CREATE TABLE IF NOT EXISTS events (
  poll TEXT REFERENCES polls(id) ON DELETE CASCADE, person TEXT, kind TEXT, share TEXT,
  environment TEXT, created INTEGER, PRIMARY KEY(poll, person, kind, share, environment)
);
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY, poll TEXT REFERENCES polls(id) ON DELETE CASCADE, reason TEXT,
  created INTEGER, handled INTEGER
);
CREATE TABLE IF NOT EXISTS analyses (
  poll TEXT REFERENCES polls(id) ON DELETE CASCADE, kind TEXT, version TEXT, result TEXT,
  PRIMARY KEY(poll, kind)
);
CREATE TABLE IF NOT EXISTS limits (key TEXT, window INTEGER, count INTEGER, PRIMARY KEY(key, window));
`);
const get = (sql, ...args) => db.prepare(sql).get(...args);
const all = (sql, ...args) => db.prepare(sql).all(...args);
const run = (sql, ...args) => db.prepare(sql).run(...args);
const day = 86400000;
const clean = () => {
  const now = Date.now();
  run('DELETE FROM images WHERE poll IS NULL AND created < ?', now - day);
  run("DELETE FROM polls WHERE expires < ? OR (removal = 'delete' AND removed < ?) OR (removal = 'moderation' AND removed < ?)", now - 7 * day, now - 7 * day, now - 30 * day);
  run('DELETE FROM limits WHERE window < ?', Math.floor(now / 600000) - 1);
};
clean();
setInterval(clean, 3600000).unref();

function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
function atomic(operation) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = operation();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
atomic(() => {
  if (!all('PRAGMA table_info(polls)').some(column => column.name === 'author_name')) {
    db.exec("ALTER TABLE polls ADD COLUMN author_name TEXT NOT NULL DEFAULT ''");
  }
});
function field(value, max, label, required = false) {
  if (value === undefined && !required) return '';
  if (typeof value !== 'string') fail(400, label + '格式无效');
  const result = value.trim();
  if ((required && !result) || [...result].length > max) fail(400, label + '须为' + (required ? ' 1–' : ' 0–') + max + ' 字');
  return result;
}

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' blob:; style-src 'self'; frame-ancestors 'none'; base-uri 'none'"
  });
  if (/^\/(api|s|p|manage)(\/|$)/.test(req.path)) res.set('Cache-Control', 'private, no-store');
  next();
});
app.use(express.static('public', { index: false }));
app.use((req, res, next) => {
  const isWrite = !['GET', 'HEAD'].includes(req.method);
  if (isWrite) {
    const expected = process.env.PUBLIC_ORIGIN || req.protocol + '://' + req.get('host');
    if (req.get('origin') !== expected) fail(403, '请求来源无效');
    const window = Math.floor(Date.now() / 600000);
    const key = hash(req.ip) + (req.path === '/api/uploads' ? ':upload' : ':write');
    const { count } = get('INSERT INTO limits VALUES (?, ?, 1) ON CONFLICT DO UPDATE SET count=count+1 RETURNING count', key, window);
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

function poll(id) {
  const row = get('SELECT * FROM polls WHERE id=? AND removed IS NULL AND expires>?', id, Date.now());
  if (!row) fail(404, '这道题已不可用');
  return row;
}
function authorized(req, row) {
  const token = /^Bearer ([\w-]{43})$/.exec(req.get('authorization') || '')?.[1];
  return token && equal(hash(token), row.token);
}
function manage(req, row) {
  if (!authorized(req, row)) fail(403, '请使用有效的管理链接');
}
function shareFor(row, id) {
  return typeof id === 'string' && get('SELECT * FROM shares WHERE id=? AND poll=? AND revoked IS NULL', id, row.id);
}
function event(req, id, kind, share = '') {
  run('INSERT OR IGNORE INTO events VALUES (?, ?, ?, ?, ?, ?)', id, req.person, kind, share, req.environment, Date.now());
}

app.post('/api/uploads', express.raw({ type: 'application/octet-stream', limit: '5mb' }), async (req, res) => {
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
  run('INSERT INTO images (id, owner, created, data) VALUES (?, ?, ?, ?)', id, req.person, Date.now(), encoded);
  res.status(201).json({ id });
});
app.post('/api/polls', (req, res) => {
  const idem = req.get('idempotency-key');
  if (!idem || !/^[\w-]{16,100}$/.test(idem)) fail(400, '发布标识无效');
  const token = sign('manage:' + req.person + ':' + idem);
  const result = atomic(() => {
    const existing = get('SELECT id FROM polls WHERE owner=? AND idem=?', req.person, idem);
    if (existing) {
      poll(existing.id);
      return existing.id;
    }
    const { options, question, source, authorName } = req.body || {};
    const name = field(authorName, 30, '发起人昵称');
    const title = field(question, 80, '问题', true);
    if (!Array.isArray(options) || options.length < 2 || options.length > 4) fail(400, '请填写 2–4 个选项');
    const ids = new Set();
    const imagePoll = options.some(option => option?.uploadId !== undefined);
    const entries = options.map((option, i) => {
      if (!imagePoll) return { id: random(), label: field(option?.label, 30, '选项 ' + 'ABCD'[i], true) };
      const id = option?.uploadId;
      if (typeof id !== 'string' || ids.has(id) || !get('SELECT id FROM images WHERE id=? AND owner=? AND poll IS NULL AND created>?', id, req.person, Date.now() - day)) {
        fail(400, '选项 ' + 'ABCD'[i] + ' 的图片不可用，请重新上传');
      }
      ids.add(id);
      return { id, label: field(option.label, 30, '选项标签') || 'ABCD'[i] };
    });
    const original = typeof source === 'string' && get('SELECT id FROM polls WHERE id=? AND removed IS NULL AND expires>?', source, Date.now());
    const id = random();
    const now = Date.now();
    run('INSERT INTO polls (id, owner, idem, token, question, source, created, expires, author_name) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', id, req.person, idem, hash(token), title, original ? original.id : null, now, now + 30 * day, name);
    entries.forEach((option, index) => {
      if (imagePoll) run('UPDATE images SET poll=?, position=?, label=? WHERE id=?', id, index, option.label, option.id);
      else run('INSERT INTO images (id, owner, created, poll, position, label) VALUES (?, ?, ?, ?, ?, ?)',
        option.id, req.person, now, id, index, option.label);
    });
    return id;
  });
  res.status(201).json({ id: result, token });
});
app.get('/api/polls/:id', (req, res) => {
  const row = poll(req.params.id);
  const manager = Boolean(authorized(req, row));
  if (req.get('authorization') && !manager) fail(403, '请使用有效的管理链接');
  const vote = get('SELECT id, choice FROM votes WHERE poll=? AND person=?', row.id, req.person);
  const visible = manager || vote || row.closed;
  const shares = manager ? all('SELECT id, channel, created, revoked FROM shares WHERE poll=? ORDER BY created DESC', row.id) : undefined;
  const source = shareFor(row, req.query.share);
  if (!manager) {
    if (typeof req.query.share === 'string' && get('SELECT id FROM shares WHERE id=? AND poll=? AND revoked IS NOT NULL', req.query.share, row.id)) {
      fail(404, '分享入口已失效');
    }
    event(req, row.id, 'open', source?.id);
    if (visible) event(req, row.id, 'result', source?.id);
    if (row.closed && get("SELECT 1 FROM events WHERE poll=? AND person=? AND kind='open' AND created<?", row.id, req.person, row.closed)) {
      event(req, row.id, 'closed-result', source?.id);
    }
  }
  const options = all('SELECT id, label, data IS NOT NULL AS hasImage FROM images WHERE poll=? ORDER BY position', row.id)
    .map(option => ({ ...option, hasImage: Boolean(option.hasImage) }));
  const data = { id: row.id, question: row.question, authorName: row.author_name, closed: row.closed, final: row.final, expires: row.expires, options, vote };
  if (visible) {
    data.total = get('SELECT count(*) AS n FROM votes WHERE poll=?', row.id).n;
    const counts = all('SELECT choice, count(*) AS n FROM votes WHERE poll=? GROUP BY choice', row.id);
    for (const option of options) {
      option.count = counts.find(count => count.choice === option.id)?.n || 0;
      option.percent = data.total ? Math.round(option.count * 100 / data.total) : 0;
    }
    data.reasons = all("SELECT id, choice, reason, person FROM votes WHERE poll=? AND reason<>'' ORDER BY created", row.id)
      .map(({ person, ...reason }) => ({ ...reason, removable: manager || person === req.person }));
  }
  if (manager) {
    data.ai = all('SELECT kind, version, result FROM analyses WHERE poll=?', row.id).map(item => ({
      kind: item.kind, ...JSON.parse(item.result),
      stale: item.kind === 'feedback' && item.version !== feedbackInput(row.id).version
    }));
    data.shares = shares;
    data.channels = all(`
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
app.get('/api/polls/:id/images/:image', (req, res) => {
  const row = poll(req.params.id);
  const image = get('SELECT data FROM images WHERE id=? AND poll=? AND data IS NOT NULL', req.params.image, row.id);
  if (!image) fail(404, '图片不可用');
  res.type('webp').send(Buffer.from(image.data));
});
app.post('/api/polls/:id/votes', (req, res) => {
  const vote = atomic(() => {
    const row = poll(req.params.id);
    const existing = get('SELECT id, choice FROM votes WHERE poll=? AND person=?', row.id, req.person);
    if (existing) return existing;
    if (row.closed) fail(409, '题目已结题');
    const { choice, reason, share } = req.body || {};
    if (typeof choice !== 'string' || !get('SELECT id FROM images WHERE id=? AND poll=?', choice, row.id)) fail(400, '请选择一个候选项');
    const message = field(reason, 120, '理由');
    const source = shareFor(row, share);
    const id = random();
    run('INSERT INTO votes VALUES (?, ?, ?, ?, ?, ?, ?, ?)', id, row.id, req.person, choice, message, source?.id || null, req.environment, Date.now());
    return { id, choice };
  });
  res.json(vote);
});
app.post('/api/polls/:id/close', (req, res) => {
  atomic(() => {
    const row = poll(req.params.id);
    manage(req, row);
    const choice = req.body?.choice;
    if (typeof choice !== 'string' || !get('SELECT id FROM images WHERE id=? AND poll=?', choice, row.id)) fail(400, '请选择最终选项');
    if (row.closed && row.final !== choice) fail(409, '题目已结题');
    if (!row.closed) run('UPDATE polls SET final=?, closed=? WHERE id=?', choice, Date.now(), row.id);
  });
  res.sendStatus(204);
});
app.delete('/api/polls/:id', (req, res) => {
  const row = poll(req.params.id);
  manage(req, row);
  atomic(() => {
    run("UPDATE polls SET removed=?, removal='delete' WHERE id=?", Date.now(), row.id);
    run('DELETE FROM analyses WHERE poll=?', row.id);
  });
  res.sendStatus(204);
});
app.delete('/api/polls/:id/votes/:vote/reason', (req, res) => {
  const row = poll(req.params.id);
  const vote = get('SELECT person FROM votes WHERE poll=? AND id=?', row.id, req.params.vote);
  if (!vote) fail(404, '理由不可用');
  if (vote.person !== req.person) manage(req, row);
  atomic(() => {
    run("UPDATE votes SET reason='' WHERE id=?", req.params.vote);
    run("DELETE FROM analyses WHERE poll=? AND kind='feedback'", row.id);
  });
  res.sendStatus(204);
});
const analysisInFlight = new Map();
function feedbackInput(id) {
  const counts = all('SELECT choice, count(*) AS n FROM votes WHERE poll=? GROUP BY choice ORDER BY choice', id);
  const reasons = all("SELECT id, choice, reason FROM votes WHERE poll=? AND reason<>'' ORDER BY created, id", id);
  return { counts, reasons, version: hash(JSON.stringify([counts, reasons])) };
}

app.post('/api/polls/:id/ai/:kind', async (req, res) => {
  const row = poll(req.params.id);
  manage(req, row);
  const { kind } = req.params;
  if (!['judgment', 'feedback'].includes(kind)) fail(404, '分析类型不可用');
  if (req.body?.consent !== true) fail(400, '请确认同意提交所列信息');
  const judgment = kind === 'judgment';
  const context = judgment ? field(req.body.context, 500, '补充条件') : '';
  const includeImages = judgment && req.body.includeImages === true;
  const options = all('SELECT id, label FROM images WHERE poll=? ORDER BY position', row.id);
  const feedback = judgment ? null : feedbackInput(row.id);
  const version = judgment ? hash(JSON.stringify([context, includeImages])) : feedback.version;
  const cached = get('SELECT result FROM analyses WHERE poll=? AND kind=? AND version=?', row.id, kind, version);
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
      const { count } = get('INSERT INTO limits VALUES (?, ?, 1) ON CONFLICT DO UPDATE SET count=count+1 RETURNING count', limit, window);
      if (count > 8) fail(429, 'AI 调用次数已达上限，请稍后重试');
    }
  }
  const images = includeImages ? all('SELECT position, data FROM images WHERE poll=? AND data IS NOT NULL ORDER BY position', row.id)
    .map(item => ({ number: item.position + 1, data: item.data })) : [];
  const task = (async () => {
    let result;
    try {
      result = noReasons ? { themes: [], disagreements: [] } : await analyze(kind, input, images);
    } catch {
      fail(503, 'AI 暂时无法完成分析，请稍后重试');
    }
    return atomic(() => {
      poll(row.id);
      const stale = !judgment && feedbackInput(row.id).version !== version;
      if (stale) fail(409, '投票或理由已更新，请重新生成摘要');
      const output = { ...snapshot, ...result };
      run('INSERT OR REPLACE INTO analyses VALUES (?, ?, ?, ?)', row.id, kind, version, JSON.stringify(output));
      return output;
    });
  })();
  analysisInFlight.set(flightKey, { version, task });
  try { res.json(await task); }
  finally { analysisInFlight.delete(flightKey); }
});

app.post('/api/polls/:id/reports', (req, res) => {
  const row = poll(req.params.id);
  const reason = field(req.body?.reason, 200, '举报原因', true);
  const id = random();
  run('INSERT INTO reports (id, poll, reason, created) VALUES (?, ?, ?, ?)', id, row.id, reason, Date.now());
  res.status(201).json({ id });
});
app.post('/api/polls/:id/share-links', (req, res) => {
  const row = poll(req.params.id);
  manage(req, row);
  const { channel } = req.body || {};
  if (!['wechat', 'generic'].includes(channel)) fail(400, '此渠道入口尚未开通');
  const id = random();
  run('INSERT INTO shares (id, poll, channel, created) VALUES (?, ?, ?, ?)', id, row.id, channel, Date.now());
  event(req, row.id, 'generated', id);
  res.status(201).json({ id, path: '/s/' + id });
});
app.post('/api/polls/:id/share-links/:share/copy', (req, res) => {
  const row = poll(req.params.id);
  manage(req, row);
  if (!shareFor(row, req.params.share)) fail(404, '分享入口已失效');
  event(req, row.id, 'copied', req.params.share);
  res.sendStatus(204);
});
app.delete('/api/polls/:id/share-links/:share', (req, res) => {
  const row = poll(req.params.id);
  manage(req, row);
  run('UPDATE shares SET revoked=? WHERE poll=? AND id=? AND revoked IS NULL', Date.now(), row.id, req.params.share);
  res.sendStatus(204);
});
app.get('/s/:share', (req, res) => {
  const share = get('SELECT * FROM shares WHERE id=? AND revoked IS NULL', req.params.share);
  if (!share) return res.status(404).sendFile(resolve('public/index.html'));
  try { poll(share.poll); }
  catch { return res.status(404).sendFile(resolve('public/index.html')); }
  res.redirect('/p/' + share.poll + '?share=' + share.id);
});
function operator(req, res, next) {
  const key = process.env.OPERATOR_KEY;
  if (!key || !equal(req.get('authorization'), 'Bearer ' + key)) fail(403, '需要运营凭证');
  next();
}
app.get('/api/ops/reports', operator, (req, res) => {
  res.json(all('SELECT * FROM reports ORDER BY created DESC LIMIT 200'));
});
app.post('/api/ops/polls/:id/takedown', operator, (req, res) => {
  atomic(() => {
    const row = poll(req.params.id);
    if (!get('SELECT id FROM reports WHERE poll=? AND handled IS NULL', row.id)) fail(409, '没有待处理的举报');
    const now = Date.now();
    run("UPDATE polls SET removed=?, removal='moderation' WHERE id=?", now, row.id);
    run('UPDATE reports SET handled=? WHERE poll=? AND handled IS NULL', now, row.id);
    run('DELETE FROM images WHERE poll=?', row.id);
    run('DELETE FROM analyses WHERE poll=?', row.id);
  });
  res.sendStatus(204);
});
app.get(['/', '/new', '/p/:id', '/manage/:id', '/ops', '/privacy'], (req, res) => res.sendFile(resolve('public/index.html')));
app.use((req, res) => res.status(404).json({ error: '入口不可用' }));
app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status >= 500) console.error('request failed', error.code || error.name);
  res.status(status).json({ error: status === 413 ? '图片不能超过 5 MB' : status >= 500 ? '服务暂时不可用，请重试' : error.type === 'entity.parse.failed' ? '请求格式无效' : error.message });
});
const port = Number(process.env.PORT || 3000);
const server = app.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log('帮我选已启动，端口 ' + server.address().port);
});
