import { STORIES } from '../data/stories-data.js';
import { QUIZ_QUESTIONS } from '../data/quiz-data.js';
import { AGE_GROUPS } from '../data/found-game-data.js';
import { shiftChoices } from './order.js';

const LETTERS = ['A', 'B', 'D', 'E'];
const DEFAULT_QUESTION = 'Nega şunday qaror qildingiz?';

function toCard({ source, title, text, choices }, index) {
  const recommended = choices.find((choice) => choice.recommended);
  return {
    number: index + 1,
    source,
    title,
    text,
    question: recommended?.reflection ?? DEFAULT_QUESTION,
    choices: shiftChoices(choices, index).map((choice, position) => ({ ...choice, letter: LETTERS[position] }))
  };
}

function situationsForAge(age) {
  const game = AGE_GROUPS[age].stages.map((stage) => ({
    topic: 'Topilma',
    source: `Topilma · ${stage.name}`,
    title: stage.title,
    text: stage.prompt,
    choices: stage.choices.map(({ label, feedback, reflection, safe }) => ({ label, feedback, reflection, recommended: safe }))
  }));

  const stories = STORIES.filter((story) => story.ages.includes(age)).flatMap((story) =>
    story.scenes.map((scene) => ({
      topic: story.selectorTitle,
      source: `${story.selectorTitle} · ${scene.name}`,
      title: scene.title,
      text: scene.dialogue,
      choices: scene.choices.map(({ label, feedback, reflection, continueStory }) => ({
        label, feedback, reflection, recommended: continueStory
      }))
    })));

  const quiz = age !== '7-10' ? [] : QUIZ_QUESTIONS.map((question) => ({
    topic: 'Mini-test',
    source: 'Mini-test',
    title: 'Siz nima qilasiz?',
    text: question.legend,
    choices: question.options.map(({ label, feedback }) => ({ label, feedback, recommended: false }))
  }));

  return [...game, ...stories, ...quiz];
}

/**
 * Tanlangan yoş guruhi uçun saytdagi vaziyatlardan kartoçkalar yiğadi.
 * @param {string} age `AGE_GROUPS` kaliti
 * @param {string} [topic] berilsa, faqat şu mavzu kartoçkalari
 */
export function cardsForAge(age, topic) {
  return situationsForAge(age).filter((situation) => !topic || situation.topic === topic).map(toCard);
}

/** Yoş guruhidagi mavzular, saytdagi tartibda. */
export function topicsForAge(age) {
  return [...new Set(situationsForAge(age).map((situation) => situation.topic))];
}
