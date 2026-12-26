import {GRITOS} from './gritos.js';
import {abierto,suelta,guia} from './guia.js';
import {lead,llegada,able} from './nucleo.js';
import {leads,following,near} from './sim.js';
import {ACCIONES,actionsOf} from './acciones.js';
import {tr} from './idioma.js';
export const nombreDe=k=>GRITOS.find(g=>g.id===k)?.name||ACCIONES.find(a=>'hacer:'+a.id===k)?.name||{grupo:tr('Venid conmigo'),bailad:tr('Bailad')}[k]||'';
export const HUECOS=4;
export const SUGERIDAS=2;
export const DE_VOZ=GRITOS.filter(g=>g.id!=='consigna').map(g=>g.id);
export const DE_GRUPO=['grupo','bailad'];
const PROPIAS=ACCIONES.map(a=>'hacer:'+a.id),DEL_MUEBLE=['arrastrar','rebuscar','fuego','barricada'],URGE=['rescue','help','calm'],DECIDE=['sacar','escaparate','incendio'];
export const valida=k=>DE_VOZ.includes(k)||DE_GRUPO.includes(k)||PROPIAS.includes(k);
export const sanear=l=>Array.isArray(l)?[...new Set(l)].filter(valida).slice(-HUECOS):[];
export const fijar=(l,k)=>l.includes(k)?l.filter(q=>q!==k):sanear([...l,k]);
export function anotar(l,k){
  if(!valida(k))return l;const n=1+Math.max(0,...l.map(q=>q.n)),nueva={k,n},i=l.findIndex(q=>q.k===k);
  if(i<0&&l.length<HUECOS)return [...l,nueva];
  const sale=i>=0?i:l.reduce((a,q,j)=>q.n<l[a].n?j:a,0);return l.map((q,j)=>j===sale?nueva:q);
}
export function orden(s,k){
  if(DE_GRUPO.includes(k)){if(!leads(lead(s))||!abierto(s,'gente'))return null;const id=k==='bailad'?k:following(s)?'volved':'venid';return {k,d:id,a:'gente:'+id,name:{bailad:tr('Bailad'),volved:tr('Volved al sitio'),venid:tr('Venid conmigo')}[id]};}
  const g=GRITOS.find(q=>q.id===k);return !g||!abierto(s,'grito:'+k)||k==='vamos'&&(llegada(s)||s.desalojo)?null:{k,d:k,a:'grito:'+k,name:g.name,dis:s.voiceT>0};
}
export const permitida=(s,p,id)=>id==='foto'&&p.items.includes('movil')&&!p.items.includes('camara')?false:abierto(s,'acciones')||suelta(s,'hacer:'+id)||id==='cantar'&&abierto(s,'consigna');
export function propias(s){
  const p=lead(s);if(!p||!able(p))return [];
  return actionsOf(s,p,ACCIONES.length).filter(a=>permitida(s,p,a.id)).map(a=>({...a,d:a.id,k:'hacer:'+a.id,a:'hacer:'+a.id}));
}
export function barra(s,fijadas,recientes){
  const mias=propias(s),l=[],pon=(o,extra)=>{if(o&&l.length<HUECOS&&!l.some(q=>q.k===o.k))l.push({...o,...extra});};
  const busca=(k,fija)=>k.startsWith('hacer:')?mias.find(a=>a.k===k&&(!a.dis||fija||a.id==='cantar')):orden(s,k);
  const n=near(s),pide=guia(s)?.senala||[];
  if(n&&URGE.includes(n.k))pon({k:'atender',d:n.k,a:'atender',name:n.label},{suelta:true});
  for(const a of mias)if(a.id==='arrastrar'&&a.live||!a.dis&&(DECIDE.includes(a.id)||pide.includes(a.k)))pon(a);
  const urgentes=l.splice(0);
  for(const k of fijadas)if(l.length+urgentes.length<HUECOS)pon(busca(k,true),{fija:true});
  const libres=HUECOS-l.length-urgentes.length,ultimas=recientes.filter(q=>!fijadas.includes(q.k)).map(q=>({...q,o:busca(q.k,false)})).filter(q=>q.o&&!urgentes.some(u=>u.k===q.k)).sort((a,b)=>b.n-a.n).slice(0,Math.max(0,libres));
  for(const q of recientes)if(ultimas.some(u=>u.k===q.k))pon(busca(q.k,false));
  for(const o of urgentes)pon(o,{fija:fijadas.includes(o.k)});
  let quedan=SUGERIDAS;
  if(n?.k==='pick'){pon({k:'coger',d:'coger',a:'coger',name:n.label,suelta:true},{sugerida:true});quedan--;}
  for(const a of mias)if(quedan>0&&!a.dis&&a.id!=='cantar'&&!DEL_MUEBLE.includes(a.id)&&!l.some(q=>q.k===a.k)){pon(a,{sugerida:true});quedan--;}
  return l;
}
export const vacias=()=>Array(HUECOS).fill(null);
export function ranuras(l,antes=vacias()){
  const r=vacias();for(const o of l){const i=antes.indexOf(o.k);if(i>=0)r[i]=o;}
  for(const o of l)if(!r.includes(o)){let i=r.findIndex((q,j)=>!q&&!antes[j]);if(i<0)i=r.indexOf(null);r[i]=o;}
  return {puestas:r,memoria:r.map((o,i)=>o?o.k:antes[i])};
}
