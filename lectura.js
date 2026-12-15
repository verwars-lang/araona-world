(()=>{
 const $=id=>document.getElementById(id);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const saved=k=>{try{return localStorage.getItem('araona12.'+k)}catch{return null}};
 const save=(k,v)=>{try{localStorage.setItem('araona12.'+k,v)}catch{}};
 const motion=$('motionToggle');
 if(saved('still')==='true'&&!document.body.classList.contains('still'))motion.click();
 motion.addEventListener('click',()=>save('still',document.body.classList.contains('still')));
 const panel=$('manualV6'),tools=document.createElement('div');
 tools.id='reader12';
 tools.innerHTML='<button type="button" aria-label="Reducir texto">A−</button><output aria-label="Tamaño de letra"></output><button type="button" aria-label="Ampliar texto">A+</button><button type="button">Solo texto</button>';
 $('v6count').before(tools);
 const [less,more,plain]=tools.querySelectorAll('button');
 let size=Number(saved('size'))||18;
 function setSize(n){
   size=Math.min(30,Math.max(16,n));panel.style.setProperty('--read12',size+'px');
   tools.querySelector('output').textContent=size+' px'; less.disabled=size<=16; more.disabled=size>=30;
 }
 function textMode(on){panel.classList.toggle('plain12',on);plain.setAttribute('aria-pressed',String(on))}
 less.onclick=()=>{setSize(size-2);save('size',size)};
 more.onclick=()=>{setSize(size+2);save('size',size)};
 plain.onclick=()=>{textMode(!panel.classList.contains('plain12'));save('plain',panel.classList.contains('plain12'))};
 setSize(size);textMode(saved('plain')==='true');
 const back=document.createElement('a');back.id='back12';back.href='#cinema9';back.textContent='↑ Volver a los capítulos';panel.append(back);
 const player=$('araPlayer'),wave=document.createElement('div');
 wave.className='wave12';wave.setAttribute('aria-hidden','true');player.before(wave);
 const bars=Array.from({length:47},(_,i)=>{
   const bar=document.createElement('i');
   bar.style.height=(12+Math.abs(Math.sin(i*.59)*Math.cos(i*.24))*85)+'%';
   bar.style.setProperty('--lag',-(i%9)*.09+'s');wave.append(bar);return bar;
 });
 function playback(){
  wave.classList.toggle('running',!player.paused&&!player.ended);
  const ratio=player.duration?player.currentTime/player.duration:0;
  bars.forEach((b,i)=>b.classList.toggle('done',i<ratio*bars.length));
 }
 for(const type of ['play','pause','timeupdate','emptied','ended'])player.addEventListener(type,playback);
 const tabs=$('c9tabs');
 function centerTab(){
   const active=tabs.querySelector('[aria-pressed=true]');if(!active)return;
   const rect=active.getBoundingClientRect(),box=tabs.getBoundingClientRect();
   if(rect.right>box.right||rect.left<box.left)tabs.scrollLeft+=rect.left-box.left+(rect.width-box.width)/2;
 }
 new MutationObserver(centerTab).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 const feedback=$('gameFeedback');
 new MutationObserver(()=>{
   if(feedback.textContent&& !reduced.matches&&!document.body.classList.contains('still'))feedback.animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:220});
 }).observe(feedback,{childList:true});
 const target=location.hash.slice(1);
 if(/^manual-page-\d+$/.test(target))$(target)?.querySelector('details')?.setAttribute('open','');
})();
