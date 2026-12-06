const THEME_COLORS = {
  light: '#f6f7f2',
  dark: '#10251e'
};

/**
 * Kun/tun rejimini almashtirish tugmasini va brauzer theme-color metasini boshqaradi.
 */
export function initThemeToggle() {
  const themeButton = document.querySelector('.theme-toggle');
  if (!themeButton) return;

  const themeIcon = themeButton.querySelector('.theme-icon');
  const themeLabel = themeButton.querySelector('.theme-label');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    const isDark = document.documentElement.dataset.theme === 'dark';
    themeButton.setAttribute('aria-pressed', String(isDark));
    themeButton.setAttribute('aria-label', isDark ? 'Kun rejimiga ötiş' : 'Tun rejimiga ötiş');
    if (themeIcon) themeIcon.textContent = isDark ? '☀' : '☾';
    if (themeLabel) themeLabel.textContent = isDark ? 'Kun' : 'Tun';
    if (themeMeta) themeMeta.setAttribute('content', isDark ? THEME_COLORS.dark : THEME_COLORS.light);
  }

  syncThemeUI();

  themeButton.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    syncThemeUI();

    try {
      localStorage.setItem('halollik-theme', nextTheme);
    } catch (error) {
      console.warn('Tema sozlamasini saqlab bölmadi:', error);
    }
  });
}
