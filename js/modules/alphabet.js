import { ALPHABETS, transliterate } from '../utils/transliterate.js';

const ATTRIBUTES = ['aria-label', 'alt', 'title'];
const SKIPPED = 'script, style, noscript, [translate="no"]';

let current = 'yangi';
let observer = null;
// Har bir matn uçun asl (yangi alifbodagi) nusxa va biz yozgan natija.
const texts = new Map();
const attributes = new Map();

function convert(records, key, value, write) {
  const record = records.get(key);
  // Qiymat biz yozganidan farq qilsa, uni sayt kodi yangilagan: u yangi asl matn.
  const source = record && record.output === value ? record.source : value;
  const output = transliterate(source, current);
  records.set(key, { source, output });
  if (output !== value) write(output);
}

function convertText(node) {
  if (!node.data.trim() || node.parentElement?.closest(SKIPPED)) return;
  convert(texts, node, node.data, (output) => { node.data = output; });
}

function convertAttribute(element, name) {
  if (!element.hasAttribute(name) || element.closest(SKIPPED)) return;
  if (!attributes.has(element)) attributes.set(element, new Map());
  convert(attributes.get(element), name, element.getAttribute(name), (output) => element.setAttribute(name, output));
}

function convertTree(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    convertText(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) convertText(walker.currentNode);
  [root, ...root.querySelectorAll('[aria-label], [alt], [title]')].forEach((element) => {
    ATTRIBUTES.forEach((name) => convertAttribute(element, name));
  });
}

function forget(node) {
  if (node.isConnected) return;
  texts.delete(node);
  attributes.delete(node);
  node.childNodes.forEach(forget);
}

function handleMutations(mutations) {
  mutations.forEach((mutation) => {
    if (mutation.type === 'characterData') convertText(mutation.target);
    else if (mutation.type === 'attributes') convertAttribute(mutation.target, mutation.attributeName);
    else {
      mutation.removedNodes.forEach(forget);
      mutation.addedNodes.forEach((node) => { if (node.isConnected) convertTree(node); });
    }
  });
}

/** Butun sahifani tanlangan alifboga ötkazadi; keyin qöşilgan matnlar ham ögiriladi. */
export function setAlphabet(alphabet) {
  current = ALPHABETS.includes(alphabet) ? alphabet : 'yangi';
  observer?.disconnect();

  document.documentElement.dataset.alifbo = current;
  document.documentElement.lang = current === 'kirill' ? 'uz-Cyrl' : 'uz-Latn';
  document.querySelectorAll('title').forEach((title) => { if (title.parentElement === document.head) convertTree(title); });
  convertTree(document.body);

  if (current === 'yangi') {
    texts.clear();
    attributes.clear();
    return;
  }
  observer ??= new MutationObserver(handleMutations);
  observer.observe(document.body, {
    subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES
  });
}

/** `js/theme.js` öqib qöygan tanlovni qöllaydi va sahifani körsatadi. */
export function initAlphabet() {
  const saved = document.documentElement.dataset.alifbo;
  if (saved && saved !== 'yangi') setAlphabet(saved);
  document.documentElement.classList.remove('alifbo-kutilmoqda');
}
