'use strict';

const scroller = document.querySelector('#scroller');
const gridView = document.querySelector('#gridView');
const searchInput = document.querySelector('#search');
const emptySearchPage = document.querySelector('#emptySearchPage');
const requestFromSearch = document.querySelector('#requestFromSearch');
const backToTop = document.querySelector('#backToTop');
const NAVIGATION_KEYS = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'];

function visibleGroups() {
  const terms = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  return state.groups.filter((group) => {
    if (terms.length) return terms.every((t) => group.search.includes(t));
    return !state.category || group.category === state.category;
  });
}

function tileFor(group) {
  return group ? gridView.querySelector(`[data-group="${group.id}"]`) : null;
}

function renderGrid() {
  const visible = visibleGroups();
  const sections = new Map();
  for (const group of visible) {
    if (!sections.has(group.category)) sections.set(group.category, []);
    sections.get(group.category).push(group);
  }

  let html = '';
  let first = true;
  for (const [category, groups] of sections) {
    html += `<section class="grid-section" aria-label="${escapeHtml(category)}">
      <header class="grid-section-header"><h2 class="title-4">${escapeHtml(category)}</h2><span class="caption">${formatNumber(groups.length)}</span></header>
      <div class="icon-grid">`;
    for (const group of groups) {
      const selected = state.selected?.group === group;
      const glyphs = groupVariants(group)
        .map((icon) => `<i class="ki ${PREFIX}${icon.name}" data-variant="${icon.name}" aria-hidden="true"></i>`)
        .join('');
      html += `<button class="tile" type="button" data-group="${group.id}" aria-pressed="${selected}" tabindex="${first ? 0 : -1}" title="${group.base}">` +
        `<span class="tile-glyphs">${glyphs}</span><span class="name">${group.base}</span></button>`;
      first = false;
    }
    html += '</div></section>';
  }

  gridView.innerHTML = html;
  gridView.hidden = visible.length === 0;
  emptySearchPage.hidden = visible.length > 0;
  if (!visible.length) {
    const title = encodeURIComponent(`Icon request: ${state.query}`);
    requestFromSearch.href = `${REPO}/issues/new?template=icon-request.md&title=${title}`;
  }

  const selectedTile = tileFor(state.selected?.group);
  if (selectedTile) setRovingTile(selectedTile);
}

function setRovingTile(tile) {
  gridView.querySelector('.tile[tabindex="0"]')?.setAttribute('tabindex', '-1');
  tile.setAttribute('tabindex', '0');
}

function tileInNextRow(tiles, index, down) {
  const rect = tiles[index].getBoundingClientRect();
  let best = null;
  let bestScore = Infinity;
  for (let i = index + (down ? 1 : -1); i >= 0 && i < tiles.length; i += down ? 1 : -1) {
    const r = tiles[i].getBoundingClientRect();
    const dy = down ? r.top - rect.top : rect.top - r.top;
    if (dy < rect.height / 2) continue;
    if (best !== null && dy > bestScore + rect.height * 3) break;
    const score = dy + Math.abs(r.left - rect.left) * 4;
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  }
  return best;
}

function targetIndex(tiles, index, key) {
  switch (key) {
    case 'ArrowRight': return index + 1;
    case 'ArrowLeft': return index - 1;
    case 'Home': return 0;
    case 'End': return tiles.length - 1;
    case 'ArrowDown': return tileInNextRow(tiles, index, true);
    case 'ArrowUp': return tileInNextRow(tiles, index, false);
    default: return null;
  }
}

function moveFocus(tile, key) {
  const tiles = [...gridView.querySelectorAll('.tile')];
  const next = targetIndex(tiles, tiles.indexOf(tile), key);
  if (next === null || next < 0 || next >= tiles.length) return;
  setRovingTile(tiles[next]);
  tiles[next].focus();
  tiles[next].scrollIntoView({ block: 'nearest' });
}

function search(query) {
  state.query = query.trim();
  renderGrid();
  scroller.scrollTop = 0;
}

let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => search(searchInput.value), 120);
});
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && searchInput.value) {
    e.stopPropagation();
    searchInput.value = '';
    search('');
  }
  if (e.key === 'ArrowDown' || e.key === 'Enter') {
    e.preventDefault();
    gridView.querySelector('.tile[tabindex="0"]')?.focus();
  }
});

gridView.addEventListener('click', (e) => {
  const tile = e.target.closest('.tile');
  if (!tile) return;
  setRovingTile(tile);
  const glyph = e.target.closest('[data-variant]');
  selectIcon(glyph ? state.byName.get(glyph.dataset.variant) : primaryVariant(state.groups[tile.dataset.group]));
});
gridView.addEventListener('keydown', (e) => {
  const tile = e.target.closest('.tile');
  if (!tile || !NAVIGATION_KEYS.includes(e.key)) return;
  e.preventDefault();
  moveFocus(tile, e.key);
});

scroller.addEventListener('scroll', () => {
  backToTop.hidden = scroller.scrollTop < 800;
}, { passive: true });
backToTop.addEventListener('click', () => {
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  scroller.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  searchInput.focus({ preventScroll: true });
});
