import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const origin = new URL(process.argv[2]).origin;
async function client(userAgent) {
  const response = await fetch(origin + '/new', { headers: { 'User-Agent': userAgent } });
  assert.equal(response.status, 200, 'Creation page');
  assert.match(await response.text(), /帮我选/);
  const cookie = response.headers.getSetCookie().find(value => value.startsWith('hc='))?.split(';')[0];
  assert.ok(cookie, 'Browser cookie was issued');
  if (origin.startsWith('https:')) assert.match(response.headers.get('set-cookie'), /; Secure/i);
  return (path, { method = 'GET', body, token, idem, redirect = 'follow' } = {}) =>
    fetch(origin + path, {
      method, redirect,
      headers: {
        'User-Agent': userAgent, Cookie: cookie, Origin: origin,
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
        ...(idem ? { 'Idempotency-Key': idem } : {}),
        ...(body ? { 'Content-Type': 'application/json' } : {})
      },
      body: body ? JSON.stringify(body) : undefined
    });
}

async function json(response, expectedStatus = 200) {
  assert.equal(response.status, expectedStatus, new URL(response.url).pathname);
  return response.json();
}

const owner = await client('how-choose-smoke/1');
const voter = await client('how-choose-smoke/1 MicroMessenger/8.0');
const visitor = await client('how-choose-smoke/1');
const create = {
  method: 'POST', idem: randomUUID(),
  body: { question: '试用环境验收', authorName: '测试发起人', options: [{ label: '公园' }, { label: '书店' }] }
};
const publication = await json(await owner('/api/polls', create), 201);
const { id, token } = publication;
const poll = '/api/polls/' + id;
let removed = false;
try {
  assert.deepEqual(await json(await owner('/api/polls', create), 201), publication);
  const share = await json(await owner(poll + '/share-links', {
    method: 'POST', token, body: { channel: 'wechat' }
  }), 201);
  const entrance = await voter(share.path, { redirect: 'manual' });
  assert.ok([301, 302, 303, 307, 308].includes(entrance.status));
  const landing = new URL(entrance.headers.get('location'), origin);
  assert.equal(landing.origin, origin);
  assert.equal(landing.pathname, '/p/' + id);
  assert.equal(landing.searchParams.get('share'), share.id);
  assert.equal(landing.hash, '');
  const attributed = poll + landing.search;
  const opened = await json(await voter(attributed));
  assert.equal(opened.authorName, '测试发起人');
  assert.equal(opened.total, undefined);
  const choice = opened.options[1].id;
  const vote = { method: 'POST', body: { choice, share: share.id, reason: '适合阅读' } };
  const votes = await Promise.all([voter(poll + '/votes', vote), voter(poll + '/votes', vote)]);
  assert.deepEqual(await json(votes[0]), await json(votes[1]));
  const result = await json(await owner(poll, { token }));
  assert.equal(result.aiEnabled, false);
  assert.equal(result.total, 1);
  assert.equal(result.reasons[0].reason, '适合阅读');
  assert.equal(result.channels.find(entry => entry.channel === 'wechat' && entry.kind === 'vote')?.n, 1);
  const close = { method: 'POST', body: { choice } };
  assert.equal((await visitor(poll + '/close', close)).status, 403);
  assert.equal((await owner(poll + '/close', { ...close, token })).status, 204);
  assert.equal((await json(await voter(attributed))).final, choice);
  assert.equal((await visitor(poll + '/votes', vote)).status, 409);
  assert.equal((await owner(poll + '/share-links/' + share.id, { method: 'DELETE', token })).status, 204);
  assert.equal((await visitor(share.path, { redirect: 'manual' })).status, 404);
  assert.equal((await owner(poll, { method: 'DELETE', token })).status, 204);
  removed = true;
  assert.equal((await visitor(poll)).status, 404);
  console.log('通过：发布去重、微信入口、匿名投票、理由、渠道汇总、结题回访、撤销与删除');
} finally {
  if (!removed) await owner(poll, { method: 'DELETE', token }).catch(() => {});
}
