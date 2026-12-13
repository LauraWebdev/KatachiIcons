'use strict';

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const numberFormat = new Intl.NumberFormat('en');

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}

function formatNumber(n) {
  return numberFormat.format(n);
}

function iconCount(n) {
  return `${formatNumber(n)} ${n === 1 ? 'icon' : 'icons'}`;
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    toast('Your browser blocked saving this setting');
  }
}
