import { responsiveImage } from './image-delivery.js';
import { queryItems } from './js/wix/items.js';
const grid=document.getElementById('team-grid'),filters=document.getElementById('team-filters'),status=document.getElementById('team-status');
const departmentHost=document.getElementById('team-departments');
const greek=document.documentElement.lang==='el',language=greek?'el':'en';
const copy=greek?{loading:'Φόρτωση ομάδας…',error:'Δεν ήταν δυνατή η φόρτωση της ομάδας.',retry:'Δοκιμάστε ξανά',empty:'Δεν υπάρχουν μέλη σε αυτό το τμήμα.'}:{loading:'Loading team members…',error:'The team could not be loaded.',retry:'Try again',empty:'There are no members in this department.'};
const departmentOrder=['Leadership','Management','Communication / Publications','Business Intelligence','Operations'];
// Wix CMS tags define the same departments in both languages; the registry localizes personal copy.
const tagLabel=tag=>greek?({'Leadership':'Ηγεσία','Management':'Διεύθυνση','Communication / Publications':'Επικοινωνία / Εκδόσεις','Business Intelligence':'Επιχειρηματική Πληροφόρηση','Operations':'Διοίκηση'}[tag]||tag):tag;
const element=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
let members=[],selected='',registry=[],captionObservers=[],filterChange=0;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const sectionTitle=document.querySelector('.team-heading h2');
const mobile=matchMedia('(max-width:700px)'),directory=document.querySelector('.team-directory-link'),directorySlot=directory?document.createComment('Team directory desktop position'):null;
if(directorySlot)directory.before(directorySlot);
const excerpt=text=>{const sentences=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(language,{granularity:'sentence'}).segment(text||'')].map(x=>x.segment.trim()):String(text||'').match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[];if(!sentences.length)return '';const first=sentences[0];return sentences[1]&&(first+' '+sentences[1]).split(/\s+/).length<=32?first+' '+sentences[1]:first};
function renderGrid(grid,title,matching,slider=false){
 const sliding=slider&&mobile.matches;
 grid.replaceChildren();grid.dataset.count=String(matching.length);grid.classList.toggle('mobile-team-slider',sliding);
 title.classList.toggle('mobile-team-title',sliding);
 if(sliding){if(grid.id==='team-grid')document.querySelector('.team-heading').prepend(title);else grid.before(title)}else{const titleCell=element('div','team-mosaic-title');titleCell.append(title);grid.append(titleCell)}
 for(const m of matching){const profile=registry.find(p=>p.id===m._id),local=greek?profile?.el:null,name=local?.name||m.name,role=local?.position||m.position;const card=element('a','team-card');card.href=profile?`/${language}/team/${profile.slug}/index.html`:`/${language}/team/member.html?id=${encodeURIComponent(m._id)}`;const portrait=element('div','team-portrait'),info=element('div','team-info');const image=typeof m.image==='string'?m.image:m.image?.url;
 if(image){const img=element('img');responsiveImage(img,image,'(max-width:700px) 100vw, 33vw');img.alt=name;img.loading='lazy';portrait.append(img)}else{const p=element('span','team-placeholder');p.setAttribute('aria-hidden','true');portrait.append(p)}
 if(sliding){
  const item=element('article','team-card mobile-member-card'),identity=element('a','team-member-identity');identity.href=card.href;identity.setAttribute('aria-label',name+' — '+role);
  const caption=element('div','team-front-caption'),label=element('div','team-identity-label');label.append(element('h3','',name),element('p','team-position',role));caption.append(label);identity.append(portrait,caption);
  const toggle=element('button','team-details-toggle',greek?'Λεπτομέρειες':'See Details');toggle.type='button';toggle.setAttribute('aria-expanded','false');
  const details=element('div','team-hover-panel team-details-panel');details.id='member-details-'+String(m._id).replace(/[^a-zA-Z0-9_-]/g,'');details.setAttribute('aria-hidden','true');details.inert=true;toggle.setAttribute('aria-controls',details.id);
  const read=element('a','mobile-member-profile-link',greek?'Προφίλ μέλους':'View profile');read.href=card.href;const clip=element('div','team-details-clip');clip.append(element('p','team-biography-summary',excerpt(local?.description||m.description)));details.append(clip);
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));details.setAttribute('aria-hidden',String(!open));details.inert=!open;toggle.textContent=greek?(open?'Απόκρυψη λεπτομερειών':'Λεπτομέρειες'):(open?'Hide Details':'See Details');item.classList.toggle('details-open',open)});
  item.append(identity,toggle,details,read);grid.append(item);continue;
 }
 const front=element('div','team-front-caption');const identityLabel=element('div','team-identity-label');identityLabel.append(element('h3','',name),element('p','team-position',role));front.append(identityLabel);const panel=element('div','team-hover-panel');const summary=element('p','team-biography-summary',excerpt(local?.description||m.description));const identity=element('div','team-hover-identity');identity.append(element('h3','',name),element('p','team-position',role));const mark=element('img','team-profile-corner');mark.src='/assets/link-mark.svg';mark.alt='';const read=element('span','team-read-more',mobile.matches?(greek?'Προφίλ μέλους':'View profile'):(greek?'Περισσότερα':'Read more'));read.append(mark);panel.append(summary);card.append(...(mobile.matches?[portrait,front,panel,read]:[portrait,panel,front,read]));card.setAttribute('aria-label',name+' — '+role);
 const i=matching.indexOf(m),slot=i+1;card.style.gridRow=String(Math.floor(slot/3)+1);card.style.gridColumn=String(slot%3+1);grid.append(card);const placeLabel=()=>{const a=card.getBoundingClientRect(),b=identityLabel.getBoundingClientRect();card.style.setProperty('--identity-top',(b.top-a.top)+'px');card.style.setProperty('--identity-right',(a.right-b.right)+'px');card.style.setProperty('--identity-bottom',(a.bottom-b.bottom)+'px');card.style.setProperty('--identity-left',(b.left-a.left)+'px')};const observer=new ResizeObserver(placeLabel);observer.observe(card);observer.observe(identityLabel);captionObservers.push(observer);placeLabel()}
}
function render(){
 captionObservers.forEach(o=>o.disconnect());captionObservers=[];
 const departments=[...new Set(members.flatMap(m=>m.tags||[]))].sort((a,b)=>(departmentOrder.indexOf(a)<0?99:departmentOrder.indexOf(a))-(departmentOrder.indexOf(b)<0?99:departmentOrder.indexOf(b))||a.localeCompare(b));
 if(departmentHost){
  departmentHost.replaceChildren();
  for(const tag of departments){const section=element('section','team-section section department-section');section.id='department-'+(departmentOrder.indexOf(tag)+1);const departmentGrid=element('div','team-grid');section.append(departmentGrid);departmentHost.append(section);renderGrid(departmentGrid,element('h2','',tagLabel(tag)),members.filter(m=>m.tags?.includes(tag)),departmentOrder.indexOf(tag)>=2);}
  status.textContent=members.length?'':copy.empty;return;
 }
 if(!departments.includes(selected))selected=departments[0]||'';
 const matching=members.filter(m=>!selected||m.tags?.includes(selected));renderGrid(grid,sectionTitle,matching,true);
 if(directory){if(mobile.matches)grid.parentElement.append(directory);else directorySlot.after(directory)}
 status.textContent=matching.length?'':copy.empty;filters.replaceChildren();for(const tag of departments){const b=element('button','team-filter grid-button',tagLabel(tag));b.type='button';b.setAttribute('aria-pressed',String(tag===selected));b.addEventListener('click',()=>changeDepartment(tag));filters.append(b)}
}

async function changeDepartment(tag){
 if(tag===selected)return;const version=++filterChange,scroll=filters.scrollLeft,previousHeight=grid.getBoundingClientRect().height;selected=tag;
 grid.getAnimations().forEach(motion=>motion.cancel());
 if(mobile.matches&&!reduced.matches){const fade=grid.animate([{opacity:1},{opacity:0}],{duration:100,fill:'forwards'});await fade.finished.catch(()=>{});if(version!==filterChange)return;fade.cancel()}
 render();filters.scrollLeft=scroll;filters.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
 if(mobile.matches&&!reduced.matches){const height=grid.getBoundingClientRect().height;grid.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});if(Math.abs(height-previousHeight)>1)grid.animate([{height:previousHeight+'px'},{height:height+'px'}],{duration:240,easing:'ease-in-out'})}
}

// Keep only this public directory's data and view in its own history entry.
// A full Back navigation can then lay out the cards before native scroll restoration.
const publicMembers=items=>items.map(item=>({_id:item._id,name:item.name,position:item.position,description:item.description,image:typeof item.image==='string'?item.image:item.image?.url,tags:item.tags}));
const publicProfiles=items=>items.map(item=>({id:item.id,slug:item.slug,order:item.order,el:item.el}));
function captureView(link=null){
 const cards=[...document.querySelectorAll('.team-card')],anchor=link?.closest('.team-card')||cards.find(card=>{const r=card.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth});
 const anchorLink=anchor?.matches('a')?anchor:anchor?.querySelector('.team-member-identity');
 return {selected,scrollY,anchor:anchorLink?{href:anchorLink.getAttribute('href'),top:anchor.getBoundingClientRect().top}:null,grids:[...document.querySelectorAll('.team-grid')].map((g,index)=>({key:g.id||g.closest('.department-section')?.id||String(index),left:g.scrollLeft})),open:[...document.querySelectorAll('.team-details-toggle[aria-expanded="true"]')].map(button=>button.getAttribute('aria-controls'))};
}
function restoreView(view){
 if(!view)return;const host=departmentHost||grid;host.classList.add('team-restoring');
 document.querySelectorAll('.team-details-toggle').forEach(button=>{if(view.open?.includes(button.getAttribute('aria-controls'))&&button.getAttribute('aria-expanded')!=='true')button.click()});
 document.querySelectorAll('.team-grid').forEach((g,index)=>{const saved=view.grids?.find(item=>item.key===(g.id||g.closest('.department-section')?.id||String(index)));if(saved)g.scrollLeft=saved.left});
 const anchor=[...document.querySelectorAll('.team-card')].find(card=>(card.matches('a')?card:card.querySelector('.team-member-identity'))?.getAttribute('href')===view.anchor?.href);
 const top=anchor?scrollY+anchor.getBoundingClientRect().top-view.anchor.top:view.scrollY;
 const html=document.documentElement,previous=html.style.scrollBehavior;html.style.scrollBehavior='auto';if(Number.isFinite(top))scrollTo(0,top);html.style.scrollBehavior=previous;
 requestAnimationFrame(()=>requestAnimationFrame(()=>host.classList.remove('team-restoring')));
}
async function load({preserveView=false}={}){
 const keep=preserveView&&members.length>0;if(!keep)status.textContent=copy.loading;
 try{
  const response=await fetch('/team-profiles.json'+(greek?'?v=20261201-greek-copy':''));if(!response.ok)throw new Error('Profile registry could not be loaded.');const nextRegistry=await response.json(),records=[];let skip=0,more=true;
  while(more){const page=await queryItems('GnoraTeam',{limit:100,skip});records.push(...page.items);skip+=page.items.length;more=page.hasNext;if(more&&!page.items.length)throw new Error('Team paging did not advance.')}
  const nextMembers=records.sort((a,b)=>{const pa=nextRegistry.find(x=>x.id===a._id),pb=nextRegistry.find(x=>x.id===b._id);return (greek?(pa?.el?.order??pa?.order??999):(pa?.order??999))-(greek?(pb?.el?.order??pb?.order??999):(pb?.order??999))});
  // Revalidation must not replace unchanged, focused history-restored cards.
  const unchanged=keep&&JSON.stringify(publicMembers(nextMembers))===JSON.stringify(publicMembers(members))&&JSON.stringify(publicProfiles(nextRegistry))===JSON.stringify(publicProfiles(registry));
  const view=keep&&!unchanged?captureView():null;registry=nextRegistry;members=nextMembers;if(unchanged){status.textContent='';return}
  const host=departmentHost||grid,minimum=host.style.minHeight;if(view)host.style.minHeight=host.getBoundingClientRect().height+'px';render();if(view){restoreView(view);host.style.minHeight=minimum;restoreView(view)}
 }catch(error){
  console.error('GNORA team:',error);if(keep)return;
  status.replaceChildren(element('span','',copy.error+' '));const retry=element('button','text-button',copy.retry);retry.type='button';retry.addEventListener('click',load,{once:true});status.append(retry);
 }
}
if(status&&(departmentHost||(grid&&filters))){
 let restored=false,restoredView=null;
 try{
  const saved=history.state?.gnoraTeamView,back=performance.getEntriesByType('navigation')[0]?.type==='back_forward';
  if(back&&saved?.version===1&&saved.path===location.pathname&&saved.language===language&&Array.isArray(saved.members)&&Array.isArray(saved.registry)&&saved.members.length){
   members=saved.members;registry=saved.registry;selected=saved.view?.selected||'';document.body.classList.add('team-history-restored');render();restoreView(saved.view);restored=true;restoredView=saved.view;
  }
 }catch(error){console.warn('GNORA team history:',error)}
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');if(!link?.closest('.team-card')||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.target==='_blank'||!members.length)return;
  try{const state=history.state;if(state!==null&&(typeof state!=='object'||Array.isArray(state)))return;history.replaceState({...state,gnoraTeamView:{version:1,path:location.pathname,language,members:publicMembers(members),registry:publicProfiles(registry),view:captureView(link)}},'')}catch(error){console.warn('GNORA team history:',error)}
 },{capture:true});
 addEventListener('pageshow',event=>{
  if(event.persisted)document.body.classList.add('team-history-restored');
  else if(restoredView){const view=restoredView;restoredView=null;requestAnimationFrame(()=>requestAnimationFrame(()=>restoreView(view)))}
 });
 load({preserveView:restored});
}
mobile.addEventListener('change',()=>{filterChange++;grid?.getAnimations().forEach(motion=>motion.cancel());if(members.length)render()});


