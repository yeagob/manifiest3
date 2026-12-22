import {dirname} from 'node:path';
import {mkdir} from 'node:fs/promises';
const ESPERA=8000;
const nativo=v=>v===undefined?null:typeof v==='boolean'?Number(v):v;
export async function abrirLocal(ruta){
  const {DatabaseSync}=await import('node:sqlite');
  if(ruta!==':memory:')await mkdir(dirname(ruta),{recursive:true});
  const db=new DatabaseSync(ruta);
  db.exec('PRAGMA journal_mode=WAL;PRAGMA synchronous=NORMAL;PRAGMA busy_timeout=4000');
  const una=(sql,args=[])=>{
    const orden=db.prepare(sql),valores=args.map(nativo);
    if(orden.columns().length)return {filas:orden.all(...valores).map(f=>({...f})),cambios:0};
    return {filas:[],cambios:Number(orden.run(...valores).changes)};
  };
  return {
    async consultar(sql,args){return una(sql,args);},
    async varias(lista){
      let fallo=null;
      const salida=lista.map(([sql,args])=>{try{return una(sql,args);}catch(e){fallo??=e;return null;}});
      if(fallo)throw fallo;
      return salida;
    },
    cerrar(){db.close();}
  };
}
const aTurso=v=>{
  const n=nativo(v);
  if(n===null)return {type:'null',value:null};
  if(typeof n==='number')return Number.isInteger(n)?{type:'integer',value:String(n)}:{type:'float',value:n};
  return {type:'text',value:String(n)};
};
const deTurso=c=>c.type==='null'?null:c.type==='integer'||c.type==='float'?Number(c.value):c.value;
export function abrirTurso(url,token,pedir=globalThis.fetch){
  const destino=new URL('/v2/pipeline',url.replace(/^(libsql|turso):/,'https:')).href;
  async function varias(lista){
    const requests=lista.map(([sql,args=[]])=>({type:'execute',stmt:{sql,args:args.map(aTurso)}}));
    requests.push({type:'close'});
    const r=await pedir(destino,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({requests}),signal:AbortSignal.timeout(ESPERA)});
    if(!r.ok)throw Error('La base de datos responde '+r.status);
    const {results}=await r.json();
    return lista.map((_,i)=>{
      const q=results?.[i];
      if(q?.type!=='ok')throw Error('La base de datos rechaza la consulta: '+(q?.error?.message||'sin detalle'));
      const {cols,rows,affected_row_count}=q.response.result;
      return {filas:rows.map(f=>Object.fromEntries(cols.map((c,k)=>[c.name,deTurso(f[k])]))),cambios:Number(affected_row_count)||0};
    });
  }
  return {varias,async consultar(sql,args){return (await varias([[sql,args]]))[0];},cerrar(){}};
}
export async function abrirBase(entorno,ruta){
  const url=entorno.TURSO_DATABASE_URL,token=entorno.TURSO_AUTH_TOKEN;
  if(url&&token)return abrirTurso(url,token);
  if(url||token||entorno.VERCEL||!ruta)throw Error('Falta conectar la base de datos: hacen falta TURSO_DATABASE_URL y TURSO_AUTH_TOKEN.');
  return abrirLocal(ruta);
}
