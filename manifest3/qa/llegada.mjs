import {launch,sleep} from './cdp.mjs';import path from 'node:path';import os from 'node:os';
const T={pc:[1440,850,false,1],vert:[390,844,true,2],hor:[844,390,true,2],mini:[320,568,true,2]},n=process.argv[2]||'pc',[w,h,m,d]=T[n],out=path.resolve(process.argv[3]||path.join(os.tmpdir(),'manifest3-llegada'))+path.sep;
const p=await launch(w,h),r=[],ok=(t,v,x='')=>r.push((v?'BIEN ':'MAL  ')+t+' '+x),foto=q=>p.shot(out+n+'-'+q+'.jpg'),A=a=>p.ev(`qa.P.accion('${a}')`),falta=()=>p.ev("document.querySelector('#cuantas .queda-ruta')?.innerText||''"),cabeza="qa.s.blocks.find(b=>b.id==='cabeza')";
const lleva=async x=>{await p.ev(`(()=>{const b=${cabeza},d=${x}-b.x;b.x+=d;for(const q of qa.s.people){q.x+=d;if(q.id===qa.s.ctrl)q.x=b.x-1;q.ox=q.x;}})()`);await sleep(700);},boton=k=>p.ev(`(()=>{const b=document.querySelector('#acciones [data-a="grito:${k}"]');if(!b)return false;const r=b.getBoundingClientRect();return r.height>=44&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;})()`);
try{
  await p.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:d,mobile:m});await p.send('Emulation.setTouchEmulationEnabled',{enabled:m,...(m?{maxTouchPoints:5}:{})});await p.open(process.env.JUEGO||'prueba.html');await sleep(2500);
  await p.ev("qa.mision('gatos')");await sleep(500);if(await p.ev('!!qa.s.ev'))await A('ans:0');
  await p.ev(`(()=>{const s=qa.s;Object.assign(s.flags,{swap:true,go:true});s.deeds.hablar=1;s.stage=4;s.pace=1;${cabeza}.st='anda';})()`);await lleva(17);await sleep(2500);
  ok('dice cuánto falta',/^Faltan \d+ m$/.test(await falta()),await falta());ok('el mapa marca el final',await p.ev("!!document.querySelector('#rutas .llegada')"));await foto('camino');
  await A('mapa');await sleep(500);ok('el mapa grande lo dice',/Faltan/.test(await p.ev("document.querySelector('#claves').innerText")));ok('el mapa no desborda',await p.ev("document.querySelector('#mapa').scrollWidth<=document.querySelector('#mapa').clientWidth+1"));await foto('mapa');await A('mapa');
  const parar=await p.ev("document.querySelector('#rutas svg')&&qa.parar");
  if(parar){
    await lleva(parar.x-12);await sleep(1500);ok('cerca, sin usarlo, avisa Pedir',!await boton('parad')&&await p.ev("document.querySelector('#acciones .voz').classList.contains('alto')"),await falta());await foto('cerca');
    await A('grito:parad');await sleep(2600);ok('lo usado se queda abajo',await boton('parad')&&!await boton('vamos'),await falta());await foto('antes');
    await A('grito:vamos');await sleep(2600);await lleva(parar.x+3);ok('dentro avisa',/Parad ya/.test(await falta())&&await boton('parad'),await falta());await foto('dentro');
    await A('grito:parad');await sleep(1600);ok('parada en su sitio',/Habéis llegado/.test(await falta()),await falta());await foto('parada');
  }
  ok('nada desborda',await p.ev('document.documentElement.scrollWidth<=innerWidth'));
}catch(e){r.push('ERROR '+e.message);}finally{console.log(n+'\n'+r.join('\n'));if(r.some(q=>!q.startsWith('BIEN')))process.exitCode=1;console.log(p.errors.slice(0,3));await Promise.race([p.close(),sleep(2000)]);}
