import {tr} from './idioma.js';
const BASE='manifest3-album',CAJAS=['piezas','planos'],sueltas={piezas:new Map(),planos:new Map()};
export const CLASES={portada:tr('Portadas'),compartida:tr('Compartidas'),dron:tr('Dron')};
let abierta=null;
const abre=()=>abierta??=new Promise((ok,no)=>{const q=indexedDB.open(BASE,1);q.onupgradeneeded=()=>{for(const c of CAJAS)if(!q.result.objectStoreNames.contains(c))q.result.createObjectStore(c);};q.onsuccess=()=>{q.result.onversionchange=()=>{q.result.close();abierta=null;};q.result.onclose=()=>{abierta=null;};ok(q.result);};q.onerror=q.onblocked=()=>no(q.error||Error('bloqueada'));}).catch(e=>{abierta=null;throw e;});
async function usa(caja,modo,f){
  const d=await abre();return new Promise((ok,no)=>{const t=d.transaction(caja,modo),q=f(t.objectStore(caja));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error||Error('QuotaExceededError'));});
}
async function mete(caja,id,q){try{await usa(caja,'readwrite',c=>c.put(q,id));sueltas[caja].delete(id);return true;}catch{sueltas[caja].set(id,q);return false;}}
async function saca(caja,id){sueltas[caja].delete(id);try{await usa(caja,'readwrite',c=>c.delete(id));}catch{}}
export function enBlob(url){
  const [cabeza,datos]=url.split(','),t=atob(datos),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return new Blob([u],{type:cabeza.match(/:(.*?);/)?.[1]||'image/jpeg'});
}
const nuevoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
export async function guardar({clase,id='',titulo='',pie='',foto=null,html='',puntos=0,gente=0}){
  if(!CLASES[clase])return null;const q={id:id||clase+'-'+nuevoId(),clase,titulo,pie,html,puntos,gente,fecha:Date.now(),foto:typeof foto==='string'?foto?enBlob(foto):null:foto};
  return {id:q.id,fijo:await mete('piezas',q.id,q)};
}
export async function lista(clase=''){
  let l=[];try{l=await usa('piezas','readonly',c=>c.getAll())||[];}catch{}
  const m=new Map(l.map(q=>[q.id,q]));for(const [id,q] of sueltas.piezas)m.set(id,q);return [...m.values()].filter(q=>!clase||q.clase===clase).sort((a,b)=>b.fecha-a.fecha);
}
export async function pieza(id){if(sueltas.piezas.has(id))return sueltas.piezas.get(id);try{return await usa('piezas','readonly',c=>c.get(id))||null;}catch{return null;}}
export const borrar=id=>saca('piezas',id);
const clave=(cinta,p)=>cinta+':'+p.t;
export const cintas={
  guarda:(cinta,p)=>{if(cinta)mete('planos',clave(cinta,p),{...p,cinta});},
  borra:(cinta,p)=>{if(cinta)saca('planos',clave(cinta,p));},
  async lee(cinta){if(!cinta)return [];try{return (await usa('planos','readonly',c=>c.getAll())||[]).filter(p=>p.cinta===cinta);}catch{return [];}},
  async deja(cinta){sueltas.planos.clear();try{const l=await usa('planos','readonly',c=>c.getAllKeys())||[],sobran=l.filter(k=>!k.startsWith(cinta+':'));if(sobran.length)await usa('planos','readwrite',c=>{for(const k of sobran)c.delete(k);});}catch{}}
};
