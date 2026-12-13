'use strict';

const sidebar = document.querySelector('#sidebar');
const sidebarScrim = document.querySelector('#sidebarScrim');
const sidebarToggle = document.querySelector('#sidebarToggle');
const categoryList = document.querySelector('#categories');

function renderSidebar() {
  const counts = new Map();
  for (const group of state.groups) counts.set(group.category, (counts.get(group.category) || 0) + 1);
  const row = (value, label, icon, count) => `
    <button class="sidebar-row" type="button" data-category="${escapeHtml(value)}" aria-current="${(state.category || '') === value}">
      <i class="ki ki-${icon}" aria-hidden="true"></i>
      <span class="label">${escapeHtml(label)}</span>
      <span class="count">${formatNumber(count)}</span>
    </button>`;
  categoryList.innerHTML =
    row('', 'All icons', 'apps-2-line', state.groups.length) +
    '<hr class="sidebar-separator">' +
    state.categories.map((c) => row(c, c, CATEGORY_ICONS[c] || 'folder-line', counts.get(c) || 0)).join('');
}

function setCategory(category) {
  state.category = category || null;
  for (const row of categoryList.querySelectorAll('[data-category]')) {
    row.setAttribute('aria-current', String((state.category || '') === row.dataset.category));
  }
  closeSidebar();
  renderGrid();
  scroller.scrollTop = 0;
}

function openSidebar() {
  sidebar.classList.add('open');
  sidebarScrim.hidden = false;
  sidebarToggle.setAttribute('aria-expanded', 'true');
  categoryList.querySelector('[aria-current="true"]')?.focus();
}

function closeSidebar() {
  if (!sidebar.classList.contains('open')) return;
  sidebar.classList.remove('open');
  sidebarScrim.hidden = true;
  sidebarToggle.setAttribute('aria-expanded', 'false');
}

function isSidebarOpen() {
  return sidebar.classList.contains('open');
}

categoryList.addEventListener('click', (e) => {
  const row = e.target.closest('[data-category]');
  if (row) setCategory(row.dataset.category);
});
sidebarToggle.addEventListener('click', openSidebar);
sidebarScrim.addEventListener('click', closeSidebar);
