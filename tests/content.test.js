import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { STORIES, STORY_GROUPS } from '../js/data/stories-data.js';
import { QUIZ_QUESTIONS } from '../js/data/quiz-data.js';
import { AGE_GROUPS } from '../js/data/found-game-data.js';
import { cardsForAge, topicsForAge } from '../js/utils/cards.js';
import { shiftChoices } from '../js/utils/order.js';
import { isWinter } from '../js/modules/winter.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

function strings(value) {
  if (typeof value === 'string') return [value];
  return value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
}

test('har bir hikoyani oxirigaça ötiş mumkin', () => {
  assert.equal(new Set(STORIES.map((story) => story.id)).size, STORIES.length);
  for (const story of STORIES) {
    assert.ok(story.finish.title && story.finish.dialogue);
    for (const scene of story.scenes) {
      assert.ok(scene.choices.some((choice) => choice.continueStory), `${story.id}: ${scene.name}`);
      assert.ok(scene.choices.every((choice) => choice.label && choice.feedback), `${story.id}: ${scene.name}`);
    }
  }
});

test('öyinning har bir bosqiçida xavfsiz tanlov va yakun uçun matn bor', () => {
  for (const [age, group] of Object.entries(AGE_GROUPS)) {
    for (const stage of group.stages) {
      const safe = stage.choices.filter((choice) => choice.safe);
      assert.ok(safe.length > 0, `${age}: ${stage.name}`);
      assert.ok(safe.every((choice) => choice.action), `${age}: ${stage.name}`);
      assert.ok(stage.choices.every((choice) => choice.feedback && choice.reflection), `${age}: ${stage.name}`);
    }
  }
});

test('kartoçkalar har yoş uçun töliq va töğri javob doim bir harfda emas', () => {
  for (const age of Object.keys(AGE_GROUPS)) {
    const cards = cardsForAge(age);
    assert.ok(cards.length >= 4, age);
    assert.ok(cards.every((card) => card.title && card.text && card.question && card.choices.every((c) => c.letter && c.feedback)), age);
    const firstRecommended = cards.map((card) => card.choices.findIndex((choice) => choice.recommended)).filter((i) => i >= 0);
    assert.ok(new Set(firstRecommended).size > 1, age);
  }
  assert.ok(STORIES.every((story) => story.ages.every((age) => age in AGE_GROUPS)));
});

test('mavzular birga yoş guruhining hamma kartoçkalarini qamraydi', () => {
  for (const age of Object.keys(AGE_GROUPS)) {
    const counts = topicsForAge(age).map((topic) => cardsForAge(age, topic).length);
    assert.ok(counts.every((count) => count > 0), age);
    assert.equal(counts.reduce((sum, count) => sum + count, 0), cardsForAge(age).length, age);
  }
  assert.equal(cardsForAge('7-10', 'Ortiqça qaytim')[0].number, 1);
});

test('sahifa hamma modullarni oldindan yuklaydi', () => {
  const html = readFileSync(new URL('index.html', root), 'utf8');
  for (const folder of ['modules', 'data', 'utils']) {
    for (const file of readdirSync(new URL(`js/${folder}/`, root))) {
      assert.ok(html.includes(`<link rel="modulepreload" href="js/${folder}/${file}">`), file);
    }
  }
});

test('har bir hikoya röyxatdagi bitta yoş guruhiga tuşadi', () => {
  for (const story of STORIES) {
    const groups = STORY_GROUPS.filter(({ ages }) => story.ages.some((age) => ages.includes(age)));
    assert.equal(groups.length, 1, story.id);
  }
});

test('hikoya va öyinda tavsiya etilgan javob doim birinçi turmaydi', () => {
  const sets = [
    ...STORIES.map((story) => story.scenes.map((scene) => scene.choices.map((choice) => choice.continueStory))),
    ...Object.values(AGE_GROUPS).map((group) => group.stages.map((stage) => stage.choices.map((choice) => choice.safe)))
  ];
  for (const scenes of sets) {
    const firsts = scenes.map((choices, index) => shiftChoices(choices, index)[0]);
    assert.ok(firsts.includes(false));
  }
});

test('qiş bezagi yanvar oxirida tugaydi', () => {
  assert.equal(isWinter(new Date(2027, 0, 31, 23, 59)), true);
  assert.equal(isWinter(new Date(2027, 1, 1)), false);
});

test('testdagi har bir javobning izohi bor', () => {
  assert.equal(new Set(QUIZ_QUESTIONS.map((question) => question.name)).size, QUIZ_QUESTIONS.length);
  for (const question of QUIZ_QUESTIONS) assert.ok(question.options.every((option) => option.label && option.feedback));
});

test('matnlarda eski yozuv (sh, ch, o‘, g‘) aralaşmagan', () => {
  const ids = new Set(STORIES.map((story) => story.id));
  const texts = strings([STORIES, AGE_GROUPS]).filter((text) => !ids.has(text) && !text.startsWith('#'));
  for (const question of QUIZ_QUESTIONS) {
    texts.push(question.legend, ...question.options.flatMap((option) => [option.label, option.feedback]));
  }
  assert.deepEqual(texts.filter((text) => /sh|ch|[og][‘ʻ']|İ/i.test(text.replace(/İ/g, 'ch'))), []);
});

test('oflayn röyxatdagi fayllar mavjud va barça modullar unda bor', () => {
  const listed = [...read('sw.js').matchAll(/^ {2}'(\/[^']*)'/gm)].map((match) => match[1]);
  for (const path of listed.filter((path) => path !== '/')) assert.ok(existsSync(new URL(`.${path}`, root)), path);
  for (const folder of ['js', 'js/modules', 'js/utils', 'js/data', 'assets/fonts']) {
    for (const file of readdirSync(new URL(folder, root)).filter((name) => /\.(js|woff2)$/.test(name))) {
      assert.ok(listed.includes(`/${folder}/${file}`), `sw.js da yöq: ${folder}/${file}`);
    }
  }
});

test('sahifalar taşqi serverdan heç narsa yuklamaydi', () => {
  for (const page of ['index.html', '404.html', 'css/style.css']) {
    assert.doesNotMatch(read(page), /(?:src|href)="https?:\/\/(?!www\.halollik\.uz)|url\(["']?https?:/);
  }
});
