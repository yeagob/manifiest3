import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {launch,root,sleep} from '../qa/cdp.mjs';
import {IDIOMA} from './guion.mjs';
const [modo,cuadros,salida,...resto]=process.argv.slice(2),TIPOS={'.js':'text/javascript','.mjs':'text/javascript','.jpg':'image/jpeg','.html':'text/html'};
const srv=http.createServer(async(q,r)=>{
  const u=new URL(q.url,'http://x').pathname;
  if(u==='/'){r.setHeader('content-type','text/html');r.end('<!doctype html><meta charset="utf-8"><style>*{margin:0}body{background:#000;overflow:hidden}canvas{display:block}</style><canvas width="1920" height="1080"></canvas><script type="module" src="/trailer/montaje.js"></script>');return;}
  const f=u.startsWith('/cuadros/')?path.join(cuadros,u.slice(9)):/^\/(src|trailer)\/(?:en\/)?[\w.-]+\.m?js$/.test(u)?path.join(root,u):'';
  try{const b=await fs.readFile(f);r.setHeader('content-type',TIPOS[path.extname(f)]);r.end(b);}catch{r.statusCode=404;r.end();}
});
await new Promise(f=>srv.listen(0,'127.0.0.1',f));
const b=await launch(1920,1080,['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11','--hide-scrollbars']);
await b.send('Page.navigate',{url:'http://127.0.0.1:'+srv.address().port+'/?idioma='+IDIOMA});for(let i=0;i<260&&!await b.ev('!!window.lista');i++)await sleep(150);
const foto=async(t,q)=>{await b.ev(`dibuja(${t}).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))`);return Buffer.from((await b.send('Page.captureScreenshot',{format:'jpeg',quality:q,optimizeForSpeed:true})).data,'base64');};
try{
  if(modo==='fotos'){await fs.mkdir(salida,{recursive:true});for(const t of resto)await fs.writeFile(path.join(salida,'t'+String(+t*100|0).padStart(5,'0')+'.jpg'),await foto(+t,85));}
  else{
    const [a,z,fps=60]=resto.map(Number),ff=spawn('ffmpeg',['-v','error','-y','-f','mjpeg','-framerate',String(fps),'-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p',salida],{stdio:['pipe','inherit','inherit']});
    for(let i=Math.round(a*fps);i<Math.round(z*fps);i++)if(!ff.stdin.write(await foto(i/fps,96)))await new Promise(r=>ff.stdin.once('drain',r));
    ff.stdin.end();await new Promise(r=>ff.on('close',r));
  }
  console.log('hecho',b.errors[0]||'');
}catch(e){console.log('FALLA',salida,e.message,b.errors[0]||'');process.exitCode=1;}finally{await b.close();srv.close();}
