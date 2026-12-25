import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import {launch,sleep} from './cdp.mjs';
const out=path.resolve(process.argv[2]||path.join(os.tmpdir(),'manifest3-charla')),solo=process.argv[3];
const TAMANOS=[['escritorio',1280,760,false],['vertical',390,844,true],['horizontal',844,390,true],['mini',320,568,true],['tableta',820,1180,true]].filter(t=>!solo||t[0]===solo);
async function prueba([n,w,h,m]){
  const p=await launch(w,h);let paso='abrir';const va=async(t,f)=>{paso=t;return f();},foto=q=>p.shot(path.join(out,q+'-'+n+'.jpg'));
  const mide=()=>p.ev("(()=>{const e=document.querySelector('#charla'),r=e.getBoundingClientRect();return {arriba:r.top,abajo:r.bottom,ancho:r.width,sobra:e.scrollHeight-e.clientHeight,lado:e.scrollWidth-e.clientWidth,chicos:[...e.querySelectorAll('button')].filter(b=>b.offsetHeight<43).length,caras:e.querySelectorAll('img').length}})()");
  const limpia="qa.s.ev=null;qa.P.cerrar()";
  try{
    await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true});await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.escena.cargando===1',40000);
    await va('conversar',async()=>{await p.ev("qa.mision('vispera')");await sleep(600);await p.ev(limpia);await p.ev("qa.hacer('grito','vamos')");await sleep(2500);assert.equal(await p.ev("(()=>{const a=qa.lead(qa.s),q=qa.s.people.filter(p=>p!==a&&p.role==='mani'&&!p.doubt&&!p.id.includes('.')).sort((x,y)=>Math.hypot(x.x-a.x,x.y-a.y)-Math.hypot(y.x-a.x,y.y-a.y))[0];return qa.hacer('conversar',q.id)})()"),true);await sleep(600);});
    await va('el tiempo sigue',async()=>{const t=await p.ev('qa.s.time');await sleep(700);assert(await p.ev('qa.s.time')>t);assert.equal(await p.ev('qa.modal'),'');assert.equal(await p.ev('qa.P.activo()'),true);});
    await va('panel',async()=>{const q=await mide();console.log(n,JSON.stringify(q));assert.equal(q.caras,2);assert.equal(q.chicos,0);assert(q.lado<=1);assert(q.abajo<h*.62,'llega a '+q.abajo);await foto('empieza');});
    await va('responder',async()=>{const d=await p.ev('qa.s.charla.nodo');if(m)await p.press('ans:0');else await p.tap('Digit1');await sleep(400);assert.notEqual(await p.ev('qa.s.charla.nodo'),d);await foto('responde');const q=await mide();console.log(n,JSON.stringify(q));});
    await va('sigue con la mani',async()=>{await sleep(9000);assert.equal(await p.ev('!!qa.s.charla'),true);console.log(n,await p.ev("(()=>{const s=qa.s,a=qa.lead(s),p=s.people.find(p=>p.id===s.charla.id);return [p.id,p.ord,p.x-a.x,p.y,a.y,a.ord,s.porta].join(' ')})()"));await foto('andando');});
    await va('dejar',async()=>{if(m)await p.press('dejar');else await p.tap('Escape');await sleep(300);assert.equal(await p.ev("!!qa.s.charla||!document.querySelector('#charla').hidden||qa.modal!==''"),false);});
    await va('acera',async()=>{await p.ev("(()=>{const s=qa.s,a=qa.lead(s),q=s.people.filter(p=>p.role==='calle').sort((x,y)=>Math.abs(x.x-a.x)-Math.abs(y.x-a.x))[0];a.x=q.x-1.4;a.y=q.y;a.ord='sola';window.quien=q.id;q.support=0;return qa.hacer('conversar',q.id)})()");await sleep(700);assert.equal(await p.ev('qa.s.charla.k'),'argue');await foto('acera');await p.ev("(()=>{const l=[0,1,2];for(const i of l){if(qa.s.charla?.k!=='argue')break;const c=JSON.stringify(qa.s.charla);qa.P.accion('ans:'+i)}})()");await sleep(300);await foto('acera-hilo');});
    await va('alejarse',async()=>{await p.ev("qa.hacer('dejar')");await p.ev("(()=>{const s=qa.s,a=qa.lead(s),q=s.people.find(p=>p.id!==a.id&&p.role==='mani'&&Math.abs(p.x-a.x)<8);return qa.hacer('conversar',q.id)})()");await sleep(300);assert.equal(await p.ev('!!qa.s.charla'),true);await p.down('ShiftLeft');await p.down('KeyA');await p.until('!qa.s.charla',9000);await p.up('KeyA');await p.up('ShiftLeft');await sleep(300);await foto('lejos');});
    assert.deepEqual(p.errors,[]);console.log(n,'BIEN');
  }catch(e){console.log(n,'MAL',paso,e.message.slice(0,300));process.exitCode=1;await foto('fallo').catch(()=>{});}finally{await Promise.race([p.close(),sleep(2000)]);}
}
await Promise.all(TAMANOS.map(prueba));
