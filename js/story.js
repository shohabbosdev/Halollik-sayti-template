const storyCards = [...document.querySelectorAll('.story-card')];
const storySelector = document.querySelector('.story-selector');
const storySelectButtons = [...storySelector.querySelectorAll('.story-select')];

storyCards.forEach((story) => {
  const scenes = [...story.querySelectorAll('.story-scene')];
  const storyProgress = story.querySelector('.story-progress');
  const storyFeedback = story.querySelector('.story-feedback');
  const storyReflection = story.querySelector('.story-reflection');
  const storyNext = story.querySelector('.story-next');
  const storyFinish = story.querySelector('.story-finish');
  const storyRestart = story.querySelector('.story-restart');
  let currentScene = 0;

  function updateProgress() {
    storyProgress.textContent = `${currentScene + 1} / ${scenes.length} · ${scenes[currentScene].dataset.name}`;
  }

  scenes.forEach((scene) => {
    const choices = scene.querySelectorAll('.story-choice');
    choices.forEach((choice) => {
      choice.disabled = false;
      choice.addEventListener('click', () => {
        choices.forEach((item) => item.setAttribute('aria-pressed', String(item === choice)));
        storyFeedback.textContent = choice.dataset.feedback;
        storyNext.hidden = choice.dataset.continue !== 'true';
        storyReflection.textContent = choice.dataset.reflection ?? '';
        storyReflection.hidden = !choice.dataset.reflection;
      });
    });
  });

  storyNext.addEventListener('click', () => {
    scenes[currentScene].hidden = true;
    storyFeedback.textContent = '';
    storyReflection.textContent = '';
    storyReflection.hidden = true;
    storyNext.hidden = true;
    currentScene += 1;

    if (currentScene === scenes.length) {
      storyProgress.textContent = 'Hikoya yakunlandi';
      storyFinish.hidden = false;
      storyFinish.querySelector('h3').focus();
      return;
    }

    updateProgress();
    scenes[currentScene].hidden = false;
    scenes[currentScene].querySelector('h3').focus();
  });

  storyRestart.addEventListener('click', () => {
    currentScene = 0;
    scenes.forEach((scene, index) => {
      scene.hidden = index !== 0;
      scene.querySelectorAll('.story-choice').forEach((choice) => choice.setAttribute('aria-pressed', 'false'));
    });
    storyFinish.hidden = true;
    storyNext.hidden = true;
    storyFeedback.textContent = '';
    storyReflection.textContent = '';
    storyReflection.hidden = true;
    updateProgress();
    scenes[0].querySelector('h3').focus();
  });
});

storySelectButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedId = button.getAttribute('aria-controls');
    storyCards.forEach((story) => {
      story.hidden = story.id !== selectedId;
    });
    storySelectButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  });
});

storySelector.hidden = false;
