(() => {
  const doc = document;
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
  const inner = window;
  function sync() {
    const hash = inner.location.hash;
    for (const a of nav.querySelectorAll('a')) {
      if (a.hash === hash) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  inner.addEventListener('hashchange', sync);
  sync();
})();
document.addEventListener('DOMContentLoaded', () => {
  const doc = document;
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

// Lightweight software rendering for the 25 bundled, single-mesh GLBs.
document.addEventListener('DOMContentLoaded', async () => {
  const viewer = document.querySelector('#m3v');
  if (!viewer) return;
  if (location.protocol!=='file:' && document.createElement('canvas').getContext('webgl2')) {
    try {
      await import('https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js');
      if(customElements.get('model-viewer')) return;
    } catch {}
  }
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:clamp(260px,53svh,540px);touch-action:none;display:block;cursor:grab';
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label','Figura 3D. Arrastra o usa las flechas para girar.');
  viewer.style.display = 'none';
  viewer.after(canvas);
  const ctx = canvas.getContext('2d'), sel = document.querySelector('#m3sel');
  const info = document.querySelector('#m3info'), bar = document.querySelector('#m3prog');
  const spin = document.querySelector('#m3bar button:last-child');
  if (spin && spin.textContent.includes('giro')) spin.hidden = true;
  let vertices=[], faces=[], yaw=.48, pitch=.28, drag, serial=0;
  function draw() {
    const w=canvas.width,h=canvas.height;
    ctx.clearRect(0,0,w,h);
    const c=Math.cos(yaw),s=Math.sin(yaw),a=Math.cos(pitch),b=Math.sin(pitch);
    const factor=+document.querySelector('#zoom17').value/100;const pts=vertices.map(([x,y,z])=>{x*=factor;y*=factor;z*=factor;
      const t=z*c-x*s;
      return [w/2+x*c+z*s,h/2-y*a+t*b,t*a+y*b];
    });
    const list=[];
    for (const [i,j,k,color] of faces) {
      const p=pts[i],q=pts[j],r=pts[k];
      const [x,y,z]=q.map((v,l)=>v-p[l]),[u,v,t]=r.map((n,l)=>n-p[l]);
      const nx=y*t-z*v,ny=z*u-x*t,nz=x*v-y*u;
      if(nz>=0)continue;
      const light=.64+.42*Math.max(0,(.36*nx+.64*ny-.67*nz)/Math.hypot(nx,ny,nz));
      list.push([p[2]+q[2]+r[2],p,q,r,'rgb('+color.map(v=>Math.round(v*light)).join(',')+')']);
    }
    list.sort((a,b)=>a[0]-b[0]);
    for(const [,p,q,r,color] of list){
      ctx.fillStyle=ctx.strokeStyle=color;ctx.lineWidth=.7;ctx.beginPath();
      ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.lineTo(r[0],r[1]);ctx.closePath();ctx.fill();ctx.stroke();
    }
  }
  window.addEventListener('museum-optics',draw);
  window.addEventListener('museum-reset',()=>{yaw=.48;pitch=.28;draw()});
  function reset() {serial++;vertices=[];faces=[];draw();bar.style.width='0';}
  sel.addEventListener('change',reset);
  const jump=window.open3d;
  if(jump) window.open3d=i=>{reset();jump(i)};
  document.querySelector('#m3load').onclick=async()=>{
    reset();
    const token=serial, name=sel.selectedOptions[0].textContent;
    info.textContent='Cargando figura…';
    try {
      const path='figuras/'+String(sel.selectedIndex).padStart(2,'0')+'.glb';
      const res=await fetch(window.pack17?.[path]||path);
      if(!res.ok)throw Error();
      const data=await res.arrayBuffer();
      if(token!==serial)return;
      const len=new DataView(data).getUint32(12,true);
      const gltf=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,len)));
      function read(n,T,size){
        const acc=gltf.accessors[n],view=gltf.bufferViews[acc.bufferView];
        return new T(data,28+len+(view.byteOffset||0)+(acc.byteOffset||0),acc.count*size);
      }
      const indices=read(0,Uint32Array,1), pos=read(1,Float32Array,3), colors=read(2,Uint8Array,4);
      const {min,max}=gltf.accessors[1];
      canvas.width=Math.round(canvas.clientWidth*2);canvas.height=Math.round(canvas.clientHeight*2);
      const scale=.86*Math.min(canvas.width,canvas.height)/Math.hypot(...max.map((n,i)=>n-min[i]));
      for(let i=0;i<pos.length;i+=3)vertices.push(min.map((n,j)=>(pos[i+j]-(n+max[j])/2)*scale));
      for(let i=0;i<indices.length;i+=3){
        const offset=4*indices[i];
        faces.push([indices[i],indices[i+1],indices[i+2],Array.from(colors.slice(offset,offset+3))]);
      }
      draw();bar.style.width='100%';info.textContent=name+' · Arrastra o usa las flechas para girar la figura.';
    } catch {if(token===serial) info.textContent='No se pudo abrir la figura. Vuelve a intentar la carga.';}
  };
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onpointermove=e=>{
    if(!drag)return;
    yaw+=(e.clientX-drag[0])*.012;pitch+=(e.clientY-drag[1])*.012;
    drag=[e.clientX,e.clientY];draw();
  };
  canvas.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();yaw+=.14*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));
    pitch+=.14*((e.key==='ArrowDown')-(e.key==='ArrowUp'));draw();
  };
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
