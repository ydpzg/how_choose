const root = document.querySelector('#app');
const uploadLimitMb = Number(document.querySelector('meta[name=upload-limit-mb]')?.content || 5);
const params = new URLSearchParams(location.search);
const fragment = new URLSearchParams(location.hash.slice(1));
const key = fragment.get('key');
const [, route, id] = location.pathname.split('/');
const emailCallback = (route === 'auth' && id === 'callback') || (!route && fragment.has('access_token'));
const callbackType = emailCallback ? fragment.get('type') : null;
let callbackToken = emailCallback ? fragment.get('access_token') : null;
const callbackError = emailCallback && (fragment.has('error') || fragment.has('error_code') ||
  params.has('error') || params.has('error_code'));
if (emailCallback) history.replaceState(null, '', '/auth/callback');
fragment.delete('access_token');
fragment.delete('refresh_token');
const manager = route === 'manage';
const pollPath = '/api/polls/' + encodeURIComponent(id || '');
const share = params.get('share');
root.classList.add(route === 'new' ? 'create-page' : route === 'p' || manager ? 'poll-page' :
  route ? 'utility-page' : 'home-page');

function node(tag, attributes = {}, ...children) {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
    else if (value !== undefined && value !== null && value !== false) element.setAttribute(name, value === true ? '' : value);
  }
  element.append(...children.flat().filter(child => child !== undefined && child !== null && child !== false));
  return element;
}
const svgNamespace = 'http://www.w3.org/2000/svg';
function icon(name) {
  const svg = document.createElementNS(svgNamespace, 'svg');
  for (const [attribute, value] of Object.entries({
    class: 'ui-icon flex-shrink-0', width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    'aria-hidden': 'true', focusable: 'false'
  })) svg.setAttribute(attribute, value);
  const use = document.createElementNS(svgNamespace, 'use');
  use.setAttribute('href', '/icons/ui.svg#' + name);
  svg.append(use);
  return svg;
}
function rankMarker(index) {
  if (index < 3) return node('span', {
    class: 'rank-number rank-medal rank-medal-' + (index + 1) + ' flex-shrink-0 d-inline-flex align-items-center justify-content-center', 'aria-label': '第 ' + (index + 1) + ' 名'
  }, node('img', { class: 'rank-crown-icon', src: '/icons/fontawesome-crown.svg', alt: '' }));
  return node('span', { class: 'rank-number flex-shrink-0', 'aria-hidden': true }, String(index + 1).padStart(2, '0'));
}

function actionLabel(label, symbol, iconAfter = false) {
  const text = node('span', { class: 'action-label' }, label);
  if (!symbol) return [text];
  return iconAfter ? [text, icon(symbol)] : [icon(symbol), text];
}

function setActionLabel(control, label, symbol) {
  control.classList.add('icon-action', 'd-inline-flex', 'align-items-center', 'justify-content-center');
  control.replaceChildren(...actionLabel(label, symbol));
}

const heading = (title, sub) => node('div', {}, node('h1', { class: 'page-title' }, title), sub && node('p', { class: 'lede mb-0' }, sub));
const panel = (extraClass, ...children) => node('section', { class: ['card product-panel', extraClass].filter(Boolean).join(' ') },
  node('div', { class: 'card-body vstack gap-3' }, children));
const section = (...children) => panel('', ...children);
const formBlock = (...children) => node('section', { class: 'card form-block' }, node('div', { class: 'card-body vstack gap-3' }, children));
let fieldId = 0;
function buttonClass(css, symbol) {
  const variants = { secondary: 'btn-outline-success', danger: 'btn-outline-danger' };
  const classes = css?.split(/\s+/).filter(Boolean) || [];
  if (!classes.includes('btn')) classes.unshift('btn');
  if (css === 'secondary' || css === 'danger') return ['btn', variants[css], symbol && 'icon-action', symbol && 'd-inline-flex', symbol && 'align-items-center', symbol && 'justify-content-center'].filter(Boolean).join(' ');
  if (!classes.some(name => name.startsWith('btn-'))) classes.push('btn-primary');
  if (symbol) classes.push('icon-action', 'd-inline-flex', 'align-items-center', 'justify-content-center');
  return classes.join(' ');
}
const button = (label, click, css, symbol, iconAfter) => node('button', {
  type: 'button', onclick: click, class: buttonClass(css, symbol)
}, symbol ? actionLabel(label, symbol, iconAfter) : label);
const link = (label, href, symbol = href === '/new' ? 'plus' : null, iconAfter) => node('a', {
  class: ['btn', 'btn-primary', 'd-inline-flex', 'align-items-center', 'justify-content-center', symbol && 'icon-action'].filter(Boolean).join(' '), href
}, symbol ? actionLabel(label, symbol, iconAfter) : label);
const status = () => node('p', { class: 'text-danger status mb-0', role: 'status' });
const field = (label, control) => {
  const controlId = control.id || 'field-' + (++fieldId);
  control.id = controlId;
  control.classList.add(control.tagName === 'SELECT' ? 'form-select' : 'form-control');
  return node('div', { class: 'field' }, node('label', { class: 'form-label', for: controlId }, label), control);
};
const row = (...children) => node('div', { class: 'd-flex flex-wrap gap-2 align-items-center' }, children);
const textInput = attributes => node('input', { type: 'text', class: 'form-control', ...attributes });

async function api(path, { method = 'GET', body, headers = {} } = {}) {
  const raw = body instanceof File;
  const response = await fetch(path, {
    method,
    signal: AbortSignal.timeout(25000),
    headers: {
      ...(manager && key ? { Authorization: 'Bearer ' + key } : {}),
      ...(body !== undefined ? { 'Content-Type': raw ? 'application/octet-stream' : 'application/json' } : {}),
      ...headers
    },
    body: body === undefined || raw ? body : JSON.stringify(body)
  });
  if (response.status === 204) return;
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error), { status: response.status });
  return data;
}

const accountEntry = document.querySelector('#account-entry');
const headerAction = document.querySelector('.header-action');
setActionLabel(accountEntry, accountEntry.textContent, 'user');
setActionLabel(headerAction, headerAction.textContent, 'plus');
let accountEntryVersion = 0;
function showAccountEntry(signedIn, email) {
  accountEntryVersion++;
  const label = signedIn ? email || '我的账号' : '登录';
  setActionLabel(accountEntry, label, 'user');
  accountEntry.classList.toggle('has-email', Boolean(signedIn && email));
  if (signedIn && email) {
    accountEntry.title = email;
    accountEntry.setAttribute('aria-label', email + '，打开我的账号');
  } else {
    accountEntry.removeAttribute('title');
    accountEntry.removeAttribute('aria-label');
  }
}
async function refreshAccountEntry() {
  const version = accountEntryVersion;
  try {
    const view = route === 'p' ? 'presence' : 'status';
    const { signedIn, email } = await api('/api/account?view=' + view);
    if (version === accountEntryVersion) showAccountEntry(signedIn, email);
  } catch { /* The account link still leads to the login page. */ }
}

async function action(control, notice, work) {
  control.disabled = true;
  notice.textContent = '';
  try { await work(); }
  catch (error) {
    notice.textContent = ['TimeoutError', 'AbortError', 'TypeError'].includes(error.name)
      ? '刚才没连上，试着再来一次。' : error.message;
  } finally { control.disabled = false; }
}

function copyField(label, path, track) {
  const input = textInput({ readonly: true, 'aria-label': label, value: new URL(path, location.origin).href });
  input.addEventListener('focus', () => input.select());
  const notice = node('span', { class: 'hint', role: 'status' });
  const copy = button('复制链接', async () => {
    try {
      await navigator.clipboard.writeText(input.value);
      notice.textContent = '链接已复制';
      if (track) void track().catch(() => {});
    } catch {
      input.focus();
      input.select();
      notice.textContent = '可以选中链接，手动复制。';
    }
  }, 'secondary', 'copy');
  return node('div', { class: 'vstack gap-2' }, node('strong', {}, label), node('div', { class: 'input-group' }, input, copy), notice);
}

const questionExamples = [
  '周末去哪儿吃饭？',
  '聚餐选火锅还是烤肉？',
  '哪张照片更适合当头像？',
  '第一次约会穿哪套衣服？',
  '给朋友送哪份生日礼物？',
  '周末去爬山还是逛展？',
  '今晚看哪部电影？',
  '旅行第一站去哪座城市？',
  '新养的小猫叫什么名字？',
  '这两款包买哪个颜色？'
];

const starterExamples = [
  { id: 'dinner', question: '周末聚餐吃什么？', options: ['火锅', '烧烤', '日料'] },
  { id: 'outing', question: '周六下午去哪儿？', options: ['逛展', '去公园散步', '看电影'] },
  { id: 'gift', question: '送朋友哪份生日礼物？', options: ['咖啡豆礼盒', '手作陶瓷杯'] }
];

function starterCarousel() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  let index = 0;
  let timer;
  const question = node('h3', { class: 'starter-question' });
  const options = node('ul', { class: 'list-inline d-flex flex-wrap gap-2 p-0 m-0' });
  const useExample = link('用这个例子', '/new', 'arrow-right', true);
  const slide = node('div', { class: 'starter-slide vstack gap-3' }, question, options, useExample);

  function render() {
    const example = starterExamples[index];
    question.textContent = example.question;
    options.replaceChildren(...example.options.map(label => node('li', { class: 'list-inline-item badge rounded-pill starter-option' }, label)));
    useExample.href = '/new?example=' + encodeURIComponent(example.id);
  }

  function schedule() {
    clearInterval(timer);
    slide.setAttribute('aria-live', paused ? 'polite' : 'off');
    if (!paused && !document.hidden) {
      timer = setInterval(() => step(1), 5000);
    }
  }

  function step(direction) {
    index = (index + direction + starterExamples.length) % starterExamples.length;
    render();
  }

  function updateToggle() {
    setActionLabel(toggle, paused ? '继续切换' : '暂停切换', paused ? 'play' : 'pause');
  }

  function manualStep(direction) {
    paused = true;
    updateToggle();
    schedule();
    step(direction);
  }

  const toggle = button('暂停切换', () => {
    paused = !paused;
    updateToggle();
    schedule();
  }, 'secondary', 'pause');
  useExample.addEventListener('focus', () => {
    paused = true;
    updateToggle();
    schedule();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) paused = true;
    updateToggle();
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('pagehide', () => clearInterval(timer));
  window.addEventListener('pageshow', schedule);
  render();
  updateToggle();
  schedule();
  return panel('starter-panel', node('h2', {}, '不知道怎么问？试试这些'), slide,
    row(button('上一个', () => manualStep(-1), 'secondary', 'arrow-left'),
      button('下一个', () => manualStep(1), 'secondary', 'arrow-right', true), toggle));
}

async function homePage() {
  const list = node('div', { 'aria-live': 'polite' }, '正在找大家公开的问题…');
  const kinds = [['popular', '热门', 'trend'], ['discussed', '理由最多', 'message'], ['latest', '最新', 'clock']];
  let selected = 'popular';
  let rankings;
  function renderRankings() {
    if (!rankings) return;
    const entries = rankings[selected];
    if (!entries.length) {
      list.replaceChildren(node('div', { class: 'ranking-empty vstack gap-3' },
        node('p', {}, '这里还没有公开的问题。'), row(link('发个问题', '/new'))));
      return;
    }
    list.replaceChildren(node('ol', { class: 'list-group list-group-flush ranking-list' }, entries.map((entry, index) => node('li', { class: 'list-group-item p-0' },
      node('a', { class: 'list-group-item list-group-item-action d-flex align-items-center gap-2', href: entry.path }, rankMarker(index),
        node('span', { class: 'rank-title flex-grow-1' }, entry.question),
        entry.closed && node('span', { class: 'badge rounded-pill pill' }, '投票已结束'),
        node('span', { class: 'badge rounded-pill rank-action d-inline-flex align-items-center gap-1' },
          icon(entry.closed ? 'chart' : 'check'), entry.closed ? '看结果' : '去投票'))))));
  }
  const filters = new Map(kinds.map(([kind, label, symbol]) => [kind, button(label, () => {
    selected = kind;
    for (const [key, control] of filters) control.setAttribute('aria-pressed', String(key === selected));
    renderRankings();
  }, 'secondary', symbol)]));
  for (const [kind, control] of filters) control.setAttribute('aria-pressed', String(kind === selected));
  root.replaceChildren(
    node('div', { class: 'home-hero rounded-4 p-4 p-lg-5' }, node('div', { class: 'row align-items-center g-4' },
      node('div', { class: 'col-12 col-md-7 home-hero-content vstack gap-3' },
        heading('拿不准？让陌生人替你选，从此不再纠结。', '发个问题，听听陌生人的选择和理由。'),
        row(link('发个问题', '/new'))),
      node('div', { class: 'col-12 col-md-5 hero-options d-none d-md-grid gap-3', 'aria-hidden': true },
        node('span', { class: 'hero-option hero-option-a d-flex align-items-center justify-content-between gap-3' }, 'A', node('small', {}, '火锅')),
        node('span', { class: 'hero-option hero-option-b d-flex align-items-center justify-content-between gap-3' }, 'B', node('small', {}, '烧烤'))))),
    node('div', { class: 'row g-4 align-items-start home-content' },
      node('div', { class: 'col-12 col-lg-7' }, section(node('h2', {}, '大家在选什么'), node('div', { class: 'd-flex flex-wrap gap-2 ranking-filters', role: 'group', 'aria-label': '切换榜单' }, [...filters.values()]), list)),
      node('div', { class: 'col-12 col-lg-5' }, starterCarousel()))
  );
  async function load() {
    try {
      rankings = await api('/api/home/rankings');
      renderRankings();
    } catch {
      const retry = button('再试一次', () => {
        retry.disabled = true;
        void load();
      }, 'secondary');
      list.replaceChildren(node('p', { class: 'hint' }, '榜单暂时没打开。'), retry);
    }
  }
  await load();
}

const pendingPublishKey = 'how-choose-pending-publish-v1';

function readPendingPublish() {
  try {
    const attempt = JSON.parse(sessionStorage.getItem(pendingPublishKey));
    const body = attempt?.body;
    if (!/^[\w-]{16,100}$/.test(attempt?.uid || '') || typeof body?.question !== 'string' ||
        typeof body.authorName !== 'string' || typeof body.publicListing !== 'boolean' ||
        !Array.isArray(body.options) || body.options.length < 2 || body.options.length > 4 ||
        !body.options.every(option => typeof option?.label === 'string' &&
          (option.uploadId === undefined || /^[\w-]{32}$/.test(option.uploadId)))) return undefined;
    return attempt;
  } catch { return undefined; }
}

function savePendingPublish(attempt) {
  try {
    if (attempt) sessionStorage.setItem(pendingPublishKey, JSON.stringify(attempt));
    else sessionStorage.removeItem(pendingPublishKey);
  } catch { /* A restricted browser still supports retry within the page. */ }
}

function createPage() {
  let attempt = readPendingPublish();
  const starter = starterExamples.find(item => item.id === params.get('example'));
  const example = questionExamples[Math.floor(Math.random() * questionExamples.length)];
  const question = node('textarea', {
    rows: 2, required: true, placeholder: example + '（按 Tab 填充）'
  });
  if (attempt || starter) {
    question.value = attempt?.body.question || starter.question;
  }
  question.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey ||
        event.repeat || event.isComposing || question.value.trim()) return;
    event.preventDefault();
    question.value = example;
  });
  const authorName = textInput({ placeholder: '比如小林', autocomplete: 'nickname', 'aria-describedby': 'author-name-hint' });
  try { authorName.value = localStorage.getItem('how-choose-author-name') || ''; }
  catch { /* Storage can be blocked by the browser. */ }
  if (attempt) authorName.value = attempt.body.authorName;
  const authorHint = node('p', { id: 'author-name-hint', class: 'hint' }, '最多 30 字，打开投票链接的人能看到。');
  const grid = node('div', { class: 'vstack gap-3' });
  const mode = node('select', { onchange: () => update() },
    node('option', { value: 'text' }, '纯文字'),
    node('option', { value: 'image' }, '图片'));
  const hint = node('p', { class: 'hint' });
  const notice = status();
  const slots = [];
  if (attempt?.body.options.some(option => option.uploadId)) mode.value = 'image';
  let busy = false;
  function update() {
    const withImages = mode.value === 'image';
    grid.className = withImages ? 'row row-cols-1 row-cols-sm-2 g-3' : 'vstack gap-3';
    hint.textContent = withImages
      ? '选 2–4 张图片，每张不超过 ' + uploadLimitMb + ' MB，支持 JPEG、PNG 和 WebP。请只用你有权分享的照片，别放私人信息。投票链接可以转发。'
      : '写 2–4 个选项，每个最多 30 字。投票链接可以转发。';
    grid.replaceChildren(...slots.map(slot => withImages ? slot.column : slot.card));
    slots.forEach((slot, index) => {
      const letter = 'ABCD'[index];
      slot.file.setAttribute('aria-label', '选项 ' + letter + ' 图片');
      slot.label.placeholder = '选项 ' + letter;
      slot.label.setAttribute('aria-label', withImages ? '给选项 ' + letter + ' 起个名字' : '选项 ' + letter);
      slot.label.required = !withImages;
      slot.file.hidden = !withImages;
      slot.preview.hidden = !withImages || !slot.selected;
      slot.placeholder.hidden = !withImages || Boolean(slot.selected);
      slot.placeholder.textContent = slot.uploadId ? '图片已上传' : letter;
      slot.placeholder.classList.toggle('placeholder-uploaded', Boolean(slot.uploadId));
      slot.remove.disabled = slots.length <= 2;
    });
    add.hidden = slots.length === 4;
  }
  const add = button('加一个选项', () => addSlot(), 'secondary', 'plus');
  function addSlot() {
    const slot = {};
    slot.placeholder = node('div', { class: 'placeholder d-grid align-items-center justify-content-center', 'aria-hidden': true });
    slot.preview = node('img', { alt: '选中的图片', hidden: true });
    slot.preview.style.display = 'none';
    slot.file = node('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', onchange: () => {
      if (slot.url) URL.revokeObjectURL(slot.url);
      slot.uploadId = undefined;
      slot.selected = slot.file.files[0];
      if (slot.selected) {
        slot.url = URL.createObjectURL(slot.selected);
        slot.preview.src = slot.url;
      }
      slot.preview.hidden = !slot.selected;
      slot.preview.style.display = slot.selected ? 'block' : 'none';
      slot.placeholder.style.display = slot.selected ? 'none' : '';
    } });
    slot.file.classList.add('form-control');
    slot.label = textInput({});
    slot.remove = button('删掉这个选项', () => {
      if (slot.url) URL.revokeObjectURL(slot.url);
      slots.splice(slots.indexOf(slot), 1);
      update();
    }, 'secondary');
    slot.card = node('div', { class: 'card option-card h-100' }, slot.placeholder, slot.preview,
      node('div', { class: 'card-body vstack gap-3' }, slot.file, slot.label, slot.remove));
    slot.column = node('div', { class: 'col' }, slot.card);
    slots.push(slot);
    update();
  }
  const initialOptions = attempt?.body.options || (starter?.options || ['', '']).map(label => ({ label }));
  for (const option of initialOptions) {
    addSlot();
    const slot = slots.at(-1);
    slot.label.value = option.label;
    slot.uploadId = option.uploadId;
  }
  update();
  const publicListing = node('input', { type: 'checkbox', 'aria-describedby': 'public-listing-hint' });
  publicListing.classList.add('form-check-input');
  publicListing.checked = attempt ? Boolean(attempt.body.publicListing) : true;
  const publicHint = node('p', { id: 'public-listing-hint', class: 'hint' },
    '默认勾选后，这道题会进入首页公开榜单，也可能被搜索引擎收录。任何人都可能看到题目、选项和你填写的昵称。取消勾选后，不会出现在首页或搜索结果中；拿到投票链接的人仍可打开。');
  const publish = node('button', { type: 'submit', class: 'btn btn-primary icon-action' }, '发布问题');
  const fields = node('fieldset', { class: 'vstack gap-3 border-0 p-0 m-0', 'aria-label': '题目内容' },
    formBlock(field('你想让大家帮你选什么？', question)),
    formBlock(
      node('h2', {}, '选项'), field('用什么做选项？', mode), hint, grid, row(add)),
    formBlock(
      field('你的昵称（选填）', authorName), authorHint,
      node('div', { class: 'form-check' },
        node('label', { class: 'form-check-label d-flex align-items-center gap-2' }, publicListing, node('span', { class: 'icon-text d-inline-flex align-items-center gap-2' }, icon('globe'), '在首页展示'))),
      publicHint));
  const recovery = node('p', { class: 'hint', role: 'status', hidden: true });
  function showRecovery() {
    fields.disabled = Boolean(attempt);
    recovery.hidden = !attempt;
    if (attempt) recovery.textContent = '刚才没能确认「' + attempt.body.question + '」有没有发出去。请重试，确认后就能拿到链接。';
    setActionLabel(publish, attempt ? '重试这道题' : '发布问题', 'check');
  }
  showRecovery();
  const form = node('form', { class: 'vstack gap-3 create-form', onsubmit: async event => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    await action(publish, notice, async () => {
      fields.disabled = true;
      try {
        if (!attempt) {
          const draft = question.value.trim();
          if (!draft || [...draft].length > 80) throw new Error(draft ? '问题最多 80 字，试着写短一点。' : '先写一句你想问的问题。');
          const name = authorName.value.trim();
          if ([...name].length > 30) throw new Error('昵称最多 30 字，可以写短一点或留空。');
          const withImages = mode.value === 'image';
          for (const [index, slot] of slots.entries()) {
            const label = '选项 ' + 'ABCD'[index];
            if (withImages && (!slot.selected || slot.selected.size > uploadLimitMb * 1024 * 1024)) throw new Error(slot.selected ? label + ' 的图片超过 ' + uploadLimitMb + ' MB，换张小一点的试试。' : '给' + label + '选一张图片。');
            if (!withImages && !slot.label.value.trim()) throw new Error('给' + label + '填点内容。');
            if ([...slot.label.value.trim()].length > 30) throw new Error(label + '最多 30 字。');
          }
          for (const slot of withImages ? slots : []) {
            if (!slot.uploadId) slot.uploadId = (await api('/api/uploads', { method: 'POST', body: slot.selected })).id;
          }
          attempt = {
            uid: crypto.randomUUID(),
            body: { question: draft, authorName: name, publicListing: publicListing.checked, source: params.get('from'), options: slots.map(slot => ({ uploadId: withImages ? slot.uploadId : undefined, label: slot.label.value })) }
          };
          savePendingPublish(attempt);
        }
        const result = await api('/api/polls', { method: 'POST', body: attempt.body, headers: { 'Idempotency-Key': attempt.uid } });
        try {
          if (attempt.body.authorName) localStorage.setItem('how-choose-author-name', attempt.body.authorName);
          else localStorage.removeItem('how-choose-author-name');
        } catch { /* Publishing also works when storage is blocked. */ }
        for (const slot of slots) if (slot.url) URL.revokeObjectURL(slot.url);
        const management = '/manage/' + result.id + '#key=' + result.token;
        const labels = attempt.body.options.map((slot, index) => slot.label.trim() || 'ABCD'[index]);
        const audienceHint = attempt.body.publicListing ? '这道题也会展示在首页，让更多人看见并投票。' : '';
        const accountHint = result.accountOwned ? '已保存到你的账号。' : '';
        root.replaceChildren(heading('发好了', '分享投票链接，让更多人参与。' + audienceHint + accountHint + '管理链接留给自己，用来查看结果、公布选择或删除题目。'),
          section(node('h2', {}, attempt.body.question), node('ul', {}, labels.map(label => node('li', {}, label))),
            copyField('投票链接', '/p/' + result.id), copyField('管理链接', management), row(link('去管理这道题', management))));
        savePendingPublish();
        attempt = undefined;
      } catch (error) {
        if (attempt && (error.status === 400 || error.status === 404)) {
          attempt = undefined;
          savePendingPublish();
          for (const slot of slots) slot.uploadId = undefined;
          update();
        }
        throw error;
      } finally {
        showRecovery();
      }
    });
    busy = false;
  } }, fields, recovery,
    node('div', { class: 'd-grid gap-2' }, publish, notice));
  root.replaceChildren(heading('发个问题', '写下你纠结的事，邀请大家帮你选。发布后可以分享链接，也可以展示在首页，听听更多人的想法。'),
    node('p', { class: 'hint' }, '发题无需登录。想跨设备管理题目？', node('a', { href: '/account' }, '先登录')),
    form);
}

function reportControl() {
  const reason = node('textarea', { required: true, maxlength: 200, rows: 3 });
  const notice = status();
  const submit = node('button', { type: 'submit', class: 'btn btn-primary' }, '发送举报');
  const form = node('form', { class: 'vstack gap-3', onsubmit: event => {
    event.preventDefault();
    void action(submit, notice, async () => {
      const receipt = await api(pollPath + '/reports', { method: 'POST', body: { reason: reason.value } });
      form.replaceChildren(node('p', { role: 'status' }, '收到你的举报了。编号 ' + receipt.id + '。'));
    });
  } }, node('h2', {}, '举报这道题'), field('发生了什么？', reason), submit, notice);
  const dialog = node('dialog', {}, form, button('关闭', () => dialog.close(), 'secondary'));
  return row(button('举报这道题', () => dialog.showModal(), 'secondary', 'flag'), dialog);
}

const channels = { wechat: '微信', generic: '普通分享', unknown: '来源不明' };
function sharePanel(data, notice, refresh) {
  const generate = button('生成微信分享链接', () => action(generate, notice, async () => {
    await api(pollPath + '/share-links', { method: 'POST', body: { channel: 'wechat' } });
    await refresh();
  }), null, 'link');
  const nodes = [node('h2', {}, '分享投票链接'), row(generate), copyField('投票链接', '/p/' + id)];
  for (const share of data.shares.filter(item => !item.revoked)) {
    const revoke = button('停用这个链接', () => {
      if (confirm('停用后，收到这个链接的人就打不开了。')) void action(revoke, notice, async () => {
        await api(pollPath + '/share-links/' + share.id, { method: 'DELETE' });
        await refresh();
      });
    }, 'secondary');
    nodes.push(copyField(channels[share.channel] + '分享链接', '/s/' + share.id,
      () => api(pollPath + '/share-links/' + share.id + '/copy', { method: 'POST' })), row(revoke));
  }
  for (const [channel, label] of Object.entries(channels)) {
    const metrics = data.channels.filter(metric => metric.channel === channel);
    if (!metrics.length) continue;
    const count = kind => metrics.filter(metric => metric.kind === kind).reduce((sum, metric) => sum + metric.n, 0);
    const choices = data.options.map(option => option.label + ' ' + (metrics.find(metric => metric.choice === option.id)?.n || 0) + ' 票');
    nodes.push(node('p', {}, label + ' · ' + count('open') + ' 个浏览器打开 · ' + count('vote') + ' 票 · 结束后 ' + count('closed-result') + ' 个浏览器回来查看',
      node('br'), choices.join(' / ')));
  }
  return section(...nodes);
}

function analysisPanel(data, kind) {
  const judgment = kind === 'judgment';
  const hasImages = judgment && data.options.some(option => option.hasImage);
  const context = node('textarea', { rows: 2, maxlength: 500, placeholder: '例如：预算 200 元，适合通勤' });
  const images = node('input', { type: 'checkbox', class: 'form-check-input' });
  const consent = node('input', { type: 'checkbox', class: 'form-check-input', required: true });
  const notice = status();
  const result = node('div', { class: 'vstack gap-3', 'aria-live': 'polite' });
  const label = number => data.options[number - 1]?.label;
  const lines = items => node('ul', {}, items.map(item => node('li', {}, item)));
  function show(output) {
    result.replaceChildren(node('p', { class: 'hint' }, '生成于 ' + new Date(output.timestamp).toLocaleString('zh-CN') +
      (output.stale ? ' · 投票或理由已更新，可重新生成' : '')));
    if (judgment) {
      result.append(node('h3', {}, output.recommendation === null ? '暂时无法推荐' : '建议选择 ' + label(output.recommendation)),
        node('p', {}, output.rationale));
      if (output.tradeoffs.length) result.append(node('h3', {}, '选项取舍'), lines(output.tradeoffs.map(item => label(item.option) + ' · ' + item.text)));
      if (output.missing.length) result.append(node('h3', {}, '待确认'), lines(output.missing));
    } else {
      const sample = '共 ' + output.total + ' 票，' + output.reasonCount + ' 条理由';
      result.append(node('p', {}, sample + (output.analyzedCount < output.reasonCount ? '，本次分析其中 ' + output.analyzedCount + ' 条' : '')));
      if (!output.reasonCount) result.append(node('p', {}, '暂无文字理由。'), lines(output.counts.map((count, index) => label(index + 1) + ' · ' + count + ' 票')));
      for (const [name, items] of [['共同关注点', output.themes], ['主要分歧', output.disagreements]]) {
        if (items.length) result.append(node('h3', {}, name), node('ul', {}, items.map(item => node('li', {},
          node('p', {}, item.text),
          node('details', {}, node('summary', {}, '查看对应理由'), lines(item.references.map(number => output.references[number - 1])))))));
      }
    }
  }
  const cached = data.ai?.find(item => item.kind === kind);
  if (cached) show(cached);
  const submit = node('button', { type: 'submit', class: 'btn btn-primary' }, judgment ? '生成建议' : '生成或刷新摘要');
  const form = node('form', { class: 'vstack gap-3', onsubmit: event => {
    event.preventDefault();
    void action(submit, notice, async () => {
      const output = await api(pollPath + '/ai/' + kind, {
        method: 'POST', body: { consent: consent.checked, ...(judgment ? { context: context.value, includeImages: hasImages && images.checked } : {}) }
      });
      show(output);
    });
  } },
  judgment && field('补充条件（选填）', context),
  hasImages && node('label', { class: 'form-check d-flex align-items-center gap-2' }, images, '同时提交候选图片'),
  node('label', { class: 'form-check d-flex align-items-center gap-2' }, consent, judgment
    ? '同意把题目、选项、补充条件和勾选的图片提交给模型服务'
    : '同意把题目、选项、票数和理由文本提交给模型服务'),
  row(submit), notice);
  return section(node('h2', {}, judgment ? 'AI 建议' : 'AI 反馈摘要'), form, result);
}

function leadingOption(data) {
  const mostVotes = Math.max(0, ...data.options.map(option => option.count));
  const leaders = data.options.filter(option => option.count === mostVotes && mostVotes > 0);
  const final = data.options.find(option => option.id === data.final);
  const displayed = final ? [final] : leaders;
  const title = final ? '你最后选了' : leaders.length > 1 ? '票数并列第一' : '票数最高';
  const summary = displayed.length
    ? displayed.map(option => option.label).join('、')
    : '还没有投票';
  const tally = final ? final.count + ' 票' : leaders.length
    ? (leaders.length > 1 ? '各 ' : '') + mostVotes + ' 票 · ' + leaders[0].percent + '%'
    : '';
  return panel('lead-option',
    node('h2', { id: 'lead-option-title' }, title),
    node('p', { class: 'lead-option-name' }, summary),
    tally && node('p', { class: 'hint' }, tally));
}

async function renderPoll() {
  const query = new URLSearchParams();
  if (share) query.set('share', share);
  if (manager) query.set('manage', '1');
  const data = await api(pollPath + (query.size ? '?' + query : ''));
  const notice = status();
  const imageOptions = data.options.some(option => option.hasImage);
  const options = node('div', { class: imageOptions ? 'row row-cols-1 row-cols-sm-2 g-3 poll-options' : 'vstack gap-2 poll-options' }, data.options.map(option => {
    const selectable = data.total === undefined || (manager && !data.closed);
    const isFinal = option.id === data.final;
    const choice = node('input', { type: 'radio', class: 'form-check-input', name: 'choice', value: option.id, required: true });
    const card = node(selectable ? 'label' : 'div', { class: 'card poll-option h-100' },
      option.hasImage && node('img', { class: 'card-img-top', src: pollPath + '/images/' + option.id, alt: '选项 ' + option.label }),
      node('div', { class: 'card-body vstack gap-2' }, node('span', { class: 'choice d-flex align-items-center flex-wrap gap-2' }, selectable && choice, option.label,
        isFinal && node('span', { class: 'badge rounded-pill pill' }, manager ? '你最后选了' : '发题人选了这个')),
      data.total !== undefined && node('div', { class: 'vote-distribution vstack gap-1 mt-2' }, node('p', {}, option.count + ' 票 · ' + option.percent + '%'),
        node('progress', { max: 100, value: option.percent, 'aria-label': option.label + ' 得票比例' }))));
    return imageOptions ? node('div', { class: 'col' }, card) : card;
  }));
  const reason = node('textarea', { rows: 2 });
  const canVote = data.total === undefined;
  const canClose = manager && !data.closed;
  const submit = node('button', { type: 'submit', class: 'btn btn-primary icon-action d-inline-flex align-items-center justify-content-center' },
    actionLabel(canClose ? '公布我的选择' : '投这一票', 'check'));
  async function animateVote() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
    const selected = form.querySelector('input[name="choice"]:checked')?.closest('.poll-option');
    const question = root.querySelector('.poll-heading h1');
    if (!selected || !question) return;
    const origin = selected.getBoundingClientRect();
    const destination = question.getBoundingClientRect();
    const startX = origin.left + origin.width / 2 - 9;
    const startY = origin.top + origin.height / 2 - 9;
    const endX = destination.left + destination.width / 2 - 9;
    const endY = destination.top + destination.height / 2 - 9;
    const layer = node('span', { class: 'vote-ball-layer', 'aria-hidden': true });
    document.body.append(layer);
    const ball = node('span', { class: 'vote-ball' });
    ball.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;
    layer.append(ball);
    const animation = ball.animate([
      { transform: `translate3d(${startX}px, ${startY}px, 0) scale(.65)` },
      { transform: `translate3d(${startX + (endX - startX) * .46}px, ${startY + (endY - startY) * .46 - 28}px, 0) scale(1.12)`, offset: .48 },
      { transform: `translate3d(${endX}px, ${endY - 5}px, 0) scale(.86)`, offset: .82 },
      { transform: `translate3d(${endX}px, ${endY}px, 0) scale(.35)`, opacity: 0 }
    ], { duration: 620, easing: 'cubic-bezier(.22,.75,.3,1)' });
    try { await animation.finished; } catch { /* The vote remains available if the animation is interrupted. */ }
    ball.remove();
  }
  const form = node('form', { class: 'card product-panel poll-form', onsubmit: event => {
    event.preventDefault();
    const choice = new FormData(form).get('choice');
    if (!choice) return;
    if (canClose && !confirm('公布后，这道题就不能再投票了。打开投票链接的人都能看到你的选择。')) return;
    void action(submit, notice, async () => {
      if (canVote) await animateVote();
      await api(pollPath + (canClose ? '/close' : '/votes'), {
        method: 'POST', body: { choice, ...(canVote ? { share, reason: reason.value } : {}) }
      });
      await renderPoll();
    });
  } }, node('div', { class: 'card-body vstack gap-3' },
  data.total !== undefined && node('h2', {}, data.total ? '共 ' + data.total + ' 票' : '还没有投票'),
  options,
  canVote && field('为什么选这个？（选填）', reason),
  canVote && node('p', { class: 'hint mb-0' }, data.aiEnabled ? '理由将在结果页公开，可能用于该题的 AI 反馈摘要。请避免填写私人资料。' : '最多 120 字。理由会显示在结果里，请别留下联系方式等个人信息。'),
  (canVote || canClose) && node('div', { class: 'd-grid d-sm-flex gap-2' }, submit),
  notice));
  const parts = [node('div', { class: 'poll-heading vstack gap-2' },
    node('span', { class: 'badge rounded-pill pill poll-state align-self-start' }, data.closed ? '投票已结束' : '可以投票'),
    heading(data.question, data.closed ? '结束于 ' + new Date(data.closed).toLocaleString('zh-CN') : canVote ? '你会选哪个？' : null),
    data.authorName && node('p', { class: 'author-line d-flex align-items-center gap-2 mb-0' },
      node('span', { class: 'author-label' }, '发起人'),
      node('span', { class: 'badge rounded-pill pill author-name' }, data.authorName))),
    ...(manager ? [leadingOption(data)] : []), form];
  if (data.reasons?.length) {
    parts.push(section(node('h2', {}, '大家的理由'), node('ul', { class: 'list-group list-group-flush reasons' }, data.reasons.map(item => {
      const remove = button('删除这条理由', () => action(remove, notice, async () => {
        await api(pollPath + '/votes/' + item.id + '/reason', { method: 'DELETE' });
        await renderPoll();
      }), 'btn btn-sm btn-outline-secondary', 'trash');
      const label = data.options.find(option => option.id === item.choice)?.label;
      const react = (value, name, count, symbol) => {
        const control = button(name + ' ' + count, () => action(control, notice, async () => {
          await api(pollPath + '/votes/' + item.id + '/reaction', { method: 'POST', body: { value: item.myReaction === value ? 0 : value } });
          await renderPoll();
        }), 'btn btn-sm btn-outline-success', symbol);
        control.setAttribute('aria-pressed', String(item.myReaction === value));
        control.setAttribute('aria-label', name + '这条理由，' + count + ' 人');
        return control;
      };
      return node('li', { class: 'list-group-item reason-item' },
        node('div', { class: 'row g-3 align-items-start' },
          node('div', { class: 'col-12 col-sm-8 reason-content' },
            node('div', { class: 'd-flex align-items-center gap-2 flex-wrap' }, node('strong', {}, label), item.authorName && node('span', { class: 'badge rounded-pill text-bg-light reason-author' }, item.authorName)),
            node('p', { class: 'mt-1' }, item.reason)),
          node('div', { class: 'col-12 col-sm-4 d-flex justify-content-end align-items-start flex-wrap gap-2 reason-actions' },
            react(1, '赞同', item.likes, 'thumbs-up'), react(-1, '不赞同', item.dislikes, 'thumbs-down'), item.removable && remove)));
    }))));
  }
  let relatedPolls;
  if (data.total !== undefined) {
    relatedPolls = node('section', { class: 'card product-panel related-polls', hidden: true });
    parts.push(relatedPolls);
  }
  if (manager) {
    const remove = button('删除这道题', () => {
      if (confirm('要删除这道题吗？删除后，投票链接和图片会立即失效。')) void action(remove, notice, async () => {
        await api(pollPath, { method: 'DELETE' });
        root.replaceChildren(heading('这道题已删除'), section(link('发个问题', '/new')));
      });
    }, 'danger', 'trash');
    if (data.claimable) {
      const accountNotice = status();
      let control;
      if (data.canClaim) {
        control = button('加进我的题目', () => action(control, accountNotice, async () => {
          await api(pollPath + '/claim', { method: 'POST' });
          await renderPoll();
        }), 'secondary', 'save');
      } else {
        const dialog = node('dialog', {}, node('h2', {}, '邮箱登录'), emailLogin(async () => {
          dialog.close();
          await renderPoll();
        }), button('关闭', () => dialog.close(), 'secondary'));
        control = row(button('登录后绑定', () => dialog.showModal(), 'secondary', 'user'), dialog);
      }
      parts.push(section(node('h2', {}, '跨设备管理'),
        node('p', {}, '把这道题加进账号，换个设备也能管理。原管理链接仍然有效。'), row(control), accountNotice));
    } else if (data.accountOwned) {
      parts.push(section(node('p', {}, '这道题已保存到你的账号。'), row(link('我的题目', '/account', 'user'))));
    }
    if (data.publicListing) {
      const listingNotice = status();
      const withdraw = button('从首页撤下', () => action(withdraw, listingNotice, async () => {
        await api(pollPath + '/public-listing', { method: 'DELETE' });
        await renderPoll();
      }), 'secondary');
      parts.push(section(node('h2', {}, '首页展示'), node('p', { class: 'hint' }, '撤下后，首页就看不到这道题了。已经发出去的投票链接还能打开。'), row(withdraw), listingNotice));
    }
    if (data.aiEnabled) parts.push(analysisPanel(data, 'judgment'), analysisPanel(data, 'feedback'));
    parts.push(sharePanel(data, notice, renderPoll), section(row(remove)));
  } else {
    parts.push(section(row(data.total !== undefined && link('我也想发个问题', '/new?from=' + encodeURIComponent(id)), reportControl())));
  }
  root.replaceChildren(...parts);
  if (relatedPolls) {
    void api('/api/home/rankings').then(rankings => {
      const currentPath = '/p/' + encodeURIComponent(id);
      const withoutCurrent = entries => entries.filter(entry => entry.path !== currentPath);
      const lists = {
        popular: withoutCurrent(rankings.popular || []).slice(0, 3),
        latest: withoutCurrent(rankings.latest || []).slice(0, 3),
        discussed: withoutCurrent(rankings.discussed || []).slice(0, 3)
      };
      const kinds = [['popular', '热门', 'trend'], ['latest', '最新', 'clock'], ['discussed', '理由最多', 'message']];
      if (!Object.values(lists).some(entries => entries.length)) return;
      let selected = kinds.find(([kind]) => lists[kind].length)?.[0];
      const results = node('div', { 'aria-live': 'polite' });
      function renderRelated() {
        const entries = lists[selected];
        results.replaceChildren(entries.length
          ? node('ol', { class: 'list-group list-group-flush ranking-list related-ranking-list' }, entries.map((entry, index) => node('li', { class: 'list-group-item p-0' },
            node('a', { class: 'list-group-item list-group-item-action d-flex align-items-center gap-2', href: entry.path },
              rankMarker(index),
              node('span', { class: 'rank-title flex-grow-1' }, entry.question),
              entry.closed && node('span', { class: 'pill' }, '投票已结束'),
              node('span', { class: 'rank-action' },
                icon(entry.closed ? 'chart' : 'check'), entry.closed ? '看结果' : '去投票')))))
          : node('p', { class: 'ranking-empty' }, '这个榜单暂时没有其他题目，换个榜单看看。'));
        for (const [kind, control] of filters) control.setAttribute('aria-pressed', String(kind === selected));
      }
      const filters = new Map(kinds.map(([kind, label, symbol]) => [kind, button(label, () => {
        selected = kind;
        renderRelated();
      }, 'secondary', symbol)]));
      relatedPolls.replaceChildren(node('div', { class: 'card-body vstack gap-3' },
        node('div', {}, node('h2', {}, '大家还在选什么'), node('p', { class: 'hint' }, '再看看其他人正在纠结什么。')),
        node('div', { class: 'd-flex flex-wrap gap-2 ranking-filters', role: 'group', 'aria-label': '切换榜单' }, [...filters.values()]), results,
        row(link('去首页看完整榜单', '/', 'arrow-right', true))));
      renderRelated();
      relatedPolls.hidden = false;
    }).catch(() => { /* Keep the current poll usable when discovery is unavailable. */ });
  }
}

function emailLogin(onSignedIn) {
  const email = node('input', { type: 'email', autocomplete: 'email', required: true });
  const code = textInput({ inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: 10, pattern: '[0-9]{6,10}', required: true });
  const notice = status();
  const delivery = node('p', { class: 'hint', role: 'status' });
  const codeField = field('邮件验证码', code);
  const login = node('button', { class: 'btn btn-primary', type: 'submit' }, '登录');
  const send = button('发送登录邮件', () => {
    if (!email.reportValidity()) return;
    void action(send, notice, async () => {
      email.readOnly = true;
      changeEmail.disabled = true;
      try {
        await api('/api/auth/otp', { method: 'POST', body: { email: email.value } });
        codeField.hidden = false;
        code.disabled = false;
        login.hidden = false;
        changeEmail.hidden = false;
        setActionLabel(send, '重新发送登录邮件', 'mail');
        delivery.textContent = '请查收登录邮件。如果收到验证码，在这里输入。如果收到登录链接，请用当前浏览器打开。';
        code.focus();
      } finally {
        email.readOnly = !code.disabled;
        changeEmail.disabled = false;
      }
    });
  }, 'secondary', 'mail');
  const changeEmail = button('换个邮箱', () => {
    email.readOnly = false;
    code.value = '';
    code.disabled = true;
    codeField.hidden = true;
    login.hidden = true;
    changeEmail.hidden = true;
    setActionLabel(send, '发送登录邮件', 'mail');
    delivery.textContent = '';
    notice.textContent = '';
    email.focus();
  }, 'secondary');
  codeField.hidden = true;
  code.disabled = true;
  login.hidden = true;
  changeEmail.hidden = true;
  return node('form', { class: 'vstack gap-3', onsubmit: event => {
    event.preventDefault();
    if (code.disabled) { send.click(); return; }
    void action(login, notice, async () => {
      await api('/api/auth/verify', { method: 'POST', body: { email: email.value, code: code.value } });
      if (route !== 'account') await refreshAccountEntry();
      await onSignedIn();
    });
  } }, field('邮箱', email), row(send, changeEmail), delivery, codeField, login, notice);
}

async function completeEmailLink() {
  root.replaceChildren(heading('邮箱登录', '正在确认你的登录链接。'));
  const accessToken = callbackToken;
  callbackToken = null;
  const acceptedType = !callbackType || ['magiclink', 'signup', 'email'].includes(callbackType);
  if (callbackError || !accessToken || !acceptedType) {
    root.replaceChildren(heading('这个登录链接无效或已过期。'), section(link('重新发送登录邮件', '/account')));
    return;
  }
  try {
    const result = await api('/api/auth/callback', { method: 'POST', body: { accessToken } });
    location.replace(result.returnTo === '/new' ? '/new' : '/account');
  } catch (error) {
    const message = error.status && error.status < 500 ? error.message : '暂时无法确认登录，请重新发送登录邮件。';
    root.replaceChildren(heading(message), section(link('重新发送登录邮件', '/account')));
  }
}

async function accountPage({ questionsPage = 1, participatedPage = 1 } = {}) {
  const account = await api('/api/account');
  showAccountEntry(Boolean(account.email), account.email);
  const pageHeading = heading(account.email ? '我的账号' : '登录', '登录后，换个设备也能管理保存到账号里的题目。');
  if (!account.enabled) {
    root.replaceChildren(pageHeading, section(node('p', {}, '邮箱登录暂未开放。'), row(link('发个问题', '/new'))));
    return;
  }
  if (!account.email) {
    root.replaceChildren(pageHeading, section(node('h2', {}, '邮箱登录'), emailLogin(accountPage)));
    return;
  }
  const history = await api('/api/account/polls?questionsPage=' + questionsPage + '&participatedPage=' + participatedPage);
  const { polls, participated, questionsHasNext, participatedHasNext } = history;
  const notice = status();
  const logout = button('退出登录', () => action(logout, notice, async () => {
    await api('/api/auth/logout', { method: 'POST' });
    showAccountEntry(false);
    await accountPage();
  }), 'secondary', 'logout');
  const dateLabel = timestamp => new Date(timestamp).toLocaleString('zh-CN', {
    month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });
  function pagination(currentPage, hasNext, changePage) {
    if (currentPage === 1 && !hasNext) return null;
    const controls = [];
    if (currentPage > 1) {
      let previous;
      previous = button('上一页', () => void action(previous, notice, () => changePage(currentPage - 1)), 'secondary', 'arrow-left');
      controls.push(previous);
    }
    controls.push(node('span', { class: 'hint' }, '第 ' + currentPage + ' 页'));
    if (hasNext) {
      let next;
      next = button('下一页', () => void action(next, notice, () => changePage(currentPage + 1)), 'secondary', 'arrow-right', true);
      controls.push(next);
    }
    return row(controls);
  }
  const participatedItems = node('ul', { class: 'list-group list-group-flush account-polls' }, participated.map(item => node('li', { class: 'list-group-item d-flex justify-content-between align-items-center gap-2' },
    node('div', { class: 'account-poll-info flex-grow-1' },
      node('a', { href: '/p/' + encodeURIComponent(item.id) }, item.question),
      node('span', { class: 'small text-secondary d-block' }, dateLabel(item.created) + ' · ' + (item.chosen ? '你选了：' + item.chosen : '你的选择已记录'))),
    node('span', { class: 'badge rounded-pill text-bg-light flex-shrink-0' }, item.closed ? '投票已结束' : '进行中'))));
  const questionItems = node('ul', { class: 'list-group list-group-flush account-polls' }, polls.map(item => {
    const accountOwned = Boolean(item.account_owned);
    return node('li', { class: 'list-group-item d-flex justify-content-between align-items-center gap-2' },
      node('div', { class: 'account-poll-info flex-grow-1' },
        node('a', { href: accountOwned ? '/manage/' + encodeURIComponent(item.id) : '/p/' + encodeURIComponent(item.id) }, item.question),
        node('span', { class: 'small text-secondary d-block' }, dateLabel(item.created))),
      node('span', { class: 'badge rounded-pill text-bg-light flex-shrink-0' }, item.closed ? '投票已结束' : '可以投票'));
  }));
  root.replaceChildren(pageHeading, section(row(node('p', { class: 'account-email' }, node('strong', {}, '登录邮箱'), ' · ' + account.email), logout), notice),
    section(node('h2', {}, '我参与过的投票'),
      participated.length ? participatedItems : node('p', {}, '你参与过的投票会显示在这里。'),
      pagination(history.participatedPage, participatedHasNext, page => accountPage({ questionsPage: history.questionsPage, participatedPage: page })),
      row(link('去看看大家在选什么', '/', 'arrow-right', true))),
    section(node('h2', {}, '我的问题足迹'),
      node('p', { class: 'hint' }, '账号里的题目可直接管理。当前浏览器发起但尚未加入账号的旧题，请用原管理链接管理或认领。'),
      polls.length ? questionItems : node('p', {}, '你发起的问题会显示在这里。登录后发布的问题，以及当前浏览器里发起的问题都会收录。'),
      pagination(history.questionsPage, questionsHasNext, page => accountPage({ questionsPage: page, participatedPage: history.participatedPage })),
      row(link('发个问题', '/new'))));
}

function operations() {
  const token = node('input', { type: 'password', autocomplete: 'off' });
  const notice = status();
  const list = node('div', { class: 'vstack gap-3' });
  const credentials = () => ({ Authorization: 'Bearer ' + token.value });
  async function load() {
    const reports = await api('/api/ops/reports', { headers: credentials() });
    list.replaceChildren(...reports.map(report => {
      const remove = button('下架这道题', () => {
        if (confirm('要下架这道题吗？下架后，别人将无法再打开它。')) void action(remove, notice, async () => {
          await api('/api/ops/polls/' + report.poll + '/takedown', { method: 'POST', headers: credentials() });
          await load();
        });
      }, 'danger');
      return section(node('p', {}, report.reason), node('p', { class: 'hint' }, report.poll),
        row(node('a', { href: '/p/' + report.poll }, '查看题目'), report.handled ? '已处理' : remove));
    }));
    if (!reports.length) list.textContent = '还没有举报';
  }
  const submit = button('查看举报', () => action(submit, notice, load));
  root.replaceChildren(heading('处理举报'), section(field('运营凭证', token), submit, notice), list);
}

if (route !== 'account' && !emailCallback) void refreshAccountEntry();
window.addEventListener('pageshow', event => {
  if (!event.persisted || emailCallback) return;
  if (route === 'account') {
    root.replaceChildren(heading('我的账号', '正在查看登录状态。'));
    void accountPage().catch(() => root.replaceChildren(heading('暂时无法打开账号页。'), section(link('再试一次', '/account'))));
  } else {
    void refreshAccountEntry();
  }
});

try {
  if (emailCallback) await completeEmailLink();
  else if (route === 'new') createPage();
  else if (route === 'p' || manager) await renderPoll();
  else if (route === 'account') await accountPage();
  else if (route === 'ops') operations();
  else if (route === 'privacy') root.replaceChildren(heading('隐私说明'), section(
    node('p', {}, '我们会记录题目、选项、上传的图片、你填写的昵称、投票和理由，以及分享链接的打开和回访。匿名浏览器标识用于限制每个浏览器投一票。这些信息也用于展示结果和统计分享情况。'),
    node('p', {}, '邮箱用于验证码登录和管理账号里的题目。邮箱不会显示在投票页，登录会话最长保留 7 天。'),
    node('p', {}, '题目保留 30 天。删除或到期后链接立即失效，题目数据和图片会在 7 天内清理。你可以在结果页删除自己写的理由。发题人可以用管理链接删除整道题。'),
    node('p', {}, '发题时可以选择把问题放到首页，让首页访客也能打开。需要撤下时，用管理链接操作。'),
    node('p', {}, '如果发现隐私或内容问题，可以在题目页选择「举报这道题」。')));
  else if (route === 's') throw new Error('这个分享链接已经失效了。');
  else await homePage();
} catch (error) {
  const message = error.status === 404 && (route === 'p' || manager) ? '这道题暂时打不开。' :
    error.status && error.status < 500 || !error.status && error.name === 'Error'
      ? error.message : '刚才没能打开页面，请再试一次。';
  root.replaceChildren(heading(message), section(link(error.status === 401 && manager ? '登录' : '发个问题',
    error.status === 401 && manager ? '/account' : '/new')));
} finally {
  root.setAttribute('aria-busy', 'false');
}
