import { button, icon, link, node, panel, rankMarker, row, section, setActionLabel } from './ui.js';

export const starterExamples = [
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
    if (!paused && !document.hidden) timer = setInterval(() => step(1), 5000);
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

export async function homePage({ root, api, heading }) {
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
