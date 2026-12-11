// The answer is always laid out at its final width; only its clipping frame opens.
document.querySelectorAll('.disclosure-trigger').forEach(button=>{
  button.addEventListener('click',()=>{
    const item=button.closest('.disclosure'),group=item.parentElement,opening=!item.classList.contains('open');
    group.querySelectorAll(':scope>.disclosure').forEach(other=>{
      const active=other===item&&opening,trigger=other.querySelector('.disclosure-trigger'),answer=other.querySelector('.disclosure-body');
      other.classList.toggle('open',active);trigger.setAttribute('aria-expanded',String(active));answer.setAttribute('aria-hidden',String(!active));answer.inert=!active;
    });
  });
});

// Mirror the current section in the small navigation without rewriting its copy.
const toc=document.querySelector('.page-toc');
if(toc&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){toc.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  },{rootMargin:'-110px 0px -60% 0px'});
  toc.querySelectorAll('a').forEach(a=>{const section=document.getElementById(a.hash.slice(1));if(section)observer.observe(section)});
}

Promise.resolve(document.fonts?.ready).then(()=>document.body.classList.add("pages-ready"));

// Client rows reveal prepared image layers without changing the section layout.
document.querySelectorAll('.about-clients').forEach(section=>{
 const select=button=>{section.querySelectorAll('.about-client-row').forEach(row=>{const active=row===button;row.classList.toggle('selected',active);row.setAttribute('aria-pressed',String(active))});section.querySelectorAll('.client-scene').forEach(image=>image.classList.toggle('visible',image.dataset.clientScene===button.dataset.clientImage))};
 section.querySelectorAll('.about-client-row').forEach(button=>{button.addEventListener('pointerenter',()=>select(button));button.addEventListener('focus',()=>select(button));button.addEventListener('click',()=>select(button))});
});
// Directional mesh creases retain the pointer's pull, then settle over 1.8 seconds.
(()=>{const reduced=matchMedia('(prefers-reduced-motion:reduce)');document.querySelectorAll('[data-firm-grid]').forEach(section=>{
 const canvas=section.querySelector('.firm-grid-canvas'),ctx=canvas?.getContext('2d');if(!ctx)return;
 // Bitmap writes must never contribute to the size of the observed section,
 // even if a stylesheet fails to load. Otherwise each resize grows its parent.
 Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',contain:'size',minWidth:'0',minHeight:'0'});
 if(getComputedStyle(section).position==='static')section.style.position='relative';const profile=section.dataset.firmGrid==='profile',contact=section.dataset.firmGrid.startsWith('contact'),dots=profile||section.dataset.firmGrid==='contact-dots';let width=0,height=0,lastX=null,lastY=null,lastStamp=0,raf=0,visible=true,samples=[];
 const draw=now=>{samples=samples.filter(p=>now-p.time<1800);ctx.clearRect(0,0,width,height);ctx.lineWidth=profile?1.25:1.05;ctx.strokeStyle=profile?'rgba(255,255,255,.48)':contact?'rgba(255,255,255,.22)':'rgba(83,85,90,.17)';ctx.setLineDash(profile?[5,3]:[]);ctx.beginPath();
  const point=(a,b)=>{let fx=0,fy=0;for(const p of samples){const distance=Math.max(Math.abs(a-p.x),Math.abs(b-p.y));const edge=Math.max(0,1-distance/155),life=Math.pow(1-(now-p.time)/1800,2),weight=Math.min(1,edge*1.6)*life;fx+=p.dx*weight;fy+=p.dy*weight}return[a+Math.max(-24,Math.min(24,fx)),b+Math.max(-24,Math.min(24,fy))]};
  if(dots){ctx.fillStyle='rgba(255,255,255,.3)';for(let a=0;a<=width;a+=20)for(let b=0;b<=height;b+=20){const[x,y]=point(a,b);ctx.fillRect(x-1,y-1,2,2)}}else{  for(let a=0;a<=width;a+=28)for(let b=0;b<=height+14;b+=14){const[x,y]=point(a,b);b?ctx.lineTo(x,y):ctx.moveTo(x,y)}for(let b=0;b<=height;b+=28)for(let a=0;a<=width+14;a+=14){const[x,y]=point(a,b);a?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}};

 const tick=now=>{raf=0;if(!visible)return;draw(now);if(samples.length)raf=requestAnimationFrame(tick)};const start=()=>{if(!raf&&visible)raf=requestAnimationFrame(tick)};
 const resize=()=>{const d=Math.min(devicePixelRatio||1,2),nextWidth=section.clientWidth,nextHeight=section.clientHeight,bitmapWidth=Math.round(nextWidth*d),bitmapHeight=Math.round(nextHeight*d);if(width===nextWidth&&height===nextHeight&&canvas.width===bitmapWidth&&canvas.height===bitmapHeight)return;width=nextWidth;height=nextHeight;canvas.width=bitmapWidth;canvas.height=bitmapHeight;ctx.setTransform(d,0,0,d,0,0);draw(performance.now())};new ResizeObserver(resize).observe(section);
 section.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=section.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,now=performance.now();if(lastX!==null&&now-lastStamp>22){const dx=Math.max(-12,Math.min(12,(x-lastX)*.45)),dy=Math.max(-12,Math.min(12,(y-lastY)*.45));samples.push({x,y,dx,dy,time:now});samples=samples.slice(-26);lastStamp=now;start()}lastX=x;lastY=y});section.addEventListener('pointerleave',()=>{lastX=lastY=null;start()});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else{cancelAnimationFrame(raf);raf=0}}).observe(section);reduced.addEventListener('change',()=>{samples=[];draw(performance.now())});resize();
})})();
// Shared inner-page motion: the same central square/corners used on the homepage.
(() => {
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),shells=[...document.querySelectorAll('.page-corner-reveal')];
 if(!reduce.matches&&'IntersectionObserver' in window){
  const open=shell=>{if(shell.classList.contains('is-revealed'))return;shell.classList.add('is-revealed');setTimeout(()=>shell.classList.add('reveal-complete'),1000)};
  const observer=new IntersectionObserver(entries=>{entries.forEach(({target,isIntersecting})=>{if(isIntersecting){open(target);observer.unobserve(target)}})},{threshold:0,rootMargin:matchMedia('(max-width:700px)').matches?'0px':'0px 0px -64px 0px'});
  shells.forEach(shell=>{shell.classList.add('is-prepared');shell.addEventListener('focusin',()=>open(shell));observer.observe(shell)});
 }
 const fit=()=>{document.querySelectorAll('.inner-collage-hero').forEach(hero=>{
  hero.classList.remove('hero-overflow','hero-compact');hero.style.removeProperty('--fitted-title-size');
  if(innerWidth<=700)return;
  const text=hero.querySelector('.about-hero-text'),title=hero.querySelector('h1');
  if(text.scrollHeight>hero.clientHeight-96){hero.classList.add('hero-compact');let size=Math.min(42,parseFloat(getComputedStyle(title).fontSize));hero.style.setProperty('--fitted-title-size',size+'px');while(text.scrollHeight>hero.clientHeight-48&&size>26){size-=1;hero.style.setProperty('--fitted-title-size',size+'px')}if(text.scrollHeight>hero.clientHeight-48)hero.classList.add('hero-overflow')}
 })};
 const stack=()=>{document.querySelectorAll('.scroll-stack-group').forEach(group=>{const cards=[...group.querySelectorAll('.scroll-stack-card')],enabled=!reduce.matches&&innerWidth>900&&cards.length>=2;cards.forEach((card,i)=>{card.classList.toggle('stack-enabled',enabled);card.style.setProperty('--stack-top',Math.min(24+i*12,innerHeight-card.scrollHeight-24)+'px')})})};
 Promise.resolve(document.fonts?.ready).then(()=>{fit();stack()});window.addEventListener('resize',()=>{fit();stack()});document.addEventListener('gnora:hero-refresh',fit);reduce.addEventListener('change',()=>{if(reduce.matches)shells.forEach(s=>s.classList.add('is-revealed','reveal-complete'));stack()});
})();
// Native scrolling remains untouched, including while the pointer is over a panel.
// Only the visible content layer changes; a short gesture may settle to the next panel.
(()=>{const reduced=matchMedia('(prefers-reduced-motion:reduce)');document.querySelectorAll('.service-scroll-story').forEach(story=>{
 const slides=[...story.querySelectorAll('.service-story-slide')],steps=[...story.querySelectorAll('.story-step')];let top=0,step=620,lastTop=0,index=-1,enabled=false,raf=0,settleTimer=0,settling=false,lastInput=0,direction=0,gestureStart=0,navigationUntil=0;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const show=(next,animate=true)=>{next=clamp(next,0,slides.length-1);if(next===index)return;const old=index,travel=next>=index?1:-1;index=next;
 slides.forEach((slide,i)=>{slide.getAnimations({subtree:true}).forEach(a=>a.cancel());slide.classList.toggle('is-active',i===next);slide.setAttribute('aria-hidden',String(i!==next));slide.inert=i!==next;slide.style.pointerEvents=i===next?'auto':'none';slide.style.visibility=i===next?'visible':'hidden';slide.style.transform='';slide.style.opacity='';if(!animate||old<0||innerWidth<=700)return;
 if(i===next)slide.animate([{transform:`translateY(${travel*120}px)`,opacity:0},{transform:'translateY(0)',opacity:1}],{duration:500,easing:'cubic-bezier(.22,.61,.36,1)'});
 else if(i===old){slide.style.visibility='visible';const motion=slide.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(${-travel*120}px)`,opacity:0}],{duration:340,easing:'ease-in-out'});motion.onfinish=()=>{if(index!==i)slide.style.visibility='hidden'}}});steps.forEach((b,i)=>b.setAttribute('aria-current',String(i===next)))};
 const paint=()=>{raf=0;if(!enabled)return;show(Math.round(clamp((scrollY-top)/step,0,slides.length-1)),true)};
 const measure=()=>{enabled=!reduced.matches&&innerWidth>700;story.classList.toggle('story-enhanced',enabled);story.classList.toggle('story-mobile-slider',innerWidth<=700);if(innerWidth<=700){story.style.removeProperty('--story-height');const current=Math.max(0,index);index=-1;show(current,false);return}if(!enabled){story.style.removeProperty('--story-height');slides.forEach(slide=>{slide.getAnimations({subtree:true}).forEach(a=>a.cancel());slide.style.visibility='';slide.style.pointerEvents='';slide.style.transform='';slide.style.opacity='';slide.removeAttribute('aria-hidden');slide.inert=false});return}step=Math.max(520,innerHeight*.85);const hold=Math.max(360,innerHeight*.7);story.style.setProperty('--story-floor',Math.round(innerHeight*.26)+'px');story.style.setProperty('--story-height',(innerHeight+step*(slides.length-1)+hold)+'px');top=story.getBoundingClientRect().top+scrollY;lastTop=top+step*(slides.length-1);index=-1;show(Math.round(clamp((scrollY-top)/step,0,slides.length-1)),false)};
 const noteInput=(delta)=>{if(!delta)return;const now=performance.now();if(now-lastInput>220)gestureStart=scrollY;lastInput=now;direction=Math.sign(delta);settling=false};
 // Passive observers never cancel wheel, touch or keyboard defaults.
 addEventListener('wheel',e=>{if(!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX))noteInput(e.deltaY)},{passive:true});
 let touchY=0;story.addEventListener('touchstart',e=>{touchY=e.touches[0]?.clientY||0},{passive:true});story.addEventListener('touchmove',e=>{const y=e.touches[0]?.clientY||touchY;noteInput(touchY-y);touchY=y},{passive:true});
 addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(['ArrowDown','PageDown',' '].includes(e.key))noteInput(1);else if(['ArrowUp','PageUp'].includes(e.key))noteInput(-1)});
 const settle=()=>{if(settling){settling=false;return}if(!enabled||performance.now()<navigationUntil||performance.now()-lastInput>650||!direction||scrollY<top||scrollY>=lastTop||Math.abs(scrollY-gestureStart)<20)return;const progress=(scrollY-top)/step;const next=clamp(direction>0?Math.ceil(progress-.04):Math.floor(progress+.04),0,slides.length-1);const destination=top+next*step;if(Math.abs(destination-scrollY)<8)return;settling=true;window.scrollTo({top:destination,behavior:'smooth'})};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(paint);if(!('onscrollend' in window)){clearTimeout(settleTimer);settleTimer=setTimeout(settle,180)}},{passive:true});addEventListener('scrollend',settle,{passive:true});
 steps.forEach((button,i)=>button.addEventListener('keydown',e=>{if(innerWidth>700||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?steps.length-1:clamp(i+(e.key==='ArrowRight'?1:-1),0,steps.length-1);show(next,false);steps[next].focus()}));
 steps.forEach((button,i)=>button.addEventListener('click',()=>{if(innerWidth<=700){show(i,false);return}if(!enabled)return;navigationUntil=performance.now()+1400;settling=false;window.scrollTo({top:top+i*step,behavior:'smooth'})}));addEventListener('resize',measure);addEventListener('load',measure);Promise.resolve(document.fonts?.ready).then(measure);reduced.addEventListener('change',measure);
})})();
// A localized wave moves only the dots near the pointer, leaving the rest of the field still.
(()=>{const reduced=matchMedia('(prefers-reduced-motion:reduce)');document.querySelectorAll('.service-story-pattern').forEach(floor=>{const canvas=floor.querySelector('canvas'),ctx=canvas?.getContext('2d');if(!ctx)return;floor.classList.add('canvas-dots');let w=0,h=0,x=-1000,y=-1000,amount=0,target=0,raf=0,visible=true;
 const draw=now=>{ctx.clearRect(0,0,w,h);ctx.fillStyle='rgba(255,255,255,.4)';for(let a=2;a<w;a+=18)for(let b=2;b<h;b+=18){const dx=a-x,dy=b-y,d=Math.hypot(dx,dy),weight=Math.exp(-d*d/22000)*amount,wave=Math.sin(d/23-now/170)*6*weight;ctx.beginPath();ctx.arc(a+(d?dx/d:0)*wave,b+(d?dy/d:0)*wave,1,0,Math.PI*2);ctx.fill()}};
 const tick=now=>{raf=0;if(!visible)return;amount+=(target-amount)*.1;draw(now);if(target||amount>.002)raf=requestAnimationFrame(tick)};const run=()=>{if(!raf&&visible)raf=requestAnimationFrame(tick)};const resize=()=>{const r=floor.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw(performance.now())};new ResizeObserver(resize).observe(floor);floor.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=floor.getBoundingClientRect();x=e.clientX-r.left;y=e.clientY-r.top;target=1;run()});floor.addEventListener('pointerleave',()=>{target=0;run()});new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)run();else{cancelAnimationFrame(raf);raf=0}}).observe(floor);resize();
})})();

// Publication choices switch preloaded, fixed-size image layers without moving the rows.
document.querySelectorAll('.publication-gallery').forEach(gallery=>{
 const rows=[...gallery.querySelectorAll('.publication-choice')],images=[...gallery.querySelectorAll('.publication-scene')],media=gallery.querySelector('.publication-gallery-media');if(!rows.length||!media)return;
 media.removeAttribute('aria-hidden');const tag=document.createElement('span');tag.className='publication-label';media.append(tag);
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),mobile=matchMedia('(max-width:700px)'),greek=document.documentElement.lang==='el';let index=0,visible=false,paused=reduced.matches,timer,pause;
 const render=()=>{tag.textContent=rows[index].querySelector('.publication-choice-title').textContent;images.forEach((image,i)=>image.classList.toggle('visible',i===index));if(pause){pause.textContent=paused?(greek?'Αναπαραγωγή':'Play'):(greek?'Παύση':'Pause');pause.setAttribute('aria-label',paused?(greek?'Αναπαραγωγή εικόνων':'Play publication images'):(greek?'Παύση εικόνων':'Pause publication images'))}};
 const schedule=()=>{clearInterval(timer);if(!paused&&visible&&!document.hidden)timer=setInterval(()=>{index=(index+1)%images.length;render()},3000)};
 const arrange=()=>{if(mobile.matches){pause?.remove();pause=null;paused=reduced.matches}else if(!pause){pause=document.createElement('button');pause.type='button';pause.className='publication-pause';pause.addEventListener('click',()=>{paused=!paused;render();schedule()});media.append(pause)}render();schedule()};
 document.addEventListener('visibilitychange',schedule);mobile.addEventListener('change',arrange);reduced.addEventListener('change',()=>{paused=reduced.matches;render();schedule()});new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(gallery);arrange();
});
// Fixed image layers keep every Experience tab available without resizing its section.
document.querySelectorAll('.experience-gallery').forEach(gallery=>{const buttons=[...gallery.querySelectorAll('.experience-tab')],images=[...gallery.querySelectorAll('.experience-scene')];const select=button=>{buttons.forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button))});images.forEach(image=>image.classList.toggle('visible',image.dataset.experienceScene===button.dataset.experience))};buttons.forEach(b=>['pointerenter','focus','click'].forEach(type=>b.addEventListener(type,()=>select(b))))});
// Only matching red behind the dropdown calls for its thin white boundary.
(()=>{document.querySelectorAll('.header .menu-panel details').forEach(details=>{const update=()=>{if(!details.open)return;const box=details.querySelector(':scope>div'),r=box?.getBoundingClientRect();if(!r)return;const x=r.left+r.width/2,y=Math.min(innerHeight-1,r.top+r.height/2);const layers=[...document.querySelectorAll('main section')].filter(e=>{const b=e.getBoundingClientRect();return b.left<=x&&b.right>=x&&b.top<=y&&b.bottom>=y});const red=layers.some(e=>{const c=getComputedStyle(e).backgroundColor;return c==='rgb(117, 19, 33)'||c==='rgb(170, 24, 44)'});details.classList.toggle('dropdown-on-red',red)};details.addEventListener('toggle',()=>requestAnimationFrame(update));addEventListener('scroll',update,{passive:true});addEventListener('resize',update)})})();

// Fit the desktop introduction to four lines; let smaller screens wrap naturally.
(() => {
 const copy=document.querySelector('body.document-home:not(.document-page) [data-typewriter="intro"]');if(!copy)return;
 let queued=0,lastWidth=-1;
 const fit=(force=false)=>{if(matchMedia('(max-width:1000px)').matches){copy.style.removeProperty('font-size');lastWidth=-1;return}const width=copy.clientWidth;if(!width||(!force&&Math.abs(width-lastWidth)<.5))return;lastWidth=width;
  let low=16,high=48,best=16;
  for(let i=0;i<14;i++){const size=(low+high)/2;copy.style.setProperty('font-size',size+'px','important');const lines=Math.round(copy.clientHeight/parseFloat(getComputedStyle(copy).lineHeight));if(lines<=4){best=size;low=size}else high=size}
  copy.style.setProperty('font-size',(Math.floor(best*10)/10)+'px','important');
 };
 const queue=()=>{cancelAnimationFrame(queued);queued=requestAnimationFrame(()=>fit(true))};
 new ResizeObserver(()=>fit()).observe(copy);document.fonts.ready.then(queue);window.addEventListener('resize',queue);fit(true);
})();
// Adjacent heading/copy alignment is handled by CSS Grid. No resize observer
// may feed measured text height back into the margins of that same layout.

(() => {const section=document.querySelector('body.document-home:not(.document-page) .contact.section'),copy=section?.querySelector('.contact-copy'),paragraph=copy?.querySelector('p');if(!paragraph)return;const position=()=>copy.style.setProperty('--contact-mesh-top',Math.ceil(paragraph.getBoundingClientRect().bottom-copy.getBoundingClientRect().top+40)+'px');const observer=new ResizeObserver(position);observer.observe(paragraph);observer.observe(copy);document.fonts.ready.then(position);position()})();
