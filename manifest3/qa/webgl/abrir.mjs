import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {launch,root,sleep} from '../cdp.mjs';
import {bundle} from '../../build.mjs';
export {root,sleep};
export async function abrir({w=1440,h=850,dpr=1,movil=false,freno=1,hash=''}={}){
  const aqui=path.dirname(fileURLToPath(import.meta.url)),js=await bundle('../qa/webgl/banco.js');
  const html='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;overflow:hidden;background:#d8c79a}canvas{width:100vw;height:100vh;display:block}</style><canvas></canvas><script>"use strict";(()=>{'+js.replace(/<\/script/gi,'<\\/script')+'})();</script>';
  const f=path.join(aqui,'banco.html');await fs.writeFile(f,html);
  const c=await launch(w,h);await c.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:movil});if(movil)await c.send('Emulation.setTouchEmulationEnabled',{enabled:true});if(freno>1)await c.send('Emulation.setCPUThrottlingRate',{rate:freno});
  await c.send('Page.navigate',{url:pathToFileURL(f).href+'#'+hash});await sleep(500);
  const listo=async(t=40000)=>{const e=Date.now()+t;while(Date.now()<e){if(await c.ev('!!window.banco&&banco.escena.cargando===1'))return Date.now();if(c.errors.length)throw Error(c.errors[0]);await sleep(80);}throw Error('No carga: '+await c.ev('window.banco?JSON.stringify([banco.escena.cargando,banco.escena.medidas()]):"sin banco"'));};
  return {...c,listo};
}
