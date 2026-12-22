import fs from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {launch,root,sleep} from './cdp.mjs';
import {bundle} from '../build.mjs';
const [,,que='todo',salida='docs/capturas/ciudad']=process.argv,tmp=join(root,'qa','ciudad.tmp.html');
await fs.writeFile(tmp,'<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0}canvas{display:block}</style><body><script>"use strict";'+(await bundle('laminas-ciudad.js')).replace(/<\/script/gi,'<\\/script')+';window.CIUDAD=M_laminas_ciudad_js;</script>');
const p=await launch(1600,900);
try{
  await p.send('Page.navigate',{url:pathToFileURL(tmp).href});await sleep(900);if(p.errors.length)throw Error(p.errors.join('\n'));
  for(const n of await p.ev('CIUDAD.nombres()')){if(que!=='todo'&&!que.split(',').includes(n))continue;const [w,h,m]=await p.ev(`(async()=>CIUDAD.mostrar(${JSON.stringify(n)}))()`);await p.size(w,h);await sleep(150);await p.shot(join(root,salida,n+'.jpg'));console.log(n,w,h,m);}
  if(p.errors.length)console.log(p.errors.join('\n'));
}finally{await p.close();await fs.rm(tmp,{force:true});}
