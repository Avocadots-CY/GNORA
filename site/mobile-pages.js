// Preserve the existing nodes and desktop order while arranging mobile content.
(() => {
 const mobile=matchMedia('(max-width:700px)'),changes=[];
 const move=(node,place)=>{if(!node)return;const slot=document.createComment('Desktop content position');node.before(slot);changes.push(()=>{if(mobile.matches)place(node);else slot.after(node)})};
 const reorder=(parent,ordered)=>{if(!parent)return;const slots=[...parent.children].map(node=>{const slot=document.createComment('Desktop item position');node.before(slot);return {node,slot}});changes.push(()=>{if(mobile.matches)ordered.forEach(node=>parent.append(node));else slots.forEach(({node,slot})=>slot.after(node))})};
 const header=document.querySelector('.header'),menu=header?.querySelector('.menu-panel'),right=header?.querySelector('.header-right');
 if(menu&&right){
  const tools=document.createElement('div');tools.className='mobile-menu-tools';
  const language=right.querySelector('.languages'),contact=right.querySelector('.button');
  move(contact,node=>tools.prepend(node));move(language,node=>tools.append(node));
  const originals=[...menu.children],ordered=[menu.querySelector('.services-menu'),menu.querySelector('.about-menu'),...originals.filter(e=>e.matches('a'))].filter(Boolean);
  reorder(menu,ordered);changes.push(()=>{if(mobile.matches)menu.append(tools);else tools.remove()});
 }
 const difference=document.querySelector('.about-difference'),dots=difference?.querySelector('.difference-dots');
 move(dots,node=>difference.append(node));
 const sectors=document.querySelector('.page-about .sector-grid');
 if(sectors){const items=[...sectors.children];if(items.length>6)[items[5],items[6]]=[items[6],items[5]];reorder(sectors,items)}
 const projects=document.querySelector('.page-about .about-project-grid');
 if(projects){const cards=[...projects.children];cards.forEach((card,i)=>card.dataset.mobileTone=[1,2,5].includes(i)?'red':'grey');reorder(projects,[0,1,3,2,4,5].map(i=>cards[i]).filter(Boolean))}
 const contactSection=document.querySelector('.standalone-contact');
 move(contactSection?.querySelector('.contact-square-mesh'),node=>contactSection.append(node));
 const firstFaq=document.querySelector('.page-faq .faq-content .page-corner-reveal');
 if(firstFaq){firstFaq.classList.add('mobile-plain-faq');firstFaq.querySelectorAll(':scope>.corner-seed,:scope>.corner-upper,:scope>.corner-lower').forEach(node=>move(node,element=>element.remove()))}
 // One clock advances every mobile tile to the next corner together.
 // Explicit paths avoid depending on negative CSS delays across mobile browsers.
 const reducedHeroMotion=matchMedia('(prefers-reduced-motion:reduce)');
 document.querySelectorAll('.document-page .about-slotboard').forEach(board=>{
  const tiles=[...board.querySelectorAll('.about-tile')];let motions=[],startedAt=null;
  const size=()=>{
   const x=board.clientWidth*.6,y=(board.clientHeight+10)/2;
   board.style.setProperty('--tile-travel-x',x+'px');board.style.setProperty('--tile-travel-y',y+'px');
   motions.forEach(motion=>motion.cancel());motions=[];
   if(!mobile.matches||reducedHeroMotion.matches){startedAt=null;return}
   const corners=[[0,0],[0,y],[x,y],[x,0]],at=(corner,scale=1)=>{const [left,top]=corners[corner%4];return `translate(${left}px,${top}px) scale(${scale})`};
   startedAt??=document.timeline.currentTime;
   tiles.forEach((tile,index)=>{
    const frames=[{offset:0,transform:at(index)}];
    for(let step=0;step<4;step++){
     const from=index+step,to=from+1;
     frames.push({offset:(step+.4)/4,transform:at(from)},{offset:(step+.52)/4,transform:at(from,.6)},{offset:(step+.88)/4,transform:at(to,.6)},{offset:(step+1)/4,transform:at(to)});
    }
    const motion=tile.animate(frames.map(frame=>({...frame,easing:'ease-in-out'})),{duration:12000,iterations:Infinity,easing:'linear'});motion.startTime=startedAt;motions.push(motion);
   });
  };
  new ResizeObserver(size).observe(board);mobile.addEventListener('change',size);reducedHeroMotion.addEventListener('change',size);size();
 });
 let previousY=scrollY,menuOpen=false;
 if(header&&menu){
  const pageRegions=[...document.querySelectorAll('main,footer')],originalInert=new Map(pageRegions.map(e=>[e,e.inert]));
  header.addEventListener('keydown',e=>{if(!menuOpen||e.key!=='Tab')return;const focusable=[...header.querySelectorAll('a,button,summary')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
  const syncMenu=()=>{menuOpen=mobile.matches&&menu.classList.contains('open');document.body.classList.toggle('mobile-menu-open',menuOpen);pageRegions.forEach(e=>e.inert=menuOpen||originalInert.get(e));if(menuOpen)header.classList.remove('mobile-header-hidden')};
  new MutationObserver(syncMenu).observe(menu,{attributes:true,attributeFilter:['class']});
  const sizeHeader=()=>document.documentElement.style.setProperty('--mobile-header-height',header.getBoundingClientRect().height+'px');new ResizeObserver(sizeHeader).observe(header);sizeHeader();
  addEventListener('scroll',()=>{const y=Math.max(0,scrollY);if(mobile.matches&&!menuOpen&&Math.abs(y-previousY)>4){header.classList.toggle('mobile-header-hidden',y>previousY&&y>header.offsetHeight);previousY=y}},{passive:true});mobile.addEventListener('change',()=>{header.classList.remove('mobile-header-hidden');syncMenu()});
 }
 const arrange=()=>changes.forEach(change=>change());mobile.addEventListener('change',arrange);arrange();
})();
