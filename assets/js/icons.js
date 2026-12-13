'use strict';

function loadIcons(data) {
  state.categories = data.categories.map((c) => c.name);
  state.icons = data.icons.map(([name, categoryIndex, tags, inner]) => {
    const match = name.match(/^(.*)-(fill|line)$/);
    const icon = {
      name,
      category: state.categories[categoryIndex],
      tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      inner,
      base: match ? match[1] : name,
      style: match ? match[2] : null,
    };
    icon.search = `${name} ${icon.category} ${icon.tags.join(' ')}`.toLowerCase();
    return icon;
  });
  for (const icon of state.icons) state.byName.set(icon.name, icon);
  buildGroups();
}

function buildGroups() {
  const byKey = new Map();
  for (const icon of state.icons) {
    const key = `${icon.category}/${icon.base}`;
    let group = byKey.get(key);
    if (!group) {
      group = { id: byKey.size, base: icon.base, category: icon.category, variants: {}, search: '' };
      byKey.set(key, group);
    }
    group.variants[icon.style || 'single'] = icon;
    group.search += ` ${icon.search}`;
    icon.group = group;
  }
  state.groups = [...byKey.values()];
}

function groupVariants(group) {
  const { variants } = group;
  return variants.single ? [variants.single] : [variants.line, variants.fill].filter(Boolean);
}

function primaryVariant(group) {
  return groupVariants(group)[0];
}

function svgMarkup(icon, { size = state.size, color = state.color } = {}) {
  const fill = color || 'currentColor';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}">${icon.inner}</svg>`;
}
