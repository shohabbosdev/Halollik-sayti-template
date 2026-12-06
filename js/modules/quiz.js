import { QUIZ_QUESTIONS } from '../data/quiz-data.js';
import { focusElement } from '../utils/dom.js';

function buildQuestionFieldset(question) {
  const fieldset = document.createElement('fieldset');
  fieldset.className = 'quiz-question';

  const legend = document.createElement('legend');
  const numSpan = document.createElement('span');
  numSpan.className = 'question-number';
  numSpan.textContent = question.number;
  legend.append(numSpan, document.createTextNode(` ${question.legend}`));
  fieldset.append(legend);

  question.options.forEach((opt) => {
    const label = document.createElement('label');
    label.className = 'quiz-option';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = question.name;
    input.value = opt.value;
    if (opt.required) input.required = true;
    input.dataset.feedback = opt.feedback;

    const span = document.createElement('span');
    span.textContent = opt.label;

    label.append(input, span);
    fieldset.append(label);
  });

  return fieldset;
}

/**
 * Mini-test savollarini yaratadi va javob izohlarini boshqaradi.
 */
export function initQuiz() {
  const quizForm = document.querySelector('#quiz-form');
  const quizQuestionsRoot = document.querySelector('#quiz-questions-root');
  const quizResult = document.querySelector('#quiz-result');
  const quizSummary = document.querySelector('#quiz-summary');
  const quizFeedback = document.querySelector('#quiz-feedback');
  if (!quizForm || !quizQuestionsRoot || !quizResult || !quizSummary || !quizFeedback) return;

  const fieldsets = QUIZ_QUESTIONS.map(buildQuestionFieldset);
  quizQuestionsRoot.replaceChildren(...fieldsets);

  quizForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const questions = quizForm.querySelectorAll('.quiz-question');
    quizFeedback.replaceChildren();

    questions.forEach((question) => {
      const selected = question.querySelector('input:checked');
      if (!selected) return;
      const feedback = document.createElement('li');
      feedback.textContent = selected.dataset.feedback ?? '';
      quizFeedback.append(feedback);
    });

    quizSummary.textContent = 'Keling, javoblaringiz haqida birga öylaymiz.';
    quizResult.hidden = false;
    focusElement(quizResult);
  });

  quizForm.addEventListener('reset', () => {
    quizResult.hidden = true;
    quizSummary.textContent = '';
    quizFeedback.replaceChildren();
  });
}
