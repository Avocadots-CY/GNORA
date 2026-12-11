// Vector styling keeps the location marker separate from the map palette.
const containers=[...document.querySelectorAll('.gnora-vector-map')];
const mapColors=(layer,small)=>{
 const id=(layer.id+' '+(layer['source-layer']||'')).toLowerCase(),paint={};
 if(layer.type==='background')paint['background-color']=small?'#e4e4e1':'#313131';
 if(layer.type==='fill'){paint['fill-color']=small?(id.includes('building')?'#c9c9c5':id.includes('water')?'#d2dadd':'#e4e4e1'):(id.includes('building')?'#53555a':id.includes('water')?'#252525':'#393939');if(layer.paint?.['fill-outline-color'])paint['fill-outline-color']=small?'#b9b9b6':'#53555a'}
 if(layer.type==='line'){const road=/road|highway|transportation|bridge|tunnel/.test(id);paint['line-color']=small?(road?(/casing|outline/.test(id)?'#e4e4e1':/motorway|trunk|primary|secondary/.test(id)?'#bd9299':'#cfb0b4'):'#bcbcbc'):(road?(/casing|outline/.test(id)?'#313131':/motorway|trunk|primary|secondary/.test(id)?'#681422':'#54141f'):'#53555a')}
 if(layer.type==='symbol'){paint['text-color']=small?'#53555a':'#ffffff';paint['text-halo-color']=small?'#f5f5f2':'#313131';paint['text-halo-width']=1.4;paint['text-halo-blur']=0;paint['icon-opacity']=0}
 if(layer.type==='fill-extrusion')paint['fill-extrusion-color']=small?'#c9c9c5':'#53555a';
 return paint;
};
async function loadMap(container){
 try{
  const [lib,response]=await Promise.all([import('https://unpkg.com/maplibre-gl@6.15.0/dist/maplibre-gl.mjs'),fetch('https://tiles.openfreemap.org/styles/liberty')]);
  if(!response.ok)throw new Error('Map style could not be loaded.');
  const style=await response.json(),mobile=matchMedia('(max-width:700px)');
  for(const layer of style.layers){const paint=layer.paint||(layer.paint={});if(layer.type==='fill')delete paint['fill-pattern'];if(layer.type==='line')delete paint['line-pattern'];Object.assign(paint,mapColors(layer,mobile.matches))}
  const map=new lib.Map({container,style,center:[33.3554917,35.1546012],zoom:15.8,attributionControl:true});
  const recolor=()=>{if(!map.isStyleLoaded()){map.once('idle',recolor);return}for(const layer of map.getStyle().layers)for(const [property,value] of Object.entries(mapColors(layer,mobile.matches)))map.setPaintProperty(layer.id,property,value);container.dataset.palette=mobile.matches?'mobile-light':'desktop-dark'};
  mobile.addEventListener('change',recolor);
  map.scrollZoom.disable();map.dragRotate.disable();map.addControl(new lib.NavigationControl({showCompass:false}),'top-right');
  const pin=document.createElement('div');pin.className='map-office-pin';pin.setAttribute('aria-label','GNORA');new lib.Marker({element:pin}).setLngLat([33.3554917,35.1546012]).addTo(map);
  new ResizeObserver(()=>map.resize()).observe(container);map.on('load',()=>{container.dataset.loaded='true';recolor()});
  map.on('error',e=>console.error('GNORA map:',e.error?.message||e.error));
 }catch(error){console.error('GNORA map:',error);container.classList.add('map-load-error')}
}
for(const container of containers){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();loadMap(container)}},{rootMargin:'500px'});observer.observe(container)}
