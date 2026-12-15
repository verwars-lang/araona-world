(() => {
  const doc = document;
  const nav = doc.querySelector('header nav');
  nav.setAttribute('aria-label', 'Secciones del manual');
  const menu = doc.createElement('button');
  menu.id = 'menuToggle';
  menu.textContent = 'Menú';
  menu.type='button';
  nav.id ||= 'sections';
  menu.setAttribute('aria-controls', nav.id);
  function open(value) {
    menu.setAttribute('aria-expanded', String(value));
    nav.classList.toggle('expanded', value);
    nav.hidden=!value;
    menu.textContent=value?'Cerrar':'Menú';
  }
  open(false);
  nav.before(menu);
  menu.onclick = () => open(!nav.classList.contains('expanded'));
  doc.addEventListener('click', event => {
    if (nav.hidden || menu.contains(event.target)) return;
    if(nav.contains(event.target)&&!event.target.closest('a'))return;
    open(false);
  });
  doc.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('expanded')) {
      open(false);
      menu.focus();
    }
  });
  doc.addEventListener('focusin',e=>{
    if(!nav.hidden && !nav.contains(e.target) && !menu.contains(e.target))open(false);
  });
  menu.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();open(true);nav.querySelector('a').focus()}
  });
  const inner = window;
  function sync() {
    const hash = inner.location.hash || '#cinema9';
    for (const a of doc.querySelectorAll('#quick25 a, #sections a')) {
      if (a.hash === hash) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  inner.addEventListener('hashchange', sync);
  inner.addEventListener('popstate',sync);
  sync();
})();
document.addEventListener('DOMContentLoaded', () => {
  const doc = document;
  if (!doc) return;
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

document.addEventListener('DOMContentLoaded', () => {
  const doc = document;
  if (!doc) return;
  const player = doc.querySelector('#araPlayer');
  const slow = doc.querySelector('#slowAudio');
  if (player && slow) {
    slow.addEventListener('click', () => {
      player.defaultPlaybackRate = player.playbackRate;
      slow.setAttribute('aria-pressed', String(player.playbackRate !== 1));
    });
    const list = doc.querySelector('#audioList');
    const status = doc.createElement('p');
    status.id = 'audioResults';
    status.setAttribute('role', 'status');
    list.before(status);
    function results() {
      const total = list.querySelectorAll('button').length;
      status.textContent = total ? total + (total === 1 ? ' grabación' : ' grabaciones') : 'Sin resultados. Prueba otra palabra.';
    }
    new MutationObserver(results).observe(list, {childList:true});
    results();
  }
  doc.addEventListener('play', event => {
    if (event.target.tagName !== 'AUDIO') return;
    for (const other of doc.querySelectorAll('audio')) {
      if (other !== event.target && !other.paused) other.pause();
    }
  }, true);
  const board = doc.querySelector('#gameBoard');
  if (!board) return;
  function updateBoard() {
    for (const mode of doc.querySelectorAll('#gameModes button')) {
      mode.setAttribute('aria-pressed', String(mode.classList.contains('active')));
    }
    for (const card of board.querySelectorAll('button[aria-label]')) {
      const label = card.dataset.number ||= card.getAttribute('aria-label');
      const value = card.querySelector('img')?.alt || card.textContent;
      card.setAttribute('aria-label', label + (value === '?' ? ', oculta' : ', ' + value)
        + (card.disabled ? ', pareja encontrada' : ''));
    }
  }
  new MutationObserver(updateBoard).observe(board, {subtree:true, childList:true, attributes:true, attributeFilter:['disabled']});
  updateBoard();
});

window.addEventListener('load',()=>{
  const topic=new URLSearchParams(location.search).get('tema');
  if(!/^[0-4]$/.test(topic))return;
  const filters=document.querySelectorAll('#gfilters button');
  const selected=filters[Number(topic)+1];
  if(!selected)return;
  selected.click();
  document.querySelector('#glosario').scrollIntoView({behavior:'instant'});
});
