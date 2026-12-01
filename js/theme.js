let savedTheme;
try {
  savedTheme = localStorage.getItem('halollik-theme');
} catch (error) {
  console.warn('Tema sozlamasini öqib bölmadi:', error);
}
document.documentElement.dataset.theme = savedTheme === 'light' || savedTheme === 'dark'
  ? savedTheme
  : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
