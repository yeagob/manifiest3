import {launch,sleep} from './cdp.mjs';
import assert from 'node:assert/strict';
const [out,solo='pc',juego='Jugar.html',nivel='gatos']=process.argv.slice(2),T={pc:[1280,760,false,1],vert:[390,844,true,2],hor:[844,390,true,2]},[w,h,m,d]=T[solo];
const p=await launch(w,h),foto=n=>p.shot(out+'/dron-'+solo+'-'+nivel+'-'+n+'.jpg');let paso='abrir';
const lista=()=>p.until('qa.escena.cargando===1',30000),botones=q=>p.ev(`[...document.querySelectorAll('${q} button')].filter(b=>b.offsetParent&&!b.closest('.dr-filtros')).map(b=>[b.getBoundingClientRect(),b]).filter(([r])=>r.width<43||r.height<43||r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1).map(([,b])=>b.outerHTML.slice(0,60))`);
try{
  await p.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:d,mobile:m});await p.send('Emulation.setTouchEmulationEnabled',{enabled:m});
  await p.open(juego);await p.until('window.qa&&qa.escena.cargando===1',60000);
  paso='partida';await p.ev(`qa.mision('${nivel}')`);await sleep(400);await p.ev("qa.s.ev&&qa.hacer('responder',0);qa.P.cerrar()");await lista();await p.ev("qa.P.accion('grito:vamos')");await p.ev("qa.P.accion('veloz:3')");await p.until('qa.s.tick>420',30000);
  paso='volar';await p.ev("qa.P.accion('pausa')");await sleep(200);await p.press('dron');await sleep(400);assert.ok(await p.ev('qa.dron.abierto'));await lista();await sleep(500);await foto('volar');
  const t=await p.ev('qa.s.tick');await sleep(400);assert.equal(await p.ev('qa.s.tick'),t,'el tiempo no se para');assert.deepEqual(await botones('#dron'),[]);
  const x=await p.ev('qa.dron.c.x');await p.down('KeyW');await sleep(500);await p.up('KeyW');assert.ok(await p.ev('qa.dron.c.x')<x-.5,'no avanza');
  const a=await p.ev('qa.dron.c.ang');await p.drag(w*.6,h*.4,w*.45,h*.4);assert.ok(Math.abs(await p.ev('qa.dron.c.ang')-a)>.03,'no gira');
  if(m){const r=await p.ev("(r=>[r.x+r.width/2,r.y+8,r.y+r.height/2])(document.querySelector('.dr-mando').getBoundingClientRect())"),y=await p.ev('qa.dron.c.x');await p.mouse('mousePressed',r[0],r[2]);await p.mouse('mouseMoved',r[0],r[1]);await sleep(400);await p.mouse('mouseReleased',r[0],r[1]);assert.ok(Math.abs(await p.ev('qa.dron.c.x')-y)>.2,'el círculo no mueve');}
  const {x:X,y:Y}=await p.ev("(r=>({x:r.x+r.width/2,y:r.y+r.height/2}))(document.querySelector('[data-dr=sube]').getBoundingClientRect())"),z=await p.ev('qa.dron.c.sube');await p.mouse('mousePressed',X,Y);await sleep(300);await p.mouse('mouseReleased',X,Y);const u=await p.ev('qa.dron.c.sube');assert.ok(u>z,'no sube');await sleep(200);assert.equal(await p.ev('qa.dron.c.sube'),u,'no deja de subir');
  await p.ev("Object.assign(qa.dron.c,{x:qa.s.blocks[0].x+7.4,y:5.4,sube:3,ang:Math.PI+.36,alto:-.42,zoom:1})");
  paso='fotos';for(const f of ['papel','diario','archivo','cartel','roja','noche']){await p.ev(`qa.dron.elige('${f}')`);await sleep(250);if(f!=='papel')await foto('filtro-'+f);await p.ev('qa.dron.dispara()');}
  const l=await p.ev("new Promise(r=>{const q=indexedDB.open('manifest3-album');q.onsuccess=()=>{const g=q.result.transaction('piezas').objectStore('piezas').getAll();g.onsuccess=()=>r(g.result.map(k=>[k.clase,k.foto.size,k.titulo,k.pie]));};})");assert.equal(l.length,6);assert.ok(l.every(q=>q[0]==='dron'&&q[1]>20000));console.log(l[0]);
  paso='biblioteca';await p.tap('Escape');await sleep(200);assert.equal(await p.ev("qa.dron.abierto||!!qa.v.giro||!!document.querySelector('#stage').style.filter"),false);await p.ev("qa.menu('archive:dron')");await sleep(500);await foto('biblioteca');assert.deepEqual(await botones('#modal .al-tabs'),[]);assert.equal(await p.ev('document.documentElement.scrollWidth<=innerWidth'),true);
  await p.ev("document.querySelector('.al-hoja button').click()");await sleep(500);await foto('biblioteca-foto');await p.ev("document.querySelector('[data-a^=\"album:duda\"]').click()");await sleep(200);await p.ev("document.querySelector('[data-a^=\"album:borra\"]').click()");await sleep(500);assert.equal(await p.ev("document.querySelectorAll('.al-hoja button').length"),5);
  paso='final';await p.ev("qa.P.cerrar()");await p.until("(()=>{if(qa.s.ev)qa.P.accion('ans:0');return qa.s.tick>"+(t+650)+'})()',50000);const n=await p.ev('qa.cinta.planos.length');assert.ok(n>=4);
  await p.ev("qa.s.ended={kind:'mision',score:900,standing:12,lost:0,reach:40}");await p.until("['gatos','diario','redaccion'].includes(qa.modal)",5000);if(await p.ev("qa.modal==='redaccion'")){await p.press(await p.ev("document.querySelector('#modal [data-a^=portada]').dataset.a"));}await sleep(400);await foto('final');
  paso='video';await p.press('video');await sleep(300);assert.equal(await p.ev('qa.modo'),'video');await lista();await sleep(900);assert.deepEqual(await botones('#video'),[]);await foto('video-0');
  for(let i=1;i<n;i++){await p.ev(`qa.video.salta(${i})`);await lista();await sleep(i===n-1?2500:900);await foto('video-'+i);}
  console.log(await p.ev('JSON.stringify([qa.video.plan.map(q=>q.toma),qa.escena.medidas()])'));
  await p.until('qa.video.acabado',90000);await foto('video-fin');await p.tap('Escape');await sleep(300);assert.ok(await p.ev("qa.modo==='juego'&&!!document.querySelector('#modal [data-a=video]')"));
  if(nivel!=='gatos'){await p.ev("qa.menu('archive:portada')");await sleep(500);await foto('biblioteca-portadas');await p.ev("document.querySelector('.al-hoja button').click()");await sleep(500);await foto('biblioteca-portada');}
  assert.deepEqual(p.errors,[]);console.log(solo,nivel,'bien');
}catch(e){process.exitCode=1;console.log(solo,nivel,'falla en',paso,e.message.slice(0,500),p.errors.join(' | ').slice(0,500));await foto('error').catch(()=>{});}finally{await Promise.race([p.close(),sleep(2500)]);}
