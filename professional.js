// Mantener el manual autónomo, incluidos sus recursos y scripts originales.
const reader = document.querySelector('#reader');
reader.src = 'manual.html' + location.search + location.hash;
window.addEventListener('hashchange', () => {
  const inner = reader.contentWindow;
  if (inner.location.hash !== location.hash) inner.location.hash = location.hash;
});

function enhance() {
  const doc = reader.contentDocument;
  if (!doc?.querySelector('#cinema9') || doc.querySelector('#professional')) return;
  const css = doc.createElement('link');
  css.id = 'professional';
  css.rel = 'stylesheet';
  css.href = 'professional.css';
  doc.head.append(css);
  const nav = doc.querySelector('header nav');
  nav.setAttribute('aria-label', 'Secciones del manual');
  const menu = doc.createElement('button');
  menu.id = 'menuToggle';
  menu.textContent = 'Menú';
  nav.id ||= 'sections';
  menu.setAttribute('aria-controls', nav.id);
  function open(value) {
    menu.setAttribute('aria-expanded', String(value));
    nav.classList.toggle('expanded', value);
  }
  open(false);
  nav.before(menu);
  menu.onclick = () => open(!nav.classList.contains('expanded'));
  doc.addEventListener('click', event => {
    if (!menu.contains(event.target)) open(false);
  });
  doc.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('expanded')) {
      open(false);
      menu.focus();
    }
  });
  const inner = reader.contentWindow;
  function sync() {
    const hash = inner.location.hash;
    if (hash !== location.hash) history.replaceState(null, '', location.pathname + location.search + hash);
    for (const a of nav.querySelectorAll('a')) {
      if (a.hash === hash) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  inner.addEventListener('hashchange', sync);
  sync();
}
reader.addEventListener('load', enhance);
const pending = setInterval(() => {
  if (reader.contentDocument?.querySelector('main')) {
    clearInterval(pending);
    enhance();
  }
}, 80);
setTimeout(() => clearInterval(pending), 15000);
