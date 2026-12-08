// Responsive delivery preserves the original asset in Media Manager.
export function imageURL(source,width){
 if(!/^https:\/\/static\.wixstatic\.com\/media\/[^/]+/.test(source||''))return source;
 const original=source.split('/v1/')[0].split('?')[0],name=original.slice(original.lastIndexOf('/')+1);
 return original+'/v1/fit/w_'+width+',h_'+Math.round(width*1.5)+',q_85,enc_auto/'+name;
}
export function responsiveImage(image,source,sizes='(max-width:700px) 100vw, 50vw'){
 image.decoding='async';
 if(/^https:\/\/static\.wixstatic\.com\/media\//.test(source||'')){
  image.sizes=sizes;
  image.srcset=[400,640,960,1280,1920].map(w=>imageURL(source,w)+' '+w+'w').join(', ');
 }
 image.src=imageURL(source,1280);
}
