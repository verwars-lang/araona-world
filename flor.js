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
let last=0;
document.addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'&&e.timeStamp-last>85&&e.target.closest('.v7card,.gcard')){last=e.timeStamp;spark(e.clientX,e.clientY,2)}
});
document.addEventListener('pointerdown',e=>{if(e.target.closest('.v7card,.gcard'))spark(e.clientX,e.clientY,5)});
const ga=$('#ga');let score=+ga.textContent;
function celebrate(el){
 const b=el.getBoundingClientRect();
 if(b.bottom>0&&b.top<innerHeight)spark(b.left+b.width/2,b.top+b.height/2,17)
}
new MutationObserver(()=>{const next=+ga.textContent;if(next>score)celebrate($('#games button:focus')||$('#gameBoard')||ga);score=next}).observe(ga,{childList:true,subtree:true,characterData:true});
new MutationObserver(list=>{for(const m of list)for(const e of m.addedNodes)if(e.nodeType===1&&e.textContent.startsWith('¡Correcto!'))return celebrate(e)}).observe($('#games'),{childList:true,subtree:true});
})();
