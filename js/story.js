const story = document.querySelector('#story');
const scenes = [...story.querySelectorAll('.story-scene')];
const storyProgress = story.querySelector('.story-progress');
const storyFeedback = story.querySelector('.story-feedback');
const storyNext = story.querySelector('.story-next');
const storyFinish = story.querySelector('.story-finish');
const storyRestart = story.querySelector('.story-restart');
const sceneNames = ['Topilma', 'Egasini izlaş', 'Xatoni tan oliş'];
let currentScene = 0;

scenes.forEach((scene) => {
  const choices = scene.querySelectorAll('.story-choice');
  choices.forEach((choice) => {
    choice.disabled = false;
    choice.addEventListener('click', () => {
      choices.forEach((item) => item.setAttribute('aria-pressed', String(item === choice)));
      storyFeedback.textContent = choice.dataset.feedback;
      storyNext.hidden = false;
    });
  });
});

storyNext.addEventListener('click', () => {
  scenes[currentScene].hidden = true;
  storyFeedback.textContent = '';
  storyNext.hidden = true;
  currentScene += 1;

  if (currentScene === scenes.length) {
    storyProgress.textContent = 'Hikoya yakunlandi';
    storyFinish.hidden = false;
    storyFinish.querySelector('h3').focus();
    return;
  }

  storyProgress.textContent = `${currentScene + 1} / ${scenes.length} · ${sceneNames[currentScene]}`;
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
  storyProgress.textContent = `1 / ${scenes.length} · ${sceneNames[0]}`;
  scenes[0].querySelector('h3').focus();
});
