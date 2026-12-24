import { STORIES } from '../data/stories-data.js';
import { setPressedState, updateFeedbackPanel, focusElement } from '../utils/dom.js';
import { shiftChoices } from '../utils/order.js';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildStoryCard(storyData, isInitial) {
  const card = createEl('div', 'story-card');
  card.id = storyData.id;
  card.hidden = !isInitial;

  const label = createEl('p', 'story-label', storyData.label);
  const progress = createEl('p', 'story-progress');
  progress.setAttribute('aria-live', 'polite');

  const feedback = createEl('div', 'story-feedback');
  feedback.setAttribute('role', 'status');
  feedback.setAttribute('aria-live', 'polite');

  const reflection = createEl('p', 'story-reflection');
  reflection.setAttribute('aria-live', 'polite');
  reflection.hidden = true;

  const nextButton = createEl('button', 'button button-primary story-next');
  nextButton.type = 'button';
  nextButton.hidden = true;
  nextButton.innerHTML = 'Davom etiş <span class="arrow" aria-hidden="true">→</span>';

  const finish = createEl('div', 'story-finish');
  finish.hidden = true;
  const finishSpeaker = createEl('p', 'story-speaker', 'HIKOYANING YAKUNI');
  const finishTitle = createEl('h3', '', storyData.finish.title);
  finishTitle.tabIndex = -1;
  const finishDialogue = createEl('p', 'story-dialogue', storyData.finish.dialogue);
  const finishActions = createEl('div', 'story-finish-actions');

  const restartButton = createEl('button', 'button button-primary story-restart');
  restartButton.type = 'button';
  restartButton.innerHTML = 'Qayta boşlaş <span class="arrow" aria-hidden="true">↺</span>';

  const finishLink = createEl('a', 'text-link');
  finishLink.href = storyData.finish.linkHref;
  finishLink.innerHTML = `${storyData.finish.linkText} <span aria-hidden="true">→</span>`;

  finishActions.append(restartButton, finishLink);
  finish.append(finishSpeaker, finishTitle, finishDialogue, finishActions);

  let currentScene = 0;

  function updateProgress() {
    progress.textContent = `${currentScene + 1} / ${storyData.scenes.length} · ${storyData.scenes[currentScene].name}`;
  }

  const sceneElements = storyData.scenes.map((sceneData, index) => {
    const sceneEl = createEl('div', 'story-scene');
    sceneEl.dataset.name = sceneData.name;
    sceneEl.hidden = index !== 0;

    const speaker = createEl('p', 'story-speaker', sceneData.speaker);
    const title = createEl('h3', '', sceneData.title);
    title.tabIndex = -1;
    const dialogue = createEl('p', 'story-dialogue', sceneData.dialogue);

    const choicesGroup = createEl('div', 'story-choices');
    choicesGroup.setAttribute('role', 'group');
    choicesGroup.setAttribute('aria-label', sceneData.ariaLabel);

    const choiceButtons = shiftChoices(sceneData.choices, index).map((choiceData) => {
      const btn = createEl('button', 'story-choice', choiceData.label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', () => {
        setPressedState(choiceButtons, btn);
        updateFeedbackPanel(feedback, reflection, choiceData.feedback, choiceData.reflection ?? '');
        nextButton.hidden = !choiceData.continueStory;
      });
      return btn;
    });

    choicesGroup.append(...choiceButtons);
    sceneEl.append(speaker, title, dialogue, choicesGroup);
    return sceneEl;
  });

  nextButton.addEventListener('click', () => {
    sceneElements[currentScene].hidden = true;
    updateFeedbackPanel(feedback, reflection);
    nextButton.hidden = true;
    currentScene += 1;

    if (currentScene === sceneElements.length) {
      progress.textContent = 'Hikoya yakunlandi';
      finish.hidden = false;
      focusElement(finishTitle);
      return;
    }

    updateProgress();
    sceneElements[currentScene].hidden = false;
    focusElement(sceneElements[currentScene].querySelector('h3'));
  });

  restartButton.addEventListener('click', () => {
    currentScene = 0;
    sceneElements.forEach((sceneEl, index) => {
      sceneEl.hidden = index !== 0;
      setPressedState(sceneEl.querySelectorAll('.story-choice'), null);
    });
    finish.hidden = true;
    nextButton.hidden = true;
    updateFeedbackPanel(feedback, reflection);
    updateProgress();
    focusElement(sceneElements[0].querySelector('h3'));
  });

  updateProgress();
  card.append(label, progress, ...sceneElements, feedback, reflection, nextButton, finish);
  return card;
}

/**
 * Interaktiv hikoyalar bo‘limini ma’lumotlar asosida yaratadi va boshqaradi.
 */
export function initStories() {
  const storySelector = document.querySelector('.story-selector');
  const storyCardsRoot = document.querySelector('#story-cards-root');
  if (!storySelector || !storyCardsRoot) return;

  const cards = [];
  const selectButtons = [];

  STORIES.forEach((storyData, index) => {
    const isFirst = index === 0;
    const selectBtn = createEl('button', 'story-select');
    selectBtn.type = 'button';
    selectBtn.setAttribute('aria-controls', storyData.id);
    selectBtn.setAttribute('aria-pressed', String(isFirst));

    const meta = createEl('span', '', storyData.selectorMeta);
    selectBtn.append(meta, document.createTextNode(storyData.selectorTitle));

    selectButtons.push(selectBtn);
    cards.push(buildStoryCard(storyData, isFirst));
  });

  selectButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedId = button.getAttribute('aria-controls');
      cards.forEach((card) => {
        card.hidden = card.id !== selectedId;
      });
      setPressedState(selectButtons, button);
    });
  });

  storySelector.replaceChildren(...selectButtons);
  storySelector.hidden = false;
  storyCardsRoot.replaceChildren(...cards);
}
