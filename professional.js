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
  if(typeof G!=='undefined') saved=new Set(G.map(w=>w[0]).filter(term=>saved.has(term)));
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

// Fondo compartido. Solo se decodifica el paisaje solicitado.
document.addEventListener('DOMContentLoaded',()=>{
 const scenes={
  explora:['selva','bruma','75%','23 49 34'],
  catalogo:['tema2','alas','39%','5 42 31'],
  practica:['noche','bosque','10%','13 43 39'],
  audioLab:['orilla','agua','65%','3 41 53'],
  games:['noche','luna','78%','3 28 46'],
  glosario:['biblioteca','polvo','12%','53 30 15'],
  modelos3d:['selva','bruma','35%','19 43 41'],
  fichasV7:['tema2','rocio','65%','5 39 30'],
  manualV6:['biblioteca','polvo','92%','41 28 17']
 };
 const targets=['cinema9',...Object.keys(scenes)].map(id=>document.getElementById(id)).filter(Boolean);
 const field=document.createElement('div');field.id='paisaje26';field.setAttribute('aria-hidden','true');
 field.innerHTML='<div class="vista26"></div><div class="vista26"></div><div class="velo26"></div><div class="haz26"></div><div class="onda26"></div><div class="alas26"><b></b><b></b></div>';
 document.body.prepend(field);
 const layers=field.querySelectorAll('.vista26');
 for(let n=0;n<22;n++){
  const dot=document.createElement('i');
  dot.style.cssText='left:'+((n*37+2)%100)+'%;top:'+((n*53+17)%98)+'%;--t:'+(7+n%8)+'s;--d:-'+(n*1.73)+'s;--r:'+(2+n%4)+'px';
  field.append(dot)
 }
 let active='',slot=0,delay26;
 function show(id){
  if(id===active)return;active=id;clearTimeout(delay26);
  field.classList.toggle('visible26',!!scenes[id]);
  if(!scenes[id])return;
  const [file,kind,x,tint]=scenes[id];
  field.dataset.kind=kind;field.style.setProperty('--tint26',tint);
  delay26=setTimeout(()=>{
  const img=new Image();
  img.onload=()=>{
   if(active!==id)return;
   const old=layers[slot],next=layers[slot=1-slot];
   next.style.backgroundImage='url("'+img.src+'")';next.style.backgroundPosition=x+' center';
   next.classList.add('current26');old.classList.remove('current26')
  };
  img.src=file+'.webp';
  },100);
 }
 function update(){
  const cut=innerHeight*.36;
  let chosen=targets[0];
  for(const el of targets){const r=el.getBoundingClientRect();if(r.height&&r.top<=cut)chosen=el}
  show(chosen.id);
  if(active!=='cinema9'&&!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   const box=chosen.getBoundingClientRect();
   const drift=Math.max(-1,Math.min(1,2*(cut-box.top)/Math.max(box.height,1)-1));
   const travel=Math.min(innerHeight*.043,43);
   const phase=(cut-box.top)/Math.max(1,innerHeight);
   field.style.setProperty('--drift26',(drift*travel).toFixed(1)+'px');
   field.style.setProperty('--zoom30',(1.04+.04*Math.sin(phase*1.25)).toFixed(4));
   field.style.setProperty('--mist30',(-Math.sin(phase*1.6)*travel*1.6).toFixed(1)+'px');
   field.style.setProperty('--light30',(Math.sin(phase*2)*travel*2).toFixed(1)+'px')
  }
 }
 let pending=false;
 function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;update()})}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pageshow',schedule);
 const observer=new ResizeObserver(schedule);targets.forEach(t=>observer.observe(t));
 document.addEventListener('visibilitychange',()=>field.classList.toggle('sleep26',document.hidden));
 update()
});
