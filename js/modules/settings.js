import { setAlphabet } from './alphabet.js';

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn('Sozlamani saqlab bölmadi:', error);
  }
}

/**
 * «Aa» panelini boşqaradi: alifbo va matn hajmi.
 */
export function initSettings() {
  const toggle = document.querySelector('.settings-toggle');
  const panel = document.querySelector('#settings-panel');
  if (!toggle || !panel) return;

  const root = document.documentElement;
  const wrapper = toggle.parentElement;

  function setOpen(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    panel.hidden = !isOpen;
  }

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  document.addEventListener('click', (event) => {
    if (!wrapper.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hidden) return;
    setOpen(false);
    toggle.focus();
  });

  panel.querySelectorAll('input').forEach((input) => {
    input.checked = input.value === root.dataset[input.name];
    input.addEventListener('change', () => {
      if (input.name === 'alifbo') setAlphabet(input.value);
      else root.dataset.matn = input.value;
      save(`halollik-${input.name}`, input.value);
    });
  });

  toggle.hidden = false;
}
