import path from 'node:path';
import fs from 'node:fs/promises';
import {launch,root,sleep} from '../qa/cdp.mjs';
const RELOJ=`(()=>{let t=1000,cola=[],n=0;const viejo=requestAnimationFrame.bind(window);performance.now=()=>t;Date.now=()=>1766000000000+t;window.requestAnimationFrame=f=>{cola.push(f);return ++n;};window.cancelAnimationFrame=()=>{};window.TOMA={dpr:2};
window.avanza=dt=>{t+=dt*1000;const l=cola;cola=[];for(const f of l)f(t);for(const a of document.getAnimations()){try{a.pause();a.currentTime=(a.currentTime||0)+dt*1000;}catch{}}};window.pinta=()=>new Promise(r=>viejo(()=>viejo(r)));})();`;
const MANO=`window.dir={
  solo(){document.body.classList.add('toma');},
  ui(si){document.body.classList.toggle('toma',!si);},
  mira(x,z,baja=0){TOMA.x=x;TOMA.z=z;TOMA.baja=baja;qa.v.mira=x;},
  vuela(id,x,y,ang,campo=1.2,alto=0,sube=0,mas={}){TOMA.x=x;TOMA.z=1;qa.v.giro={id,x,y,ang,campo,alto,sube,...mas};},
  tierra(){qa.v.giro=null;},
  suelta(){delete TOMA.x;},
  css(t){document.querySelector('#stage').style.transform=t;},
  corre(seg,fps=30){const n=seg*fps;for(let i=0;i<n;i++){TOMA.ciego=i<n-6;avanza(1/fps);}TOMA.ciego=false;},
  aparta(ids){for(const p of qa.s.people)if(!ids.includes(p.id)){p.x=p.ox=150;p.stay=true;p.ord='sola';}},
  canta(t='¡LA IMPRENTA NO SE CIERRA!',animo=95){for(const b of qa.s.blocks)if(b.on){b.chant=t;b.ct=99;b.heard=1;}for(const p of qa.s.people)if(p.role==='mani'){p.activism=Math.max(p.activism,animo);}},
  anda(v=1){qa.s.pace=v;for(const b of qa.s.blocks)if(b.on)b.st='anda';},
  para(){qa.s.pace=0;for(const b of qa.s.blocks)if(b.on)b.st='para';},
  de(id){return qa.s.people.find(p=>p.id===id);},
  cabeza(){return qa.s.blocks[0].x;},
  pon(id,x,y,dir=1){const p=dir_.de(id);p.x=p.ox=x;p.y=p.oy=y;p.dir=dir;p.stay=true;p.ord='sola';return p;},
  despeja(){const l=qa.s.people.filter(p=>p.role==='calle'&&p.y>.6);for(const p of l){p.y=p.oy=.35;}qa.s.npcs=qa.s.npcs.filter(n=>n.y<=.6);},
  calla(){qa.s.speech=[];qa.s.log=[];}
};
window.dir_=window.dir;window.suave=u=>u*u*(3-2*u);window.mez=(a,b,u)=>a+(b-a)*u;
{const e=document.createElement('style');e.textContent='body.toma>*:not(#stage):not(#grain){visibility:hidden!important}body.toma #stage{visibility:visible!important}#stage{transform-origin:50% 50%}';document.head.append(e);}`;
export async function rodaje({ancho=1920,alto=1080,toma={dpr:2}}={}){
  const b=await launch(ancho,alto,['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11','--hide-scrollbars']);
  await b.send('Page.addScriptToEvaluateOnNewDocument',{source:RELOJ.replace('{dpr:2}',JSON.stringify(toma))});
  await b.open('prueba-trailer.html');for(let i=0;i<40&&!await b.ev('!!window.qa');i++)await sleep(250);if(b.errors.length)console.log(b.errors[0]);await b.ev(MANO);
  for(let i=0;i<40;i++)await b.ev('avanza(1/30)');
  const foto=async(f,q=92)=>{await b.ev('pinta()');const r=await b.send('Page.captureScreenshot',{format:'jpeg',quality:q,optimizeForSpeed:true});await fs.writeFile(f,Buffer.from(r.data,'base64'));};
  const mision=async id=>{await b.ev(`qa.mision('${id}');dir.corre(.2);qa.s.ev&&qa.P.accion('ans:0');dir.corre(.2)`);};
  return {...b,foto,mision,ancho,alto};
}
