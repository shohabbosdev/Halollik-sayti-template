/**
 * Tavsiya etilgan javob doim birinçi turmasligi uçun tanlovlarni suradi.
 * Tartib tasodifiy emas: bir vaziyat har safar bir xil körinadi.
 * @param {Array} items
 * @param {number} index vaziyatning tartib raqami (0 dan)
 */
export function shiftChoices(items, index) {
  const start = (index + 1) % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}
