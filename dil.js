// Sayfada iki dil de var; tarayıcının diline göre biri açılır, düğmeyle değişir. Adresin sonuna #tr ya da #en yazınca o dil açılır.
{
  const parts = document.querySelectorAll('[data-dil]'), buttons = document.querySelectorAll('.dil button');
  const show = d => { parts.forEach(e => e.hidden = e.dataset.dil !== d); buttons.forEach(b => b.setAttribute('aria-pressed', b.value === d)); document.documentElement.lang = d; };
  const wanted = () => location.hash === '#tr' ? 'tr' : location.hash === '#en' ? 'en' : (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  buttons.forEach(b => b.onclick = () => { history.replaceState(null, '', '#' + b.value); show(b.value); });
  addEventListener('hashchange', () => show(wanted())); show(wanted());
}
