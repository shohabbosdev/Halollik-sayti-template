import { cardsForAge } from '../utils/cards.js';

const CARDS_PER_PAGE = 4;
const PRINT_MODES = ['print-guide', 'print-cards'];

function el(tag, className, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children);
  return element;
}

function buildCard(card) {
  const choices = card.choices.map((choice) =>
    el('li', '', el('span', 'print-letter', choice.letter), el('span', '', choice.label)));
  return el('article', 'print-card',
    el('p', 'print-card-source', el('strong', '', String(card.number)), ` ${card.source}`),
    el('h3', '', card.title),
    el('p', 'print-card-text', card.text),
    el('ul', '', ...choices),
    el('p', 'print-card-question', card.question));
}

function buildAnswer(card) {
  const choices = card.choices.map((choice) => {
    const item = el('li', '', el('strong', '', `${choice.letter}. `), choice.feedback);
    if (choice.recommended) item.append(' ', el('em', '', '✓ tavsiya etiladi'));
    return item;
  });
  const questions = [...new Set(card.choices.map((choice) => choice.reflection).filter(Boolean))];
  const answer = el('article', 'print-answer', el('h3', '', `${card.number}. ${card.title}`), el('ul', '', ...choices));
  if (questions.length) answer.append(el('p', '', el('strong', '', 'Muhokama: '), questions.join(' ')));
  return answer;
}

function buildCardSheets(age, ageLabel) {
  const cards = cardsForAge(age);
  const pages = [];
  for (let i = 0; i < cards.length; i += CARDS_PER_PAGE) {
    pages.push(el('div', 'print-page', ...cards.slice(i, i + CARDS_PER_PAGE).map(buildCard)));
  }
  const teacher = el('div', 'print-teacher',
    el('h2', '', `Pedagog uçun varaq · ${ageLabel}`),
    el('p', '', 'Kartoçkalarni punktir çiziq böyiça qirqing. Bola tanlagan javobni tanqid qilmang: “Nega?” deb sörang va quyidagi izohlar asosida birga muhokama qiling. Bu baholaş uçun test emas.'),
    ...cards.map(buildAnswer));
  return [...pages, teacher];
}

/**
 * Qöllanma va vaziyat kartoçkalarini çop etişni boşqaradi. `print-*` klassi faqat
 * kerakli bölimni qoldiradi; brauzer menyusidan çop etilganda butun sahifa çiqadi.
 */
export function initPrint() {
  const root = document.documentElement;
  const sheet = document.querySelector('#cards-sheet');

  function printOnly(mode) {
    root.classList.remove(...PRINT_MODES);
    root.classList.add(mode);
    // Yangi qöşilgan matnlar tanlangan alifboga ögirilib ulgurişi uçun.
    setTimeout(() => window.print());
  }

  window.addEventListener('afterprint', () => root.classList.remove(...PRINT_MODES));
  document.querySelector('.guide-print')?.addEventListener('click', () => printOnly('print-guide'));

  if (!sheet) return;
  document.querySelectorAll('.cards-print').forEach((button) => {
    const { age } = button.dataset;
    button.querySelector('small').textContent = `${cardsForAge(age).length} ta kartoçka`;
    button.disabled = false;
    button.addEventListener('click', () => {
      sheet.replaceChildren(...buildCardSheets(age, `${age.replace('-', '–')} yoş`));
      printOnly('print-cards');
    });
  });
}
