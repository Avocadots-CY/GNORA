// The entry overlay is visual only. It never delays page setup or measurements.
(() => {
 const attribute='data-entry-loading';
 const clear=()=>document.documentElement.removeAttribute(attribute);
 let play=false;
 try {
  const navigation=performance.getEntriesByType('navigation')[0]?.type;
  const marker=sessionStorage.getItem('gnora-internal-entry');
  sessionStorage.removeItem('gnora-internal-entry');
  const sameSite=!!document.referrer&&new URL(document.referrer).origin===location.origin;
  play=navigation==='reload'||(navigation!=='back_forward'&&!sameSite&&marker!==location.pathname);
 } catch { play=!document.referrer; }
 if(play&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  document.documentElement.setAttribute(attribute,'');
  setTimeout(clear,2000);
 }
 addEventListener('pageshow',event=>{if(event.persisted)clear()});
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.ctrlKey||event.metaKey||event.shiftKey||link.target==='_blank')return;
  try{const url=new URL(link.href,location.href);if(url.origin===location.origin&&url.pathname!==location.pathname)sessionStorage.setItem('gnora-internal-entry',url.pathname)}catch{}
 },{capture:true});
})();
