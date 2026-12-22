import {launch,sleep,root} from './cdp.mjs';
const p=await launch(1440,850),out=root+'/docs/capturas/editor';
try{
  await p.open();await sleep(1200);
  const pulsa=q=>p.ev(`(()=>{const b=document.querySelector(${JSON.stringify(q)});if(!b)return false;b.click();return true})()`),exige=async(t,v)=>{const ok=await v;console.log((ok?'✓ ':'✗ ')+t);if(!ok)process.exitCode=1;};
  await exige('hay botón en la portada',pulsa('[data-a=editor]'));await sleep(300);await exige('se abre desde la portada',p.ev("!!document.querySelector('#editor')&&qa.modo==='editor'"));
  await pulsa('[data-e="nueva:varios"]');await pulsa('[data-e="atras"]');await p.shot(out+'/biblioteca.jpg');await pulsa('[data-e^="editar:"]');
  await pulsa('[data-e="probar"]');await sleep(200);await pulsa('[data-e$=":grupo-2"][data-e^="probarSi"]');await sleep(1200);
  await exige('empieza con la batucada',p.ev("qa.modo==='juego'&&qa.s.ctrl==='bruno'"));
  await p.ev("(()=>{let n=0;while(qa.s.ev&&n++<4)qa.hacer('responder',0);document.querySelector('#modal [data-a]')?.click();})()");await sleep(2500);
  await exige('el tiempo corre',p.ev('qa.s.time>1'));await p.shot(out+'/jugando.jpg');
  await p.ev("qa.s.ended={kind:'mision',score:10,standing:300,lost:0,reach:20}");await sleep(700);for(let i=0;i<3&&!await p.ev("!!document.querySelector('[data-a=paso]')");i++){await p.ev("document.querySelector('[data-a^=portada]')?.click()");await sleep(400);}
  await exige('al acabar ofrece seguir',pulsa('[data-a=paso]'));await sleep(300);await exige('vuelve al editor con la misma mani',p.ev("document.querySelector('#editor h1')?.textContent==='Tres grupos, una mani'"));
  await pulsa('[data-e="tab:ruta"]');await pulsa('[data-e="conMapa"]');await sleep(300);
  for(const [x,y] of [[.2,.3],[.75,.7]]){const r=await p.ev("(()=>{const l=document.querySelector('#ed-mapa .lienzo');l.scrollIntoView({block:'center'});const r=l.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()");await p.click(r[0]+r[2]*x,r[1]+r[3]*y);await sleep(150);}
  await pulsa('[data-e="probar"]');await sleep(200);await pulsa('[data-e$=":grupo-2"][data-e^="probarSi"]');await sleep(1200);await p.ev("(()=>{let n=0;while(qa.s.ev&&n++<4)qa.hacer('responder',0);document.querySelector('#modal [data-a]')?.click();})()");await sleep(2500);
  await exige('se juega sobre la ruta real',p.ev("qa.s.time>1&&qa.s.ctrl==='bruno'&&/\"mapa\":/.test(localStorage['manifest3:manis'])"));await p.shot(out+'/jugando-ruta-real.jpg');
  if(p.errors.length){console.log(p.errors.slice(0,3));process.exitCode=1;}
}finally{await p.close();}
