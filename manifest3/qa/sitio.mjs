import fs from 'node:fs/promises';
import {launch,sleep,root} from './cdp.mjs';
import {arrancar} from '../servidor/local.mjs';
import {abrirBase} from '../servidor/base.mjs';
import {EDIFICIOS,fichaDeRuta} from '../src/sitio.js';
import {tramosDe} from '../src/trazado.js';
const real=process.argv.includes('real'),cap=root+'/docs/capturas/mapas',juego=root+'/prueba.html';
const falso={clave:async()=>'prueba',describirRuta:async m=>{await sleep(600);return {sitio:{resumen:'Calles de prueba.',calles:Object.fromEntries(fichaDeRuta(tramosDe(m)).map((c,i)=>[c.calle,{edificios:[EDIFICIOS[i%12]],tonos:['ocre'],tiendas:['pan'],ambiente:'manana',detalle:'Una calle de prueba.'}]))}};}};
const base=await abrirBase({},':memory:'),s=await arrancar({puerto:0,base,juego,...(real?{}:{descriptor:falso})}),mudo=await arrancar({puerto:0,base,juego,descriptor:{clave:async()=>''}}),p=await launch(1440,850);
const exige=(t,v)=>{console.log((v?'✓ ':'✗ ')+t);if(!v)process.exitCode=1;},pulsa=q=>p.ev(`(()=>{const b=document.querySelector('${q}');b?.click();return !!b})()`),espera=async(q,n=60)=>{for(let i=0;i<n;i++){if(await p.ev(q))return true;await sleep(250);}return false;};
const ir=async u=>{await p.send('Page.navigate',{url:u});await sleep(1500);};
const abre=async(url,id)=>{
  await ir(url);await pulsa('[data-a=editor]');await sleep(400);await pulsa('[data-e="nueva:varios"]');await pulsa('[data-e="tab:ruta"]');await pulsa('[data-e="conMapa"]');await sleep(300);
  await p.ev(`(()=>{const l=document.querySelector('#ed-mapa [data-p=ciudad]');l.value='${id}';l.dispatchEvent(new Event('change',{bubbles:true}));})()`);await sleep(300);
  for(const [x,y] of [[.35,.75],[.6,.3]]){const r=await p.ev("(()=>{const l=document.querySelector('#ed-mapa .lienzo');l.scrollIntoView({block:'center'});const r=l.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()");await p.click(r[0]+r[2]*x,r[1]+r[3]*y);await sleep(200);}
};
try{
    await abre(mudo.url,'madrid');await sleep(400);exige('sin clave no sale el botón y la ruta se marca igual',await p.ev("!document.querySelector('[data-p=describir]')&&localStorage['manifest3:manis'].includes('\"ciudad\":\"madrid\"')"));
    await abre(s.url,'madrid');exige('con el servidor local sale el botón',await espera("!!document.querySelector('[data-p=describir]')",20));
    await pulsa('#ed-mapa [data-p=describir]');exige('avisa de que está mirando',await p.ev("document.querySelector('#ed-mapa .ayuda').textContent.includes('Mirando')"));
    exige('la descripción se guarda con la mani',await espera("localStorage['manifest3:manis'].includes('\"sitio\"')",real?480:20));console.log(await p.ev("document.querySelector('#ed-mapa .ayuda').textContent"));
    if(real){await p.ev("document.querySelector('#ed-mapa').scrollIntoView()");await sleep(200);await p.shot(cap+'/describir-el-sitio.jpg');}
    await p.size(390,780,true);await sleep(400);await p.ev("document.querySelector('#ed-mapa').scrollIntoView()");exige('cabe en un móvil',await p.ev('document.documentElement.scrollWidth<=390'));if(real)await p.shot(cap+'/describir-el-sitio-movil.jpg');
  if(p.errors.length){console.log(p.errors.slice(0,3));process.exitCode=1;}
}finally{await p.close();await s.cerrar();await mudo.cerrar();base.cerrar();}
