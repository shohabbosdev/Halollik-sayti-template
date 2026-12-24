import { initThemeToggle } from './modules/theme-toggle.js';
import { initNavigation } from './modules/navigation.js';
import { initQuiz } from './modules/quiz.js';
import { initStories } from './modules/story.js';
import { initFoundGame } from './modules/found-game.js';
import { initPrint } from './modules/print.js';
import { initAlphabet } from './modules/alphabet.js';
import { initSettings } from './modules/settings.js';
import { initWinter } from './modules/winter.js';
import { initAnalytics } from './modules/analytics.js';

initThemeToggle();
initNavigation();
initQuiz();
initStories();
initFoundGame();
initPrint();
initSettings();
initWinter();
initAlphabet();
initAnalytics();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.warn('Service Worker röyxatdan ötmadi:', error);
    });
  });
}
