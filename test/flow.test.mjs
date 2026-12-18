import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { createServer } from 'node:http';

test('publish, vote, attribute, close, revoke, report and delete', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'how-choose-'));
  const calls = [];
  const provider = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const body = chunks.length ? JSON.parse(Buffer.concat(chunks)) : {};
    if (request.url.startsWith('/auth/v1/')) {
      assert.equal(request.headers.apikey, 'test-anon');
      const url = new URL(request.url, 'http://test.local');
      const tokenFor = email => email === 'owner@example.com' ? 'test.owner.token' : 'test.outsider.token';
      response.setHeader('Content-Type', 'application/json');
      if (url.pathname.endsWith('/otp')) {
        assert.equal(body.create_user, true);
        assert.match(url.searchParams.get('redirect_to'), /^http:\/\/127\.0\.0\.1:\d+\/auth\/callback$/);
        return response.end('{}');
      }
      if (url.pathname.endsWith('/user')) {
        assert.equal(request.method, 'GET');
        const token = request.headers.authorization?.replace(/^Bearer /, '');
        const email = ['owner@example.com', 'outsider@example.com'].find(address => tokenFor(address) === token);
        if (!email) {
          response.statusCode = 401;
          return response.end('{}');
        }
        const id = email === 'owner@example.com'
          ? '1db03164-2ccb-4efd-9c87-f048b617cd31'
          : '370dea1b-0aa7-4267-a23d-0496ec930020';
        return response.end(JSON.stringify({ id, email, email_confirmed_at: new Date().toISOString() }));
      }
      assert.equal(body.type, 'email');
      if (body.token !== '123456') {
        response.statusCode = 403;
        return response.end('{}');
      }
      return response.end(JSON.stringify({ access_token: tokenFor(body.email), refresh_token: 'fake-provider-refresh-token' }));
    }
    const input = JSON.parse(body.messages[1].content[0].text);
    calls.push(input);
    const result = input.reasons
      ? { themes: [{ text: '偏好安静', references: [1] }], disagreements: [] }
      : { recommendation: input.context === '无效编号' ? 99 : 2, rationale: '适合阅读', tradeoffs: [], missing: [] };
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(result) } }] }));
  }).listen(0, '127.0.0.1');
  t.after(() => provider.close());
  await once(provider, 'listening');
  const child = spawn(process.execPath, ['server.mjs'], {
    env: { ...process.env, HOST: '127.0.0.1', PORT: '0', DATA_DIR: directory, OPERATOR_KEY: 'test-ops', PUBLIC_ORIGIN: '', ENABLE_AI: 'true', OPENAI_API_KEY: 'fake', OPENAI_BASE_URL: 'http://127.0.0.1:' + provider.address().port, SUPABASE_URL: 'http://127.0.0.1:' + provider.address().port, SUPABASE_ANON_KEY: 'test-anon' },
    stdio: ['ignore', 'pipe', 'inherit']
  });
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill();
      await once(child, 'exit');
    }
    await rm(directory, { recursive: true, force: true });
  });
  const port = await Promise.race([
    once(child.stdout, 'data').then(([data]) => /端口 (\d+)/.exec(String(data))?.[1]),
    once(child, 'exit').then(([code]) => { throw new Error('Server exited ' + code); })
  ]);
  assert.ok(Number(port));
  const origin = 'http://127.0.0.1:' + port;
  async function client() {
    const page = await fetch(origin + '/new');
    const cookie = page.headers.get('set-cookie').split(';')[0];
    return (route, method = 'GET', body, options = {}) => fetch(origin + route, {
      method,
      redirect: 'manual',
      headers: {
        Cookie: cookie, Origin: origin,
        ...(Buffer.isBuffer(body) ? { 'Content-Type': 'application/octet-stream' } : { 'Content-Type': 'application/json' }),
        ...options
      },
      body: body === undefined || Buffer.isBuffer(body) ? body : JSON.stringify(body)
    });
  }
  const owner = await client();
  const voter = await client();
  const visitor = await client();
  const png = await sharp({ create: { width: 12, height: 12, channels: 3, background: 'green' } }).png().toBuffer();
  await t.test('invalid image and cross-origin write are rejected', async () => {
    assert.equal((await owner('/api/uploads', 'POST', Buffer.from('invalid'))).status, 400);
    assert.equal((await owner('/api/uploads', 'POST', png, { Origin: 'https://other.example' })).status, 403);
  });
  const options = [];
  for (let position = 0; position < 2; position++) {
    const response = await owner('/api/uploads', 'POST', png);
    assert.equal(response.status, 201);
    options.push({ uploadId: (await response.json()).id });
  }
  const create = () => owner('/api/polls', 'POST', { question: '选哪张头像？', options }, { 'Idempotency-Key': 'duplicate-safe-creation' });
  const published = await (await create()).json();
  assert.deepEqual(await (await create()).json(), published);
  const poll = '/api/polls/' + published.id;
  const manage = { Authorization: 'Bearer ' + published.token };
  const first = options[0].uploadId;
  const second = options[1].uploadId;
  const image = poll + '/images/' + first;
  const shared = await (await owner(poll + '/share-links', 'POST', { channel: 'wechat' }, manage)).json();
  const landing = await voter(shared.path);
  assert.equal(landing.status, 302);
  assert.ok(!landing.headers.get('location').includes(published.token));
  assert.equal((await (await voter(poll + '?share=' + shared.id)).json()).total, undefined);
  assert.equal((await voter(poll + '/votes', 'POST', { choice: first, reason: '长'.repeat(121) })).status, 400);
  const votes = await Promise.all([
    voter(poll + '/votes', 'POST', { share: shared.id, choice: first, reason: '<script>文本</script>' }),
    voter(poll + '/votes', 'POST', { share: shared.id, choice: second, reason: '<script>文本</script>' })
  ]);
  const [a, b] = await Promise.all(votes.map(response => response.json()));
  assert.deepEqual(a, b);
  const result = await (await owner(poll, 'GET', undefined, manage)).json();
  assert.equal(result.total, 1);
  assert.equal(result.publicListing, false);
  const rankings = async () => (await (await visitor('/api/home/rankings')).json());
  assert.deepEqual(await rankings(), { popular: [], discussed: [], latest: [] });
  const home = await (await visitor('/')).text();
  assert.ok(home.includes('<link rel="canonical" href="' + origin + '/">'));
  assert.ok(home.includes('property="og:locale" content="zh_CN"'));
  assert.ok(home.includes('name="twitter:card" content="summary_large_image"'));
  assert.ok(!home.includes('/p/' + published.id));
  const robots = await (await visitor('/robots.txt')).text();
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.ok(!robots.includes('Disallow: /p/'));
  const sitemap = async () => {
    const response = await visitor('/sitemap.xml');
    assert.match(response.headers.get('content-type'), /^application\/xml/);
    return response.text();
  };
  assert.ok(!(await sitemap()).includes(published.id));
  const privatePollPage = await visitor('/p/' + published.id);
  assert.equal(privatePollPage.status, 200);
  assert.match(privatePollPage.headers.get('x-robots-tag'), /noindex/);
  const privateHtml = await privatePollPage.text();
  assert.ok(!privateHtml.includes('<link rel="canonical"'));
  assert.ok(!privateHtml.includes('/p/' + published.id));

  assert.equal(result.reasons[0].reason, '<script>文本</script>');
  assert.equal(result.channels.find(metric => metric.kind === 'vote' && metric.channel === 'wechat').n, 1);
  assert.equal((await visitor(poll + '/votes/' + a.id + '/reason', 'DELETE')).status, 403);
  assert.equal((await voter(poll + '/votes/' + a.id + '/reason', 'DELETE')).status, 204);
  assert.equal((await voter(poll + '/close', 'POST', { choice: first })).status, 403);
  assert.equal((await owner(poll + '/close', 'POST', { choice: first }, manage)).status, 204);
  assert.equal((await visitor(poll + '/votes', 'POST', { choice: first })).status, 409);
  assert.equal((await (await visitor(poll)).json()).final, first);
  assert.equal((await (await voter(poll + '?share=' + shared.id)).json()).final, first);
  const closed = await (await owner(poll, 'GET', undefined, manage)).json();
  assert.equal(closed.channels.find(metric => metric.kind === 'closed-result' && metric.channel === 'wechat').n, 1);
  assert.equal(closed.channels.some(metric => metric.kind === 'closed-result' && metric.channel === 'unknown'), false);
  assert.equal((await owner(poll + '/share-links/' + shared.id, 'DELETE', undefined, manage)).status, 204);
  assert.equal((await visitor(shared.path)).status, 404);
  assert.equal((await visitor(poll + '?share=' + shared.id)).status, 404);
  assert.equal((await visitor(image)).headers.get('cache-control'), 'private, no-store');
  assert.equal((await visitor('/api/ops/reports')).status, 403);
  assert.equal((await visitor(poll + '/reports', 'POST', { reason: '测试原因' })).status, 201);
  const ops = { Authorization: 'Bearer test-ops' };
  assert.equal((await (await visitor('/api/ops/reports', 'GET', undefined, ops)).json()).length, 1);
  assert.equal((await visitor('/api/ops/polls/' + published.id + '/takedown', 'POST', undefined, ops)).status, 204);
  assert.equal((await visitor(image)).status, 404);

  // A separate poll exercises owner deletion.
  const newOptions = [];
  for (let position = 0; position < 2; position++) {
    newOptions.push({ uploadId: (await (await owner('/api/uploads', 'POST', png)).json()).id });
  }
  const another = await (await owner('/api/polls', 'POST', { question: '哪套穿搭？', options: newOptions }, { 'Idempotency-Key': 'another-creation-try' })).json();
  const anotherPoll = '/api/polls/' + another.id;
  assert.equal((await visitor(anotherPoll, 'DELETE')).status, 403);
  assert.equal((await owner(anotherPoll, 'DELETE', undefined, { Authorization: 'Bearer ' + another.token })).status, 204);
  assert.equal((await visitor(anotherPoll)).status, 404);
  assert.equal((await visitor(anotherPoll + '/images/' + newOptions[0].uploadId)).status, 404);
  const textHeaders = { 'Idempotency-Key': 'text-poll-creation' };
  const textDraft = { question: '周末去哪儿？', options: [{ label: '公园' }, { label: '  ' }] };
  assert.equal((await owner('/api/polls', 'POST', textDraft, textHeaders)).status, 400);
  textDraft.options[1].label = '图书馆';
  textDraft.authorName = '名'.repeat(31);
  assert.equal((await owner('/api/polls', 'POST', textDraft, textHeaders)).status, 400);
  textDraft.authorName = ' 小林 ';
  textDraft.publicListing = true;
  const textResponse = await owner('/api/polls', 'POST', textDraft, textHeaders);
  assert.equal(textResponse.status, 201);
  const textPoll = await textResponse.json();
  const textPath = '/api/polls/' + textPoll.id;
  const choices = (await (await voter(textPath)).json()).options;
  assert.deepEqual(choices.map(({ label, hasImage }) => [label, hasImage]), [['公园', false], ['图书馆', false]]);
  const choice = choices[1].id;
  assert.equal((await voter(textPath + '/images/' + choice)).status, 404);
  const textManage = { Authorization: 'Bearer ' + textPoll.token };
  const listing = { question: '周末去哪儿？', path: '/p/' + textPoll.id, closed: false };
  assert.deepEqual(await rankings(), { popular: [], discussed: [], latest: [listing] });
  const publicPage = await visitor(listing.path + '?share=attribution&key=' + textPoll.token);
  assert.equal(publicPage.status, 200);
  assert.equal(publicPage.headers.get('x-robots-tag'), null);
  const publicHtml = await publicPage.text();
  assert.ok(publicHtml.includes('<title>周末去哪儿？ · 帮我选</title>'));
  assert.ok(publicHtml.includes('<h1>周末去哪儿？</h1>'));
  assert.ok(publicHtml.includes('<link rel="canonical" href="' + origin + listing.path + '">'));
  assert.ok(!publicHtml.includes(textPoll.token));
  assert.ok(!publicHtml.includes('share=attribution'));
  assert.ok((await sitemap()).includes('<loc>' + origin + listing.path + '</loc>'));
  assert.ok((await (await visitor('/')).text()).includes('href="' + listing.path + '"'));
  const managePage = await visitor('/manage/' + textPoll.id + '?key=' + textPoll.token);
  assert.match(managePage.headers.get('x-robots-tag'), /noindex/);
  const manageHtml = await managePage.text();
  assert.ok(!manageHtml.includes(textPoll.token) && !manageHtml.includes(listing.question));
  assert.ok(!manageHtml.includes('<link rel="canonical"'));

  assert.equal((await (await owner(textPath, 'GET', undefined, textManage)).json()).publicListing, true);
  assert.equal((await visitor(textPath + '/public-listing', 'DELETE')).status, 403);
  const judgmentPath = textPath + '/ai/judgment';
  assert.equal((await voter(judgmentPath, 'POST', { consent: true })).status, 403);
  assert.equal((await owner(judgmentPath, 'POST', {}, textManage)).status, 400);
  const ask = () => owner(judgmentPath, 'POST', { consent: true, context: '想读书' }, textManage);
  assert.equal((await (await ask()).json()).recommendation, 2);
  assert.equal((await ask()).status, 200);
  assert.equal(calls.length, 1);
  assert.equal((await owner(judgmentPath, 'POST', { consent: true, context: '无效编号' }, textManage)).status, 503);
  const summarize = () => owner(textPath + '/ai/feedback', 'POST', { consent: true }, textManage);
  assert.equal((await (await summarize()).json()).reasonCount, 0);
  const ballot = await voter(textPath + '/votes', 'POST', { choice, reason: '想安静读书 test@example.com' });
  assert.equal(ballot.status, 200);
  const voteId = (await ballot.json()).id;
  assert.deepEqual(await rankings(), { popular: [listing], discussed: [listing], latest: [listing] });
  assert.equal((await (await owner(textPath, 'GET', undefined, textManage)).json()).ai.find(item => item.kind === 'feedback').stale, true);
  const summary = await (await summarize()).json();
  assert.equal(summary.total, 1);
  assert.deepEqual(summary.references, ['想安静读书 [已隐去]']);
  assert.equal((await voter(textPath + '/votes/' + voteId + '/reason', 'DELETE')).status, 204);
  assert.equal((await (await owner(textPath, 'GET', undefined, textManage)).json()).ai.some(item => item.kind === 'feedback'), false);
  assert.equal((await owner(textPath + '/close', 'POST', { choice }, { Authorization: 'Bearer ' + textPoll.token })).status, 204);
  const textResult = await (await visitor(textPath)).json();
  assert.equal(textResult.final, choice);
  assert.equal(textResult.authorName, '小林');
  assert.equal(textResult.ai, undefined);
  assert.equal(textResult.options[1].count, 1);
  const closedListing = { ...listing, closed: true };
  assert.deepEqual(await rankings(), { popular: [closedListing], discussed: [], latest: [closedListing] });
  assert.ok((await sitemap()).includes(new Date(textResult.closed).toISOString()));
  assert.ok((await (await visitor(listing.path)).text()).includes('已结束投票'));

  assert.equal((await owner(textPath + '/public-listing', 'DELETE', undefined, textManage)).status, 204);
  assert.deepEqual(await rankings(), { popular: [], discussed: [], latest: [] });
  assert.equal((await visitor(textPath)).status, 200);
  const withdrawn = await visitor(listing.path);
  assert.equal(withdrawn.status, 200);
  assert.match(withdrawn.headers.get('x-robots-tag'), /noindex/);
  assert.ok(!(await sitemap()).includes(listing.path));
  const gone = await visitor('/p/' + another.id);
  assert.equal(gone.status, 404);
  assert.match(gone.headers.get('x-robots-tag'), /noindex/);
  assert.equal((await visitor('/does-not-exist')).status, 404);
  const imageCard = await visitor('/brand/social-card.png');
  assert.equal(imageCard.status, 200);
  assert.match(imageCard.headers.get('content-type'), /^image\/png/);


  await t.test('email login, cross-device management, old-link claim, and logout', async () => {
    assert.equal((await visitor('/api/account/polls')).status, 401);
    const guestNav = await visitor('/api/account?view=status');
    assert.deepEqual(await guestNav.json(), { signedIn: false });
    assert.match(guestNav.headers.get('cache-control'), /no-store/);
    assert.ok((await (await visitor('/')).text()).includes('id="account-entry">登录</a>'));
    assert.equal((await visitor(textPath + '?manage=1')).status, 401);
    const email = 'owner@example.com';
    assert.equal((await owner('/api/auth/otp', 'POST', { email }, { Origin: 'http://other.test' })).status, 403);
    const readCookie = (response, name) => response.headers.getSetCookie().find(value => value.startsWith(name + '='));
    async function requestEmail(address, returnTo) {
      const browserCookie = (await fetch(origin + '/account')).headers.get('set-cookie').split(';')[0];
      const sent = await owner('/api/auth/otp', 'POST', { email: address, returnTo }, { Cookie: browserCookie });
      assert.equal(sent.status, 204);
      const pendingCookie = readCookie(sent, 'hc_email_link');
      assert.match(pendingCookie, /HttpOnly; SameSite=Lax/);
      return { browserCookie, pendingCookie: pendingCookie.split(';')[0] };
    }
    const challenge = await requestEmail(email, 'https://other.test');
    const linkCookies = { Cookie: challenge.browserCookie + '; ' + challenge.pendingCookie };
    assert.equal((await owner('/api/auth/verify', 'POST', { email, code: '000000' })).status, 403);
    assert.equal((await owner('/api/auth/verify', 'POST', { email, code: '000000' }, linkCookies)).status, 400);
    assert.equal((await owner('/api/auth/verify', 'POST', { email: 'outsider@example.com', code: '123456' }, linkCookies)).status, 403);
    assert.equal((await owner('/api/auth/callback', 'POST', { accessToken: 'test.owner.token' })).status, 403);
    assert.equal((await owner('/api/auth/callback', 'POST', { accessToken: 'invalid' }, linkCookies)).status, 400);
    assert.equal((await owner('/api/auth/callback', 'POST', { accessToken: 'test.invalid.token' }, linkCookies)).status, 400);
    assert.equal((await owner('/api/auth/callback', 'POST', { accessToken: 'test.outsider.token' }, linkCookies)).status, 403);
    const callbackPage = await owner('/auth/callback');
    assert.match(callbackPage.headers.get('x-robots-tag'), /noindex/);
    assert.match(callbackPage.headers.get('cache-control'), /no-store/);
    const linkSignIn = await owner('/api/auth/callback', 'POST', { accessToken: 'test.owner.token' }, linkCookies);
    assert.equal(linkSignIn.status, 200);
    assert.deepEqual(await linkSignIn.json(), { returnTo: '/account' });
    assert.match(readCookie(linkSignIn, 'hc_session'), /HttpOnly; SameSite=Lax/);
    assert.equal((await owner('/api/auth/callback', 'POST', { accessToken: 'test.owner.token' }, linkCookies)).status, 403);
    async function authenticate(address, useLink = false) {
      const { browserCookie, pendingCookie } = await requestEmail(address, '/new');
      const cookies = { Cookie: browserCookie + '; ' + pendingCookie };
      const signIn = useLink
        ? await owner('/api/auth/callback', 'POST', { accessToken: 'test.owner.token' }, cookies)
        : await owner('/api/auth/verify', 'POST', { email: address, code: '123456' }, cookies);
      assert.equal(signIn.status, useLink ? 200 : 204);
      if (useLink) assert.deepEqual(await signIn.json(), { returnTo: '/new' });
      const session = readCookie(signIn, 'hc_session');
      assert.match(session, /HttpOnly; SameSite=Lax/);
      assert.ok(!session.includes('test.owner.token') && !session.includes('fake-provider-refresh-token'));
      const Cookie = browserCookie + '; ' + session.split(';')[0];
      return (path, method, body, more = {}) => owner(path, method, body, { Cookie, ...more });
    }
    const firstDevice = await authenticate(email);
    assert.deepEqual(await (await firstDevice('/api/account')).json(), { enabled: true, email });
    const signedInNav = await firstDevice('/api/account?view=status');
    assert.deepEqual(await signedInNav.json(), { signedIn: true, email });
    assert.match(signedInNav.headers.get('cache-control'), /no-store/);
    assert.deepEqual(await (await firstDevice('/api/account?view=presence')).json(), { signedIn: true });
    assert.deepEqual(await (await visitor('/api/account?view=presence')).json(), { signedIn: false });
    const publicResponse = await (await firstDevice(textPath)).json();
    assert.equal(publicResponse.authorName, '小林');
    assert.ok(!JSON.stringify(publicResponse).includes(email));
    for (const path of ['/', listing.path, '/account']) {
      const html = await (await firstDevice(path)).text();
      assert.ok(!html.includes(email));
    }
    assert.equal((await firstDevice(textPath + '/claim', 'POST')).status, 403);
    assert.equal((await firstDevice(textPath + '/claim', 'POST', undefined, textManage)).status, 204);
    const created = await (await firstDevice('/api/polls', 'POST', {
      question: '我的新题',
      options: [{ label: '甲' }, { label: '乙' }]
    }, { 'Idempotency-Key': 'account-poll-creation' })).json();
    assert.equal(created.accountOwned, true);
    const createdPath = '/api/polls/' + created.id;
    const secondDevice = await authenticate(email, true);
    const mine = await (await secondDevice('/api/account/polls')).json();
    assert.deepEqual(new Set(mine.polls.map(item => item.id)), new Set([textPoll.id, created.id]));
    assert.ok(!JSON.stringify(mine).includes(textPoll.token));
    assert.ok(!JSON.stringify(mine).includes(created.token));
    const manageable = await (await secondDevice(createdPath + '?manage=1')).json();
    assert.equal(manageable.accountOwned, true);
    assert.equal((await secondDevice(createdPath + '/close', 'POST', { choice: manageable.options[0].id })).status, 204);
    assert.equal((await visitor(textPath, 'GET', undefined, textManage)).status, 200);
    const outsider = await authenticate('outsider@example.com');
    assert.deepEqual((await (await outsider('/api/account/polls')).json()).polls, []);
    assert.equal((await outsider(textPath + '?manage=1')).status, 403);
    assert.equal((await outsider(textPath + '/claim', 'POST', undefined, textManage)).status, 409);
    assert.equal((await secondDevice('/api/auth/logout', 'POST')).status, 204);
    assert.equal((await secondDevice('/api/account/polls')).status, 401);
    assert.deepEqual(await (await secondDevice('/api/account?view=status')).json(), { signedIn: false });
    assert.equal((await firstDevice('/api/account/polls')).status, 200);
  });

});
