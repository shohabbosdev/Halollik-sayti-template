import test from 'node:test';
import assert from 'node:assert/strict';
import { transliterate } from '../js/utils/transliterate.js';

const CASES = [
  // yangi, amaldagi, kirill
  ['Işonç özimizdan boşlanadi.', 'Ishonch o‘zimizdan boshlanadi.', 'Ишонч ўзимиздан бошланади.'],
  ['Egasi noma’lum xazina', 'Egasi noma’lum xazina', 'Эгаси номаълум хазина'],
  ['Yoş guruhi · Yaxşi yöl', 'Yosh guruhi · Yaxshi yo‘l', 'Ёш гуруҳи · Яхши йўл'],
  ['Maşğulot yeçimi qayerda?', 'Mashg‘ulot yechimi qayerda?', 'Машғулот ечими қаерда?'],
  ['MAKTAB YOŞI', 'MAKTAB YOSHI', 'МАКТАБ ЁШИ'],
  ['3–4 YOŞ', '3–4 YOSH', '3–4 ЁШ'],
  ['Şaxsiy, Çunki', 'Shaxsiy, Chunki', 'Шахсий, Чунки'],
  ['Asosiy navigatsiya', 'Asosiy navigatsiya', 'Асосий навигация'],
  ['PDF saqlaş, JavaScript’ni', 'PDF saqlash, JavaScript’ni', 'PDF сақлаш, JavaScript’ни'],
  ['“Nega?” deb aytsak', '“Nega?” deb aytsak', '“Нега?” деб айтсак'],
  ['Ishoq', 'Is’hoq', 'Исҳоқ']
];

test('uç alifbo ham töğri ögiriladi', () => {
  for (const [source, latin, cyrillic] of CASES) {
    assert.equal(transliterate(source, 'yangi'), source);
    assert.equal(transliterate(source, 'amaldagi'), latin);
    assert.equal(transliterate(source, 'kirill'), cyrillic);
  }
});
