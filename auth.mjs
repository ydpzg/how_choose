const sessionLifetime = 7 * 86400000;
const cookieName = 'hc_session';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const subjectPattern = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

export function registerAccounts(app, { get, all, run, atomic, fail, random, hash, sign }) {
  const origin = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const enabled = Boolean(origin && anonKey);
  const authBase = enabled ? new URL('/auth/v1/', origin) : null;
  const cookies = req => ({
    httpOnly: true, sameSite: 'lax', secure: req.secure || process.env.PUBLIC_ORIGIN?.startsWith('https:'),
    path: '/'
  });
  const cookieValue = req => /(?:^|;\s*)hc_session=([\w-]{32})(?:;|$)/.exec(req.get('cookie') || '')?.[1];
  async function load(req, res, next) {
    const token = enabled && cookieValue(req);
    if (token) {
      const digest = hash(token);
      const session = await get('SELECT account_id, email FROM account_sessions WHERE digest=? AND expires>?', digest, Date.now());
      if (session) req.account = session;
    }
    next();
  }

  function requireEnabled() {
    if (!enabled) fail(503, '邮箱登录暂未开放。你仍可直接发题或投票。');
  }
  function address(value) {
    if (typeof value !== 'string') fail(400, '请填写有效的邮箱地址。');
    const email = value.trim().toLowerCase();
    if (email.length > 254 || !emailPattern.test(email)) fail(400, '请填写有效的邮箱地址。');
    return email;
  }
  async function limit(req, action, email, addressLimit, ipLimit) {
    const window = Math.floor(Date.now() / 600000);
    for (const [subject, maximum] of [[sign(email), addressLimit], [hash(req.clientIp), ipLimit]]) {
      const { count } = await get(
        'INSERT INTO limits VALUES (?, ?, 1) ON CONFLICT (key, "window") DO UPDATE SET count=limits.count+1 RETURNING count',
        'auth:' + action + ':' + subject, window
      );
      if (count > maximum) fail(429, '操作太频繁，请过几分钟再试。');
    }
  }
  async function request(path, payload) {
    try {
      return await fetch(new URL(path, authBase), {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
        headers: { apikey: anonKey, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch {
      fail(503, '登录服务暂时无法连接，请稍后再试。');
    }
  }
  function upstreamError(response) {
    if (response.status === 429) fail(429, '请求太频繁，请稍后再试。');
    if (response.status >= 500 || response.status === 401) fail(503, '登录服务暂时不可用，请稍后再试。');
  }

  app.get('/api/account', load, (req, res) => {
    res.json({ enabled, email: req.account?.email ?? null });
  });
  app.post('/api/auth/otp', async (req, res) => {
    requireEnabled();
    const email = address(req.body?.email);
    await limit(req, 'send', email, 3, 12);
    const response = await request('otp', { email, create_user: true });
    upstreamError(response);
    if (!response.ok) fail(400, '验证码未能发送，请检查邮箱地址或稍后再试。');
    res.sendStatus(204);
  });
  app.post('/api/auth/verify', async (req, res) => {
    requireEnabled();
    const email = address(req.body?.email);
    const token = req.body?.code;
    if (typeof token !== 'string' || !/^\d{6,10}$/.test(token)) fail(400, '请填写邮件中的数字验证码。');
    await limit(req, 'verify', email, 10, 30);
    const response = await request('verify', { email, token, type: 'email' });
    upstreamError(response);
    if (!response.ok) fail(400, '验证码无效或已过期，请重试或重新获取。');
    const data = await response.json();
    if (!data.access_token || !subjectPattern.test(data.user?.id || '') || data.user?.email?.toLowerCase() !== email) {
      fail(503, '暂时无法确认登录，请稍后再试。');
    }
    const session = random();
    await atomic(async () => {
      const previous = cookieValue(req);
      if (previous) await run('DELETE FROM account_sessions WHERE digest=?', hash(previous));
      await run('INSERT INTO account_sessions (digest, account_id, email, expires) VALUES (?, ?, ?, ?)',
        hash(session), data.user.id, email, Date.now() + sessionLifetime);
    });
    res.cookie(cookieName, session, { ...cookies(req), maxAge: sessionLifetime });
    res.sendStatus(204);
  });
  app.post('/api/auth/logout', async (req, res) => {
    const token = cookieValue(req);
    if (token) await run('DELETE FROM account_sessions WHERE digest=?', hash(token));
    res.clearCookie(cookieName, cookies(req));
    res.sendStatus(204);
  });
  app.get('/api/account/polls', load, async (req, res) => {
    if (!req.account) fail(401, '请先登录，才能查看你的题目。');
    const polls = await all('SELECT id, question, closed, created FROM polls WHERE account_id=? AND removed IS NULL AND expires>? ORDER BY created DESC, id LIMIT 100',
      req.account.account_id, Date.now());
    res.json({ polls });
  });
  return { enabled, load };
}
