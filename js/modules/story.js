import { STORIES, STORY_GROUPS } from '../data/stories-data.js';
import { setPressedState, updateFeedbackPanel, focusElement } from '../utils/dom.js';
import { shiftChoices } from '../utils/order.js';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function agesLabel(ages) {
  const numbers = ages.flatMap((age) => age.split('-'));
  return `${numbers[0]}–${numbers.at(-1)} yoş`;
}

function buildStoryCard(storyData, isInitial) {
  const card = createEl('div', 'story-card');
  card.id = storyData.id;
  card.hidden = !isInitial;

  const progress = createEl('p', 'story-progress');
  progress.setAttribute('aria-live', 'polite');

  const feedback = createEl('div', 'story-feedback');
  feedback.setAttribute('role', 'status');
  feedback.setAttribute('aria-live', 'polite');

  const reflection = createEl('p', 'story-reflection');
  reflection.setAttribute('aria-live', 'polite');
  reflection.hidden = true;

  const nextButton = createEl('button', 'button button-primary story-next', 'Davom etiş');
  nextButton.type = 'button';
  nextButton.hidden = true;

  const finish = createEl('div', 'story-finish');
  finish.hidden = true;
  const finishTitle = createEl('h3', '', storyData.finish.title);
  finishTitle.tabIndex = -1;
  const finishDialogue = createEl('p', 'story-dialogue', storyData.finish.dialogue);
  const finishActions = createEl('div', 'story-finish-actions');

  const restartButton = createEl('button', 'button button-primary story-restart', 'Qayta boşlaş');
  restartButton.type = 'button';

  const finishLink = createEl('a', 'text-link', storyData.finish.linkText);
  finishLink.href = storyData.finish.linkHref;

  finishActions.append(restartButton, finishLink);
  finish.append(finishTitle, finishDialogue, finishActions);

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
  card.append(progress, ...sceneElements, feedback, reflection, nextButton, finish);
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

    const meta = createEl('span', '', agesLabel(storyData.ages));
    selectBtn.append(meta, document.createTextNode(storyData.selectorTitle));

    selectButtons.push(selectBtn);
    cards.push(buildStoryCard(storyData, isFirst));
  });

  function selectStory(button) {
    const selectedId = button.getAttribute('aria-controls');
    cards.forEach((card) => {
      card.hidden = card.id !== selectedId;
    });
    setPressedState(selectButtons, button);
  }

  selectButtons.forEach((button) => {
    button.addEventListener('click', () => selectStory(button));
  });

  const groups = createEl('div', 'story-groups');
  groups.setAttribute('role', 'group');
  groups.setAttribute('aria-label', 'Hikoyalar uçun yoşni tanlang');

  const groupButtons = STORY_GROUPS.map(({ name, ages }) => {
    const button = createEl('button', 'story-group', name);
    const groupStories = selectButtons.filter((_, index) => STORIES[index].ages.some((age) => ages.includes(age)));
    button.type = 'button';
    button.addEventListener('click', () => {
      setPressedState(groupButtons, button);
      // Tugmalar DOM’dan olinmaydi: qayta qöşilsa, matni ikkinçi marta ögirilib ketadi.
      selectButtons.forEach((item) => {
        item.hidden = !groupStories.includes(item);
      });
      // Şu guruhdagi hikoya oçiq bölsa, u joyida qoladi.
      selectStory(groupStories.find((item) => item.getAttribute('aria-pressed') === 'true') ?? groupStories[0]);
    });
    return button;
  });

  storySelector.replaceChildren(...selectButtons);
  groups.append(...groupButtons);
  storySelector.before(groups);
  groupButtons[STORY_GROUPS.findIndex(({ ages }) => ages.includes(STORIES[0].ages[0]))].click();
  storySelector.hidden = false;
  storyCardsRoot.replaceChildren(...cards);
}
