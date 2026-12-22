import fs from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {launch,root,sleep} from './cdp.mjs';
import {bundle} from '../build.mjs';
const [,,que='todo',salida='docs/capturas/personajes',sufijo='']=process.argv;
const tmp=join(root,'qa','arte.tmp.html');
await fs.writeFile(tmp,'<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0;background:#c9b98d}canvas{display:block}</style><script>"use strict";'+(await bundle('laminas.js')).replace(/<\/script/gi,'<\\/script')+';window.LAMINAS=M_laminas_js;</script>');
const p=await launch(1600,900);
try{
  await p.send('Page.navigate',{url:pathToFileURL(tmp).href});await sleep(1500);if(p.errors.length)throw Error(p.errors.join('\n'));
  const l=await p.ev('LAMINAS.nombres()');console.log(await p.ev('JSON.stringify(LAMINAS.medida())'));
  for(const n of l){if(que!=='todo'&&!n.includes(que))continue;const [w,h]=await p.ev(`LAMINAS.mostrar(${JSON.stringify(n)})`);await p.size(w,h);await sleep(120);await p.shot(join(root,salida,n+sufijo+'.jpg'));console.log(n,w,h);}
  if(p.errors.length)console.log(p.errors.join('\n'));
}finally{await p.close();await fs.rm(tmp,{force:true});}
