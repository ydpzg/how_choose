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
    class: 'rank-number rank-medal rank-medal-' + (index + 1) + ' flex-shrink-0 d-inline-flex align-items-center justify-content-center',
    'aria-label': '第 ' + (index + 1) + ' 名'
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

const heading = (title, sub) => node('div', {}, node('h1', { class: 'page-title', tabindex: '-1', 'data-focus-key': 'poll-title' }, title), sub && node('p', { class: 'lede mb-0' }, sub));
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
const status = () => node('p', { class: 'text-danger status mb-0', role: 'status', 'aria-live': 'polite' });
const field = (label, control) => {
  const controlId = control.id || 'field-' + (++fieldId);
  control.id = controlId;
  control.classList.add(control.tagName === 'SELECT' ? 'form-select' : 'form-control');
  return node('div', { class: 'field' }, node('label', { class: 'form-label', for: controlId }, label), control);
};
const row = (...children) => node('div', { class: 'd-flex flex-wrap gap-2 align-items-center' }, children);
const textInput = attributes => node('input', { type: 'text', class: 'form-control', ...attributes });

export { actionLabel, button, field, formBlock, heading, icon, link, node, panel, rankMarker, row, section, setActionLabel, status, textInput };
