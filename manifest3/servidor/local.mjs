import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {networkInterfaces} from 'node:os';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {abrirBase} from './base.mjs';
import {atender,TOPE_CUERPO} from './atender.mjs';
const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..'),METODOS=['GET','HEAD','POST','PUT','PATCH','DELETE','OPTIONS'];
function reunirCuerpo(req){
  return new Promise((bien,mal)=>{
    const trozos=[];let n=0;
    req.on('data',t=>{if(n<=TOPE_CUERPO){trozos.push(t);n+=t.length;if(n>TOPE_CUERPO)bien(Buffer.concat(trozos));}});
    req.on('end',()=>bien(Buffer.concat(trozos)));
    req.on('error',mal);
  });
}
async function api(req,base,opciones){
  const headers={'content-type':'application/json','x-forwarded-for':req.socket.remoteAddress||''};
  if(req.headers.authorization)headers.authorization=req.headers.authorization;
  const body=req.method==='POST'?await reunirCuerpo(req):undefined;
  return atender(new Request('http://local/api/manifiest',{method:req.method,headers,body}),base,opciones);
}
export async function arrancar({puerto=8124,red=false,datos=join(RAIZ,'datos'),juego=join(RAIZ,'Jugar.html'),base=null,opciones}={}){
  const propia=!base;
  base??=await abrirBase(process.env,join(resolve(datos),'manifiest.db'));
  const servidor=createServer(async(req,res)=>{
    const enviar=(http,cabeceras,cuerpo)=>{res.writeHead(http,{'X-Content-Type-Options':'nosniff',...cabeceras});res.end(req.method==='HEAD'?undefined:cuerpo);};
    try{
      const ruta=req.url.split('?')[0];
      if(ruta==='/api/manifiest'&&METODOS.includes(req.method)){
        const r=await api(req,base,opciones),cuerpo=await r.text();
        return enviar(r.status,{...Object.fromEntries(r.headers),...(r.status===413?{Connection:'close'}:{})},cuerpo);
      }
      if(ruta==='/'&&(req.method==='GET'||req.method==='HEAD'))return enviar(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'},await readFile(juego));
      enviar(404,{'Content-Type':'text/plain; charset=utf-8'},'No hay nada aquí.');
    }catch(e){
      if(res.destroyed)return;
      console.error(e);
      if(!res.headersSent)enviar(500,{'Content-Type':'text/plain; charset=utf-8'},'El servidor ha fallado.');
    }
  });
  try{
    await new Promise((bien,mal)=>{servidor.once('error',mal);servidor.listen(puerto,red?'0.0.0.0':'127.0.0.1',bien);});
  }catch(e){if(propia)base.cerrar();throw e;}
  const {port}=servidor.address();
  const casa=red?Object.values(networkInterfaces()).flat().filter(q=>q.family==='IPv4'&&!q.internal).map(q=>'http://'+q.address+':'+port):[];
  return {
    url:'http://127.0.0.1:'+port,casa,
    async cerrar(){await new Promise(f=>{servidor.close(f);servidor.closeAllConnections();});if(propia)base.cerrar();}
  };
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  try{
    const {values:v}=parseArgs({options:{puerto:{type:'string',default:'8124'},red:{type:'boolean',default:false},datos:{type:'string'}}}),puerto=Number(v.puerto);
    if(!Number.isInteger(puerto)||puerto<0||puerto>65535)throw Error('El puerto tiene que ser un número entre 0 y 65535.');
    const s=await arrancar({puerto,red:v.red,...(v.datos?{datos:v.datos}:{})});
    console.log('Manifiest en '+s.url);
    for(const q of s.casa)console.log('En la red local: '+q);
    for(const q of ['SIGINT','SIGTERM'])process.once(q,async()=>{await s.cerrar();process.exit(0);});
  }catch(e){
    console.error(e.code==='EADDRINUSE'?'Ese puerto ya está ocupado. Prueba con otro: --puerto 8125':e.message);
    process.exit(1);
  }
}
