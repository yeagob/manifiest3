import {LEVELS} from './levels.js';
import {hash} from './paper.js';
export const MUCHOS=20;
export const ENCIENDE=35;
const PATRULLAS=['patrulla','moto','patrulla'],FURGONES=['antidisturbios','furgon','antidisturbios','celular'],PARADOS=['furgon','antidisturbios','celular'];
const COCHES=['coche','taxi','coche','reparto','coche'];
export const refuerzo=s=>{const P=LEVELS[s.level]?.police||{};return (P.tail||0)+(P.front||0)+(P.reserve||0)+(P.line||0)>=MUCHOS;};
export const claseDe=(s,c)=>c.clase||(refuerzo(s)&&c.base!=='delante'?'antidisturbios':'normal');
export const tieneDe=(c,k,si=true)=>c.lleva?c.lleva.includes(k):si;
export function vehiculoDe(s,v){
  if(v.tipo)return v.tipo==='coche'?'patrulla':v.tipo;const n=parseInt(String(v.id).slice(1),10)||0;
  return refuerzo(s)?(v.id[0]==='p'?PARADOS:FURGONES)[n%(v.id[0]==='p'?PARADOS:FURGONES).length]:PATRULLAS[n%PATRULLAS.length];
}
export const sirenas=s=>s.mando?.sirenas??!!(s.charge||s.cut||s.fila||s.tension>=ENCIENDE||s.people.some(p=>p.held));
export const encendidas=(s,v)=>!!v.luces||sirenas(s);
export const cocheDe=o=>o.modelo||COCHES[(o.n??hash(String(o.id)))%COCHES.length];
