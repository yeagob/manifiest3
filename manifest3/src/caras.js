import {AGENTES} from './agentes.js';
import {NPC} from './cast.js';
import {who} from './gente.js';
import {retrato} from './figura.js';
const FONDO=['#a9b3b8','#c9b98d','#b3a88f'],caras=new Map();
export const MANDOS=['ferrer','comisaria'];
export const caraDe=(id,tipo='policia')=>{const k=tipo+id;if(!caras.has(k))caras.set(k,AGENTES[id]||MANDOS.includes(id)?retrato(id,120,136,tipo,{fondo:AGENTES[id]?FONDO[+id.slice(1)%3]:'#7f95a6',descubierta:true}).toDataURL('image/png'):retrato(id,120,136,'',{fondo:'#c9b98d'}).toDataURL('image/png'));return caras.get(k);};
export const nombreDe=id=>(AGENTES[id]||NPC[id]||who(id)||{}).name||'';
