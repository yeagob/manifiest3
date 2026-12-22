import {sanear,sanearCampana} from './formato.js';
const KEY='manifest3:',MAX=600000;
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(KEY+k))??d;}catch{return d;}};
const poner=(k,v)=>{try{localStorage.setItem(KEY+k,JSON.stringify(v));return true;}catch{return false;}};
const caja=(k,limpia)=>({
  lista:()=>Object.values(leer(k,{})).sort((a,b)=>b.fecha-a.fecha).map(q=>q.doc),
  abrir:id=>{const q=leer(k,{})[id];return q?limpia(q.doc):null;},
  guardar:doc=>{const l=leer(k,{});l[doc.id]={fecha:Date.now(),doc};return poner(k,l);},
  borrar:id=>{const l=leer(k,{});delete l[id];return poner(k,l);}
});
export const manis=caja('manis',sanear);
export const campanas=caja('campanas',sanearCampana);
export const avance={ver:id=>leer('avance',{})[id]||{paso:0,carry:null},poner:(id,v)=>{const l=leer('avance',{});l[id]=v;return poner('avance',l);}};
const base64=u=>{let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};
const bytes=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function pasar(u,flujo){
  const r=new Blob([u]).stream().pipeThrough(flujo).getReader(),l=[];let n=0;
  for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(n>MAX){r.cancel();throw Error('grande');}l.push(value);}
  const out=new Uint8Array(n);let i=0;for(const q of l){out.set(q,i);i+=q.length;}return out;
}
export const aCodigo=async doc=>'MANI1.'+base64(await pasar(new TextEncoder().encode(JSON.stringify(doc)),new CompressionStream('deflate-raw')));
export async function deTexto(t){
  t=String(t).trim();if(t.length>MAX)throw Error('grande');
  const raw=JSON.parse(t.startsWith('MANI1.')?new TextDecoder().decode(await pasar(bytes(t.slice(6).replace(/\s/g,'')),new DecompressionStream('deflate-raw'))):t);
  if(!raw||raw.formato!==1)throw Error('formato');
  return raw.tipo==='campana'?{tipo:'campana',doc:sanearCampana(raw)}:{tipo:'mani',doc:sanear(raw)};
}
