'use strict';

const collectionDialog = document.querySelector('#collectionDialog');
const collectionButton = document.querySelector('#collectionButton');
const collectionBadge = document.querySelector('#collectionBadge');
const collectionGrid = document.querySelector('#collectionGrid');
const collectionEmpty = document.querySelector('#collectionEmpty');
const collectionTitle = document.querySelector('#collectionTitle');
const collectionToggle = document.querySelector('#toggleCollection');
const exportButton = document.querySelector('#exportCollection');
const importButton = document.querySelector('#importCollection');
const importFile = document.querySelector('#importFile');
const emptyButton = document.querySelector('#emptyCollection');
const downloadAllButton = document.querySelector('#downloadCollection');
const COLLECTION_FORMAT = 'katachiicons-collection';

function knownIconNames(names) {
  return names.map((name) => String(name).replace(/^(ri|ki)-/, '')).filter((name) => state.byName.has(name));
}

function loadCollection() {
  const saved = readStorage(COLLECTION_KEY, []);
  state.collection = new Set(Array.isArray(saved) ? knownIconNames(saved) : []);
  updateCollectionBadge();
}

function saveCollection() {
  writeStorage(COLLECTION_KEY, [...state.collection]);
  updateCollectionBadge();
  updateCollectionToggle();
  if (collectionDialog.open) renderCollection();
}

function updateCollectionBadge() {
  const count = state.collection.size;
  collectionBadge.hidden = count === 0;
  collectionBadge.textContent = count > 99 ? '99+' : count;
  collectionButton.setAttribute('aria-label', count ? `Collection, ${iconCount(count)}` : 'Collection');
}

function updateCollectionToggle() {
  const icon = state.selected;
  if (!icon) return;
  const added = state.collection.has(icon.name);
  collectionToggle.setAttribute('aria-pressed', String(added));
  collectionToggle.innerHTML = added
    ? '<i class="ki ki-bookmark-3-fill" aria-hidden="true"></i>Remove from collection'
    : '<i class="ki ki-bookmark-3-line" aria-hidden="true"></i>Add to collection';
}

function toggleInCollection(icon) {
  if (state.collection.has(icon.name)) {
    state.collection.delete(icon.name);
    toast('Removed from collection');
  } else {
    state.collection.add(icon.name);
    toast('Added to collection');
  }
  saveCollection();
}

function renderCollection() {
  const names = [...state.collection];
  collectionGrid.innerHTML = names.map((name) => `
    <div class="tile" role="group" aria-label="${name}">
      <i class="ki ${PREFIX}${name}" aria-hidden="true"></i><span class="name">${name}</span>
      <button class="button osd remove" type="button" data-remove="${name}" aria-label="Remove ${name}"><i class="ki ki-close-line" aria-hidden="true"></i></button>
    </div>`).join('');
  const empty = names.length === 0;
  collectionEmpty.hidden = !empty;
  collectionTitle.textContent = empty ? 'Collection' : `Collection (${names.length})`;
  for (const button of [exportButton, emptyButton, downloadAllButton]) button.disabled = empty;
}

function exportCollection() {
  const data = JSON.stringify({ format: COLLECTION_FORMAT, version: 1, icons: [...state.collection] }, null, 2);
  saveBlob(new Blob([data], { type: 'application/json' }), 'collection.katachiicons');
  toast('Exported collection');
}

async function readCollectionFile(file) {
  try {
    const data = JSON.parse(await file.text());
    const list = Array.isArray(data) ? data : data.icons;
    return Array.isArray(list) ? knownIconNames(list) : null;
  } catch {
    return null;
  }
}

async function importCollection(file) {
  const names = await readCollectionFile(file);
  if (!names) {
    await alertDialog({
      heading: 'File could not be imported',
      body: 'Choose a .katachiicons file that was exported from this site.',
      responses: [{ id: 'ok', label: 'OK', style: 'suggested' }],
    });
    return;
  }

  let mode = 'add';
  if (state.collection.size) {
    mode = await alertDialog({
      heading: 'Replace your collection?',
      body: `The file has ${iconCount(names.length)}. You can add them to your current collection of ${iconCount(state.collection.size)}, or replace it.`,
      responses: [
        { id: 'cancel', label: 'Cancel' },
        { id: 'replace', label: 'Replace', style: 'destructive' },
        { id: 'add', label: 'Add', style: 'suggested' },
      ],
    });
  }
  if (mode === 'replace') state.collection = new Set(names);
  else if (mode === 'add') names.forEach((name) => state.collection.add(name));
  else return;

  saveCollection();
  toast(`Imported ${iconCount(names.length)}`);
}

async function emptyCollection() {
  const count = state.collection.size;
  const answer = await alertDialog({
    heading: 'Empty collection?',
    body: count === 1 ? 'The icon will be removed from your collection.' : `All ${iconCount(count)} will be removed from your collection.`,
    responses: [
      { id: 'cancel', label: 'Cancel' },
      { id: 'empty', label: 'Empty', style: 'destructive' },
    ],
  });
  if (answer !== 'empty') return;
  state.collection.clear();
  saveCollection();
  toast('Emptied collection');
}

function downloadCollection() {
  const files = [...state.collection].map((name) => ({
    name: `${name}.svg`,
    data: svgMarkup(state.byName.get(name), { size: 24, color: null }),
  }));
  saveBlob(makeZip(files), 'katachiicons-collection.zip');
  toast(`Downloaded ${iconCount(files.length)}`);
}

collectionToggle.addEventListener('click', () => toggleInCollection(state.selected));
collectionButton.addEventListener('click', () => {
  renderCollection();
  collectionDialog.showModal();
});
collectionGrid.addEventListener('click', (e) => {
  const button = e.target.closest('[data-remove]');
  if (!button) return;
  state.collection.delete(button.dataset.remove);
  saveCollection();
});
exportButton.addEventListener('click', exportCollection);
importButton.addEventListener('click', () => importFile.click());
importFile.addEventListener('change', () => {
  const [file] = importFile.files;
  importFile.value = '';
  if (file) importCollection(file);
});
emptyButton.addEventListener('click', emptyCollection);
downloadAllButton.addEventListener('click', downloadCollection);
