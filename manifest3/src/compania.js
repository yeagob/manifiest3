import {claveDe} from './perfil.js';
import {idioma,tr} from './idioma.js';
const RUTA='/api/manifiest',COLA='manifest3:entregas',ESPERA=15000,PAUSAS=[400,1500];
const REPETIBLES=new Set(['perfil','yo','ver','sentarse','levantarse','jugar','entregar','salir','abrir']);
const SIN_RED=tr('No hay conexión con el servidor. Vuelve a intentarlo en un momento.');
const SIN_RESPUESTA=tr('El servidor no responde bien. Vuelve a intentarlo.');
const GUARDADO=tr('No se ha podido entregar todavía. El resultado queda guardado y se enviará al volver la conexión.');
const enSuIdioma=d=>{const t=d?.texto&&tr(d.texto);return d?.error==='mani-mala'&&t===d.texto&&idioma()!=='es'?tr('Esa mani tiene cosas por arreglar. Ábrela en el editor para verlas.'):t;};
const local=()=>{try{return globalThis.localStorage??null;}catch{return null;}};
const dormir=ms=>new Promise(f=>setTimeout(f,ms));
const pasajero=e=>!e.http||e.http>=500||e.http===429;
const misma=(a,b)=>a.codigo===b.codigo&&a.jornada===b.jornada;
function fallo(texto,error,http=0){
  const e=Error(texto);e.texto=texto;e.error=error;e.http=http;return e;
}
export function crearCompania({url=globalThis.location?.href,clave,pedir=(...a)=>globalThis.fetch(...a),almacen=local(),eventos=globalThis,esperar=dormir,alReintentar=null}){
  const api=new URL(RUTA,url).href;
  let memoria=null,enCurso=null;
  function cola(){
    if(memoria)return memoria;
    let l;
    try{l=JSON.parse(almacen.getItem(COLA));}catch{l=[];}
    return Array.isArray(l)?l.filter(q=>q&&typeof q.codigo==='string'&&Number.isInteger(q.jornada)&&q.resultado):[];
  }
  function guardar(l){
    try{almacen.setItem(COLA,JSON.stringify(l));memoria=null;}catch{memoria=l;}
  }
  const quitar=q=>guardar(cola().filter(p=>!misma(p,q)));
  async function una(o,datos){
    let r,d;
    try{
      r=await pedir(api,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+clave},body:JSON.stringify({...datos,o}),signal:AbortSignal.timeout(ESPERA)});
      d=await r.json();
    }catch{throw r?fallo(SIN_RESPUESTA,'servidor',r.ok?502:r.status):fallo(SIN_RED,'sin-conexion');}
    if(!r.ok||d?.ok!==true)throw fallo(enSuIdioma(d)||SIN_RESPUESTA,d?.error||'servidor',r.ok?502:r.status);
    const {ok,...resto}=d;
    return tr(resto);
  }
  async function mandar(o,datos={}){
    for(let i=0;;i++){
      try{return await una(o,datos);}
      catch(e){
        if(!REPETIBLES.has(o)||!pasajero(e)||e.http===429||i>=PAUSAS.length)throw e;
        await esperar(PAUSAS[i]);
      }
    }
  }
  async function vaciar(){
    const informe={enviadas:[],rechazadas:[],quedan:0};
    for(const q of cola()){
      const {codigo,jornada}=q;
      try{await una('entregar',q);quitar(q);informe.enviadas.push({codigo,jornada});}
      catch(e){
        if(pasajero(e))break;
        quitar(q);informe.rechazadas.push({codigo,jornada,texto:e.texto});
      }
    }
    informe.quedan=cola().length;
    if(informe.enviadas.length||informe.rechazadas.length)alReintentar?.(informe);
    return informe;
  }
  const reintentar=()=>enCurso??=vaciar().finally(()=>{enCurso=null;});
  const intentar=()=>{if(cola().length)reintentar().catch(()=>{});};
  async function ordenar(o,datos){
    const r=await mandar(o,datos);
    intentar();
    return r;
  }
  async function entregar({codigo,jornada,resultado}){
    const q={codigo,jornada,resultado};
    guardar([...cola().filter(p=>!misma(p,q)),q]);
    try{const r=await mandar('entregar',q);quitar(q);intentar();return r;}
    catch(e){
      if(!pasajero(e)){quitar(q);throw e;}
      const p=fallo(GUARDADO,e.error,e.http);p.pendiente=true;throw p;
    }
  }
  eventos?.addEventListener?.('online',intentar);
  return {
    perfil:perfil=>ordenar('perfil',{perfil}),
    yo:()=>ordenar('yo'),
    convocar:({mani,plazo,compartida})=>ordenar('convocar',{mani,plazo,compartida}),
    pulso:datos=>una('pulso',datos),
    ver:({codigo})=>ordenar('ver',{codigo}),
    sentarse:({codigo,equipo})=>ordenar('sentarse',{codigo,equipo}),
    levantarse:({codigo})=>ordenar('levantarse',{codigo}),
    jugar:({codigo})=>ordenar('jugar',{codigo}),
    entregar,
    cerrar:({codigo})=>ordenar('cerrar',{codigo}),
    frase:({codigo,frase})=>ordenar('frase',{codigo,frase}),
    salir:({codigo})=>ordenar('salir',{codigo}),
    publicar:async doc=>{const {codigo}=await ordenar('publicar',{doc});return {codigo,enlace:new URL('/#mani='+codigo,api).href};},
    abrir:({codigo})=>ordenar('abrir',{codigo}),
    borrarme:async()=>{const r=await mandar('borrarme');guardar([]);return r;},
    pendientes:()=>cola().map(({codigo,jornada})=>({codigo,jornada})),
    reintentar
  };
}
export const publicar=async doc=>crearCompania({clave:claveDe(),eventos:null}).publicar(doc);
