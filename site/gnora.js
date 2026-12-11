(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Entry loader disabled: refresh and direct visits render immediately.
 document.documentElement.style.setProperty('--hero-delay','0ms');
 const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.menu-panel');
 const closeMenu=()=>{toggle.setAttribute('aria-expanded','false');menu.classList.remove('open')};
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle.focus()}});
 menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
 document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()});
 const hero=document.querySelector('.hero'),art=document.querySelector('.hero-art');
 if(hero)hero.classList.add('hero-ready');
 if(hero&&!reduced&&matchMedia('(hover:hover)').matches){let x=0,y=0,tx=0,ty=0,raf=0;const frame=()=>{x+=(tx-x)*.045;y+=(ty-y)*.045;art.style.setProperty('--mx',x+'px');art.style.setProperty('--my',y+'px');if(Math.abs(tx-x)+Math.abs(ty-y)>.05)raf=requestAnimationFrame(frame);else raf=0};hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();art.style.setProperty('--cursor-x',(e.clientX-r.left)+'px');art.style.setProperty('--cursor-y',(e.clientY-r.top)+'px');hero.classList.add('pointer-active');tx=((e.clientX-r.left)/r.width-.5)*12;ty=((e.clientY-r.top)/r.height-.5)*12;if(!raf)raf=requestAnimationFrame(frame)});hero.addEventListener('pointerleave',()=>{hero.classList.remove('pointer-active');tx=0;ty=0;if(!raf)raf=requestAnimationFrame(frame)})}

 if(!reduced&&'IntersectionObserver' in window){
   const selector='h1,h2,h3,h4,p,blockquote,figcaption,label,small,a,button,summary,.section-label span,.stat-number,.index,.quote-controls>span';
   const tracked=new WeakSet();
   const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
     if(isIntersecting){target.classList.add('text-slide-in');observer.unobserve(target)}
   }),{threshold:0,rootMargin:matchMedia('(max-width:700px)').matches?'0px':'0px 0px -16px 0px'});
   const scan=()=>document.querySelectorAll(selector).forEach(el=>{
     if(tracked.has(el)||!el.textContent.trim()||el.closest('[aria-hidden="true"],#intro,.hero-content,.about-hero'))return;
     if(el.matches('a,button,summary')&&el.querySelector('h1,h2,h3,p'))return;
     if(el.parentElement.closest('h1,h2,h3,h4,p,blockquote,figcaption,label,small,button'))return;
     tracked.add(el);observer.observe(el);
   });
   const begin=()=>{scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})};
   begin();
 }

 const quotes=[...document.querySelectorAll('[data-quote]')];let qi=0;
 function changeQuote(delta){qi=(qi+delta+quotes.length)%quotes.length;quotes.forEach((q,i)=>q.hidden=i!==qi);document.querySelector('[data-quote-count]').textContent=String(qi+1).padStart(2,'0')+' / '+String(quotes.length).padStart(2,'0')}
 document.querySelector('[data-quote-prev]')?.addEventListener('click',()=>changeQuote(-1));document.querySelector('[data-quote-next]')?.addEventListener('click',()=>changeQuote(1));
 // Consent controls are managed by consent.js and the existing Wix CMP.
 // Reveal characters in their final layout; a caret follows the last painted glyph.
 const title=hero?.querySelector('h1');
 function prepareTyping(target,idle=0){
  const content=target.textContent;target.setAttribute('aria-label',content);target.setAttribute('data-no-pyramid','true');
  const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT),nodes=[],letters=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const node of nodes){const fragment=document.createDocumentFragment();for(const ch of node.textContent){const span=document.createElement('span');span.className='type-glyph';span.textContent=ch;span.setAttribute('aria-hidden','true');fragment.append(span);letters.push(span)}node.replaceWith(fragment)}
  const caret=document.createElement('span');caret.className='typing-caret';caret.setAttribute('aria-hidden','true');target.append(caret);target.classList.add('typewriter-copy');
  let index=-1;
  const position=()=>{const glyph=letters[Math.max(0,index)];if(!glyph)return;const range=document.createRange();range.selectNodeContents(glyph);const r=range.getBoundingClientRect(),b=target.getBoundingClientRect();caret.style.left=(index<0?r.left:r.right)-b.left+'px';caret.style.top=r.top-b.top+'px';caret.style.height=Math.max(12,r.height)+'px'};
  const run=(duration,delay=0,onComplete)=>{const start=performance.now()+delay;function frame(now){if(now<start){requestAnimationFrame(frame);return}target.classList.add('is-typing');const n=Math.min(letters.length,Math.floor((now-start)/duration*letters.length)+1);while(index<n-1)letters[++index].classList.add('glyph-visible');position();if(n<letters.length)requestAnimationFrame(frame);else{onComplete?.();if(idle){target.classList.remove('is-typing');target.classList.add('typing-idle');setTimeout(()=>target.classList.remove('typing-idle'),idle)}else setTimeout(()=>target.classList.remove('is-typing'),350)}}requestAnimationFrame(frame)};
  new ResizeObserver(position).observe(target);return run;
 }
 if(!reduced){
  if(title){prepareTyping(title,3200)(1650,100);hero.style.setProperty('--copy-delay',1800+'ms');hero.classList.add('typing-enabled')}
  const typingReadyAt=performance.now();const introCopy=document.querySelector('[data-typewriter="intro"]');if(introCopy){const run=prepareTyping(introCopy),mobile=matchMedia('(max-width:700px)').matches;const observer=new IntersectionObserver((entries,o)=>{if(entries.some(e=>e.isIntersecting)){run(1900,Math.max(0,typingReadyAt-performance.now()));o.disconnect()}},{threshold:mobile?0:.25});observer.observe(mobile?introCopy.closest('section'):introCopy)}
 }
 const aboutHero=document.querySelector('.about-hero');
 if(aboutHero){
  const typeHero=()=>{aboutHero.classList.remove('about-copy-visible');if(reduced){aboutHero.classList.add('about-copy-visible');return}const mobile=matchMedia('(max-width:700px)').matches;aboutHero.classList.add('about-typing');if(mobile)aboutHero.classList.add('about-copy-visible');prepareTyping(aboutHero.querySelector('h1'),3200)(mobile?1050:1650,mobile?0:100,()=>aboutHero.classList.add('about-copy-visible'))};
  if(aboutHero.hasAttribute('data-dynamic-hero'))aboutHero.classList.add('about-copy-visible');else typeHero();
  document.addEventListener('gnora:hero-refresh',typeHero);
 }
 const counters=document.querySelectorAll('[data-count]');
 if(!reduced){const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;observer.unobserve(target);const end=Number(target.dataset.count),start=performance.now();function count(now){const p=Math.min((now-start)/1250,1),ease=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;target.textContent=Math.round(end*ease)+target.dataset.suffix;if(p<1)requestAnimationFrame(count)}requestAnimationFrame(count)}),{threshold:.6});counters.forEach(el=>observer.observe(el))}
 document.querySelectorAll('.button,button').forEach(button=>{
 button.classList.add('grid-button');
 const setOrigin=e=>{const r=button.getBoundingClientRect();button.style.setProperty('--bx',(e.clientX-r.left)+'px');button.style.setProperty('--by',(e.clientY-r.top)+'px');button.style.setProperty('--reach',Math.hypot(r.width,r.height)+'px')};
 button.addEventListener('pointerenter',e=>{button.classList.remove('leaving');setOrigin(e)});button.addEventListener('pointerleave',e=>{setOrigin(e);button.classList.add('leaving')});
 });
})();

// Restored internal history retains the finished page without replaying its loader.

(() => {
window.addEventListener('pageshow',e=>{if(!e.persisted)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;observer.unobserve(target);const start=performance.now(),n=Number(target.dataset.count);function tick(now){const p=Math.min(1,(now-start)/1250);target.textContent=Math.round(n*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2))+target.dataset.suffix;if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}),{threshold:.5});document.querySelectorAll('[data-count]').forEach(el=>observer.observe(el))});
})();
// Rectangular service disclosure: close the current item before opening another.
(() => {
 const section=document.querySelector('.reveal-section');if(!section||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 section.classList.add('reveal-ready');let done=false,observer;const mobile=matchMedia('(max-width:700px)');
 const reveal=()=>{if(done)return;done=true;observer?.disconnect();section.classList.add('revealed');setTimeout(()=>section.classList.add('reveal-done'),1250)};
 section.addEventListener('pointerenter',reveal);section.addEventListener('focusin',reveal);
 const watch=()=>{observer?.disconnect();if(done||(!mobile.matches&&!matchMedia('(hover:none)').matches))return;observer=new IntersectionObserver((entries,o)=>{if(entries.some(e=>e.isIntersecting)){reveal();o.disconnect()}},{threshold:mobile.matches?0:.18});observer.observe(section)};
 mobile.addEventListener('change',watch);watch();
})();
// Connected, coalesced pointer samples keep the grid trail continuous at any speed.
(() => {
 const hero=document.querySelector('.hero'),art=document.querySelector('.hero-art');if(!hero||matchMedia('(prefers-reduced-motion:reduce)').matches||!matchMedia('(hover:hover)').matches)return;
 const canvas=document.createElement('canvas');canvas.className='hero-trail';canvas.setAttribute('aria-hidden','true');art.append(canvas);const ctx=canvas.getContext('2d');let width=0,height=0,scale=1,points=[],raf=0,previous=null;
 const size=()=>{const r=hero.getBoundingClientRect();width=r.width;height=r.height;scale=Math.min(devicePixelRatio,2);canvas.width=width*scale;canvas.height=height*scale;ctx.setTransform(scale,0,0,scale,0,0);previous=null};new ResizeObserver(size).observe(hero);size();
 function draw(now) {
  points = points.filter(p => now - p.t < 350);
  ctx.clearRect(0, 0, width, height);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  for (const p of points) {
   const alpha = Math.pow(Math.max(0, 1 - (now - p.t) / 350), 1.8) * .22;
   const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 40);
   gradient.addColorStop(0, `rgba(83,85,90,${alpha})`);
   gradient.addColorStop(.4, `rgba(83,85,90,${alpha * .65})`);
   gradient.addColorStop(1, 'rgba(83,85,90,0)');
   ctx.fillStyle = gradient;
   ctx.fillRect(p.x - 40, p.y - 40, 80, 80);
  }
  ctx.globalCompositeOperation = 'source-in';
  // Bound the contrast even when many pointer samples overlap.
  ctx.globalAlpha = .1;
  ctx.strokeStyle = '#53555a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x < width; x += 32) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
  for (let y = 0; y < height; y += 32) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  raf = points.length ? requestAnimationFrame(draw) : 0;
 }
 function append(x,y,t){if(previous){const steps=Math.max(1,Math.ceil(Math.hypot(x-previous.x,y-previous.y)/8));for(let i=1;i<=steps;i++){const f=i/steps;points.push({x:previous.x+(x-previous.x)*f,y:previous.y+(y-previous.y)*f,t:previous.t+(t-previous.t)*f})}}else points.push({x,y,t});previous={x,y,t};if(points.length>1600)points.splice(0,points.length-1600)}
 hero.addEventListener('pointermove',event=>{const r=hero.getBoundingClientRect(),now=performance.now(),samples=event.getCoalescedEvents?.()||[];for(const sample of samples.length?samples:[event])append(sample.clientX-r.left,sample.clientY-r.top,now);if(!raf)raf=requestAnimationFrame(draw)});hero.addEventListener('pointerleave',()=>{previous=null});
})();
// For copy that naturally occupies two lines, choose a shorter first line.
(() => {
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');let timer;
 function arrange(){document.querySelectorAll('[data-pyramid]').forEach(e=>{e.textContent=e.dataset.pyramid;delete e.dataset.pyramid});document.querySelectorAll('h2,h3,p,figcaption,label,small,a,button,.hero-kicker').forEach(el=>{if(el.children.length||el.closest('#intro,[data-no-pyramid],.typewriter-copy')||!el.textContent.trim())return;const text=el.textContent.trim(),words=text.split(/\s+/);if(words.length<=3)return;const cs=getComputedStyle(el),width=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);if(width<40)return;ctx.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const spacing=parseFloat(cs.letterSpacing)||0,measure=s=>ctx.measureText(s).width+spacing*(s.length-1);let lines=[''];for(const word of words){const i=lines.length-1,next=(lines[i]+' '+word).trim();if(measure(next)>width&&lines[i])lines.push(word);else lines[i]=next}if(lines.length!==2)return;let best=null;for(let i=1;i<words.length;i++){const a=words.slice(0,i).join(' '),b=words.slice(i).join(' '),wa=measure(a),wb=measure(b);if(wa<wb&&wa<=width-1&&wb<=width-1&&(!best||wa>best.wa))best={a,b,wa}}if(best){el.dataset.pyramid=text;el.replaceChildren(document.createTextNode(best.a),document.createElement('br'),document.createTextNode(best.b))}})}
 const schedule=()=>{clearTimeout(timer);timer=setTimeout(arrange,180)};document.fonts.ready.then(schedule);window.addEventListener('resize',schedule);window.addEventListener('gnora:layout',()=>setTimeout(schedule,500));
})();
// The display keeps the exact award images while exposing each award independently.
(() => {
 const stage=document.querySelector('.awards-stage'),detail=document.querySelector('.award-detail');if(!stage||!detail)return;
 const targets=[...stage.querySelectorAll('.award-target')],mobile=matchMedia('(max-width:700px)'),home=document.body.matches('.document-home:not(.document-page),.page-about'),greek=document.documentElement.lang==='el';
 const about=document.body.classList.contains('page-about'),reducedAwards=matchMedia('(prefers-reduced-motion:reduce)');
 let selected=Math.max(0,targets.findIndex(t=>t.classList.contains('selected'))),update=0,previous,next,status,loop;
 const paintLoop=()=>{
  if(!loop)return;const active=about&&mobile.matches;stage.classList.toggle('has-award-loop',active);loop.hidden=!active;if(!active)return;
  const cards=[];
  for(const distance of [-1,0,1]){
   const target=targets[(selected+distance+targets.length)%targets.length],card=document.createElement('div');card.className='award-loop-card '+(distance===0?'is-current':distance<0?'is-previous':'is-next');card.setAttribute('aria-hidden',String(distance!==0));
   if(distance===0){const title=document.createElement('span');title.className='award-loop-title';title.textContent=target.dataset.award;card.append(title)}
   const art=target.querySelector('.award-art').cloneNode(true),image=art.querySelector('img'),model=JSON.parse(target.dataset.artLayout),[x0,y0,x1,y1]=model.box,cw=x1-x0,ch=y1-y0,factor=Math.min(200/cw,200/ch);
   card.style.setProperty('--award-peek-offset',Math.max(0,Math.min(25,cw*factor*.4-12))+'px');
   art.removeAttribute('style');Object.assign(art.style,{width:cw*factor+'px',height:ch*factor+'px'});Object.assign(image.style,{position:'absolute',left:-x0*factor+'px',top:-y0*factor+'px',width:model.source[0]*factor+'px',height:model.source[1]*factor+'px',filter:getComputedStyle(target.querySelector('img')).filter});image.alt='';image.draggable=false;
   const plinth=document.createElement('span');plinth.className='award-plinth';plinth.setAttribute('aria-hidden','true');card.append(art,plinth);cards.push(card);
  }
  loop.replaceChildren(...cards);
 };

 const render=()=>{
  targets.forEach((target,i)=>{const active=i===selected;target.classList.toggle('selected',active);target.setAttribute('aria-pressed',String(active));if(home){target.disabled=mobile.matches;target.hidden=mobile.matches&&!active}});
  if(previous){const infinite=about&&mobile.matches;previous.hidden=!infinite&&selected===0;next.hidden=!infinite&&selected===targets.length-1;status.textContent=targets[selected].dataset.award;}
  paintLoop();
  window.dispatchEvent(new Event('gnora:awards-layout'));
 };
 const choose=index=>{const direction=index>=selected?1:-1;selected=(index+targets.length)%targets.length;render();if(loop&&!loop.hidden&&!reducedAwards.matches){loop.getAnimations().forEach(m=>m.cancel());loop.animate([{opacity:.55,transform:`translateX(${direction*10}px)`},{opacity:1,transform:'translateX(0)'}],{duration:260,easing:'ease-out'})}clearTimeout(update);detail.classList.add('changing');update=setTimeout(()=>{detail.textContent=targets[selected].dataset.award;detail.classList.remove('changing')},120)};
 targets.forEach((target,i)=>{['pointerenter','focus','click'].forEach(type=>target.addEventListener(type,()=>{if(!home||!mobile.matches)choose(i)}))});
 if(home){
  const display=stage.querySelector('.awards-display');display.id='home-awards-display';
  if(about){loop=document.createElement('div');loop.className='award-loop';loop.setAttribute('role','group');loop.setAttribute('aria-label',greek?'Βραβεία, πιστοποιήσεις και συμμετοχές':'Awards, certifications and memberships');stage.append(loop);}
  targets.forEach(target=>{const title=document.createElement('span');title.className='award-mobile-title';title.dataset.noPyramid='true';title.textContent=target.dataset.award;target.prepend(title);target.querySelectorAll('img').forEach(image=>image.draggable=false)});
  const control=(name,delta)=>{const button=document.createElement('button');button.type='button';button.className='award-nav award-'+name;const label=document.createElement('span');label.textContent=greek?(delta<0?'Προηγούμενο':'Επόμενο'):(delta<0?'Previous':'Next');const arrow=document.createElement('span');arrow.className='award-nav-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent=delta<0?'←':'→';button.append(...(delta<0?[arrow,label]:[label,arrow]));button.setAttribute('aria-controls',display.id);button.dataset.noPyramid='true';button.addEventListener('click',()=>{choose(about&&mobile.matches?selected+delta:Math.max(0,Math.min(targets.length-1,selected+delta)));if(button.hidden)(delta>0?previous:next).focus({preventScroll:true})});stage.prepend(button);return button};
  previous=control('previous',-1);next=control('next',1);
  status=document.createElement('span');status.className='sr-only';status.setAttribute('aria-live','polite');stage.append(status);
  stage.addEventListener('dragstart',event=>{if(mobile.matches)event.preventDefault()});mobile.addEventListener('change',render);
 }
 render();
})();
// Keep every panel at its final text width; animate only the reveal frame.
(() => {
 const setups=[['.service-accordion','.service-panel','.service-tab','.service-body','service'],['.testimonial-accordion','.testimonial-panel','.testimonial-tab','.source-quote','quote']];
 for(const [selector,panelSelector,buttonSelector,contentSelector,kind] of setups){
  const root=document.querySelector(selector);if(!root)continue;const panels=[...root.querySelectorAll(panelSelector)];let lastWidth=-1,scheduled=0;
  const allServices=kind==='service'?document.querySelector('.services-all'):null,linkSlot=allServices?document.createComment('All services desktop position'):null;
  if(linkSlot)allServices.before(linkSlot);
  const placeLink=()=>{if(!allServices)return;const destination=matchMedia('(max-width:700px)').matches?root.querySelector('.service-panel.active .service-panel-copy'):null;if(destination){if(allServices.parentElement!==destination)destination.append(allServices)}else if(allServices.previousSibling!==linkSlot)linkSlot.after(allServices)};
  const activate=index=>{panels.forEach((panel,i)=>{const active=i===index;panel.classList.toggle('active',active);const button=panel.querySelector(buttonSelector),body=panel.querySelector(contentSelector);button.setAttribute('aria-expanded',String(active));body.setAttribute('aria-hidden',String(!active));body.inert=!active});placeLink()};
  panels.forEach((panel,i)=>{panel.style.setProperty('--panel-index',i);panel.style.setProperty('--tab-col',i%2);panel.style.setProperty('--tab-row',Math.floor(i/2));const button=panel.querySelector(buttonSelector);button.addEventListener('click',()=>activate(i));button.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?panels.length-1:(i+(e.key==='ArrowRight'?1:-1)+panels.length)%panels.length;activate(next);panels[next].querySelector(buttonSelector).focus()})});activate(Math.max(0,panels.findIndex(p=>p.classList.contains('active'))));
  const setSize=(name,value)=>{if(root.style.getPropertyValue(name)!==value)root.style.setProperty(name,value)};
  // Measure natural copy, never the height assigned to the reveal frame itself.
  const naturalHeight=element=>{const style=getComputedStyle(element);return [...element.children].reduce((height,child)=>{const cs=getComputedStyle(child);return height+child.offsetHeight+(parseFloat(cs.marginTop)||0)+(parseFloat(cs.marginBottom)||0)},0)+(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0)};
  function measure(force=false){
   const width=root.clientWidth;if(!width||(!force&&Math.abs(width-lastWidth)<.5))return;lastWidth=width;
   const mobile=matchMedia('(max-width:700px)').matches,style=getComputedStyle(root),closed=(panels.find(p=>!p.classList.contains('active'))||panels[0]).querySelector(buttonSelector).offsetWidth||64,gap=parseFloat(style.getPropertyValue('--accordion-gap'))||16;
   if(kind==='service'&&mobile){const tabHeight=Math.max(88,...panels.map(panel=>{const label=panel.querySelector('.service-tab-label:not(.tab-light)'),cs=getComputedStyle(label),name=label.querySelector('.service-tab-name');return name.scrollHeight+(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0)}));setSize('--mobile-tab-height',Math.ceil(tabHeight)+'px');setSize('--tabbar-height',(Math.ceil(tabHeight)*2+20)+'px')}
   const bodyWidth=mobile?width:Math.max(100,width-closed*(panels.length-(kind==='service'?1:0))-gap*(panels.length-1));
   setSize('--body-width',bodyWidth+'px');
   let height=kind==='quote'?160:420;
   for(const panel of panels){const body=panel.querySelector(contentSelector);height=Math.max(height,naturalHeight(kind==='service'?body.querySelector('.service-panel-copy'):body)+(kind==='quote'?16:0))}
   setSize('--panel-height',Math.ceil(height)+'px');
  }
  const queue=()=>{clearTimeout(scheduled);scheduled=setTimeout(()=>{placeLink();measure(true)},80)};
  new ResizeObserver(()=>measure()).observe(root);
  new MutationObserver(queue).observe(root,{childList:true,subtree:true,characterData:true});
  measure(true);document.fonts.ready.then(queue);window.addEventListener('resize',queue);window.addEventListener('gnora:layout',queue);

 }
})();
// Keep decorative hero shapes on the perimeter, clear of every content block.
(() => {
 const hero=document.querySelector('.hero'),layer=document.querySelector('.hero-shapes');if(!hero||!layer)return;
 const motifs=[...layer.querySelectorAll('.float-motif')],slots=[[.06,.08],[.25,.06],[.43,.11],[.62,.06],[.82,.1],[.14,.18],[.34,.18],[.56,.19],[.77,.18],[.975,.4],[.975,.68],[.12,.87],[.36,.86],[.61,.88],[.86,.86],[.02,.56]];
 function layout(){const r=hero.getBoundingClientRect(),blocks=[...hero.querySelectorAll('h1,.hero-bottom p,.hero-bottom .button')].map(e=>{const b=e.getBoundingClientRect();return{x:b.left-r.left,y:b.top-r.top,w:b.width,h:b.height}}),used=[];
  const mask='<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width+'" height="'+r.height+'" viewBox="0 0 '+r.width+' '+r.height+'"><rect width="100%" height="100%" fill="white"/><rect y="'+(r.height-36)+'" width="100%" height="36" fill="black"/>'+blocks.map(b=>'<rect x="'+(b.x-14)+'" y="'+(b.y-14)+'" width="'+(b.w+28)+'" height="'+(b.h+28)+'" fill="black"/>').join('')+'</svg>';const url='url("data:image/svg+xml,'+encodeURIComponent(mask)+'")';layer.style.maskImage=url;layer.style.webkitMaskImage=url;
  motifs.forEach((m,i)=>{const ink=m.querySelector('i'),style=getComputedStyle(ink),w=parseFloat(style.width)||20,h=parseFloat(style.height)||20,slot=slots[i%slots.length],desired={x:Math.max(8,Math.min(r.width-w-8,slot[0]*r.width)),y:Math.max(8,Math.min(r.height-h-96,slot[1]*r.height))};
   const clear=p=>p.x>=8&&p.y>=8&&p.x+w<=r.width-8&&p.y+h<=r.height-96&&!blocks.some(b=>p.x+w>b.x-58&&p.x<b.x+b.w+58&&p.y+h>b.y-58&&p.y<b.y+b.h+58)&&!used.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<96);
   const candidates=[desired];for(const b of blocks)candidates.push({x:b.x-w-60,y:desired.y},{x:b.x+b.w+60,y:desired.y},{x:desired.x,y:b.y-h-60},{x:desired.x,y:b.y+b.h+60});for(let x=14;x<r.width-w-10;x+=110)candidates.push({x,y:40},{x,y:130},{x,y:r.height-h-110});for(let y=85;y<r.height-h-10;y+=160)candidates.push({x:r.width-w-24,y});const chosen=candidates.filter(clear).sort((a,b)=>Math.hypot(a.x-desired.x,a.y-desired.y)-Math.hypot(b.x-desired.x,b.y-desired.y))[0];m.style.opacity=chosen?'1':'0';if(chosen){m.style.left=chosen.x+'px';m.style.top=chosen.y+'px';m.style.setProperty('--factor',i%2?'.65':'-.65');used.push(chosen)}
  });
 }
 new ResizeObserver(layout).observe(hero);new ResizeObserver(layout).observe(hero.querySelector('.hero-content'));document.fonts.ready.then(layout);window.addEventListener('resize',layout);layout();
})();

// Crop only the presentation frame to each supplied award's visible bounds.
(() => {
 const display=document.querySelector('.awards-display');if(!display)return;
 const layout=()=>{const compact=display.querySelectorAll('.award-target').length===6,scale=display.clientWidth/1240,gap=compact?24:36;display.querySelectorAll('.award-target').forEach(button=>{
  const m=JSON.parse(button.dataset.artLayout),[x0,y0,x1,y1]=m.box,cw=x1-x0,ch=y1-y0,f=(compact?(button===display.querySelector('.award-target')?135:145):(button===display.querySelector('.award-target')?170:190))*scale/ch,w=cw*f,h=ch*f,pw=(m.w+30)*scale,bw=Math.max(pw,w+36),bh=h+gap*2,base=compact?m.base:330;
  if(document.body.matches('.document-home:not(.document-page),.page-about')&&matchMedia('(max-width:700px)').matches){
   const factor=Math.min(220/cw,220/ch),art=button.querySelector('.award-art'),image=art.querySelector('img');
   Object.assign(art.style,{width:cw*factor+'px',height:ch*factor+'px'});
   Object.assign(image.style,{left:-x0*factor+'px',top:-y0*factor+'px',width:m.source[0]*factor+'px',height:m.source[1]*factor+'px'});return;
  }
  Object.assign(button.style,{left:(m.x+m.w/2)*scale-bw/2+'px',top:base*scale-bh+'px',width:bw+'px',height:bh+'px'});
  const art=button.querySelector('.award-art'),image=art.querySelector('img');Object.assign(art.style,{left:(bw-w)/2+'px',top:gap+'px',width:w+'px',height:h+'px'});
  Object.assign(image.style,{left:-x0*f+'px',top:-y0*f+'px',width:m.source[0]*f+'px',height:m.source[1]*f+'px'});
  const podium=button.querySelector('.award-plinth');Object.assign(podium.style,{left:(bw-pw)/2+'px',width:pw+'px',top:'100%',height:(455-base)*scale+'px'});podium.style.setProperty('--podium-cap',25*scale+'px');
 })};new ResizeObserver(layout).observe(display);window.addEventListener('gnora:awards-layout',layout);layout();
})();

(() => {const section=document.querySelector('.consultancy'),copy=section?.querySelector('.section-intro');if(!copy)return;const position=()=>{const a=section.getBoundingClientRect(),b=copy.getBoundingClientRect();section.style.setProperty('--copy-left',b.left-a.left+'px');section.style.setProperty('--copy-bottom',b.bottom-a.top+'px')};new ResizeObserver(position).observe(copy);new ResizeObserver(position).observe(section);position()})();

// Match the mobile footer's visual and reading order without duplicating links.
(() => {
 const footer=document.querySelector('.map-footer'),brand=footer?.querySelector('.footer-top');if(!brand)return;
 const slot=document.createComment('Footer brand desktop position'),mobile=matchMedia('(max-width:700px)');brand.before(slot);
 const arrange=()=>{if(mobile.matches){if(footer.firstElementChild!==brand)footer.prepend(brand)}else if(brand.previousSibling!==slot)slot.after(brand)};
 mobile.addEventListener('change',arrange);arrange();
})();

// Award selection changes the copy, not the height of its surrounding section.
(() => {
 const section=document.querySelector('body.document-home:not(.document-page) .awards'),detail=section?.querySelector('.award-detail');if(!detail)return;
 const labels=[...section.querySelectorAll('[data-award]')].map(e=>e.dataset.award);let lastWidth=-1;
 function measure(force=false){
  const width=detail.clientWidth;if(!width||(!force&&Math.abs(lastWidth-width)<.5))return;lastWidth=width;
  const probe=detail.cloneNode(false);probe.removeAttribute('id');probe.removeAttribute('data-pyramid');probe.setAttribute('aria-hidden','true');probe.dataset.noPyramid='true';
  Object.assign(probe.style,{position:'absolute',visibility:'hidden',pointerEvents:'none',width:width+'px',height:'auto',minHeight:'0',margin:'0',transform:'none',transition:'none'});
  detail.parentElement.append(probe);let height=0;for(const label of labels){probe.textContent=label;height=Math.max(height,probe.offsetHeight)}probe.remove();
  detail.style.minHeight=Math.ceil(height)+'px';
 }
 new ResizeObserver(()=>measure()).observe(detail);document.fonts.ready.then(()=>measure(true));window.addEventListener('resize',()=>measure(true));measure(true);
})();
