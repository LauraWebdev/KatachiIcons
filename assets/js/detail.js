'use strict';

const detailPane = document.querySelector('#detail');
const detailTitle = document.querySelector('#detailTitle');
const detailClass = document.querySelector('#detailClass');
const detailClose = document.querySelector('#detailClose');
const preview = document.querySelector('#preview');
const variantSwitch = document.querySelector('#variantSwitch');
const tagList = document.querySelector('#tagList');
const sizeInput = document.querySelector('#sizeInput');
const colorInput = document.querySelector('#colorInput');
const colorValue = document.querySelector('#colorValue');
const colorReset = document.querySelector('#colorReset');
const PREVIEW_SIZE = 128;

function selectIcon(icon) {
  const previous = state.selected;
  state.selected = icon;
  if (previous) tileFor(previous.group)?.setAttribute('aria-pressed', 'false');
  if (!icon) {
    detailPane.hidden = true;
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    return;
  }

  tileFor(icon.group)?.setAttribute('aria-pressed', 'true');
  detailPane.hidden = false;
  detailTitle.textContent = icon.name;
  detailClass.textContent = PREFIX + icon.name;
  history.replaceState(null, '', `#${icon.name}`);

  const variants = groupVariants(icon.group);
  variantSwitch.innerHTML = variants.length > 1
    ? variants.map((v) => `<button class="button" type="button" data-variant="${v.name}" aria-pressed="${v === icon}">${v.style === 'line' ? 'Line' : 'Fill'}</button>`).join('')
    : '';

  tagList.innerHTML = icon.tags
    .map((tag) => `<button class="tag" type="button" data-tag="${escapeHtml(tag)}" title="Search for ${escapeHtml(tag)}">${escapeHtml(tag)}</button>`)
    .join('');

  updatePreview();
  updateCollectionToggle();
}

function updatePreview() {
  const icon = state.selected;
  if (!icon) return;
  preview.innerHTML = svgMarkup(icon, { size: PREVIEW_SIZE });
  sizeInput.value = state.size;
  colorValue.textContent = state.color ? state.color.toUpperCase() : 'Text color';
  colorInput.value = state.color || rgbToHex(getComputedStyle(preview).color);
  colorReset.hidden = !state.color;
}

function rgbToHex(rgb) {
  const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
  return '#' + [r, g, b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join('');
}

function setSize(value) {
  const size = Math.round(Number(value));
  if (!Number.isFinite(size)) return;
  state.size = Math.min(512, Math.max(12, size));
  updatePreview();
}

function closeDetail() {
  const group = state.selected?.group;
  selectIcon(null);
  tileFor(group)?.focus();
}

detailClose.addEventListener('click', closeDetail);
variantSwitch.addEventListener('click', (e) => {
  const button = e.target.closest('[data-variant]');
  if (button) selectIcon(state.byName.get(button.dataset.variant));
});
tagList.addEventListener('click', (e) => {
  const tag = e.target.closest('[data-tag]');
  if (!tag) return;
  searchInput.value = tag.dataset.tag;
  search(tag.dataset.tag);
});
sizeInput.addEventListener('change', () => setSize(sizeInput.value));
for (const button of document.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => setSize(state.size + Number(button.dataset.step)));
}
colorInput.addEventListener('input', () => {
  state.color = colorInput.value;
  updatePreview();
});
colorReset.addEventListener('click', () => {
  state.color = null;
  updatePreview();
  colorInput.focus();
});
document.querySelector('#copyClass').addEventListener('click', () => copyText(PREFIX + state.selected.name, 'Copied class name'));
document.querySelector('#copySvg').addEventListener('click', () => copyText(svgMarkup(state.selected), 'Copied SVG'));
document.querySelector('#downloadSvg').addEventListener('click', () => downloadSvg(state.selected));
document.querySelector('#downloadPng').addEventListener('click', () => downloadPng(state.selected));
