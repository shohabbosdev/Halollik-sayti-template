// Bezak şu sanadan boşlab körinmaydi. Keyingi qişda sanani yangilaş kifoya.
export const WINTER_END = new Date(2027, 1, 1);

const STORAGE_KEY = 'halollik-qor';
const BULBS = 22;

export function isWinter(now = new Date()) {
  return now < WINTER_END;
}

function readSnowSetting() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'yoq';
  } catch {
    return true;
  }
}

function el(tag, className, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children);
  return element;
}

function buildSnow() {
  const snow = el('div', 'winter-snow');
  snow.setAttribute('aria-hidden', 'true');
  const count = window.innerWidth < 700 ? 18 : 34;
  for (let i = 0; i < count; i += 1) {
    const flake = el('i');
    const duration = 9 + Math.random() * 9;
    flake.style.cssText = `left:${Math.random() * 100}%;--size:${3 + Math.random() * 6}px;--drift:${Math.random() * 80 - 40}px;`
      + `animation-duration:${duration}s;animation-delay:${-Math.random() * duration}s`;
    snow.append(flake);
  }
  return snow;
}

function buildGarland() {
  const garland = el('div', 'winter-garland', ...Array.from({ length: BULBS }, () => el('i')));
  garland.setAttribute('aria-hidden', 'true');
  return garland;
}

/**
 * Qiş bezagi: çiroqlar, tabrik va yengil qor. Qorni «Aa» panelidan öçiriş mumkin.
 */
export function initWinter() {
  const hero = document.querySelector('.hero');
  const header = document.querySelector('.site-header');
  if (!isWinter() || !hero || !header) return;

  header.append(buildGarland());
  hero.querySelector('.eyebrow')?.before(
    el('p', 'winter-greeting', 'Yangi yil muborak! Uni yaxşi işlar bilan boşlaylik.')
  );

  // Harakatni kamaytirişni söragan qurilmalarda qor yoğmaydi.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const snow = buildSnow();
  snow.hidden = !readSnowSetting();
  document.body.append(snow);

  // Matnli bölimlarda qor xiraroq, öqişga xalaqit bermaydi.
  new IntersectionObserver(([entry]) => {
    snow.classList.toggle('is-calm', !entry.isIntersecting);
  }, { rootMargin: '-35% 0px 0px' }).observe(hero);

  const panel = document.querySelector('#settings-panel');
  if (!panel) return;
  const input = el('input');
  input.type = 'checkbox';
  input.checked = !snow.hidden;
  input.addEventListener('change', () => {
    snow.hidden = !input.checked;
    try {
      localStorage.setItem(STORAGE_KEY, input.checked ? 'bor' : 'yoq');
    } catch (error) {
      console.warn('Sozlamani saqlab bölmadi:', error);
    }
  });
  panel.append(el('fieldset', '', el('legend', '', 'Qiş bezagi'), el('label', '', input, el('span', '', 'Qor yoğsin'))));
}
