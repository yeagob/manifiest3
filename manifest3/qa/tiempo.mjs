import {launch,sleep} from './cdp.mjs';import path from 'node:path';import os from 'node:os';
const T={pc:[1440,850,false,1],vert:[390,844,true,2],hor:[844,390,true,2],mini:[320,568,true,2]},n=process.argv[2]||'pc',[w,h,m,d]=T[n],out=path.resolve(process.argv[3]||path.join(os.tmpdir(),'manifest3-tiempo'))+path.sep;
const p=await launch(w,h),r=[],ok=(t,v,x='')=>r.push((v?'BIEN ':'MAL  ')+t+' '+x),foto=q=>p.shot(out+n+'-'+q+'.jpg'),A=a=>p.ev(`qa.P.accion('${a}')`);
const huella=()=>p.ev("(s=>JSON.stringify([s.tick,s.time,s.voiceT,s.tension,s.people.map(p=>[p.x,p.y,p.energy,p.items]),s.npcs.map(p=>[p.x,p.y]),s.cops?.map(p=>[p.x,p.y]),s.blocks.map(b=>[b.x,b.v,b.st])]))(qa.s)");
const pulsa=async a=>{const q=JSON.parse(await p.ev(`(()=>{const e=document.querySelector('#hud [data-a="${a}"]'),r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return JSON.stringify([x,y,e.contains(document.elementFromPoint(x,y))&&r.height>=44&&r.width>=44])})()`));ok('se puede pulsar '+a,q[2]);await p.click(q[0],q[1]);await sleep(250);},ritmo=async()=>{const a=await p.ev('qa.s.tick');await sleep(1500);return (await p.ev('qa.s.tick')-a)/1.5;};
try{
  await p.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:d,mobile:m});await p.send('Emulation.setTouchEmulationEnabled',{enabled:m,...(m?{maxTouchPoints:5}:{})});await p.open(process.env.JUEGO||'prueba.html');await sleep(2500);
  await p.ev("qa.mision('leccion')");await sleep(500);if(await p.ev('!!qa.s.ev'))await A('ans:0');await sleep(2500);
  ok('empieza oculto',await p.ev("document.querySelector('#tiempo').hidden"));const v1=await ritmo();await pulsa('ritmo');ok('se abre',await p.ev("!document.querySelector('#tiempo').hidden"));await foto('abierto');
  await pulsa('veloz:2');const v2=await ritmo();await pulsa('veloz:3');const v3=await ritmo();ok('por dos y por tres',v2/v1>1.7&&v3/v1>2.4,[v1,v2,v3].map(q=>q.toFixed(0)).join(' · ')+' pasos por segundo');await pulsa('veloz:3');ok('otra vez vuelve al paso normal',await p.ev('qa.P.velocidad===1'));
  await p.ev('qa.s.voiceT=0');await A('grito:parad');await sleep(150);await pulsa('quieta');const a=await huella(),c=await p.ev('qa.escena.cam.x');await sleep(1500);ok('todo se congela',a===await huella());await foto('pausa');
  if(!m){await p.down('KeyA');await sleep(900);await p.up('KeyA');}else await A('saltar:cola');await sleep(900);ok('se recorre la mani',Math.abs(await p.ev('qa.escena.cam.x')-c)>4);
  const id=await p.ev("qa.s.people.find(p=>p.role==='mani'&&qa.mia(p)&&p.id!==qa.s.ctrl).id");await A('conmigo');await sleep(500);await A('tocar:'+id);await sleep(300);ok('se elige a alguien',await p.ev("!document.querySelector('#otra').hidden"));await foto('elegida');
  await A('ficha:'+id);await sleep(400);ok('se ve su inventario',await p.ev("qa.modal==='ficha'&&!!document.querySelector('#modal .inventario')"));await foto('ficha');await p.ev('qa.P.cerrar()');
  for(const k of ['grito:vamos','hacer:cantar','hablar','volver','dar:'+id+'|tiza','ir:'+id])await A(k);await sleep(800);ok('ninguna orden pasa',a===await huella()&&!await p.ev('qa.modal||qa.ojos.abierta'));
  await A('llevar:'+id);await sleep(400);ok('se cambia de persona',await p.ev('qa.s.ctrl')===id&&JSON.parse(await huella())[0]===JSON.parse(a)[0]);
  await pulsa('quieta');await sleep(700);ok('sigue',JSON.parse(await huella())[0]>JSON.parse(a)[0]&&!await p.ev('qa.P.quieta'));
  await pulsa('ritmo');ok('se oculta',await p.ev("document.querySelector('#tiempo').hidden"));if(!m){await p.tap('KeyP');await sleep(200);ok('P para',await p.ev('qa.P.quieta'));await p.tap('KeyP');await p.tap('Escape');await sleep(200);ok('Esc abre el menú',await p.ev("qa.modal==='pausa'"));}
  ok('nada desborda',await p.ev('document.documentElement.scrollWidth<=innerWidth'));
}catch(e){r.push('ERROR '+e.message);}finally{console.log(n+'\n'+r.join('\n'));if(r.some(q=>!q.startsWith('BIEN')))process.exitCode=1;console.log(p.errors.slice(0,3));await Promise.race([p.close(),sleep(2000)]);}
