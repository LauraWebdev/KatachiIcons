'use strict';

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
  } catch {
    toast('Copying is not allowed in this browser');
  }
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadSvg(icon) {
  saveBlob(new Blob([svgMarkup(icon)], { type: 'image/svg+xml' }), `${icon.name}.svg`);
  toast(`Downloaded ${icon.name}.svg`);
}

function downloadPng(icon) {
  const scale = window.devicePixelRatio > 1 ? 2 : 1;
  const size = state.size * scale;
  const color = state.color || getComputedStyle(preview).color;
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    canvas.getContext('2d').drawImage(image, 0, 0, size, size);
    canvas.toBlob((blob) => {
      const filename = `${icon.name}${scale > 1 ? '@2x' : ''}.png`;
      saveBlob(blob, filename);
      toast(`Downloaded ${filename}`);
    }, 'image/png');
  };
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgMarkup(icon, { size, color }));
}
