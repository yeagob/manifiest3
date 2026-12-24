import {tr} from './idioma.js';
const TODAS=new Map();
export const C=(de,nodos,mas={})=>({id:mas.id||de,de,...mas,nodos});
export const registrar=l=>l.forEach(c=>TODAS.set(c.id,c));
export const conversacion=id=>TODAS.get(id);
export const conversaciones=()=>[...TODAS.values()];
export const ADIOS=tr('Seguimos andando.');
const nodo=(c,n)=>{const [dice,ops=[],mas={}]=c.nodos[n];return {dice,ops,...mas};};
const marca=(c,n)=>c.id+'/'+n;
export const hilos=(c,dicho)=>nodo(c,'hola').ops.filter(([,a])=>!dicho.includes(marca(c,a)));
export const agotada=(c,dicho)=>dicho.includes(marca(c,'hola'))&&!hilos(c,dicho).length;
export function empezar(conv,id,{con='',dicho=[]}={}){
  const c=conversacion(conv);if(!c)return null;const antes=dicho.includes(marca(c,'hola'));
  return {conv,id,con,nodo:antes&&c.nodos.vuelve?'vuelve':'hola',yo:'',dicho:antes?[...dicho]:[...dicho,marca(c,'hola')]};
}
function respuestas(d){
  const c=conversacion(d.conv),n=nodo(c,d.nodo);if(n.ops.length&&d.nodo!=='hola')return n.ops;
  if(n.fin)return [[c.adios||ADIOS,'']];const l=hilos(c,d.dicho);return d.nodo==='hola'&&l.length?l:[...l,[c.adios||ADIOS,'']];
}
export function vista(d,pon={}){
  const n=nodo(conversacion(d.conv),d.nodo),t=q=>q.replace(/\{(\w+)\}/g,(m,k)=>pon[k]??m);
  return {quien:n.quien||d.id,yo:d.yo,acota:t(n.acota||''),dice:t(n.con?.[d.con]||n.dice),opciones:respuestas(d).map(([q])=>t(q))};
}
export function responder(d,i){
  const r=respuestas(d)[i];if(!r)return null;const [t,a]=r;if(!a)return {sigue:false,efecto:{}};
  const c=conversacion(d.conv),m=marca(c,a);d.nodo=a;d.yo=t;if(!d.dicho.includes(m))d.dicho.push(m);
  const {cuenta=0,calma=0,valor=0,activa=0,apoyo=0}=nodo(c,a);return {sigue:true,efecto:{cuenta,calma,valor,activa,apoyo}};
}
