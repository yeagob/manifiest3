import {GRITOS} from './gritos.js';
import {abierto} from './guia.js';
import {lead,llegada} from './nucleo.js';
import {leads,following} from './sim.js';
export const TOPE=3;
export const DE_SERIE=['vamos','parad'];
export const DE_VOZ=GRITOS.filter(g=>g.id!=='consigna').map(g=>g.id);
export const DE_GRUPO=['grupo','bailad'];
export const sanear=l=>Array.isArray(l)?[...new Set(l)].filter(k=>DE_VOZ.includes(k)||DE_GRUPO.includes(k)).slice(-TOPE):[...DE_SERIE];
export const fijar=(l,k)=>l.includes(k)?l.filter(q=>q!==k):sanear([...l,k]);
export function orden(s,k){
  if(DE_GRUPO.includes(k)){if(!leads(lead(s))||!abierto(s,'gente'))return null;const id=k==='bailad'?k:following(s)?'volved':'venid';return {k,a:'gente:'+id,name:{bailad:'Bailad',volved:'Volved al sitio',venid:'Venid conmigo'}[id]};}
  const g=GRITOS.find(q=>q.id===k);return !g||!abierto(s,'grito:'+k)||k==='vamos'&&llegada(s)?null:{k,a:'grito:'+k,name:g.name,voz:true};
}
export const ordenes=(s,l)=>l.map(k=>orden(s,k)).filter(Boolean);
