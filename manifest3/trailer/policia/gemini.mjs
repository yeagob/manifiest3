import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const aqui=path.dirname(fileURLToPath(import.meta.url)),en=(...p)=>path.join(aqui,...p);
const clave=(await fs.readFile(en('..','..','.env'),'utf8')).match(/^\s*GEMINI_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const API='https://generativelanguage.googleapis.com/v1beta/',cabecera={'content-type':'application/json','x-goog-api-key':clave};
const lee=async f=>JSON.parse(await fs.readFile(en(f),'utf8').catch(()=>'{}')),pedidos={voz:await lee('pedidos-voz.json'),musica:await lee('pedidos-musica.json')};
const envia=async(ruta,cuerpo,extra={})=>{const r=await fetch(API+ruta,{method:'POST',headers:{...cabecera,...extra},body:JSON.stringify(cuerpo),signal:AbortSignal.timeout(400000)}),j=await r.json();if(!r.ok)throw Error(r.status+' '+(j.error?.message||'sin detalle'));return j;};
const wav=(pcm,sr)=>{const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(sr,24);h.writeUInt32LE(sr*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);return Buffer.concat([h,pcm]);};
export async function voz(id,quien=pedidos.voz.voz,salida=id){
  const {frases}=pedidos.voz,texto=frases[id];
  const j=await envia('models/'+pedidos.voz.modelo+':generateContent',{contents:[{parts:[{text:texto}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:quien}}}}});
  const d=j.candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;if(!d)throw Error('sin audio: '+JSON.stringify(j).slice(0,400));
  const b=Buffer.from(d.data,'base64'),sr=+(d.mimeType.match(/rate=(\d+)/)?.[1]||24000);await fs.writeFile(en('narracion',salida+'.wav'),/wav/.test(d.mimeType)?b:wav(b,sr));console.log(salida,(b.length/2/sr).toFixed(2)+' s',d.mimeType);
}
export async function musica(id,salida=id){
  const j=await envia('interactions',{model:'lyria-4',input:pedidos.musica[id]},{'Api-Revision':'2026-05-20'});
  const l=(j.steps||[]).filter(q=>q.type==='model_output').flatMap(q=>q.content||[]),a=l.findLast(q=>q.type==='audio');if(!a)throw Error('sin audio');
  await fs.writeFile(en('musica',salida+'.mp3'),Buffer.from(a.data,'base64'));console.log(salida,a.mime_type||'');for(const q of l)if(q.type==='text')console.log(q.text.slice(0,1500));
}
export async function escucha(archivo,pregunta,modelo='gemini-pro-latest'){
  const b=await fs.readFile(archivo),tipo=archivo.endsWith('.mp3')?'audio/mp3':archivo.endsWith('.wav')?'audio/wav':archivo.endsWith('.mp4')?'video/mp4':'image/jpeg';
  const j=await envia('models/'+modelo+':generateContent',{contents:[{parts:[{inlineData:{mimeType:tipo,data:b.toString('base64')}},{text:pregunta}]}]});return j.candidates[0].content.parts.map(p=>p.text||'').join('');
}
const [orden,...a]=process.argv.slice(2);
if(orden==='voz')await voz(...a);
if(orden==='musica')await musica(...a);
if(orden==='escucha')console.log(await escucha(...a));
