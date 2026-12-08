import { responsiveImage } from './image-delivery.js';
import { GNORA_LEGACY_POST_IDS } from './js/wix/gnora-posts.js';
import { createBlogFeedStore } from './js/wix/gnora-blog-feed-store.js';
import { createPostStore } from './js/wix/post-store.js';
const greek=document.documentElement.lang==='el',base=greek?'/el/blog/':'/en/blog/';
const copy=greek?{all:'Όλα',loading:'Φόρτωση άρθρων…',empty:'Δεν υπάρχουν δημοσιευμένα άρθρα σε αυτή την κατηγορία.',error:'Δεν ήταν δυνατή η φόρτωση των άρθρων.',retry:'Δοκιμάστε ξανά',more:'Περισσότερα',sample:'Ενδεικτικό',notFound:'Το άρθρο δεν βρέθηκε.',back:'Blog',related:'Άρθρα'}:{all:'All',loading:'Loading articles…',empty:'There are no published articles in this category.',error:'The articles could not be loaded.',retry:'Try again',more:'Load more',sample:'Placeholder',notFound:'Article not found.',back:'Blog',related:'Articles'};
const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const samples=await fetch('/blog-samples.json').then(r=>{if(!r.ok)throw new Error('Sample presentation unavailable');return r.json()}).catch(()=>[]);
const sampleFor=post=>samples.find(s=>s.title===post.title);
const displayPost=post=>{const sample=sampleFor(post);return greek&&sample?{...post,title:sample.greek.title,paragraphs:[sample.greek.body],excerpt:sample.greek.body}:post};
const categoryLabel=label=>greek?({'News':'Νέα'}[label]||samples.find(s=>s.category===label)?.greek.category||label):label;
const postHref=slug=>base+'post.html?slug='+encodeURIComponent(slug);
const categoryHref=slug=>base+'index.html?category='+encodeURIComponent(slug);
const dateLabel=post=>post.dateISO?new Intl.DateTimeFormat(greek?'el-GR':'en-GB',{day:'numeric',month:'short',year:'numeric'}).format(new Date(post.dateISO)):'';
function card(original,categories){
 const post=displayPost(original),sample=sampleFor(original),category=categories.find(c=>post.categoryIds.includes(c.id));
 const link=node('a','blog-card');link.href=postHref(post.slug);const cover=node('div','blog-card-cover'),image=node('img');responsiveImage(image,post.coverUrl||sample?.cover||'/assets/blog-placeholder-2.png','(max-width:700px) 100vw, 33vw');image.alt=post.coverAlt||post.title;image.loading='lazy';image.decoding='async';cover.append(image);
 if(category)cover.append(node('span','blog-category-bookmark',categoryLabel(category.label)));
 const heading=node('div','blog-card-heading');heading.append(node('h3','',post.title));const mark=node('img','link-mark');mark.src='/assets/link-mark.svg';mark.alt='';heading.append(mark);link.append(cover,heading);
 if(sample){const meta=node('div','blog-card-meta');meta.append(node('span','blog-placeholder-label',copy.sample));link.append(meta)}
 return link;
}
function errorMessage(host,retry){host.className='blog-status error';host.replaceChildren(node('span','',copy.error+' '));const button=node('button','text-button',copy.retry);button.type='button';button.addEventListener('click',retry);host.append(button)}
const feed=document.getElementById('blog-grid');
if(feed){
 const status=document.getElementById('blog-status'),filters=document.getElementById('blog-filters'),more=document.getElementById('blog-more'),store=createBlogFeedStore({pageSize:12});let categoryFromURL=new URLSearchParams(location.search).get('category'),filtersKey='';
 const render=()=>{
  const state=store.getState();
  if(categoryFromURL&&state.categories.length){const match=state.categories.find(c=>c.slug===categoryFromURL);categoryFromURL=null;if(match){store.setActiveCategoryId(match.id);return}}
  const key=state.categories.map(c=>c.id+':'+c.label).join('|')+'|'+state.activeCategoryId;
  if(key!==filtersKey){filtersKey=key;filters.replaceChildren();if(state.categories.length>1){for(const category of [null,...state.categories]){const b=node('button','blog-filter',category?categoryLabel(category.label):copy.all);b.type='button';b.setAttribute('aria-pressed',String(state.activeCategoryId===(category?.id||null)));b.addEventListener('click',()=>{store.setActiveCategoryId(category?.id||null);const url=new URL(location.href);if(category)url.searchParams.set('category',category.slug);else url.searchParams.delete('category');history.replaceState(null,'',url);filters.querySelector('[aria-pressed="true"]')?.focus()});filters.append(b)}}}
  more.hidden=!state.hasMore;more.disabled=state.loadingMore;more.querySelector('span').textContent=state.loadingMore?copy.loading:copy.more;feed.setAttribute('aria-busy',String(state.posts===null));
  if(state.error){feed.replaceChildren();errorMessage(status,()=>location.reload());return}
  status.className='blog-status';status.replaceChildren();
  if(state.posts===null){status.textContent=copy.loading;feed.replaceChildren(...Array.from({length:4},()=>{const e=node('div','blog-loading-card');e.setAttribute('aria-hidden','true');return e}));return}
  if(!state.posts.length){status.textContent=copy.empty;feed.replaceChildren();return}
  feed.replaceChildren(...state.posts.map(p=>card(p,state.categories)));
 };
 store.subscribe(render);more.addEventListener('click',()=>store.loadMore());render();store.start();window.addEventListener('pagehide',()=>store.stop(),{once:true});
}
// Render Wix rich content with real links and lists; all text stays escaped by the DOM.
function richNode(block){
 if(block.type==='TEXT'){
  let content=document.createTextNode(block.textData?.text||'');
  for(const decoration of block.textData?.decorations||[]){let wrap;
   if(decoration.type==='BOLD')wrap=node('strong');
   else if(decoration.type==='ITALIC')wrap=node('em');
   else if(decoration.type==='UNDERLINE')wrap=node('u');
   else if(decoration.type==='LINK'){const link=decoration.linkData?.link;try{const url=new URL(link?.url);if(['https:','http:','mailto:','tel:'].includes(url.protocol)){wrap=node('a');wrap.href=url.href;if(link.target==='BLANK'){wrap.target='_blank';wrap.rel='noopener noreferrer';}}}catch{}}
   if(wrap){wrap.append(content);content=wrap;}
  }
  return content;
 }
 const tags={PARAGRAPH:'p',BULLETED_LIST:'ul',ORDERED_LIST:'ol',LIST_ITEM:'li',BLOCKQUOTE:'blockquote',HEADING:'h'+Math.min(6,Math.max(2,block.headingData?.level||2))};
 const element=node(tags[block.type]||'div');for(const child of block.nodes||[])element.append(richNode(child));return element;
}
const article=document.getElementById('blog-post-body');
if(article){
 const slug=new URLSearchParams(location.search).get('slug')||'',status=document.getElementById('blog-post-status'),related=document.getElementById('blog-related'),store=createPostStore({slug,engagement:false});let rendered='';
 const chips=node('div','blog-article-categories');
 const render=()=>{
  const state=store.getState();
  if(state.error){errorMessage(status,()=>location.reload());return}
  if(state.notFound||!slug||(state.post&&GNORA_LEGACY_POST_IDS.includes(state.post.id))){status.textContent=copy.notFound;document.title=copy.notFound+' | GNORA';article.replaceChildren();const back=node('a','button',copy.back);back.href=base+'index.html';article.append(back);document.querySelector('meta[name="robots"]')?.remove();const meta=node('meta');meta.name='robots';meta.content='noindex';document.head.append(meta);return}
  if(!state.post){status.textContent=copy.loading;return}
  status.textContent='';const post=displayPost(state.post),sample=sampleFor(state.post);
  if(rendered!==post.id){
   rendered=post.id;if(sample){let robots=document.querySelector('meta[name=robots]');if(!robots){robots=node('meta');robots.name='robots';document.head.append(robots)}robots.content='noindex'}
   document.title=(greek&&sample?post.title:post.seoTitle||post.title)+' | GNORA';const description=document.querySelector('meta[name="description"]');if(description)description.content=greek&&sample?sample.greek.body:post.seoDescription||post.excerpt;
   const canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href=location.origin+postHref(post.slug);
   document.querySelectorAll('.languages a').forEach(a=>{const url=new URL(a.href);url.searchParams.set('slug',post.slug);a.href=url.pathname+url.search});
   const body=node('article','blog-article-body');
   const header=node('header','blog-reading-header'),breadcrumbs=node('nav','breadcrumbs');breadcrumbs.setAttribute('aria-label',greek?'Διαδρομή':'Breadcrumbs');const back=node('a','',copy.back);back.href=base+'index.html';breadcrumbs.append(back,node('span','','/'),node('span','',post.title));header.append(breadcrumbs,chips,node('h1','',post.title));
   const meta=node('div','blog-article-meta');if(post.authorName&&!sample&&!/avocadots/i.test(post.authorName))meta.append(node('p','',post.authorName));if(post.dateISO){const time=node('time','',dateLabel(post));time.dateTime=post.dateISO;meta.append(time)}header.append(meta);body.append(header);
   const image=node('img');responsiveImage(image,post.coverUrl||sample?.cover||'/assets/blog-placeholder-2.png','92vw');image.alt=post.coverAlt||post.title;body.append(image);
   if(post.richContent?.nodes?.length&&!sample){for(const block of post.richContent.nodes)body.append(richNode(block));}else{for(const text of post.paragraphs.length?post.paragraphs:[post.excerpt].filter(Boolean))body.append(node('p','',text));}article.replaceChildren(body);

  }
  chips.replaceChildren(...state.categories.map(category=>{const a=node('a','',categoryLabel(category.label));a.href=categoryHref(category.slug);return a}));
  related.replaceChildren();if(state.related?.length){for(const p of state.related.filter(item=>!GNORA_LEGACY_POST_IDS.includes(item.id)))related.append(card(p,state.categories))}
 };
 store.subscribe(render);render();if(slug)store.start();window.addEventListener('pagehide',()=>store.stop(),{once:true});
}
