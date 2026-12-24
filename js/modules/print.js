/**
 * Metodik qo‘llanmani chop etish / PDF saqlash tugmasini boshqaradi.
 * `print-guide` klassi faqat qo‘llanma bo‘limini chop etishga qoldiradi;
 * brauzer menyusidan (Ctrl/Cmd+P) chop etilganda butun sahifa chiqadi.
 */
export function initPrint() {
  const printButton = document.querySelector('.guide-print');
  if (!printButton) return;

  const root = document.documentElement;
  window.addEventListener('afterprint', () => root.classList.remove('print-guide'));

  printButton.addEventListener('click', () => {
    root.classList.add('print-guide');
    window.print();
  });
}
