import { AGE_GROUPS } from '../data/found-game-data.js';
import { setPressedState, updateFeedbackPanel, focusElement } from '../utils/dom.js';
import { shiftChoices } from '../utils/order.js';

/**
 * «Egasi noma’lum xazina» interaktiv mashqini boshqaradi.
 */
export function initFoundGame() {
  const foundGame = document.querySelector('#found-item-game');
  if (!foundGame) return;

  const ageSelector = foundGame.querySelector('.game-age-selector');
  const ageButtons = [...foundGame.querySelectorAll('.game-age-select')];
  const ageNote = foundGame.querySelector('.game-age-note');
  const startButton = foundGame.querySelector('.game-start');
  const intro = foundGame.querySelector('.game-intro');
  const board = foundGame.querySelector('.game-board');
  const progress = foundGame.querySelector('.game-progress');
  const question = foundGame.querySelector('.game-question');
  const prompt = foundGame.querySelector('.game-prompt');
  const choices = foundGame.querySelector('.game-choices');
  const feedback = foundGame.querySelector('.game-feedback');
  const reflection = foundGame.querySelector('.game-reflection');
  const nextButton = foundGame.querySelector('.game-next');
  const finish = foundGame.querySelector('.game-finish');
  const route = foundGame.querySelector('.game-route');
  const restartButton = foundGame.querySelector('.game-restart');

  let currentAge = '5-6';
  let currentStage = 0;
  let selectedActions = [];

  function clearStage() {
    updateFeedbackPanel(feedback, reflection);
    nextButton.hidden = true;
    choices.replaceChildren();
  }

  function showIntro() {
    currentStage = 0;
    selectedActions = [];
    clearStage();
    board.hidden = true;
    finish.hidden = true;
    intro.hidden = false;
    const activeButton = ageButtons.find((btn) => btn.dataset.age === currentAge) ?? null;
    setPressedState(ageButtons, activeButton);
    ageNote.textContent = AGE_GROUPS[currentAge].note;
  }

  function renderStage() {
    const stages = AGE_GROUPS[currentAge].stages;
    const stage = stages[currentStage];
    progress.textContent = `${currentStage + 1} / ${stages.length} · ${stage.name}`;
    question.textContent = stage.title;
    prompt.textContent = stage.prompt;
    clearStage();

    const choiceButtons = [];
    shiftChoices(stage.choices, currentStage).forEach((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'game-choice';
      button.setAttribute('aria-pressed', 'false');
      button.textContent = option.label;
      button.addEventListener('click', () => {
        setPressedState(choiceButtons, button);
        selectedActions[currentStage] = option.safe ? option.action : '';
        updateFeedbackPanel(feedback, reflection, option.feedback, option.reflection);
        nextButton.hidden = !option.safe;
      });
      choiceButtons.push(button);
      choices.append(button);
    });

    focusElement(question);
  }

  function startGame() {
    currentStage = 0;
    selectedActions = [];
    intro.hidden = true;
    finish.hidden = true;
    board.hidden = false;
    renderStage();
  }

  function finishGame() {
    board.hidden = true;
    finish.hidden = false;
    route.replaceChildren();
    selectedActions.forEach((action) => {
      if (!action) return;
      const item = document.createElement('li');
      item.textContent = action;
      route.append(item);
    });
    focusElement(finish.querySelector('h3'));
  }

  ageButtons.forEach((button) => {
    button.disabled = false;
    button.addEventListener('click', () => {
      if (button.dataset.age === currentAge) return;
      currentAge = button.dataset.age;
      showIntro();
    });
  });

  startButton.disabled = false;
  startButton.addEventListener('click', startGame);

  nextButton.addEventListener('click', () => {
    currentStage += 1;
    if (currentStage === AGE_GROUPS[currentAge].stages.length) {
      finishGame();
      return;
    }
    renderStage();
  });

  restartButton.addEventListener('click', startGame);

  if (ageSelector) ageSelector.hidden = false;
  showIntro();
}
