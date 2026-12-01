const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const themeButton = document.querySelector('.theme-toggle');
const themeIcon = themeButton.querySelector('.theme-icon');
const themeLabel = themeButton.querySelector('.theme-label');

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? 'Kun rejimiga ötiş' : 'Tun rejimiga ötiş');
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeLabel.textContent = isDark ? 'Kun' : 'Tun';
}

updateThemeButton();
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  updateThemeButton();
  try {
    localStorage.setItem('halollik-theme', theme);
  } catch (error) {
    console.warn('Tema sozlamasini saqlab bölmadi:', error);
  }
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Menyuni oçiş' : 'Menyuni yopiş');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Menyuni oçiş');
  }
});

const quizForm = document.querySelector('#quiz-form');
const quizResult = document.querySelector('#quiz-result');
const quizScore = document.querySelector('#quiz-score');
const quizFeedback = document.querySelector('#quiz-feedback');

quizForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const questions = quizForm.querySelectorAll('.quiz-question');
  let score = 0;
  quizFeedback.replaceChildren();

  questions.forEach((question) => {
    const selected = question.querySelector('input:checked');
    const isCorrect = selected && selected.value === question.dataset.answer;
    if (isCorrect) {
      score += 1;
    }

    const feedback = document.createElement('li');
    feedback.textContent = `${isCorrect ? 'Töğri.' : 'Qayta öylab köring.'} ${question.dataset.explanation}`;
    quizFeedback.append(feedback);
  });

  quizScore.textContent = `Natija: ${score} / ${questions.length}`;
  quizResult.hidden = false;
  quizResult.focus();
});

quizForm.addEventListener('reset', () => {
  quizResult.hidden = true;
  quizScore.textContent = '';
  quizFeedback.replaceChildren();
});
