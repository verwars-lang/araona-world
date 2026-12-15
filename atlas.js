document.addEventListener("DOMContentLoaded",()=>{
const by=id=>document.getElementById(id),one=s=>document.querySelector(s);
function add(tag,p,text='',id=''){const e=document.createElement(tag);e.textContent=text;if(id)e.id=id;p.append(e);return e}
function btn(p,t,fn){const b=add('button',p,t);b.type='button';b.onclick=fn;return b}
function panel(p,id){const e=add('div',p,'',id);e.className='panel17';return e}
function read(k,d){try{return JSON.parse(localStorage.getItem('araona17.'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('araona17.'+k,JSON.stringify(v))}catch{}}
const calm=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const refs=[10,11,13,14,16,17,24,25,27,32,33,34,35,36,37,38,43,43,44,45,50,51,52,53,54];
const words=G.slice(0,25);
const parts=i=>words[i][3].split(/;(?=[^;=]+=)/).map(v=>{const [pair,code]=v.split(':');const [term,meaning]=pair.split('=');return {term,meaning,code}});
function roots(box,i){
 const row=add('div',box);row.className='roots17';
 parts(i).forEach(({term,meaning,code},n)=>{
 const tile=add('div',row);tile.style.setProperty('--delay',n*110+'ms');
 add('b',tile,term);add('span',tile,meaning);add('small',tile,code==='P'?'Atribución del manual a Pitman (1981)':TG[code]||'Sin atribución');
 });
}
const tabs=by('c9tabs');
function theme(){
 const n=[...tabs.children].findIndex(b=>b.getAttribute('aria-pressed')==='true');
 by('cinema9').style.setProperty('--tone',['#ffda8e','#93ecde','#c8f5a1','#ffb998','#c2dafe'][n]||'#ffda8e')
}
new MutationObserver(theme).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});theme();
by('repeatAudio').addEventListener('click',()=>by('repeatAudio').setAttribute('aria-pressed',String(by('araPlayer').loop)));
for(const step of [-1,1])btn(by('araPlayer').parentElement,step<0?'← Anterior':'Siguiente →',()=>{
 by('audioSearch').value='';selectAudio((selectedAudio+step+25)%25);by('audioList').scrollTop=one('#audioList .selected').offsetTop-25;
});
const pages=[...document.querySelectorAll('#v6pages article')],manual=by('manualV6'),chapter=by('v6chapter'),search=by('v6search');
const shelf=add('div',manual,'','shelf17');one('.v6tools').before(shelf);
CH.slice(0,5).forEach((name,i)=>{
 const b=btn(shelf,'',()=>{search.value='';chapter.value=chapter.value===name?'':name;chapter.dispatchEvent(new Event('change'));by('v6count').scrollIntoView({block:'center'})});
 const img=add('img',b);img.loading='lazy';img.src='tema'+i+'.webp';img.alt='';add('span',b,name)
});
const marks=add('div',manual,'','marks17');by('v6count').before(marks);
const book=add('dialog',document.body,'','book17');book.setAttribute('aria-label','Libro ampliado');
const number=add('output',book);
const star=btn(book,'Marcar',()=>{if(saved.has(page))saved.delete(page);else saved.add(page);save('marks',[...saved]);markList()});
btn(book,'Cerrar',()=>book.close());
const viewport=add('div',book,'','viewport17'),img=add('img',viewport,'','paper17');
const prev=btn(book,'← Anterior',()=>openPage(page-1));
btn(book,'Alejar',()=>zoom(-25));const scale=add('output',book,'100 %');btn(book,'Acercar',()=>zoom(25));
const next=btn(book,'Siguiente →',()=>openPage(page+1));
let page=1,percent=100,saved=new Set(read('marks',[]));
function zoom(d){percent=Math.max(100,Math.min(300,percent+d));img.style.width=percent+'%';scale.textContent=percent+' %'}
function markList(){
 star.textContent=saved.has(page)?'★ Quitar marcador':'☆ Marcar página';marks.replaceChildren();
 const last=read('last',0);if(last)btn(marks,'Continuar · pág. '+last,()=>openPage(last));
 for(const n of [...saved].sort((a,b)=>a-b))btn(marks,'★ Pág. '+n,()=>openPage(n));
}
function openPage(n){
 if(n<1||n>65)return;
 const dir=n>=page?1:-1;page=n;save('last',n);
 const src=pages[n-1].querySelector('img');img.src=src.src;img.alt=src.alt;
 number.textContent='Página '+n+' de 65 ';prev.disabled=n===1;next.disabled=n===65;
 if(!book.open)book.showModal();viewport.scrollTo(0,0);markList();
 if(!calm())img.animate([{transform:'rotateY('+dir*36+'deg)',filter:'brightness(.75)'},{transform:'rotateY(0deg)',filter:'brightness(1)'}],{duration:410,easing:'ease-out'})
}
book.onkeydown=e=>{if(e.key==='ArrowRight')openPage(page+1);if(e.key==='ArrowLeft')openPage(page-1)};
const night=btn(by('reader12'),'Lectura nocturna',()=>setNight(!manual.classList.contains('night17')));
function setNight(v){night.setAttribute('aria-pressed',String(v));manual.classList.toggle('night17',v);save('night',v)}
setNight(read('night',false));markList();
const texts=pages.map(a=>a.querySelector('pre').textContent);
pages.forEach((a,i)=>{
 const details=a.querySelector('details');a.querySelector('img').onclick=()=>openPage(i+1);
 details.addEventListener('toggle',()=>{if(details.open){save('last',i+1);markList()}})
});
btn(by('reader12'),'Abrir libro',()=>{
 const a=pages.find(a=>!a.hidden&&a.querySelector('details').open)||pages.find(a=>!a.hidden);
 if(a)openPage(pages.indexOf(a)+1)
});
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function highlight(){
 const q=fold(search.value.trim());
 [...shelf.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(chapter.value===CH[i])));
 pages.forEach((a,i)=>{
 const pre=a.querySelector('pre'),s=texts[i];if(pre.querySelector('mark'))pre.textContent=s;
 if(a.hidden||!q)return;
 const t=fold(s);let start=0,pos=t.indexOf(q);if(pos<0)return;pre.replaceChildren();
 while(pos!==-1){pre.append(s.slice(start,pos));add('mark',pre,s.slice(pos,pos+q.length));start=pos+q.length;pos=t.indexOf(q,start)}
 pre.append(s.slice(start))
 })
}
let timer;function later(){clearTimeout(timer);timer=setTimeout(highlight,140)}
search.addEventListener('input',later);chapter.addEventListener('change',later);by('v6reset').addEventListener('click',later);highlight();
const puzzle=panel(by('games'),'puzzle17');
let solved=new Set(read('solved',[])),index=0;
const score=add('output',by('games'),'','badges17');puzzle.before(score);
function badge(){const n=solved.size;score.textContent=(n===25?'🏆 Colección completa':n>=15?'🥇 Intérprete':n>=5?'🥈 Explorador':'Nivel inicial')+' · '+n+' de 25 palabras reconstruidas'}
function round(){
 const w=words[index],pieces=parts(index);puzzle.dataset.tono=w[2];puzzle.replaceChildren();
 add('small',puzzle,'Taller de composición · '+(index+1)+' / 25');
 add('h3',puzzle,'¿Cómo se forma «'+w[1]+'»?');add('p',puzzle,'Elige los componentes en el orden del manual.');
 const target=add('b',puzzle,'Tu respuesta','put17'),set=add('div',puzzle,'','parts17'),msg=add('output',puzzle);
 const choice=pieces.map(p=>p.term);
 const distract=words.map((_,i)=>parts(i)[0].term).filter(v=>!choice.includes(v));
 choice.push(distract[(index*7)%distract.length]);let pos=0;
 for(const term of shuffle(choice)){
 const b=btn(set,term,()=>{
 if(term!==pieces[pos].term){msg.textContent='Pista para esta posición: '+pieces[pos].meaning;return}
 if(!pos)target.textContent='';
 target.textContent+=(pos?' + ':'')+term;b.disabled=true;pos++;
 if(pos===pieces.length){set.replaceChildren();solved.add(index);save('solved',[...solved]);badge();msg.textContent='¡Correcto! '+w[0]+' · '+w[4];roots(puzzle,index);btn(puzzle,'Ver ejemplo en la galería',()=>window.openGallery23(index))}
 else msg.textContent='Bien. Busca el siguiente componente.'
 })
 }
 btn(puzzle,'Pista',()=>{if(pos<pieces.length)msg.textContent=pieces[pos].meaning});
 btn(puzzle,'Reintentar',round);btn(puzzle,'Siguiente palabra →',()=>{index=(index+1)%25;round()})
}
badge();round();window.addEventListener('reset17',()=>{solved.clear();save('solved',[]);badge();round()});
const sel=by('sel23'),gallery=by('gallery17'),audio23=by('audio23');
words.forEach((w,i)=>sel.add(new Option(w[1],i)));
function exhibit(){
 const i=+sel.value,w=words[i];gallery.dataset.tono=w[2];
 audio23.pause();audio23.src=recordings[i].src;audio23.setAttribute('aria-label','Escuchar '+w[0]);
 by('pic23').src=recordings[i].img;by('pic23').alt=w[1];
 gallery.replaceChildren();add('small',gallery,CH[w[2]]+' · '+(i+1)+' / 25');
 add('h3',gallery,w[0]);add('p',gallery,w[1]+' · '+w[4]);context20(gallery,i);roots(gallery,i);
 btn(gallery,'Ver ficha · pág. '+refs[i],()=>{audio23.pause();openPage(refs[i])})
}
sel.onchange=exhibit;exhibit();
for(const [id,d] of [['prev23',-1],['next23',1]])by(id).onclick=()=>{sel.selectedIndex=(sel.selectedIndex+d+words.length)%words.length;exhibit()};
function follow24(){
 const n=Number(new URLSearchParams(location.search).get('palabra'));
 if(location.hash==='#modelos3d'&&Number.isInteger(n)&&n>=1&&n<=words.length){sel.value=n-1;exhibit()}
}
function address24(push){
 if(location.protocol==='file:')return;
 const url=new URL(location.href);url.searchParams.delete('tema');url.searchParams.set('palabra',sel.selectedIndex+1);url.hash='modelos3d';
 history[push?'pushState':'replaceState'](null,'',url)
}
window.openGallery23=i=>{sel.value=i;exhibit();address24(true);by('modelos3d').scrollIntoView({block:'start'})};
sel.addEventListener('change',()=>address24(false));
for(const id of ['prev23','next23'])by(id).addEventListener('click',()=>address24(false));
window.addEventListener('popstate',follow24);follow24();
document.addEventListener('play',e=>{if(e.target.tagName==='AUDIO')document.querySelectorAll('audio').forEach(a=>{if(a!==e.target&&!a.paused)a.pause()})},true);

function context20(p,i){
 const w=words[i];if(!w[5]||!w[6])return;
 const q=add('div',p);q.className='use20';add('small',q,'Ejemplo del manual');add('p',q,w[5]);add('span',q,w[6])
}
const challenge=panel(by('games'),'reto20');score.before(challenge);
const pool=Array.from({length:5},(_,c)=>words.map((w,i)=>w[2]===c?i:-1).filter(i=>i>=0));
let route,turn,points,missed;
function begin20(){route=pool.map(a=>shuffle([...a])[0]);turn=points=0;missed=[];question20()}
function question20(){
 challenge.replaceChildren();const i=route[turn],w=words[i],cat=w[2];
 challenge.dataset.tono=cat;const header=add('div',challenge);header.className='head20';
 header.style.setProperty('--scene','url("'+recordings[i].img+'")');
 add('small',header,'Ruta de palabras  /  '+(turn+1)+' de '+route.length+'  ·  '+CH[cat]);
 const title=add('h3',header,'¿Qué propuesta corresponde a «'+w[1]+'»?');title.tabIndex=-1;
 const options=add('div',challenge,'','options20'),feedback=add('div',challenge);feedback.setAttribute('aria-live','polite');
 const choices=shuffle([i,...shuffle(pool[cat].filter(x=>x!==i)).slice(0,2)]);
 for(const k of choices){
 const option=btn(options,words[k][0],()=>{
 for(const button of options.children)button.disabled=true;
 options.children[choices.indexOf(i)].classList.add('right20');
 if(k===i)points++;else{missed.push(i);option.classList.add('wrong20')}
 add('p',feedback,(k===i?'¡Correcto! ':'La respuesta es ')+w[0]+' · '+w[1]+'. '+w[4]);
 context20(feedback,i);
 const audio=add('audio',feedback);audio.controls=true;audio.preload='none';audio.src=recordings[i].src;audio.setAttribute('aria-label','Escuchar '+w[0]+', voz sintética experimental');
 const next20=btn(feedback,turn+1===route.length?'Ver resultado':'Continuar →',()=>{
 audio.pause();turn++;
 if(turn<route.length)question20();else{
 challenge.replaceChildren();add('small',challenge,'Ruta de palabras · Resultado');
 add('h3',challenge,points+' de '+route.length+' aciertos');
 if(missed.length){add('p',challenge,'Para repasar · '+missed.map(n=>words[n][1]).join(', '));btn(challenge,'Practicar las pendientes',()=>{route=missed.slice();missed=[];turn=points=0;question20();focus20()})}
 else add('p',challenge,'¡Completaste la ruta sin errores!');
 btn(challenge,'Nueva ruta',()=>{begin20();focus20()})
 }
 focus20()
 });next20.focus({preventScroll:true})
 })
 }
}
function focus20(){const t=challenge.querySelector('h3');t.tabIndex=-1;t.focus({preventScroll:true});challenge.scrollIntoView({block:'start',behavior:calm()?'instant':'smooth'})}
begin20();window.addEventListener('reset17',begin20);

});
