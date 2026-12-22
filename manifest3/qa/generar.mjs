import fs from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const raiz=join(dirname(fileURLToPath(import.meta.url)),'..','..');
async function clave(){for(const f of [join(raiz,'.env'),join(raiz,'manifest3','.env')]){const m=(await fs.readFile(f,'utf8').catch(()=>'')).match(/^\s*GEMINI_KEY\s*=\s*["']?([^"'\r\n]+)/m);if(m)return m[1].trim();}throw Error('Falta GEMINI_KEY en .env');}
const [,,modelo,salida,texto]=process.argv,cabecera={'x-goog-api-key':await clave(),'content-type':'application/json'},API='https://generativelanguage.googleapis.com/v1beta/models';
if(!modelo){const j=await(await fetch(API+'?pageSize=200',{headers:cabecera})).json();console.log(j.error?.message||j.models.filter(m=>/image|banana/i.test(m.name+m.displayName)).map(m=>m.name+' · '+m.displayName).join('\n'));}
else {
  const r=await fetch(API+'/'+modelo+':generateContent',{method:'POST',headers:cabecera,body:JSON.stringify({contents:[{parts:[{text:texto}]}],generationConfig:{responseModalities:['IMAGE']}})}),j=await r.json();
  const d=j.candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;if(!d)throw Error(r.status+' '+(j.error?.message||j.candidates?.[0]?.finishReason||'sin imagen'));
  await fs.writeFile(salida,Buffer.from(d.data,'base64'));console.log(salida,d.mimeType);
}
