// Vector roads and labels are styled independently; the map has no colour overlay.
const containers=[...document.querySelectorAll('.gnora-vector-map')];
async function loadMap(container){
 try{
  const [lib,response]=await Promise.all([import('https://unpkg.com/maplibre-gl@6.15.0/dist/maplibre-gl.mjs'),fetch('https://tiles.openfreemap.org/styles/liberty')]);
  if(!response.ok)throw new Error('Map style could not be loaded.');
  const style=await response.json();
  for(const layer of style.layers){
   const id=(layer.id+' '+(layer['source-layer']||'')).toLowerCase(),paint=layer.paint||(layer.paint={});
   if(layer.type==='background')paint['background-color']='#313131';
   if(layer.type==='fill'){delete paint['fill-pattern'];paint['fill-color']=id.includes('building')?'#53555a':id.includes('water')?'#252525':'#393939';if(paint['fill-outline-color'])paint['fill-outline-color']='#53555a'}
   if(layer.type==='line'){delete paint['line-pattern'];const road=/road|highway|transportation|bridge|tunnel/.test(id);paint['line-color']=road?(/casing|outline/.test(id)?'#313131':/motorway|trunk|primary|secondary/.test(id)?'#681422':'#54141f'):'#53555a'}
   if(layer.type==='symbol'){paint['text-color']='#ffffff';paint['text-halo-color']='#313131';paint['text-halo-width']=1.4;paint['text-halo-blur']=0;paint['icon-opacity']=0}
   if(layer.type==='fill-extrusion')paint['fill-extrusion-color']='#53555a';
  }
  const map=new lib.Map({container,style,center:[33.3554917,35.1546012],zoom:15.8,attributionControl:true});
  map.scrollZoom.disable();map.dragRotate.disable();map.addControl(new lib.NavigationControl({showCompass:false}),'top-right');
  const pin=document.createElement('div');pin.className='map-office-pin';pin.setAttribute('aria-label','GNORA');new lib.Marker({element:pin}).setLngLat([33.3554917,35.1546012]).addTo(map);
  new ResizeObserver(()=>map.resize()).observe(container);map.on('load',()=>{container.dataset.loaded='true'});
  map.on('error',e=>console.error('GNORA map:',e.error?.message||e.error));
 }catch(error){console.error('GNORA map:',error);container.classList.add('map-load-error')}
}
for(const container of containers){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();loadMap(container)}},{rootMargin:'500px'});observer.observe(container)}
