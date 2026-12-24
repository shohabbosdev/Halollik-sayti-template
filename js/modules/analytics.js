const LIVE_HOSTS = ['www.halollik.uz', 'halollik.uz'];

/**
 * Vercel Web Analytics: sahifa neça marta oçilganini sanaydi, cookie işlatmaydi.
 * Bolalarning javoblari va tanlovlari yuborilmaydi. Faqat jonli saytda işlaydi.
 */
export function initAnalytics() {
  if (!LIVE_HOSTS.includes(window.location.hostname)) return;

  window.va = window.va || ((...args) => { (window.vaq = window.vaq || []).push(args); });
  // Manzildagi qöşimça qismlar (? va # dan keyingisi) yuborilmaydi.
  window.va('beforeSend', (event) => ({ ...event, url: event.url.split(/[?#]/)[0] }));

  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.defer = true;
  document.head.append(script);
}
