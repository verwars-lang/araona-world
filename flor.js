(()=>{
const $=s=>document.querySelector(s), media=matchMedia('(prefers-reduced-motion: reduce)');
const calm=()=>media.matches||document.body.classList.contains('still');
const live=new Set();
function play(el,frames,duration,delay=0){
 if(calm()||!el.animate)return;
 const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.65,.3,1)',fill:'backwards'});
 live.add(a); a.onfinish=a.oncancel=()=>live.delete(a);
}
function stop(){if(calm()){live.forEach(a=>a.cancel());document.querySelectorAll('.chispa').forEach(e=>e.remove())}}
media.addEventListener('change',stop);
new MutationObserver(stop).observe(document.body,{attributes:true,attributeFilter:['class']});
const top=$('#c9number'), bud=document.createElement('div');
bud.className='brote';top.before(bud);bud.append(top);
const svg=(view,content)=>'<svg aria-hidden="true" viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
bud.insertAdjacentHTML('afterbegin',svg('-55 -55 110 110',repeat(2,j=>'<g>'+repeat(12,i=>`<path transform="rotate(${i*30+j*15}) scale(${j?.64:1})" d="M0 0 Q-21 -29 0 -48 Q21 -29 0 0Z" fill="#ffab2914" stroke="${j?'#fff4c4':'#ffc166'}" stroke-width="${j?3:2.5}" stroke-linecap="round" stroke-dasharray=".15 5"/>`)+'</g>')+'<circle r="6" fill="#fff4ba"/>'));
function bloom(){
 bud.querySelectorAll('g').forEach((g,i)=>play(g,[{transform:'rotate('+(i?90:-60)+'deg) scale(.12)',opacity:.1},{transform:'none',opacity:1}],1450,i*90));
 play($('#c9title'),[{opacity:.35,translate:'0 7px'},{opacity:1,translate:'none'}],460);
}
new MutationObserver(bloom).observe(top,{childList:true});bloom();
const end=document.createElement('div');end.className='corola';end.setAttribute('aria-hidden','true');
$('#manualV6').append(end);
end.innerHTML=svg('-210 -165 420 220',`<defs>
<linearGradient id="iris29" x2="0" y2="1"><stop stop-color="#9ffbff" stop-opacity=".75"/><stop offset=".42" stop-color="#9187ff" stop-opacity=".24"/><stop offset=".84" stop-color="#fd9ae2" stop-opacity=".58"/><stop offset="1" stop-color="#fff5cd"/></linearGradient>
<radialGradient id="luz29"><stop stop-color="white"/><stop offset=".24" stop-color="#ffda83"/><stop offset="1" stop-color="#ffc472" stop-opacity="0"/></radialGradient>
<path id="p29" d="M0 0 Q-63 -44 0 -125 Q63 -44 0 0Z" fill="url(#iris29)" stroke="#cfecff" stroke-width=".9"/>
</defs>`+repeat(3,j=>'<g>'+repeat(7-j*2,i=>`<g transform="rotate(${(i-3+j)*(29+10*j)}) scale(${1.16-.22*j})"><use href="#p29"/><path d="M0 0 Q-31 -44 0 -125 Q31 -44 0 0 M0 0V-125" stroke="#fff9" stroke-width=".65" fill="none" stroke-dasharray="1 3"/><circle cy="-116" r="2" fill="white"/></g>`)+'</g>')+'<circle cy="-15" r="34" fill="url(#luz29)"/>'+repeat(3,i=>`<ellipse cy="${10+i*8}" rx="${73+i*36}" ry="${4+i*5}" stroke="#a3ebff66" fill="none"/>`)+repeat(54,i=>`<circle cx="${i*137%370-185}" cy="-${i*43%150}" r="${.6+i%4*.33}" fill="#ffedc3"/>`));
const scrub=CSS.supports('animation-timeline:view()')&&CSS.supports('animation-range:entry 0% entry 90%');
for(const [i,h] of [...document.querySelectorAll('section.wrap>h2')].entries()){
 const river=document.createElement('div');
 river.setAttribute('aria-hidden','true');
 const crest=i%2?1:-1;
 river.innerHTML=svg('0 0 1000 64',repeat(3,k=>`<path d="M0 32 C190 ${32+crest*(48-k*11)} 302 ${32-crest*42} 487 32 S805 ${32-crest*(55-k*14)} 1000 32" pathLength="1" fill="none" stroke="currentColor" stroke-opacity="${.7-.18*k}" stroke-width="${k?0.7:1.35}" vector-effect="non-scaling-stroke"/>`));
 const line=river.firstChild;
 line.classList.add('ribera30');line.setAttribute('preserveAspectRatio','none');
 (h.previousElementSibling?.matches('.eyebrow')?h.previousElementSibling:h).before(line);
 if(!scrub)continue;
 const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 let order=0;
 for(const node of nodes)node.replaceWith(...node.data.split(/(\s+)/).map(word=>{
  if(!word.trim())return word;
  const span=document.createElement('span');span.className='palabra30';span.textContent=word;
  span.style.setProperty('--paso30',Math.min(34,13+order++*3)+'%');return span
 }))
}
const io=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:v})=>{
 if(!v)return;io.unobserve(t);
 if(t===end)t.querySelectorAll('svg>g').forEach((g,i)=>play(g,[{transform:'scale(.1,.4)',opacity:0},{transform:'none',opacity:1}],1800,i*220));
 else play(t,[{opacity:.42,translate:'0 12px'},{opacity:1,translate:'none'}],520)
}),{threshold:.15});
if(!scrub)[end,...document.querySelectorAll('section.wrap>h2')].forEach(t=>io.observe(t));
function spark(x,y,n){
 if(calm()||document.querySelectorAll('.chispa').length>24)return;
 for(let i=0;i<n;i++){
 const dot=document.createElement('i'),angle=i*2.4,r=n>5?35+i*3:9+i*3;
 dot.className='chispa';dot.setAttribute('aria-hidden','true');
 dot.style.cssText='left:'+x+'px;top:'+y+'px;width:4px;height:4px;color:'+['#ffd68b','#a0f7ee','#ffc3de'][i%3];
 document.body.append(dot);
 play(dot,[{opacity:1,transform:'scale(1.2)'},{opacity:0,transform:'translate('+Math.cos(angle)*r+'px,'+(Math.sin(angle)*r-12)+'px) scale(.2)'}],650);
 setTimeout(()=>dot.remove(),700)
 }}
// Acompañante del puntero. El cursor nativo mantiene el punto de selección.
const guide=document.createElement('div');
guide.id='morpho32';guide.setAttribute('aria-hidden','true');
const wing32=`<g class="ala32">
<path fill="url(#azul32)" stroke="#081631" stroke-width="2.4" d="M1 0 Q8 -19 24 -21 C31 -22 26 -9 24 -5 Q22 0 15 2 C25 8 15 20 9 18 Q2 17 1 4Z"/>
<path fill="none" stroke="#102958" stroke-width=".95" d="M1 1L24 -19M1 1L25 -11M1 1L22 -4M1 1L15 2M2 2L17 9M2 2L11 17M2 3L6 15"/>
<path fill="none" stroke="#ddfffc" stroke-width="1.8" stroke-linecap="round" stroke-dasharray=".35 4" d="M15 -16Q31 -27 24 -9L21 -4M17 8Q15 17 9 16"/>
</g>`;
guide.innerHTML=svg('-32 -29 64 58',`<defs><linearGradient id="azul32" x2="1" y2=".35"><stop stop-color="#1447ac"/><stop offset=".4" stop-color="#58ffff"/><stop offset=".73" stop-color="#1588f9"/><stop offset="1" stop-color="#172065"/></linearGradient></defs>
<g class="vuelo32">${wing32}<g transform="scale(-1 1)">${wing32}</g>
<path d="M-7 -17Q0 -15 0 -6Q1 -16 7 -17" fill="none" stroke="#fff5bd"/>
<ellipse cy="2" rx="2" ry="11" fill="#051322" stroke="#e2c078" stroke-width=".8"/><circle cy="-8" r="2.6" fill="#17253c"/></g>`);
document.body.append(guide);
const zones={cinema9:'azul',explora:'azul',catalogo:'hoja',practica:'luz',games:'luz',audioLab:'agua',modelos3d:'azul',glosario:'oro',fichasV7:'oro'};
function zone(t){
 if(calm()||!t?.closest||t.closest('dialog,header,input,textarea,select,audio,[contenteditable],#manualV6'))return '';
 return zones[t.closest('section')?.id]||''
}
let idle32,frame32=0,last32=0,x32=0,y32=0,px32=0,py32=0,kind32='',hot32=false;
function hide32(){
 clearTimeout(idle32);cancelAnimationFrame(frame32);frame32=0;kind32='';
 guide.removeAttribute('data-kind');guide.className='';
 document.querySelectorAll('.rastro32').forEach(n=>n.remove())
}
function trail32(kind,x,y,tap){
 if(document.getElementsByClassName('rastro32').length>=9)return;
 const el=document.createElement('i');
 el.className='rastro32 '+kind;el.setAttribute('aria-hidden','true');
 el.style.left=x+'px';el.style.top=y+'px';
 document.body.append(el);
 const leaf=kind==='hoja',water=kind==='agua';
 const to=water?'scale('+(tap?4:2.5)+')':leaf?'translate(14px,28px) rotate(115deg) scale(.5)':'translate(0,-10px) scale(.15)';
 play(el,[{opacity:.95,transform:'scale(.8)'},{opacity:0,transform:to}],leaf?820:550);
 setTimeout(()=>el.remove(),leaf?835:565)
}
function draw32(){
 frame32=0;
 const dx=x32-px32,dy=y32-py32;
 const fast=Math.hypot(dx,dy)>10;
 const angle=Math.max(-35,Math.min(35,dx*1.6));
 guide.dataset.kind=kind32;
 guide.classList.toggle('sobre32',hot32);guide.classList.remove('posada32');
 guide.style.transform='translate3d('+(x32+(x32>innerWidth-54?-47:13))+'px,'+(y32<45?y32+12:y32-40)+'px,0)';
 guide.style.setProperty('--giro32',angle+'deg');
 const now=performance.now();
 if(now-last32>(kind32==='agua'?155:kind32==='hoja'?115:55)&&(fast||kind32==='agua'||kind32==='hoja')){
  trail32(kind32,x32,y32,false);last32=now
 }
 px32=x32;py32=y32;
 clearTimeout(idle32);idle32=setTimeout(()=>guide.classList.add('posada32'),370)
}
document.addEventListener('pointermove',e=>{
 const k=e.pointerType==='mouse'&&!e.buttons?zone(e.target):'';
 if(!k){if(kind32)hide32();return}
 x32=e.clientX;y32=e.clientY;
 if(!kind32){px32=x32;py32=y32}
 kind32=k;hot32=!!e.target.closest('button,a,summary,[role=button]');
 if(!frame32)frame32=requestAnimationFrame(draw32)
},{passive:true});
document.addEventListener('pointerdown',e=>{
 const k=zone(e.target);if(!k||e.button!==0||!e.isPrimary)return;
 if(e.pointerType!=='mouse')hide32();
 if(k==='agua'||k==='hoja')trail32(k,e.clientX,e.clientY,true);
 else spark(e.clientX,e.clientY,5);
 if(k==='azul'&&e.pointerType!=='mouse'){
  const touch=document.createElement('div');
  touch.className='toque32';touch.setAttribute('aria-hidden','true');
  touch.innerHTML=guide.innerHTML.replaceAll('azul32','a32'+e.pointerId);
  touch.style.left=e.clientX+'px';touch.style.top=e.clientY+'px';document.body.append(touch);
  play(touch,[{opacity:1,transform:'scale(.7)'},{opacity:0,transform:'translate(8px,-48px) scale(1.2)'}],620);
  setTimeout(()=>touch.remove(),650)
 }
},{passive:true});
document.documentElement.addEventListener('pointerleave',hide32);
window.addEventListener('blur',hide32);
window.addEventListener('scroll',()=>{if(kind32)hide32()},{passive:true});
document.addEventListener('keydown',hide32);
media.addEventListener('change',hide32);
new MutationObserver(()=>{if(calm())hide32()}).observe(document.body,{attributes:true,attributeFilter:['class']});
const ga=$('#ga');let score=+ga.textContent;
function celebrate(el){
 const b=el.getBoundingClientRect();
 if(b.bottom>0&&b.top<innerHeight)spark(b.left+b.width/2,b.top+b.height/2,17)
}
new MutationObserver(()=>{const next=+ga.textContent;if(next>score)celebrate($('#games button:focus')||$('#gameBoard')||ga);score=next}).observe(ga,{childList:true,subtree:true,characterData:true});
new MutationObserver(list=>{for(const m of list)for(const e of m.addedNodes)if(e.nodeType===1&&e.textContent.startsWith('¡Correcto!'))return celebrate(e)}).observe($('#games'),{childList:true,subtree:true});
})();
