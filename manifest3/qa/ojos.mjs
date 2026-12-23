import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import {launch,sleep} from './cdp.mjs';
const out=path.resolve(process.argv[2]||path.join(os.tmpdir(),'manifest3-ojos')),solo=process.argv[3];
const TAMANOS=[['escritorio',1280,760,false],['vertical',390,844,true],['horizontal',844,390,true],['mini',320,568,true]].filter(t=>!solo||t[0]===solo);
async function prueba([n,w,h,m]){
  const p=await launch(w,h);let paso='abrir';const va=async(t,f)=>{paso=t;return f();},foto=q=>p.shot(path.join(out,q+'-'+n+'.jpg'));
  const centro=q=>p.ev(`(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})(document.querySelector('${q}'))`);
  const entra=async()=>{await p.tap('KeyE');await p.until("document.body.classList.contains('oj-mirando')",10000);await sleep(900);};
  try{
    await p.size(w,h,m);await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.escena.cargando===1',40000);
    await va('primera mani',async()=>{await p.ev("qa.mision('gatos')");await sleep(600);await p.ev("qa.s.ev=null;qa.P.cerrar();(()=>{const s=qa.s,a=qa.lead(s),m=s.people.find(p=>p.id==='monica');a.x=m.x-1.6;a.y=m.y;s.stage=1})()");await sleep(1500);await foto('antes');await entra();await foto('gatos');});
    await va('tiempo parado',async()=>{const t=await p.ev('qa.s.tick');await sleep(400);assert.equal(await p.ev('qa.s.tick'),t);});
    await va('la guía preselecciona',async()=>assert.equal(await p.ev('qa.ojos.elige'),'monica'));
    await va('escape',async()=>{await p.tap('Escape');await p.until('!(qa.ojos.abierta||qa.v.giro||qa.modal!==""||qa.v.asoma>0)',5000);});
    await va('hablar',async()=>{await p.ev("qa.P.accion('hablar')");await sleep(1100);await p.press('ojos:habla:monica');await sleep(900);assert.equal(await p.ev('qa.s.charla?.id'),'monica');assert.equal(await p.ev('qa.ojos.hablando&&!!qa.v.giro'),true);const t=await p.ev('qa.s.tick');await sleep(600);assert.ok(await p.ev('qa.s.tick')>t+8,'el tiempo no corre');await foto('hablando');});
    await va('hablar y volver a la calle',async()=>{await p.press('ojos:sal');await sleep(600);assert.equal(await p.ev("!qa.v.giro&&qa.s.charla?.id==='monica'"),true);await foto('calle');await entra();assert.equal(await p.ev('qa.ojos.hablando'),true);await p.ev("qa.hacer('dejar')");await sleep(700);assert.equal(await p.ev('!qa.s.charla&&!qa.ojos.abierta&&!qa.v.giro'),true);});
    await va('alejarse corta',async()=>{await p.ev("qa.P.accion('hablar')");await sleep(1100);await p.press('ojos:habla:monica');await sleep(500);await p.ev('qa.ojos.gira(Math.PI)');await p.drag(w*.5,h*.6,w*.5+30,h*.6);await p.ev('qa.ojos.gira(Math.PI)');await p.down('KeyW');await p.until('!qa.s.charla',9000);await p.up('KeyW');await sleep(600);assert.equal(await p.ev('qa.ojos.abierta'),false);});
    await va('dni en la segunda mani',async()=>{await p.ev("qa.P.cerrar();qa.mision('vispera')");await sleep(600);await p.ev('qa.s.ev=null;qa.P.cerrar()');await entra();const id=await p.ev('qa.ojos.lista.find(q=>q.dni).id');await p.ev(`qa.ojos.mira('${id}')`);await sleep(300);await p.press('ficha:'+id);await sleep(300);assert.equal(await p.ev('qa.modal'),'ficha');await p.tap('Escape');await sleep(200);await p.tap('Escape');await sleep(600);});
    await va('gente',async()=>{await p.ev("qa.P.cerrar();qa.mision('compas')");await sleep(600);await p.ev("qa.s.ev=null;qa.P.cerrar();qa.hacer('grito','vamos')");await sleep(3500);await p.ev('qa.s.ev=null;qa.P.cerrar()');});
    await va('andando',async()=>{await p.down('KeyA');await sleep(500);await entra();const a=await p.ev('qa.v.giro.ang'),x=await p.ev('qa.lead(qa.s).x');await p.down('KeyA');await sleep(300);assert.equal(await p.ev('qa.lead(qa.s).x'),x);await foto('gente');await p.tap('Escape');await sleep(700);await p.up('KeyA');});
    await va('girar',async()=>{await entra();const a=await p.ev('qa.v.giro.ang');await p.drag(w*.7,h*.3,w*.4,h*.3);await sleep(150);assert.ok(Math.abs(await p.ev('qa.v.giro.ang')-a)>.1);for(let i=0;i<4;i++){await p.ev('qa.ojos.gira('+(i*Math.PI/2-Math.PI/2)+')');await sleep(400);await foto('giro'+i);}});
    await va('tocar a alguien',async()=>{
      const q=await p.ev(`(()=>{const l=qa.escena.mirados();for(const m of l){const Y=m.Y-m.k*1.6;if(m.id===qa.ojos.elige||!qa.ojos.lista.some(q=>q.id===m.id)||m.X<5||m.X>innerWidth-5||Y<5)continue;if(document.elementFromPoint(m.X,Y)?.id==='ojos')return [m.X,Y,m.id]}return null})()`);
      if(q){await p.click(q[0],q[1]);await sleep(200);assert.ok(await p.ev('qa.ojos.elige'));await foto('elegida');}
    });
    await va('caras',async()=>{const id=await p.ev('qa.ojos.lista.at(-1).id');await p.ev(`document.querySelector('[data-a="ojos:mira:${id}"]').click()`);await sleep(900);assert.equal(await p.ev('qa.ojos.elige'),id);const d=await p.ev("(q=>Math.abs(Math.atan2(Math.sin(q.ang-qa.v.giro.ang),Math.cos(q.ang-qa.v.giro.ang))))(qa.ojos.lista.find(q=>q.id===qa.ojos.elige))");assert.ok(d<.1,'no gira hacia la cara '+d);await foto('otra');});
    await va('medidas',async()=>{const r=JSON.parse(await p.ev("JSON.stringify([...document.querySelectorAll('#ojos button')].map(b=>{const r=b.getBoundingClientRect();return [b.dataset.a,r.width,r.height,r.left,r.right,r.top,r.bottom]}).filter(q=>q[1]<43||q[2]<43||!/mira/.test(q[0])&&(q[3]<0||q[4]>innerWidth||q[5]<0||q[6]>innerHeight)))"));assert.deepEqual(r,[]);});
    await va('dni y volver',async()=>{const id=await p.ev('qa.ojos.lista.find(q=>q.dni)?.id');if(!id)return;await p.ev(`qa.ojos.mira('${id}')`);await sleep(500);await foto('grupo');await p.press('ficha:'+id);await sleep(300);assert.equal(await p.ev('qa.modal'),'ficha');await p.tap('Escape');await sleep(200);assert.equal(await p.ev('!qa.modal&&qa.ojos.abierta'),true);});
    await va('pinchar fuera',async()=>{await p.ev('qa.ojos.gira(0)');await sleep(300);await p.click(w-20,20);await sleep(600);assert.equal(await p.ev('qa.ojos.abierta'),false);await entra();});
    await va('dar algo',async()=>{
      await p.ev("(()=>{const s=qa.s,a=qa.lead(s);a.items=a.items.filter(k=>k!=='panfleto');a.items.push('panfleto');a.cant.panfleto=3;s.people.forEach(p=>{if(p!==a&&Math.abs(p.x-a.x)<7)p.items=p.items.filter(k=>k!=='panfleto').slice(0,2);})})()");await sleep(300);
      const obj='.oj-lleva [data-a$="|panfleto"]',id=await p.ev("(()=>{const s=qa.s,a=qa.lead(s);return qa.ojos.lista.find(q=>q.mio&&q.d<3.5).id})()"),cara='.oj-caras [data-a="ojos:mira:'+id+'"]',tiene=i=>p.ev("qa.s.people.find(p=>p.id==='"+i+"').items.includes('panfleto')"),yo=await p.ev('qa.s.ctrl');
      const lleva=async(a,b,f)=>{await p.mouse('mousePressed',...a);for(let i=1;i<=6;i++){await p.mouse('mouseMoved',a[0]+(b[0]-a[0])*i/6,a[1]+(b[1]-a[1])*i/6);await sleep(40);}await sleep(250);if(f)await foto(f);await p.mouse('mouseReleased',...b);await sleep(350);};
      await p.ev("document.querySelector('"+cara+"').scrollIntoView({inline:'center'})");await lleva(await centro(obj),await centro(cara));assert.equal(await p.ev('qa.modal'),'dar','no pide confirmación');assert.equal(await tiene(id),false);await foto('confirmar');
      await p.press('close');await sleep(200);assert.equal(await p.ev('qa.ojos.abierta&&!qa.modal'),true);assert.equal(await tiene(yo),true);
      await p.ev("qa.ojos.mira('"+id+"')");await sleep(900);const m=await p.ev("(q=>[q.X,q.Y-q.k*1.6])(qa.escena.mirados().find(q=>q.id==='"+id+"'))");await lleva(await centro(obj),m,'dando');assert.equal(await p.ev('qa.modal'),'dar','no se puede soltar sobre la persona');
      await p.press('dar:panfleto|'+id);await sleep(300);assert.deepEqual([await tiene(id),await tiene(yo),await p.ev('qa.ojos.abierta')],[true,false,true]);await foto('dado');
      await lleva([w/2,h*.4],[w/2+4,h*.4]);if(!await p.ev('qa.ojos.abierta'))await entra();
    });
    await va('cambiar sin salir',async()=>{const yo=await p.ev('qa.s.ctrl'),id=await p.ev('qa.ojos.lista.find(q=>q.llevar).id');await p.ev("qa.ojos.mira('"+id+"')");await sleep(700);const t=await p.ev('qa.s.tick');await p.press('llevar:'+id);for(let i=0;i<5;i++){await sleep(130);await foto('vuelo'+i);}await p.until('!qa.ojos.volando',5000);await sleep(400);assert.deepEqual([await p.ev('qa.s.ctrl'),await p.ev('qa.ojos.abierta'),await p.ev('qa.v.giro.id'),await p.ev('qa.ojos.elige'),await p.ev('qa.s.tick')],[id,true,id,yo,t]);await foto('cambiada');await p.tap('Escape');await sleep(600);assert.equal(await p.ev('qa.ojos.abierta||!!qa.v.giro'),false);});
    assert.deepEqual(p.errors,[]);return n+' BIEN';
  }catch(e){process.exitCode=1;await foto('fallo').catch(()=>{});return n+' MAL en '+paso+': '+e.message.slice(0,500)+' '+p.errors.join(' | ').slice(0,500);}finally{await Promise.race([p.close(),sleep(3000)]);}
}
for(const t of TAMANOS)console.log(await prueba(t));
