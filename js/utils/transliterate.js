/**
 * Sayt matnlari yangi alifboda (ş, ç, ö, ğ) yozilgan. Bu modul ularni
 * amaldagi lotin (sh, ch, o‘, g‘) va kirill yozuviga ögiradi.
 */
export const ALPHABETS = ['yangi', 'amaldagi', 'kirill'];

const isUpper = (char) => Boolean(char) && char !== char.toLowerCase();
const isLower = (char) => Boolean(char) && char !== char.toUpperCase();

const DIGRAPHS = { ş: 'sh', ç: 'ch' };

function toCurrentLatin(text) {
  return text
    // Yangi alifboda alohida s + h (masalan, Ishoq) amaldagisida s’h böladi.
    .replace(/([sS])([hH])/g, '$1’$2')
    .replace(/[şç]/gi, (char, index, whole) => {
      const pair = DIGRAPHS[char.toLowerCase()];
      if (!isUpper(char)) return pair;
      const next = whole[index + 1];
      const previous = whole[index - 1];
      const allCaps = isUpper(next) || (!isLower(next) && isUpper(previous));
      return allCaps ? pair.toUpperCase() : pair[0].toUpperCase() + pair[1];
    })
    .replace(/ö/g, 'o‘').replace(/Ö/g, 'O‘')
    .replace(/ğ/g, 'g‘').replace(/Ğ/g, 'G‘');
}

const LETTERS = {
  a: 'а', b: 'б', c: 'с', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м',
  n: 'н', o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', w: 'в', x: 'х', y: 'й', z: 'з',
  ş: 'ш', ç: 'ч', ö: 'ў', ğ: 'ғ'
};
const IOTATED = { a: 'я', e: 'е', o: 'ё', u: 'ю' };
const VOWELS = 'aeiouö';
// Kirillda ham lotinça qoladigan sözlar.
const KEEP = /^(JavaScript|PDF|PWA|QR)$/i;

const matchCase = (source, target) => (isUpper(source) ? target.toUpperCase() : target);

function wordToCyrillic(word) {
  let result = '';
  for (let i = 0; i < word.length; i += 1) {
    const char = word[i];
    const lower = char.toLowerCase();
    const next = word[i + 1]?.toLowerCase();
    const previous = word[i - 1]?.toLowerCase();

    if (lower === 't' && /^tsiya/i.test(word.slice(i))) {
      result += matchCase(char, 'ц');
      i += 1;
    } else if (lower === 'y' && IOTATED[next]) {
      result += matchCase(char, IOTATED[next]);
      i += 1;
    } else if (lower === 'e' && (!previous || VOWELS.includes(previous))) {
      result += matchCase(char, 'э');
    } else if (char === '’') {
      result += 'ъ';
    } else {
      result += LETTERS[lower] ? matchCase(char, LETTERS[lower]) : char;
    }
  }
  return result;
}

function toCyrillic(text) {
  return text.replace(/[a-zşçöğ]+(?:’[a-zşçöğ]+)*/gi, (word) => {
    const [stem, ...suffix] = word.split('’');
    if (KEEP.test(stem)) return [stem, ...suffix.map(wordToCyrillic)].join('’');
    return wordToCyrillic(word);
  });
}

/**
 * @param {string} text yangi alifbodagi matn
 * @param {string} alphabet `ALPHABETS` dan biri
 */
export function transliterate(text, alphabet) {
  if (alphabet === 'amaldagi') return toCurrentLatin(text);
  if (alphabet === 'kirill') return toCyrillic(text);
  return text;
}
