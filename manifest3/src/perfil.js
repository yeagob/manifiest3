import {tr} from './idioma.js';
const PREFIJO='manifest3:',TOPE=200,BLOQUES=['vecindario','batucada','sindicato','instituto'];
export const COLORES=tr([{hex:'#b7392f',nombre:'Rojo'},{hex:'#2d5b80',nombre:'Azul'},{hex:'#5f6f33',nombre:'Oliva'},{hex:'#e3b75c',nombre:'Mostaza'},{hex:'#6b4a7d',nombre:'Violeta'},{hex:'#2f7a78',nombre:'Verde agua'},{hex:'#c8672a',nombre:'Naranja'},{hex:'#c7698a',nombre:'Rosa'}]);
export const FRASES=tr([
  {id:'jugado',texto:'¡Ya he jugado!'},
  {id:'toca',texto:'Te toca'},
  {id:'libre',texto:'Queda un grupo libre'},
  {id:'avenida',texto:'Dejad libre la avenida'},
  {id:'calma',texto:'He dejado la calle tranquila'},
  {id:'policia',texto:'La policía está nerviosa'},
  {id:'plazo',texto:'Juego antes de que acabe el plazo'},
  {id:'gracias',texto:'Gracias por venir'}
]);
const objeto=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const lista=v=>Array.isArray(v)?v:[];
const cuenta=v=>{const n=Math.floor(Number(v));return Number.isFinite(n)?Math.min(999999,Math.max(0,n)):0;};
const limpio=v=>typeof v==='string'?v.normalize('NFC').replace(/\s+/gu,' ').replace(/[\p{C}\u115f\u1160\u2800\u3164\uffa0]/gu,'').replace(/(\p{M}{2})\p{M}+/gu,'$1').replace(/ +/g,' ').trim():'';
const corto=(v,max)=>[...limpio(v)].slice(0,max).join('').trim();
const clave=v=>typeof v==='string'&&/^[\w.:-]{1,64}$/.test(v)?v:'';
const cara=v=>typeof v==='string'&&/^[a-z][a-z0-9-]{0,39}(\.\d{1,4})?$/.test(v)?v:'';
const apodo=v=>{const t=corto(v,18);return [...t].length<2?'':t;};
const azar=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
function unicos(l,hacer){
  const vistos=new Set(),out=[];
  for(const q of lista(l)){const r=hacer(q),id=r&&(r.id||r);if(!id||vistos.has(id))continue;vistos.add(id);out.push(r);if(out.length===TOPE)break;}
  return out;
}
const conocida=q=>{const o=objeto(q),id=clave(o.id),a=apodo(o.apodo);return id&&a?{id,apodo:a,cara:cara(o.cara)||'vecindario.0',veces:Math.max(1,cuenta(o.veces))}:null;};
const llevado=q=>{const o=objeto(q),id=clave(o.id);return id?{id,name:corto(o.name,40)||id,veces:Math.max(1,cuenta(o.veces))}:null;};
export function revisarApodo(v){
  const n=[...limpio(v)].length;
  return n<2?tr('El apodo necesita al menos 2 caracteres.'):n>18?tr('El apodo puede tener 18 caracteres como máximo.'):'';
}
export function nuevaCara(actual=''){
  let id;do id=BLOQUES[azar(BLOQUES.length)]+'.'+azar(24);while(id===actual);
  return id;
}
export function validar(p){
  const q=objeto(p),r=objeto(q.recorrido);
  return {
    apodo:apodo(q.apodo),
    cara:cara(q.cara)||'vecindario.0',
    color:COLORES.some(c=>c.hex===q.color)?q.color:COLORES[0].hex,
    lema:corto(q.lema,60),
    recorrido:{manis:cuenta(r.manis),puestos:unicos(r.puestos,llevado),hechos:unicos(r.hechos,clave)},
    compania:unicos(q.compania,conocida),
    silenciados:unicos(q.silenciados,clave)
  };
}
export function publico(p){
  const q=validar(p);
  return {apodo:q.apodo,cara:q.cara,color:q.color,lema:q.lema,manis:q.recorrido.manis};
}
const local=()=>{try{return globalThis.localStorage??null;}catch{return null;}};
const leer=(almacen,k)=>{try{return almacen.getItem(PREFIJO+k);}catch{return null;}};
const escribir=(almacen,k,v)=>{try{almacen.setItem(PREFIJO+k,v);return true;}catch{return false;}};
export function guardarPerfil(p,almacen=local()){
  return escribir(almacen,'perfil',JSON.stringify(validar(p)));
}
export function cargarPerfil(almacen=local()){
  let q;try{q=objeto(JSON.parse(leer(almacen,'perfil')));}catch{q={};}
  if(cara(q.cara))return validar(q);
  const p=validar({...q,cara:nuevaCara(),color:q.color??COLORES[azar(COLORES.length)].hex});
  guardarPerfil(p,almacen);
  return p;
}
let suelta='';
export function claveDe(almacen=local()){
  const vieja=leer(almacen,'clave');
  if(typeof vieja==='string'&&/^[0-9a-f]{32}$/.test(vieja))return vieja;
  const nueva=suelta||Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
  suelta=escribir(almacen,'clave',nueva)?'':nueva;
  return nueva;
}
export function apuntarMani(p,{puesto=null,gente=[],hechos=[]}={}){
  const q=validar(p),r=q.recorrido,l=llevado(typeof puesto==='string'?{id:puesto}:puesto);
  const antes=l&&r.puestos.find(o=>o.id===l.id),juntas=unicos(gente,g=>conocida({...objeto(g),veces:1}));
  const compania=juntas.map(g=>({...g,veces:1+(q.compania.find(o=>o.id===g.id)?.veces||0)}));
  return validar({...q,
    recorrido:{manis:r.manis+1,puestos:l?[{...l,veces:1+(antes?.veces||0)},...r.puestos.filter(o=>o.id!==l.id)]:r.puestos,hechos:[...r.hechos,...lista(hechos)]},
    compania:[...compania,...q.compania.filter(o=>!compania.some(g=>g.id===o.id))]
  });
}
export function borrarPerfil(almacen=local()){
  try{almacen.removeItem(PREFIJO+'perfil');return true;}catch{return false;}
}
