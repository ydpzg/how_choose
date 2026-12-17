const root = document.querySelector('#app');
const params = new URLSearchParams(location.search);
const key = new URLSearchParams(location.hash.slice(1)).get('key');
const [, route, id] = location.pathname.split('/');
const manager = route === 'manage';
const pollPath = '/api/polls/' + encodeURIComponent(id || '');
const share = params.get('share');

function node(tag, attributes = {}, ...children) {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
    else if (value !== undefined && value !== null && value !== false) element.setAttribute(name, value === true ? '' : value);
  }
  element.append(...children.flat().filter(child => child !== undefined && child !== null && child !== false));
  return element;
}
const heading = (title, sub) => node('div', {}, node('h1', {}, title), sub && node('p', { class: 'lede' }, sub));
const section = (...children) => node('section', { class: 'section stack' }, children);
const button = (label, click, css) => node('button', { type: 'button', onclick: click, class: css }, label);
const link = (label, href) => node('a', { class: 'button', href }, label);
const status = () => node('p', { class: 'status', role: 'status' });
const field = (label, control) => node('label', { class: 'field' }, node('span', {}, label), control);
const row = (...children) => node('div', { class: 'row' }, children);
const textInput = attributes => node('input', { type: 'text', ...attributes });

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

async function action(control, notice, work) {
  control.disabled = true;
  notice.textContent = '';
  try { await work(); }
  catch (error) {
    notice.textContent = ['TimeoutError', 'AbortError', 'TypeError'].includes(error.name)
      ? '网络连接失败，请重试。' : error.message;
  } finally { control.disabled = false; }
}

function copyField(label, path, track) {
  const input = textInput({ readonly: true, 'aria-label': label, value: new URL(path, location.origin).href });
  input.addEventListener('focus', () => input.select());
  const notice = node('span', { class: 'hint', role: 'status' });
  const copy = button('复制', async () => {
    try {
      await navigator.clipboard.writeText(input.value);
      notice.textContent = '已复制';
      if (track) void track().catch(() => {});
    } catch {
      input.focus();
      input.select();
      notice.textContent = '请长按链接手动复制';
    }
  }, 'secondary');
  return node('div', { class: 'link-row' }, node('strong', {}, label), row(input, copy), notice);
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

function createPage() {
  const example = questionExamples[Math.floor(Math.random() * questionExamples.length)];
  const exampleHint = node('p', { id: 'question-example-hint', class: 'hint' }, '题目留空时，按 Tab 填入示例');
  const question = node('textarea', {
    rows: 2, required: true, placeholder: example, 'aria-describedby': exampleHint.id
  });
  question.addEventListener('input', () => { exampleHint.hidden = Boolean(question.value.trim()); });
  question.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey ||
        event.repeat || event.isComposing || question.value.trim()) return;
    event.preventDefault();
    question.value = example;
    exampleHint.hidden = true;
  });
  const authorName = textInput({ placeholder: '例如 小林', autocomplete: 'nickname', 'aria-describedby': 'author-name-hint' });
  try { authorName.value = localStorage.getItem('how-choose-author-name') || ''; }
  catch { /* Storage can be blocked by the browser. */ }
  const authorHint = node('p', { id: 'author-name-hint', class: 'hint' }, '昵称最多 30 字，打开参与链接的人可见。');
  const grid = node('div', { class: 'stack' });
  const mode = node('select', { onchange: () => update() },
    node('option', { value: 'text' }, '纯文本'),
    node('option', { value: 'image' }, '图片'));
  const hint = node('p', { class: 'hint' });
  const notice = status();
  const slots = [];
  let attempt;
  let busy = false;
  function update() {
    const withImages = mode.value === 'image';
    grid.className = withImages ? 'grid' : 'stack';
    hint.textContent = withImages
      ? '上传 2–4 张 JPEG、PNG 或 WebP 图片，每张最多 5 MB。请确认你有权分享图片，避免上传私人资料。参与链接可以转发。'
      : '填写 2–4 个选项，每项最多 30 字。参与链接可以转发。';
    grid.replaceChildren(...slots.map(slot => slot.card));
    slots.forEach((slot, index) => {
      const letter = 'ABCD'[index];
      slot.file.setAttribute('aria-label', '选项 ' + letter + ' 图片');
      slot.label.placeholder = '选项 ' + letter;
      slot.label.setAttribute('aria-label', '选项 ' + letter + (withImages ? ' 标签' : ''));
      slot.label.required = !withImages;
      slot.file.hidden = !withImages;
      slot.preview.hidden = !withImages || !slot.selected;
      slot.placeholder.hidden = !withImages || Boolean(slot.selected);
      slot.placeholder.textContent = letter;
      slot.remove.disabled = slots.length <= 2;
    });
    add.hidden = slots.length === 4;
  }
  const add = button('＋ 添加选项', () => addSlot(), 'secondary');
  function addSlot() {
    const slot = {};
    slot.placeholder = node('div', { class: 'placeholder', 'aria-hidden': true });
    slot.preview = node('img', { alt: '候选图片预览', hidden: true });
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
      slot.placeholder.style.display = slot.selected ? 'none' : 'grid';
    } });
    slot.label = textInput({});
    slot.remove = button('移除选项', () => {
      if (slot.url) URL.revokeObjectURL(slot.url);
      slots.splice(slots.indexOf(slot), 1);
      update();
    }, 'secondary');
    slot.card = node('div', { class: 'card' }, slot.placeholder, slot.preview,
      node('div', { class: 'card-body stack' }, slot.file, slot.label, slot.remove));
    slots.push(slot);
    update();
  }
  addSlot();
  addSlot();
  const publish = node('button', { type: 'submit' }, '发布选择题');
  const fields = node('fieldset', { class: 'section stack' }, node('div', {}, field('想请朋友帮你选什么？', question), exampleHint), field('选项类型', mode), grid, row(add), hint,
    node('div', {}, field('你的昵称（选填）', authorName), authorHint),
    publish, notice);
  const form = node('form', { onsubmit: async event => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    await action(publish, notice, async () => {
      fields.disabled = true;
      try {
        const draft = question.value.trim();
        if (!draft || [...draft].length > 80) throw new Error('问题须为 1–80 字');
        const name = authorName.value.trim();
        if ([...name].length > 30) throw new Error('发起人昵称最多 30 字');
        const withImages = mode.value === 'image';
        for (const [index, slot] of slots.entries()) {
          const label = '选项 ' + 'ABCD'[index];
          if (withImages && (!slot.selected || slot.selected.size > 5 * 1024 * 1024)) throw new Error(label + '请选择一张不超过 5 MB 的图片');
          if (!withImages && !slot.label.value.trim()) throw new Error('请填写' + label);
          if ([...slot.label.value.trim()].length > 30) throw new Error(label + '的标签最多 30 字');
        }
        // After an ambiguous publish failure, resolve the original submission before sending another.
        if (!attempt) {
          for (const slot of withImages ? slots : []) {
            if (!slot.uploadId) slot.uploadId = (await api('/api/uploads', { method: 'POST', body: slot.selected })).id;
          }
          attempt = {
            uid: crypto.randomUUID(),
            body: { question: draft, authorName: name, source: params.get('from'), options: slots.map(slot => ({ uploadId: withImages ? slot.uploadId : undefined, label: slot.label.value })) }
          };
        }
        const result = await api('/api/polls', { method: 'POST', body: attempt.body, headers: { 'Idempotency-Key': attempt.uid } });
        try {
          if (attempt.body.authorName) localStorage.setItem('how-choose-author-name', attempt.body.authorName);
          else localStorage.removeItem('how-choose-author-name');
        } catch { /* Publishing also works when storage is blocked. */ }
        for (const slot of slots) if (slot.url) URL.revokeObjectURL(slot.url);
        const management = '/manage/' + result.id + '#key=' + result.token;
        root.replaceChildren(heading('题目发好了', '把参与链接发给朋友，另存管理链接供自己查看票数和结题。'),
          section(copyField('参与链接', '/p/' + result.id), copyField('管理链接', management), row(link('进入管理页', management))));
      } catch (error) {
        if (error.status === 400 && attempt) {
          attempt = undefined;
          for (const slot of slots) slot.uploadId = undefined;
        }
        throw error;
      } finally { fields.disabled = false; }
    });
    busy = false;
  } }, fields);
  root.replaceChildren(heading('发起一个选择', '聚餐、出游、送礼，有几个好选项就发来一起选。'), form);
}

function reportControl() {
  const reason = node('textarea', { required: true, maxlength: 200, rows: 3 });
  const notice = status();
  const submit = node('button', { type: 'submit' }, '提交举报');
  const form = node('form', { class: 'stack', onsubmit: event => {
    event.preventDefault();
    void action(submit, notice, async () => {
      const receipt = await api(pollPath + '/reports', { method: 'POST', body: { reason: reason.value } });
      form.replaceChildren(node('p', { role: 'status' }, '已收到举报，回执编号 ' + receipt.id));
    });
  } }, node('h2', {}, '举报题目'), field('举报原因', reason), submit, notice);
  const dialog = node('dialog', {}, form, button('关闭', () => dialog.close(), 'secondary'));
  return row(button('举报题目', () => dialog.showModal(), 'secondary'), dialog);
}

const channels = { wechat: '微信', generic: '普通分享', unknown: '未知来源' };
function sharePanel(data, notice, refresh) {
  const generate = button('生成微信分享入口', () => action(generate, notice, async () => {
    await api(pollPath + '/share-links', { method: 'POST', body: { channel: 'wechat' } });
    await refresh();
  }));
  const nodes = [node('h2', {}, '分享与渠道'), row(generate), copyField('参与链接', '/p/' + id)];
  for (const share of data.shares.filter(item => !item.revoked)) {
    const revoke = button('撤销入口', () => {
      if (confirm('撤销后此分享入口将无法再次打开。')) void action(revoke, notice, async () => {
        await api(pollPath + '/share-links/' + share.id, { method: 'DELETE' });
        await refresh();
      });
    }, 'secondary');
    nodes.push(copyField(channels[share.channel] + '分享入口', '/s/' + share.id,
      () => api(pollPath + '/share-links/' + share.id + '/copy', { method: 'POST' })), row(revoke));
  }
  for (const [channel, label] of Object.entries(channels)) {
    const metrics = data.channels.filter(metric => metric.channel === channel);
    if (!metrics.length) continue;
    const count = kind => metrics.filter(metric => metric.kind === kind).reduce((sum, metric) => sum + metric.n, 0);
    const choices = data.options.map(option => option.label + ' ' + (metrics.find(metric => metric.choice === option.id)?.n || 0) + ' 票');
    nodes.push(node('p', {}, label + ' · 打开 ' + count('open') + ' · 投票 ' + count('vote') + ' · 结题后回访 ' + count('closed-result'),
      node('br'), choices.join(' / ')));
  }
  return section(...nodes);
}

function analysisPanel(data, kind) {
  const judgment = kind === 'judgment';
  const hasImages = judgment && data.options.some(option => option.hasImage);
  const context = node('textarea', { rows: 2, maxlength: 500, placeholder: '例如：预算 200 元，适合通勤' });
  const images = node('input', { type: 'checkbox' });
  const consent = node('input', { type: 'checkbox', required: true });
  const notice = status();
  const result = node('div', { class: 'stack', 'aria-live': 'polite' });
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
  const submit = node('button', { type: 'submit' }, judgment ? '生成建议' : '生成或刷新摘要');
  const form = node('form', { class: 'stack', onsubmit: event => {
    event.preventDefault();
    void action(submit, notice, async () => {
      const output = await api(pollPath + '/ai/' + kind, {
        method: 'POST', body: { consent: consent.checked, ...(judgment ? { context: context.value, includeImages: hasImages && images.checked } : {}) }
      });
      show(output);
    });
  } },
  judgment && field('补充条件（选填）', context),
  hasImages && node('label', { class: 'row' }, images, '同时提交候选图片'),
  node('label', { class: 'row' }, consent, judgment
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
  const title = final ? '最终选择' : leaders.length > 1 ? '当前并列领先' : '当前领先选项';
  const summary = displayed.length
    ? displayed.map(option => option.label).join('、')
    : '还没有投票';
  const tally = final ? final.count + ' 票' : leaders.length
    ? (leaders.length > 1 ? '各 ' : '') + mostVotes + ' 票 · ' + leaders[0].percent + '%'
    : '';
  return node('section', { class: 'section lead-option', 'aria-labelledby': 'lead-option-title' },
    node('h2', { id: 'lead-option-title' }, title),
    node('p', { class: 'lead-option-name' }, summary),
    tally && node('p', { class: 'hint' }, tally));
}

async function renderPoll() {
  if (manager && !key) throw new Error('请打开完整的管理链接');
  const data = await api(pollPath + (share ? '?share=' + encodeURIComponent(share) : ''));
  const notice = status();
  const options = node('div', { class: data.options.some(option => option.hasImage) ? 'grid' : 'stack' }, data.options.map(option => {
    const selectable = data.total === undefined || (manager && !data.closed);
    const isFinal = option.id === data.final;
    const choice = node('input', { type: 'radio', name: 'choice', value: option.id, required: true });
    return node(selectable ? 'label' : 'div', { class: 'card' },
      option.hasImage && node('img', { src: pollPath + '/images/' + option.id, alt: '选项 ' + option.label }),
      node('div', { class: 'card-body' }, node('span', { class: 'choice' }, selectable && choice, option.label,
        isFinal && node('span', { class: 'pill' }, '最终选择')),
      data.total !== undefined && node('div', {}, node('p', {}, option.count + ' 票 · ' + option.percent + '%'),
        node('progress', { max: 100, value: option.percent, 'aria-label': option.label + ' 得票比例' }))));
  }));
  const reason = node('textarea', { rows: 2 });
  const canVote = data.total === undefined;
  const canClose = manager && !data.closed;
  const submit = node('button', { type: 'submit' }, canClose ? '发布最终选择' : '提交投票');
  const form = node('form', { class: 'section stack', onsubmit: event => {
    event.preventDefault();
    const choice = new FormData(form).get('choice');
    if (canClose && !confirm('结题后将停止投票并公开最终选择。')) return;
    void action(submit, notice, async () => {
      await api(pollPath + (canClose ? '/close' : '/votes'), {
        method: 'POST', body: { choice, ...(canVote ? { share, reason: reason.value } : {}) }
      });
      await renderPoll();
    });
  } },
  data.total !== undefined && node('h2', {}, data.total ? '共 ' + data.total + ' 票' : '还没有投票'),
  options,
  canVote && field('投票理由（选填，最多 120 字）', reason),
  canVote && node('p', { class: 'hint' }, '理由将在结果页公开，可能用于该题的 AI 反馈摘要。请避免填写私人资料。'),
  (canVote || canClose) && row(submit),
  notice);
  const parts = [heading(data.question, data.closed ? '已结题 · ' + new Date(data.closed).toLocaleString('zh-CN') : canVote ? '选一个你更支持的选项。' : '投票进行中'),
    data.authorName && node('p', { class: 'hint' }, '由 ' + data.authorName + ' 发起'),
    manager && leadingOption(data), form];
  if (data.reasons?.length) {
    parts.push(section(node('h2', {}, '朋友们的理由'), node('ul', { class: 'reasons' }, data.reasons.map(item => {
      const remove = button('移除理由', () => action(remove, notice, async () => {
        await api(pollPath + '/votes/' + item.id + '/reason', { method: 'DELETE' });
        await renderPoll();
      }), 'secondary');
      const label = data.options.find(option => option.id === item.choice)?.label;
      return node('li', {}, node('strong', {}, label), node('p', {}, item.reason), item.removable && remove);
    }))));
  }
  if (manager) {
    const remove = button('删除题目', () => {
      if (confirm('确认删除这道题？参与链接和图片将立即失效。')) void action(remove, notice, async () => {
        await api(pollPath, { method: 'DELETE' });
        root.replaceChildren(heading('题目已删除'), section(link('发起新题', '/new')));
      });
    }, 'danger');
    parts.push(analysisPanel(data, 'judgment'), analysisPanel(data, 'feedback'), sharePanel(data, notice, renderPoll), section(row(remove)));
  } else {
    parts.push(section(row(data.total !== undefined && link('我也发一个', '/new?from=' + encodeURIComponent(id)), reportControl())));
  }
  root.replaceChildren(...parts);
}

function operations() {
  const token = node('input', { type: 'password', autocomplete: 'off' });
  const notice = status();
  const list = node('div', { class: 'stack' });
  const credentials = () => ({ Authorization: 'Bearer ' + token.value });
  async function load() {
    const reports = await api('/api/ops/reports', { headers: credentials() });
    list.replaceChildren(...reports.map(report => {
      const remove = button('下架题目', () => {
        if (confirm('确认下架此题？')) void action(remove, notice, async () => {
          await api('/api/ops/polls/' + report.poll + '/takedown', { method: 'POST', headers: credentials() });
          await load();
        });
      }, 'danger');
      return section(node('p', {}, report.reason), node('p', { class: 'hint' }, report.poll),
        row(node('a', { href: '/p/' + report.poll }, '查看题目'), report.handled ? '已处理' : remove));
    }));
    if (!reports.length) list.textContent = '暂无举报';
  }
  const submit = button('查看举报', () => action(submit, notice, load));
  root.replaceChildren(heading('举报处理'), section(field('运营凭证', token), submit, notice), list);
}

try {
  if (route === 'new') createPage();
  else if (route === 'p' || manager) await renderPoll();
  else if (route === 'ops') operations();
  else if (route === 'privacy') root.replaceChildren(heading('隐私说明'), section(
    node('p', {}, '我们记录题目、选填的发起人昵称、图片、选项、匿名浏览器标识、投票、可选理由和分享回访，用于展示结果、维持每浏览器一票和统计渠道。'),
    node('p', {}, '题目保留 30 天。删除或到期后链接立即失效，应用数据和图片在 7 天内清理。参与者可在结果页移除自己的理由，题主可用管理链接删除整题。'),
    node('p', {}, '如遇隐私或内容问题，请使用题目页的举报入口。')));
  else if (route === 's') throw new Error('分享入口已失效');
  else root.replaceChildren(heading('拿不准？帮我选。', '填写两到四个选项，邀请朋友投一票，听听他们为什么这么选。'),
    section(row(link('发起一个选择', '/new')), node('div', { class: 'grid', 'aria-hidden': true },
      node('div', { class: 'card' }, node('div', { class: 'placeholder' }, 'A')),
      node('div', { class: 'card' }, node('div', { class: 'placeholder alt' }, 'B')))));
} catch (error) {
  root.replaceChildren(heading(error.message), section(link('发起新题', '/new')));
} finally {
  root.setAttribute('aria-busy', 'false');
}
