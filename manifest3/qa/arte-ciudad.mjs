import fs from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {launch,root,sleep} from './cdp.mjs';
import {bundle} from '../build.mjs';
const SITIO={cabeza:'cruce',vecindario:'mercado',batucada:'avenida',sindicato:'imprenta',familias:'comercios',artistas:'vila',instituto:'instituto',maestros:'instituto',tapados:'callejones',cola:'solar',seguidores:'bancos',prensa:'ministerio',policia:'solaria',calle:'multinacionales',mani:'cruce',gigantes:'vila',vehiculos:'avenida',selfie:'mercado'};
const [,,fondos='qa/ciudad/fondos',salida='docs/capturas/ciudad',que='todo']=process.argv,tmp=join(root,'qa','arte-ciudad.tmp.html');
await fs.writeFile(tmp,'<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0}canvas{display:block}</style><script>"use strict";'+(await bundle('laminas.js')).replace(/<\/script/gi,'<\\/script')+';window.LAMINAS=M_laminas_js;</script>');
const p=await launch(1600,900);
try{
  await p.send('Page.navigate',{url:pathToFileURL(tmp).href});await sleep(1500);if(p.errors.length)throw Error(p.errors.join('\n'));
  for(const n of await p.ev('LAMINAS.nombres()')){
    if(!SITIO[n]||que!=='todo'&&!que.split(',').includes(n))continue;
    const [w,h]=await p.ev(`(async()=>{const i=new Image();i.src=${JSON.stringify(pathToFileURL(join(root,fondos,SITIO[n]+'.jpg')).href)};await i.decode();return LAMINAS.mostrar(${JSON.stringify(n)},(c,w,h,color,suelo)=>{const q=i.width/1600,s=508*q,k=Math.max(w/i.width,suelo/s,(h-suelo)/(i.height-s));c.drawImage(i,(w-i.width*k)/2,suelo-s*k,i.width*k,i.height*k);});})()`);
    await p.size(w,h);await sleep(150);await p.shot(join(root,salida,'gente-'+n+'.jpg'));console.log(n,SITIO[n],w,h);
  }
  if(p.errors.length)console.log(p.errors.join('\n'));
}finally{await p.close();await fs.rm(tmp,{force:true});}
