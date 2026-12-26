import {createHmac,randomBytes} from 'node:crypto';
import {preparar} from './tablas.mjs';
import {ORDENES,Fallo,identificar,resumenDeClave} from './ordenes.mjs';
import {tr} from '../src/idioma.js';
export const TOPE_CUERPO=700*1024;
export const POR_IP={peticiones:{ms:60000,max:300},perfiles:{ms:3600000,max:60},opiniones:{ms:3600000,max:10}};
const SAL=randomBytes(16),cuentas=new Map();
const responder=(http,cuerpo,cabeceras={})=>new Response(JSON.stringify(cuerpo),{status:http,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...cabeceras}});
function contar(tipo,origen,ahora){
  const {ms,max}=POR_IP[tipo],k=tipo+createHmac('sha256',SAL).update(origen).digest('base64');
  if(cuentas.size>=5000){
    for(const [q,v] of cuentas)if(v.fin<=ahora)cuentas.delete(q);
    if(cuentas.size>=5000)cuentas.clear();
  }
  let v=cuentas.get(k);
  if(!v||v.fin<=ahora)cuentas.set(k,v={fin:ahora+ms,n:0});
  if(++v.n>max)throw new Fallo(429,'demasiadas',tr('Hay demasiadas peticiones desde esta conexión. Espera un momento.'));
}
async function leerCuerpo(request){
  const grande=()=>new Fallo(413,'cuerpo-grande',tr('Lo que envías ocupa demasiado.'));
  if(Number(request.headers.get('content-length'))>TOPE_CUERPO)throw grande();
  const trozos=[];let n=0,d;
  if(request.body)for await(const t of request.body){n+=t.byteLength;if(n>TOPE_CUERPO)throw grande();trozos.push(t);}
  try{d=JSON.parse(Buffer.concat(trozos).toString('utf8'));}catch{d=null;}
  if(!d||typeof d!=='object'||Array.isArray(d))throw new Fallo(400,'cuerpo-malo',tr('La petición no se entiende.'));
  return d;
}
export async function atender(request,base,{ahora=Date.now(),registrar=e=>console.error(e)}={}){
  try{
    if(request.method!=='POST')return responder(405,{ok:false,error:'metodo',texto:tr('Aquí solo se admiten peticiones POST.')},{Allow:'POST'});
    const origen=request.headers.get('x-forwarded-for')||'';
    contar('peticiones',origen,ahora);
    const {o,...datos}=await leerCuerpo(request);
    if(typeof o!=='string'||!Object.hasOwn(ORDENES,o))throw new Fallo(400,'orden',tr('El servidor no conoce esa orden.'));
    const orden=ORDENES[o],clave=/^Bearer ([0-9a-f]{32})$/.exec(request.headers.get('authorization')||'')?.[1];
    if(!clave&&!orden.libre)throw new Fallo(401,'sin-clave',tr('Falta la clave de tu perfil.'));
    await preparar(base);
    const c={base,ahora,clave:clave?resumenDeClave(clave):'',nuevoPerfil:()=>contar('perfiles',origen,ahora),nuevaOpinion:()=>contar('opiniones',origen,ahora)};
    c.yo=await identificar(c,orden.clase);
    if(!c.yo&&!orden.libre)throw new Fallo(401,'sin-perfil',tr('Antes tienes que crear tu perfil.'));
    return responder(200,{ok:true,...await orden.hacer(c,datos)});
  }catch(e){
    if(e instanceof Fallo)return responder(e.http,{ok:false,error:e.error,texto:e.texto});
    registrar(e);
    return responder(500,{ok:false,error:'interno',texto:tr('El servidor ha fallado. Vuelve a intentarlo.')});
  }
}
