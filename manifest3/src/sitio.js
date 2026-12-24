import {CIUDADES} from './ciudades.js';
import {SITIOS} from './sitios.js';
import {tr} from './idioma.js';
export const EDIFICIOS=['vecinal','ensanche','estrecha','bloque','oficina','tinta','piedra','retales','colmena','madera','medianera','nave'];
export const TONOS={ocre:'#c9a45f',albero:'#d8bd86',crema:'#d6c9a4',piedra:'#a99c84',gris:'#8a8d8a',ladrillo:'#a9583f',teja:'#b9764f',salmon:'#cf9a80',almagra:'#8d4a3c',verde:'#8f9a72',azul:'#7f95a0',tostado:'#9c7a55'};
export const TIENDAS_SITIO=['pan','bazar','libro','reloj','zapato','cruz','camisa','taza','boton','llave'];
export const AMBIENTES=['manana','escuelas','avenida','callejon','cristal'];
const lista=(l,vale,n)=>[...new Set(Array.isArray(l)?l:[])].filter(q=>vale.includes(q)).slice(0,n);
const frase=(t,n)=>typeof t==='string'?t.replace(/[<>&"\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim().slice(0,n):'';
export function sanearCalle(q){
  if(!q||typeof q!=='object')return null;const c={},e=lista(q.edificios,EDIFICIOS,4),t=lista(q.tonos,Object.keys(TONOS),4),s=lista(q.tiendas,TIENDAS_SITIO,4),d=frase(q.detalle,110);
  if(e.length)c.edificios=e;if(t.length)c.tonos=t;if(s.length)c.tiendas=s;if(AMBIENTES.includes(q.ambiente))c.ambiente=q.ambiente;if(d)c.detalle=d;return Object.keys(c).length?c:null;
}
export function sanearSitio(raw,ciudad){
  if(!raw||typeof raw!=='object'||!raw.calles||typeof raw.calles!=='object'||!Object.hasOwn(CIUDADES,ciudad))return null;const hay=new Set(CIUDADES[ciudad].nombres),calles={};let n=0;
  for(const [k,q] of Object.entries(raw.calles)){if(!k||!hay.has(k)||n>=80)continue;const c=sanearCalle(q);if(c){calles[k]=c;n++;}}
  if(!n)return null;const r=frase(raw.resumen,240);return {...(r?{resumen:r}:{}),calles};
}
export const calleEn=(mapa,nombre)=>mapa.sitio?.calles[nombre]||(Object.hasOwn(SITIOS,mapa.ciudad)?SITIOS[mapa.ciudad].calles[nombre]:null)||null;
export function describirVia(via,mapa){
  return {...via,calles:via.calles.map(c=>{const q=calleEn(mapa,c.name);return q?{...c,...(q.edificios?{edificios:q.edificios}:{}),...(q.tonos?{tonos:q.tonos.map(t=>TONOS[t])}:{}),...(q.tiendas?{tiendas:q.tiendas}:{})}:c;})};
}
export function fichaDeRuta(tramos){
  const m=new Map();
  for(const g of tramos)for(const o of g.opts){
    const k=o.via.real/o.via.w;
    for(const c of o.via.calles){
      if(c.name===tr('Calle sin nombre')||c.name===tr('Plaza'))continue;const q=m.get(c.name)||{calle:c.name,metros:0,ancho:c.ancho,plantas:c.plantas,tipo:c.tipo,cruza:[],cerca:[]};m.set(c.name,q);q.metros+=Math.round((c.to-c.x)*k);
      const en=l=>l.filter(h=>h.x>=c.x&&h.x<=c.to).map(h=>h.name);q.cruza=[...new Set([...q.cruza,...en(o.via.cruces)])].filter(n=>n!==tr('Calle sin nombre')).slice(0,6);q.cerca=[...new Set([...q.cerca,...en(o.via.hitos)])].slice(0,6);
    }
  }
  return [...m.values()].sort((a,b)=>b.metros-a.metros);
}
const enCasa=()=>typeof location!=='undefined'&&location.protocol==='http:'&&['127.0.0.1','localhost'].includes(location.hostname);
export async function hayDescriptor(){if(!enCasa())return false;try{const r=await fetch('/api/sitio');return r.ok&&(await r.json()).hay===true;}catch{return false;}}
export async function pedirSitio(mapa){
  let r,d;try{r=await fetch('/api/sitio',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(mapa)});d=await r.json();}catch{throw Error(tr('No se ha podido hablar con el servidor.'));}
  const s=r.ok&&sanearSitio(d.sitio,mapa.ciudad);if(!s)throw Error(d.error||tr('No ha llegado ninguna descripción.'));return s;
}
