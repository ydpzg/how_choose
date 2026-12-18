const sessionLifetime = 7 * 86400000;
const cookieName = 'hc_session';
const linkCookie = 'hc_email_link';
const linkLifetime = 15 * 60 * 1000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const subjectPattern = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

export function registerAccounts(app, { get, all, run, atomic, fail, random, hash, sign, equal, callbackUrl }) {
  const origin = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const enabled = Boolean(origin && anonKey);
  const authBase = enabled ? new URL('/auth/v1/', origin) : null;
  const cookies = req => ({
    httpOnly: true, sameSite: 'lax', secure: req.secure || process.env.PUBLIC_ORIGIN?.startsWith('https:'),
    path: '/'
  });
  const linkCookieValue = req => /(?:^|;\s*)hc_email_link=([\w-]{32})(?:;|$)/.exec(req.get('cookie') || '')?.[1];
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
  async function request(path, { payload, token, redirectTo } = {}) {
    const url = new URL(path, authBase);
    if (redirectTo) url.searchParams.set('redirect_to', redirectTo);
    try {
      return await fetch(url, {
        method: payload ? 'POST' : 'GET', redirect: 'error', signal: AbortSignal.timeout(8000),
        headers: {
          apikey: anonKey,
          ...(payload && { 'Content-Type': 'application/json' }),
          ...(token && { Authorization: 'Bearer ' + token })
        },
        body: payload && JSON.stringify(payload)
      });
    } catch {
      fail(503, '登录服务暂时无法连接，请稍后再试。');
    }
  }
  function upstreamError(response) {
    if (response.status === 429) fail(429, '请求太频繁，请稍后再试。');
    if (response.status >= 500 || response.status === 401) fail(503, '登录服务暂时不可用，请稍后再试。');
  }

  const emailDigest = email => sign('account-email:' + email);

  async function pendingAttempt(req) {
    const token = linkCookieValue(req);
    const attempt = token && await get('SELECT digest, email_digest, return_path FROM account_login_attempts WHERE digest=? AND expires>?',
      hash(token), Date.now());
    if (!attempt) fail(403, '请在发送登录邮件的浏览器里操作，或在当前浏览器重新发送。');
    return attempt;
  }

  async function providerUser(token) {
    const response = await request('user', { token });
    if (response.status !== 401) upstreamError(response);
    if (!response.ok) fail(400, '登录信息无效或已过期，请重新发送登录邮件。');
    const user = await response.json();
    const email = typeof user.email === 'string' ? user.email.toLowerCase() : '';
    if (!subjectPattern.test(user.id || '') || !emailPattern.test(email) || !user.email_confirmed_at) {
      fail(403, '登录邮箱无法确认，请重新发送登录邮件。');
    }
    return { id: user.id, email };
  }

  async function startSession(req, res, user, attempt) {
    if (!equal(attempt.email_digest, emailDigest(user.email))) fail(403, '登录邮件与刚才填写的邮箱不匹配。');
    const session = random();
    await atomic(async () => {
      const consumed = await get('DELETE FROM account_login_attempts WHERE digest=? AND expires>? RETURNING digest',
        attempt.digest, Date.now());
      if (!consumed) fail(403, '这次登录已失效，请重新发送登录邮件。');
      const previous = cookieValue(req);
      if (previous) await run('DELETE FROM account_sessions WHERE digest=?', hash(previous));
      await run('INSERT INTO account_sessions (digest, account_id, email, expires) VALUES (?, ?, ?, ?)',
        hash(session), user.id, user.email, Date.now() + sessionLifetime);
    });
    res.clearCookie(linkCookie, cookies(req));
    res.cookie(cookieName, session, { ...cookies(req), maxAge: sessionLifetime });
  }

  app.get('/api/account', load, (req, res) => {
    const signedIn = Boolean(req.account);
    if (req.query.view === 'presence') return res.json({ signedIn });
    if (req.query.view === 'status') return res.json(signedIn ? { signedIn, email: req.account.email } : { signedIn });
    res.json({ enabled, email: req.account?.email ?? null });
  });
  app.post('/api/auth/otp', async (req, res) => {
    requireEnabled();
    const email = address(req.body?.email);
    await limit(req, 'send', email, 3, 12);
    const response = await request('otp', { payload: { email, create_user: true }, redirectTo: callbackUrl(req) });
    upstreamError(response);
    if (!response.ok) fail(400, '登录邮件未能发送，请检查邮箱地址或稍后再试。');
    const pending = random();
    const returnPath = req.body?.returnTo === '/new' ? '/new' : '/account';
    await atomic(async () => {
      const previous = linkCookieValue(req);
      if (previous) await run('DELETE FROM account_login_attempts WHERE digest=?', hash(previous));
      await run('INSERT INTO account_login_attempts (digest, email_digest, return_path, expires) VALUES (?, ?, ?, ?)',
        hash(pending), emailDigest(email), returnPath, Date.now() + linkLifetime);
    });
    res.cookie(linkCookie, pending, { ...cookies(req), maxAge: linkLifetime });
    res.sendStatus(204);
  });
  app.post('/api/auth/verify', async (req, res) => {
    requireEnabled();
    const email = address(req.body?.email);
    const token = req.body?.code;
    if (typeof token !== 'string' || !/^\d{6,10}$/.test(token)) fail(400, '请填写邮件中的数字验证码。');
    const attempt = await pendingAttempt(req);
    if (!equal(attempt.email_digest, emailDigest(email))) fail(403, '验证码与刚才填写的邮箱不匹配。');
    await limit(req, 'verify', email, 10, 30);
    const response = await request('verify', { payload: { email, token, type: 'email' } });
    upstreamError(response);
    if (!response.ok) fail(400, '验证码无效或已过期，请重试或重新获取。');
    const data = await response.json();
    if (typeof data.access_token !== 'string' || !data.access_token) fail(503, '暂时无法确认登录，请稍后再试。');
    await startSession(req, res, await providerUser(data.access_token), attempt);
    res.sendStatus(204);
  });
  app.post('/api/auth/callback', async (req, res) => {
    requireEnabled();
    const token = req.body?.accessToken;
    if (typeof token !== 'string' || token.length > 8192 || !/^[\w=-]+\.[\w=-]+\.[\w=-]+$/.test(token)) {
      fail(400, '这个登录链接无效，请重新发送登录邮件。');
    }
    const attempt = await pendingAttempt(req);
    await limit(req, 'link', attempt.email_digest, 10, 30);
    await startSession(req, res, await providerUser(token), attempt);
    res.json({ returnTo: attempt.return_path });
  });
  app.post('/api/auth/logout', async (req, res) => {
    const token = cookieValue(req);
    const pending = linkCookieValue(req);
    await atomic(async () => {
      if (token) await run('DELETE FROM account_sessions WHERE digest=?', hash(token));
      if (pending) await run('DELETE FROM account_login_attempts WHERE digest=?', hash(pending));
    });
    res.clearCookie(cookieName, cookies(req));
    res.clearCookie(linkCookie, cookies(req));
    res.sendStatus(204);
  });
  app.get('/api/account/polls', load, async (req, res) => {
    if (!req.account) fail(401, '请先登录，才能查看你的题目。');
    function pageNumber(value, label) {
      if (value === undefined) return 1;
      if (typeof value !== 'string' || !/^\d+$/.test(value)) fail(400, label + '页码无效。');
      const page = Number(value);
      if (!Number.isSafeInteger(page) || page < 1 || page > 10000) fail(400, label + '页码无效。');
      return page;
    }
    const questionsPage = pageNumber(req.query.questionsPage, '问题足迹');
    const participatedPage = pageNumber(req.query.participatedPage, '参与记录');
    const now = Date.now();
    const questionRows = await all(`
      SELECT id, question, closed, created,
        CASE WHEN account_id=? THEN 1 ELSE 0 END AS account_owned
      FROM polls
      WHERE (account_id=? OR owner=?) AND removed IS NULL AND expires>?
      ORDER BY created DESC, id DESC LIMIT 11 OFFSET ?
    `, req.account.account_id, req.account.account_id, req.person, now, (questionsPage - 1) * 10);
    const participatedRows = await all(`
      SELECT p.id, p.question, p.closed, p.final, v.choice, o.label AS chosen, v.created
      FROM votes v JOIN polls p ON p.id=v.poll
      LEFT JOIN images o ON o.id=v.choice AND o.poll=p.id
      WHERE (v.account_id=? OR v.person=?) AND p.removed IS NULL AND p.expires>?
      ORDER BY v.created DESC, p.id DESC LIMIT 11 OFFSET ?
    `, req.account.account_id, req.person, now, (participatedPage - 1) * 10);
    res.json({
      polls: questionRows.slice(0, 10), participated: participatedRows.slice(0, 10),
      questionsPage, participatedPage,
      questionsHasNext: questionRows.length > 10,
      participatedHasNext: participatedRows.length > 10
    });
  });
  return { enabled, load };
}
