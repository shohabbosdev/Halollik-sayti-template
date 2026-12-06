/**
 * Metodik qo‘llanma va mashg‘ulot materiallarini chop etish / PDF saqlash tugmasini boshqaradi.
 */
export function initPrint() {
  const printButton = document.querySelector('.guide-print');
  if (!printButton) return;

  printButton.addEventListener('click', () => {
    window.print();
  });
}
