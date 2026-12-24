// Sahifa çizilişidan oldin saqlangan sozlamalarni qöllaydi.
(() => {
  const root = document.documentElement;

  function read(key, allowed) {
    try {
      const value = localStorage.getItem(key);
      return allowed.includes(value) ? value : null;
    } catch (error) {
      console.warn('Sozlamani öqib bölmadi:', error);
      return null;
    }
  }

  root.dataset.theme = read('halollik-theme', ['light', 'dark'])
    ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.matn = read('halollik-matn', ['oddiy', 'katta', 'eng-katta']) ?? 'oddiy';
  root.dataset.alifbo = read('halollik-alifbo', ['yangi', 'amaldagi', 'kirill']) ?? 'amaldagi';

  if (root.dataset.alifbo !== 'yangi') {
    // Matn ögirilgunça sahifa yaşiriladi; skript yuklanmasa ham körinib qoladi.
    root.classList.add('alifbo-kutilmoqda');
    setTimeout(() => root.classList.remove('alifbo-kutilmoqda'), 1500);
  }
})();
