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

reader.addEventListener('load', () => {
  const doc = reader.contentDocument;
  if (!doc) return;
  const viewer = doc.querySelector('#m3v');
  if (viewer && doc.querySelector('#m3bar')) {
    const rotate = doc.createElement('button');
    rotate.type = 'button';
    function rotation(on) {
      viewer.toggleAttribute('auto-rotate', on);
      rotate.textContent = on ? 'Pausar giro' : 'Activar giro';
    }
    rotation(viewer.hasAttribute('auto-rotate') && !matchMedia('(prefers-reduced-motion: reduce)').matches);
    rotate.onclick = () => rotation(!viewer.hasAttribute('auto-rotate'));
    doc.querySelector('#m3bar').append(rotate);
    doc.querySelector('#motionToggle')?.addEventListener('click', () => {
      if (doc.querySelector('#motionToggle').getAttribute('aria-pressed') === 'true') rotation(false);
    });
  }
  const grid = doc.querySelector('#ggrid');
  const tools = doc.querySelector('#glosario .gtools');
  const count = doc.querySelector('#gcount');
  if (!grid || !tools || !count) return;
  const key = 'araona.study.v1';
  let saved = new Set();
  let persistent = true;
  try { saved = new Set(JSON.parse(localStorage.getItem(key) || '[]')); }
  catch { persistent = false; }
  const filter = doc.createElement('button');
  filter.type = 'button';
  filter.className = 'study-filter';
  tools.append(filter);
  count.setAttribute('role', 'status');
  let onlySaved = false;
  filter.onclick = () => { onlySaved = !onlySaved; refresh(); };
  function refresh() {
    let visible = 0;
    const cards = grid.querySelectorAll('.gcard');
    cards.forEach(card => {
      const term = card.querySelector('h3')?.textContent;
      if (!term) return;
      const active = saved.has(term);
      card.hidden = onlySaved && !active;
      if (!card.hidden) visible++;
      let button = card.querySelector('.study-save');
      if (!button) {
        button = doc.createElement('button');
        button.type = 'button';
        button.className = 'study-save';
        card.append(button);
        button.onclick = () => {
          if (saved.has(term)) saved.delete(term);
          else saved.add(term);
          try { localStorage.setItem(key, JSON.stringify([...saved])); persistent = true; }
          catch { persistent = false; }
          refresh();
          if (card.hidden) filter.focus({preventScroll:true});
        };
      }
      button.textContent = active ? '★ Guardada' : '☆ Guardar para repasar';
      button.setAttribute('aria-label', 'Guardar para repasar ' + term);
      button.setAttribute('aria-pressed', String(active));
    });
    filter.textContent = '★ Solo guardadas (' + saved.size + ')';
    filter.setAttribute('aria-pressed', String(onlySaved));
    count.textContent = (onlySaved && !visible
      ? (saved.size ? 'No hay guardadas con estos filtros.' : 'Desactiva «Solo guardadas» para elegir tus palabras.')
      : visible + (visible === 1 ? ' entrada visible' : ' entradas visibles'))
      + (persistent ? '' : ' · Los cambios solo duran esta sesión.');
  }
  new MutationObserver(refresh).observe(grid, {childList:true});
  refresh();
});
