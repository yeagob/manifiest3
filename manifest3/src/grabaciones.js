const BASE='manifest3',CAJA='voces',sueltas=new Map();
const abre=()=>new Promise((ok,no)=>{const q=indexedDB.open(BASE,1);q.onupgradeneeded=()=>q.result.createObjectStore(CAJA);q.onsuccess=()=>ok(q.result);q.onerror=q.onblocked=()=>no(q.error||Error('bloqueada'));});
async function usa(modo,f){
  const d=await abre();try{return await new Promise((ok,no)=>{const t=d.transaction(CAJA,modo),q=f(t.objectStore(CAJA));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error||Error('sin sitio'));});}finally{d.close();}
}
export async function guardar(id,{sr,datos}){
  sueltas.set(id,{sr,datos});const u=new Int16Array(datos.length);for(let i=0;i<u.length;i++)u[i]=Math.round(Math.max(-1,Math.min(1,datos[i]))*32767);
  try{await usa('readwrite',c=>c.put({sr,datos:u},id));return true;}catch{return false;}
}
export async function leer(id){
  if(!id)return null;if(sueltas.has(id))return sueltas.get(id);
  try{const q=await usa('readonly',c=>c.get(id));if(!q)return null;const g={sr:q.sr,datos:Float32Array.from(q.datos,v=>v/32767)};sueltas.set(id,g);return g;}catch{return null;}
}
export async function podar(vivas){
  const l=new Set(vivas);for(const id of sueltas.keys())if(!l.has(id))sueltas.delete(id);
  try{const ids=await usa('readonly',c=>c.getAllKeys()),sobran=ids.filter(id=>!l.has(id));if(sobran.length)await usa('readwrite',c=>{for(const id of sobran)c.delete(id);});}catch{}
}
