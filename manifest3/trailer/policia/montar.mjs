import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {launch,root,sleep} from '../../qa/cdp.mjs';
import {PLANOS,DURA} from './guion.mjs';
import {TOMAS} from './tomas.mjs';
const [modo,salida,...resto]=process.argv.slice(2),TIPOS={'.js':'text/javascript','.mjs':'text/javascript','.jpg':'image/jpeg'};
const USO='node trailer/policia/montar.mjs fotos <carpeta> <segundos...> | video <archivo.mp4> <desde> <hasta> [fps] [parte/partes] | une <archivo.mp4> <partes>';
const trozo=(f,k,n)=>f.replace(/(\.\w+)?$/,m=>'-'+k+'de'+n+(m||'.mp4'));
const corre=(o,a)=>new Promise((f,x)=>{const p=spawn(o,a,{stdio:['ignore','pipe','inherit']});let s='';p.stdout.on('data',d=>s+=d);p.on('error',x);p.on('close',k=>k?x(Error(o+' ha fallado')):f(s.trim()));});
if(!['fotos','video','une'].includes(modo)||!salida||!resto.length||resto.some(x=>!/^(\d*\.)?\d+(\/\d+)?$/.test(x))){console.log(USO);process.exit(1);}
if(modo==='une'){
  const n=+resto[0],partes=Array.from({length:n},(_,i)=>trozo(path.resolve(salida),i+1,n)),lista=path.resolve(salida)+'.txt',cuantos=async f=>parseInt(await corre('ffprobe',['-v','error','-count_packets','-select_streams','v:0','-show_entries','stream=nb_read_packets','-of','csv=p=0',f]),10);
  await fs.writeFile(lista,partes.map(f=>"file '"+f.replaceAll('\\','/').replaceAll("'","'\\''")+"'").join('\n'));
  try{await corre('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',lista,'-c','copy',salida]);}finally{await fs.rm(lista,{force:true});}
  let suma=0;for(const f of partes)suma+=await cuantos(f);const hay=await cuantos(salida);
  console.log(hay===suma?'hecho':'FALLA',salida,hay,'cuadros de',suma);process.exit(hay===suma?0:1);
}
const cuadros=path.resolve(process.env.CUADROS||path.join(root,'trailer/policia/cuadros')),cuenta={};
for(const id of new Set([...PLANOS.map(q=>q[1]),'franja'].filter(q=>q!=='fin')))cuenta[id]=(await fs.readdir(path.join(cuadros,id)).catch(()=>[])).filter(f=>/^\d{4}\.jpg$/.test(f)).length;
const faltan=PLANOS.flatMap(([a,id],i)=>{if(id==='fin')return [];const pide=Math.round(((PLANOS[i+1]?.[0]??DURA)-a)*60),hay=Math.min(cuenta[id],TOMAS[id]?Math.round(TOMAS[id].dur*60):Infinity);return hay<pide?[id+' '+hay+'/'+pide]:[];});
if(faltan.length)console.log('cuadros de menos:',faltan.join(', '));
const srv=http.createServer(async(q,r)=>{
  const u=new URL(q.url,'http://x').pathname;
  if(u==='/'){r.setHeader('content-type','text/html');r.end('<!doctype html><meta charset="utf-8"><style>*{margin:0}body{background:#000;overflow:hidden}canvas{display:block}</style><canvas width="1920" height="1080"></canvas><script type="module" src="/trailer/policia/montaje.js"></script>');return;}
  if(u==='/cuadros.json'){r.setHeader('content-type','application/json');r.end(JSON.stringify(cuenta));return;}
  const f=/^\/cuadros\/\w+\/\d{4}\.jpg$/.test(u)?path.join(cuadros,u.slice(9)):/^\/(src|trailer)\/(?:(?:en|policia)\/)?[\w.-]+\.m?js$/.test(u)?path.join(root,u):'';
  try{const b=await fs.readFile(f);r.setHeader('content-type',TIPOS[path.extname(f)]);r.end(b);}catch{r.statusCode=404;r.end();}
});
await new Promise(f=>srv.listen(0,'127.0.0.1',f));
const b=await launch(1920,1080,['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11','--hide-scrollbars']);
const foto=async(t,q)=>{await b.ev(`dibuja(${t}).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))`);return Buffer.from((await b.send('Page.captureScreenshot',{format:'jpeg',quality:q,optimizeForSpeed:true})).data,'base64');};
try{
  await b.send('Page.navigate',{url:'http://127.0.0.1:'+srv.address().port+'/'});for(let i=0;i<260&&!await b.ev('!!window.lista');i++)await sleep(150);
  if(!await b.ev('!!window.lista'))throw Error('no arranca el montaje: '+await b.ev("import('/trailer/policia/montaje.js').then(()=>'bien',e=>String(e.stack||e))"));
  if(modo==='fotos'){await fs.mkdir(salida,{recursive:true});for(const t of resto)await fs.writeFile(path.join(salida,'t'+String(Math.round(+t*100)).padStart(5,'0')+'.jpg'),await foto(+t,85));}
  else{
    const corte=resto.find(x=>x.includes('/')),[a,z,fps=60]=resto.filter(x=>x!==corte).map(Number),[k,n]=corte?corte.split('/').map(Number):[1,1];
    if(!(k>=1&&k<=n&&z>a&&z<=DURA))throw Error(USO);
    const ini=Math.round(a*fps),total=Math.round(z*fps)-ini,desde=ini+Math.round(total*(k-1)/n),hasta=ini+Math.round(total*k/n),archivo=corte?trozo(salida,k,n):salida;
    const ff=spawn('ffmpeg',['-v','error','-y','-f','mjpeg','-framerate',String(fps),'-i','-','-c:v','libx264','-threads','4','-preset','veryfast','-crf','12','-pix_fmt','yuv420p',archivo],{stdio:['pipe','inherit','inherit']});let roto=false;const fin=new Promise(r=>{ff.on('close',x=>{roto=true;r(x);});ff.on('error',()=>{roto=true;r(1);});});ff.stdin.on('error',()=>{roto=true;});
    for(let i=desde;i<hasta&&!roto;i++)if(!ff.stdin.write(await foto(i/fps,96)))await Promise.race([new Promise(r=>ff.stdin.once('drain',r)),fin]);
    ff.stdin.end();if(await fin)throw Error('ffmpeg ha fallado');
  }
  console.log('hecho',b.errors[0]||'');
}catch(e){console.log('FALLA',salida,e.message,b.errors[0]||'');process.exitCode=1;}finally{await b.close();srv.close();}
