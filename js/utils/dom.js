/**
 * Bir guruh tugmalarda `aria-pressed` holatini yangilaydi.
 * @param {NodeListOf<HTMLElement>|HTMLElement[]} buttons
 * @param {HTMLElement|null} activeButton
 */
export function setPressedState(buttons, activeButton) {
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button === activeButton));
  });
}

/**
 * Izoh va mulohaza bloklarini yangilaydi yoki tozalaydi.
 * @param {HTMLElement} feedbackEl
 * @param {HTMLElement} reflectionEl
 * @param {string} [feedbackText='']
 * @param {string} [reflectionText='']
 */
export function updateFeedbackPanel(feedbackEl, reflectionEl, feedbackText = '', reflectionText = '') {
  feedbackEl.textContent = feedbackText;
  reflectionEl.textContent = reflectionText;
  reflectionEl.hidden = !reflectionText;
}

/**
 * Element mavjud bo‘lsa, unga fokus beradi.
 * @param {HTMLElement|null} element
 */
export function focusElement(element) {
  if (element && typeof element.focus === 'function') {
    element.focus();
  }
}
