import path from 'node:path';
import fs from 'node:fs/promises';
import {launch,root,sleep} from '../qa/cdp.mjs';
import {IDIOMA} from './guion.mjs';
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
  canta(q='¡LA IMPRENTA NO SE CIERRA!',animo=95){const t=/en/.test(localStorage.getItem('manifest3:idioma'))?{'¡LA IMPRENTA NO SE CIERRA!':'THE PRESS STAYS OPEN!','¡EL BARRIO NO SE VENDE!':'THESE STREETS ARE OURS!','¡NI UN DESPIDO MÁS!':'NOT ONE MORE JOB CUT!','¡SE NOS OYE!':'THEY HEAR US!'}[q]:q;for(const b of qa.s.blocks)if(b.on){b.chant=t;b.ct=99;b.heard=1;}for(const p of qa.s.people)if(p.role==='mani'){p.activism=Math.max(p.activism,animo);}},
  alza(){for(const p of qa.s.people)if(p.items?.some(i=>i==='pancarta'||i==='bandera'))p.raised=true;},
  anda(v=1){qa.s.pace=v;for(const b of qa.s.blocks)if(b.on)b.st='anda';},
  para(){qa.s.pace=0;for(const b of qa.s.blocks)if(b.on)b.st='para';},
  de(id){return qa.s.people.find(p=>p.id===id);},
  cabeza(){return qa.s.blocks[0].x;},
  pon(id,x,y,dir=1){const p=dir_.de(id);p.x=p.ox=x;p.y=p.oy=y;p.dir=dir;p.stay=true;p.ord='sola';return p;},
  despeja(){const l=qa.s.people.filter(p=>p.role==='calle'&&p.y>.6);for(const p of l){p.y=p.oy=.35;}qa.s.npcs=qa.s.npcs.filter(n=>n.y<=.6);},
  sala(lugar,gente,mas={}){
    TOMA.escenas=[{dia:'',numero:'',hora:'',texto:'',lugar,gente,...mas}];window.__as({id:'gatos',alSalir(){}});const e=document.createElement('style');e.textContent='#asamblea .as-panel{transform:translateY(9000px)!important}#asamblea .as-dia,#asamblea .as-saltar{visibility:hidden}#asamblea canvas{width:3840px!important;height:2160px!important;inset:auto!important;left:0!important;top:0!important;transform-origin:0 0}';document.head.append(e);
    const xs=gente.map(p=>p.x),v=3840/2.7;TOMA.x0=Math.max(0,Math.min(1600-v,(Math.min(...xs)+Math.max(...xs))/2-v/2));for(let i=0;i<20;i++)avanza(1/20);
  },
  acerca(x,y,e){
    e=Math.max(1.351,e);const w=960/e,h=540/e,v=3840/2.7;x=Math.max(TOMA.x0+w,Math.min(TOMA.x0+v-w,x));y=Math.max(h,Math.min(800-h,y));
    document.querySelector('#asamblea canvas').style.transform='translate('+(960-(x-TOMA.x0)*e)+'px,'+(540-y*e)+'px) scale('+e/2.7+')';
  },
  calla(){qa.s.speech=[];qa.s.log=[];}
};
window.dir_=window.dir;window.suave=u=>u*u*(3-2*u);window.mez=(a,b,u)=>a+(b-a)*u;
{const e=document.createElement('style');e.textContent='body.toma>*:not(#stage):not(#grain){visibility:hidden!important}body.toma #stage{visibility:visible!important}#stage{transform-origin:50% 50%}';document.head.append(e);}`;
export async function rodaje({ancho=1920,alto=1080,toma={dpr:2}}={}){
  const b=await launch(ancho,alto,['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11','--hide-scrollbars']);
  await b.send('Page.addScriptToEvaluateOnNewDocument',{source:`try{localStorage.setItem('manifest3:idioma','"${IDIOMA}"');}catch{}`});
  await b.send('Page.addScriptToEvaluateOnNewDocument',{source:RELOJ.replace('{dpr:2}',JSON.stringify(toma))});
  await b.open('prueba-trailer.html');for(let i=0;i<40&&!await b.ev('!!window.qa');i++)await sleep(250);if(b.errors.length)console.log(b.errors[0]);await b.ev(MANO);
  for(let i=0;i<40;i++)await b.ev('avanza(1/30)');
  const foto=async(f,q=92)=>{await b.ev('pinta()');const r=await b.send('Page.captureScreenshot',{format:'jpeg',quality:q,optimizeForSpeed:true});await fs.writeFile(f,Buffer.from(r.data,'base64'));};
  const mision=async id=>{await b.ev(`qa.mision('${id}');dir.corre(.2);qa.s.ev&&qa.P.accion('ans:0');dir.corre(.2)`);};
  return {...b,foto,mision,ancho,alto};
}
