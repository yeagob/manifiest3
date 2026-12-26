import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {abrirLocal,abrirTurso} from './base.mjs';
const DIA=86400000,CAMPOS='fecha,opinion,problema,donde,version,idioma';
export async function leerOpiniones(base,{dias=7,ahora=Date.now()}={}){
  const {filas:[hay]}=await base.consultar("SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name='opiniones'");
  if(!hay.n)return {tabla:false,dias,total:0,nuevas:0,opiniones:[]};
  const desde=ahora-dias*DIA;
  const [{filas:[t]},{filas:[n]},{filas}]=await base.varias([
    ['SELECT COUNT(*) AS n FROM opiniones',[]],
    ['SELECT COUNT(*) AS n FROM opiniones WHERE fecha>?',[desde]],
    ['SELECT '+CAMPOS+' FROM opiniones WHERE fecha>? ORDER BY fecha DESC LIMIT 200',[desde]]
  ]);
  return {tabla:true,dias,total:t.n,nuevas:n.n,opiniones:filas.map(f=>({...f,fecha:new Date(f.fecha).toISOString()}))};
}
export async function abrirLectura(entorno,ruta){
  if(ruta)return abrirLocal(ruta);
  const suya=entorno.LECTURA_DATABASE_URL,url=suya||entorno.TURSO_DATABASE_URL,token=suya?entorno.LECTURA_AUTH_TOKEN||'secreto-de-red':entorno.TURSO_AUTH_TOKEN;
  if(!url||!token)throw Error('Falta el acceso a las opiniones: hacen falta LECTURA_DATABASE_URL y LECTURA_AUTH_TOKEN, o las dos claves de Turso.');
  return abrirTurso(url,token);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const local=process.argv.includes('--local'),dias=Number(process.argv.slice(2).find(a=>!a.startsWith('--'))??7);
  if(!(dias>0))throw Error('Los días tienen que ser un número mayor que cero.');
  const base=await abrirLectura(process.env,local?join(fileURLToPath(new URL('..',import.meta.url)),'datos','manifiest.db'):null);
  try{console.log(JSON.stringify(await leerOpiniones(base,{dias}),null,2));}finally{base.cerrar();}
}
