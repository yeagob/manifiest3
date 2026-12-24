import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {launch,sleep} from './cdp.mjs';
const out=process.argv[2],juego=process.argv[3]||'Jugar.html',solo=process.argv[4];
const TAMANOS=[['pc',1440,850,false],['vert',390,844,true],['hor',844,390,true],['mini',320,568,true]].filter(t=>!solo||t[0]===solo);
const FALSA="window.enviado=null;Object.defineProperty(navigator,'canShare',{value:()=>true,configurable:true});Object.defineProperty(navigator,'share',{value:async d=>{window.enviado={text:d.text,url:d.url,tipo:d.files?.[0]?.type,peso:d.files?.[0]?.size};},configurable:true})";
const QUITA="Object.defineProperty(navigator,'share',{value:undefined,configurable:true})";
async function prueba([n,w,h,m]){
  const p=await launch(w,h);let paso='abrir';const foto=q=>p.shot(out+'/'+q+'-'+n+'.jpg'),abierta=()=>p.ev("!document.querySelector('#compartir').hidden");
  const medir=async t=>{const r=await p.ev("(()=>{const c=document.querySelector('#compartir section'),l=[...document.querySelectorAll('#compartir button,#compartir a,.enlaces>*,.compartir')].filter(b=>b.offsetParent);return {ancho:c.scrollWidth-c.clientWidth,chicos:l.filter(b=>b.offsetWidth<44||b.offsetHeight<44).map(b=>b.outerHTML.slice(0,80)),pagina:document.documentElement.scrollWidth-innerWidth}})()");assert.ok(r.ancho<=0&&r.pagina<=0,t+' desborda '+JSON.stringify(r));assert.deepEqual(r.chicos,[],t);};
  const panel=async nombre=>{await p.until("!document.querySelector('#compartir').hidden",8000);await sleep(400);await foto(nombre);await medir(nombre);};
  try{
    await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true});await p.open(juego);await p.until('window.qa&&qa.escena.cargando===1',60000);await sleep(800);
    paso='portada del juego';await foto('menu');await medir('menu');
    const tapa=await p.ev("(()=>{const a=[...document.querySelectorAll('.enlaces>*')].map(e=>e.getBoundingClientRect()),b=[...document.querySelectorAll('.signs>*,#modal h2')].map(e=>e.getBoundingClientRect());return a.some(r=>r.left<0||r.right>innerWidth||r.top<0)||a.some(r=>b.some(q=>r.left<q.right&&q.left<r.right&&r.top<q.bottom&&q.top<r.bottom))})()");assert.ok(!tapa,'los iconos se pisan');
    assert.equal(await p.ev("document.querySelector('.enlaces a').href"),'https://github.com/yeagob/manifiest3');
    await p.ev(QUITA);await p.press('enviar:juego');await panel('juego');await p.tap('Escape');assert.equal(await abierta(),false);assert.equal(await p.ev('qa.modal'),'menu');
    paso='foto';await p.ev("qa.mision('directo')");await sleep(800);await p.until('qa.escena.cargando===1',60000);await p.ev("qa.s.ev=null;qa.P.cerrar();qa.P.accion('hacer:foto')");await sleep(1200);await p.ev('qa.camara.dispara()');await sleep(500);await foto('copia');
    const f=await p.ev("document.querySelector('.pr-luego .compartir').dataset.a");await p.press(f);await panel('foto');await p.ev("document.querySelector('#compartir [data-c=cerrar]').click()");assert.equal(await p.ev('qa.camara.abierta'),true);
    paso='móvil del juego';await p.ev("document.querySelector('[data-pr=deja]').click()");await sleep(400);await foto('telefono');await medir('telefono');
    if(m){await p.ev(FALSA);await p.press(f);await p.until('!!window.enviado',8000);const r=await p.ev('window.enviado');assert.equal(r.tipo,'image/jpeg');assert.ok(r.peso>20000);assert.ok(r.text.includes('https://manifiest3.vercel.app'));assert.equal(await abierta(),false);await p.ev(QUITA);}
    else {await p.press(f);await p.until("!document.querySelector('#compartir').hidden",8000);await p.tap('Escape');}
    paso='periódico';await p.ev("qa.P.cerrar();qa.s.ev=null;qa.s.ended={kind:'mision',score:900,standing:350,lost:0,reach:40}");await p.until("qa.modal==='redaccion'",8000);await p.press(await p.ev("document.querySelector('#modal [data-a^=portada]').dataset.a"));await sleep(400);
    await p.ev("document.querySelector('#modal').scrollTop=9999");await sleep(200);await foto('diario');await p.press('enviar:portada');await panel('periodico');
    const url=await p.ev("fetch(document.querySelector('#compartir img').src).then(r=>r.blob()).then(b=>new Promise(f=>{const l=new FileReader();l.onload=()=>f(l.result);l.readAsDataURL(b)}))");await fs.writeFile(out+'/lamina-periodico-'+n+'.jpg',Buffer.from(url.split(',')[1],'base64'));
    await p.ev("document.querySelector('#compartir [data-c=cerrar]').click()");assert.equal(await p.ev('qa.modal'),'diario');
    await p.press('enviar:portada');await panel('periodico');await p.click(3,3);assert.equal(await abierta(),false,'pinchar fuera');
    assert.deepEqual(p.errors,[]);assert.deepEqual(p.requests,[]);return n+' bien';
  }catch(e){process.exitCode=1;return n+' falla en '+paso+': '+e.message.slice(0,500)+' '+p.errors.join(' | ').slice(0,400);}finally{await Promise.race([p.close(),sleep(3000)]);}
}
await fs.mkdir(out,{recursive:true});for(const t of TAMANOS)console.log(await prueba(t));
