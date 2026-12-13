'use strict';

const alertDialogElement = document.querySelector('#alertDialog');
const alertHeading = document.querySelector('#alertHeading');
const alertBody = document.querySelector('#alertBody');
const alertResponses = document.querySelector('#alertResponses');
const toastElement = document.querySelector('#toast');
const mainMenu = document.querySelector('#mainMenu');
const menuButton = document.querySelector('#menuButton');
const aboutDialog = document.querySelector('#aboutDialog');
const TOAST_DURATION = 2500;

function alertDialog({ heading, body, responses }) {
  alertHeading.textContent = heading;
  alertBody.textContent = body;
  alertResponses.innerHTML = responses
    .map((r) => `<button class="button ${r.style || ''}" type="button" value="${r.id}">${escapeHtml(r.label)}</button>`)
    .join('');

  return new Promise((resolve) => {
    const onClick = (e) => {
      const button = e.target.closest('button');
      if (button) alertDialogElement.close(button.value);
    };
    alertResponses.addEventListener('click', onClick);
    alertDialogElement.addEventListener('close', () => {
      alertResponses.removeEventListener('click', onClick);
      resolve(alertDialogElement.returnValue || null);
    }, { once: true });
    alertDialogElement.returnValue = '';
    alertDialogElement.showModal();
    alertResponses.querySelector('button:not(.destructive)')?.focus();
  });
}

let toastTimer;
function toast(message) {
  toastElement.textContent = message;
  toastElement.hidden = false;
  toastElement.getAnimations().forEach((animation) => {
    animation.cancel();
    animation.play();
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastElement.hidden = true;
  }, TOAST_DURATION);
}

function isMenuOpen() {
  return !mainMenu.hidden;
}

function openMenu() {
  mainMenu.hidden = false;
  menuButton.setAttribute('aria-expanded', 'true');
  mainMenu.querySelector('.menu-item').focus();
}

function closeMenu() {
  mainMenu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', (e) => {
  e.stopPropagation();
  if (isMenuOpen()) closeMenu();
  else openMenu();
});
mainMenu.addEventListener('click', closeMenu);
mainMenu.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  const items = [...mainMenu.querySelectorAll('.menu-item')];
  const step = e.key === 'ArrowDown' ? 1 : -1;
  const index = items.indexOf(document.activeElement);
  items[(index + step + items.length) % items.length].focus();
});
document.addEventListener('click', (e) => {
  if (isMenuOpen() && !e.target.closest('.menu-anchor')) closeMenu();
});

document.querySelector('#aboutButton').addEventListener('click', () => aboutDialog.showModal());

for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => button.closest('dialog').close());
}
for (const dialog of document.querySelectorAll('dialog')) {
  if (dialog === alertDialogElement) continue;
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
