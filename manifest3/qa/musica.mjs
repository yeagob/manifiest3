import fs from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const raiz=fileURLToPath(new URL('..',import.meta.url)),en=(...p)=>path.join(raiz,...p);
const pedidos=JSON.parse(await fs.readFile(en('musica','pedidos.json'),'utf8'));
export async function pedir(id){
  if(!pedidos[id])throw Error('No hay pedido para '+id);if(!process.env.GEMINI_KEY)throw Error('Falta GEMINI_KEY en el entorno');
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'Content-Type':'application/json','Api-Revision':'2026-05-20','x-goog-api-key':process.env.GEMINI_KEY},body:JSON.stringify({model:'lyria-4',input:pedidos[id].pedido}),signal:AbortSignal.timeout(300000)});
  const j=await r.json();if(!r.ok)throw Error(r.status+' '+(j.error?.message||j.error?.code||'sin detalle'));
  const partes=(j.steps||[]).filter(q=>q.type==='model_output').flatMap(q=>q.content||[]),audio=partes.findLast(q=>q.type==='audio');
  if(!audio)throw Error('La respuesta no trae audio');
  const f=en('musica',id+'.mp3');await fs.writeFile(f,Buffer.from(audio.data,'base64'));
  console.log(id+' · '+(await fs.stat(f)).size+' bytes');for(const q of partes)if(q.type==='text')console.log(q.text);
}
const SR=24000,KBPS=40,MARGEN=.2,COSE=.04,NIVEL=.13;
const ffmpeg=(a,input)=>{const r=spawnSync('ffmpeg',['-v','error',...a],{input,maxBuffer:1<<28});if(r.status!==0)throw Error('ffmpeg: '+r.stderr);return r.stdout;};
const crudo=['-f','f32le','-ac','1','-ar',''+SR],m=t=>Math.round(t*SR);
function cruza(a,b,n){const s=new Float32Array(a.length+b.length-n);s.set(a);s.set(b,a.length-n);for(let i=0;i<n;i++){const u=i/n;s[a.length-n+i]=a[a.length-n+i]*Math.sqrt(1-u)+b[i]*Math.sqrt(u);}return s;}
export function cortar(x,c){
  if(c.tramos){let s=null;for(const [a,b] of c.tramos){const q=x.slice(m(a),m(b)+(s?0:m(COSE)));s=s?cruza(s,q,m(COSE)):q;}return {pcm:s,info:{dur:+(s.length/SR).toFixed(3)}};}
  const n=m(c.compases*240/c.bpm),a=m(c.bucle),k=m(COSE),b=x.slice(a,a+n),g=m(MARGEN);
  for(let i=0;i<k;i++){const u=i/k;b[n-k+i]=b[n-k+i]*Math.sqrt(1-u)+x[a-k+i]*Math.sqrt(u);}
  const s=new Float32Array(n+2*g);s.set(b.subarray(n-g));s.set(b,g);s.set(b.subarray(0,g),g+n);return {pcm:s,info:{dur:+(n/SR).toFixed(3),desde:MARGEN}};
}
function igualar(b){let e=0,n=0;const t=m(.4);for(let i=0;i+t<b.length;i+=t){let v=0;for(let k=0;k<t;k++)v+=b[i+k]**2;v/=t;if(v>1e-4){e+=v;n++;}}const g=NIVEL/Math.sqrt(e/n);for(let i=0;i<b.length;i++){const y=b[i]*g,q=Math.abs(y);b[i]=q>.6?Math.sign(y)*(.6+.32*Math.tanh((q-.6)/.32)):y;}return b;}
export async function empaquetar(){
  const l=[];
  for(const [id,{corte}] of Object.entries(pedidos)){
    const o=ffmpeg(['-i',en('musica',id+'.mp3'),...crudo,'-']),x=new Float32Array(o.buffer.slice(o.byteOffset,o.byteOffset+o.length)),{pcm,info}=cortar(x,corte);igualar(pcm);
    const mp3=ffmpeg([...crudo,'-i','-','-c:a','libmp3lame','-b:a',KBPS+'k','-map_metadata','-1','-f','mp3','-'],Buffer.from(pcm.buffer));
    l.push('  '+id+':{'+Object.entries(info).map(([k,v])=>k+':'+v).join(',')+",datos:'"+mp3.toString('base64')+"'}");console.log(id+' · '+info.dur+' s · '+Math.round(mp3.length/1024)+' KB');
  }
  await fs.writeFile(en('src','musicas.js'),'export const MUSICAS={\n'+l.join(',\n')+'\n};\nexport const DURACION=Object.fromEntries(Object.entries(MUSICAS).map(([k,q])=>[k,q.dur]));\n');
}
const [orden,...ids]=process.argv.slice(2);
if(orden==='pedir')for(const id of ids)await pedir(id);
if(orden==='empaquetar')await empaquetar();
