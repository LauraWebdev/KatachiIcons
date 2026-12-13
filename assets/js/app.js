'use strict';

function iconFromHash() {
  const name = decodeURIComponent(location.hash.slice(1)).replace(/^(ri|ki)-/, '');
  return state.byName.get(name) || null;
}

function openIconFromHash() {
  const icon = iconFromHash();
  if (!icon) return;
  selectIcon(icon);
  requestAnimationFrame(() => tileFor(icon.group)?.scrollIntoView({ block: 'center' }));
}

function focusSearch() {
  searchInput.focus();
  searchInput.select();
}

function handleEscape() {
  if (isMenuOpen()) {
    closeMenu();
    menuButton.focus();
  } else if (isSidebarOpen()) {
    closeSidebar();
    sidebarToggle.focus();
  } else if (state.selected) {
    closeDetail();
  }
}

function start() {
  const loadingPage = document.querySelector('#loadingPage');
  const data = window.KATACHI_ICONS;
  loadingPage.hidden = true;
  if (!data) {
    document.querySelector('#errorPage').hidden = false;
    return;
  }

  loadIcons(data);
  searchInput.placeholder = `Search ${formatNumber(state.groups.length)} icons`;
  document.querySelector('#appVersion').textContent = data.version;
  document.querySelector('#aboutVersion').textContent = `Version ${data.version}`;
  loadCollection();
  renderSidebar();
  openIconFromHash();
  renderGrid();
}

document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return;
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  if (e.key === 'Escape') {
    handleEscape();
  } else if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && (e.key === 'f' || e.key === 'k'))) {
    e.preventDefault();
    focusSearch();
  }
});
window.addEventListener('hashchange', openIconFromHash);
document.querySelector('#reloadButton').addEventListener('click', () => location.reload());

start();
