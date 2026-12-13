'use strict';

const REPO = 'https://github.com/LauraWebdev/KatachiIcons';
const PREFIX = 'ki-';
const COLLECTION_KEY = 'katachiicons.collection';

const CATEGORY_ICONS = {
  Arrows: 'arrow-right-up-line',
  Buildings: 'building-line',
  Business: 'briefcase-line',
  Communication: 'chat-3-line',
  Design: 'palette-line',
  Development: 'code-s-slash-line',
  Device: 'smartphone-line',
  Document: 'file-text-line',
  Editor: 'edit-line',
  Finance: 'wallet-3-line',
  Food: 'restaurant-line',
  'Game & Sports': 'basketball-line',
  'Health & Medical': 'heart-pulse-line',
  Logos: 'github-line',
  Map: 'map-pin-line',
  Media: 'image-line',
  Others: 'shapes-line',
  System: 'settings-3-line',
  'User & Faces': 'user-smile-line',
  Weather: 'sun-cloudy-line',
};

const state = {
  categories: [],
  icons: [],
  groups: [],
  byName: new Map(),
  category: null,
  query: '',
  selected: null,
  size: 24,
  color: null,
  collection: new Set(),
};
