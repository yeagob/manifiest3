import fs from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const base=dirname(fileURLToPath(import.meta.url)),read=f=>fs.readFile(join(base,'src',f),'utf8');
export async function bundle(entry='main.js'){
  const done=new Map(),out=[],da=new Map(),pide=[];
  async function add(f){
    if(done.has(f))return;done.set(f,1);
    let t=await read(f);const names=[],head=[];
    for(const m of t.matchAll(/import\s*\{([^}]*)\}\s*from\s*'\.\/([^']+)';?/g)){await add(m[2]);for(const q of m[1].split(','))if(q.trim())pide.push([f,m[2],q.trim().split(/\s+as\s+/)[0]]);head.push('const {'+m[1].replace(/\s+as\s+/g,':')+'}=M_'+m[2].replace(/\W/g,'_')+';');}
    for(const m of t.matchAll(/import\s*\*\s*as\s+(\w+)\s+from\s*'\.\/([^']+)';?/g)){await add(m[2]);head.push('const '+m[1]+'=M_'+m[2].replace(/\W/g,'_')+';');}
    t=t.replace(/import\s*(\{[^}]*\}|\*\s*as\s+\w+)\s*from\s*'[^']+';?\n?/g,'');
    t=t.replace(/export\s+(async\s+)?(const|function)\s+(\w+)/g,(q,a,k,n)=>{names.push(n);return (a||'')+k+' '+n;});
    da.set(f,names);out.push('const M_'+f.replace(/\W/g,'_')+'=(()=>{\n'+head.join('\n')+'\n'+t+'\nreturn {'+names.join(',')+'};})();');
  }
  await add(entry);
  const mal=pide.filter(([,m,n])=>!da.get(m)?.includes(n));if(mal.length)throw Error('No se exporta: '+mal.map(([f,m,n])=>n+' de '+m+' (lo pide '+f+')').join(', '));
  return out.join('\n');
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const [shell,css,js]=await Promise.all([read('index.html'),Promise.all(['style.css','prensa.css','ojos.css','documento.css','editor.css','sala.css','dialogo.css','asamblea.css','compartir.css','opinion.css','turno.css','policia.css','bandos.css','informe.css','dron.css'].map(f=>read(f).catch(()=>''))).then(l=>l.join('\n')),bundle()]);
  const {version}=JSON.parse(await fs.readFile(join(base,'package.json'),'utf8')),html=shell.replace('/*VERSION*/',()=>version).replace('/*STYLE*/',()=>css).replace('/*BUNDLE*/',()=>'"use strict";(()=>{'+js.replace(/<\/script/gi,'<\\/script')+'})();');
  await fs.writeFile(join(base,process.argv[2]||'Jugar.html'),html);
  console.log((process.argv[2]||'Jugar.html')+' · '+Buffer.byteLength(html)+' bytes');
}
