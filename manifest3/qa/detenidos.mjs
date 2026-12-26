import {launch,sleep} from './cdp.mjs';
const n=process.argv[2]||'pc',out=process.argv[3]||'qa/detenidos',[w,h,m]={pc:[1280,760,false],vert:[390,844,true],hor:[844,390,true]}[n];
const p=await launch(w,h);let mal=0;const ok=(t,v,x='')=>{console.log((v?'BIEN ':'MAL  ')+n+' '+t+' '+x);if(!v)mal++;};
const contesta=async()=>{await p.ev("(()=>{while(qa.s?.mando?.campana.llamada)qa.ordenar(qa.s,'contestar',0);})()");await sleep(300);};
const foto=async(k,vivo=false)=>{await contesta();await p.until('qa.escena.cargando>=1',20000);if(vivo){await p.ev("qa.turno.quieta&&qa.turno.menu('pausa')");await sleep(1500);}await p.shot(out+'/'+n+'-'+k+'.jpg');if(vivo)await p.ev("qa.turno.quieta||qa.turno.menu('pausa')");};
const pulsa=a=>p.ev('(()=>{const b=document.querySelector(\'[data-a="'+a+'"]\');if(!b||b.disabled)return false;b.click();return true;})()');
const corre=async(q,t=90)=>{for(let k=0;k<t;k++){if(await p.ev('(()=>{let i=0;while(i++<90&&!('+q+')&&!qa.s.ended)qa.pasa();return !!('+q+')||!!qa.s.ended;})()'))return;await sleep(60);}};
const toca=(x,y)=>p.ev("(()=>{const c=document.getElementById('stage');for(const t of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(t,{pointerId:1,button:0,clientX:"+x+",clientY:"+y+",bubbles:true}));return true;})()");
const dentro=q=>p.ev("[...document.querySelectorAll('"+q+"')].filter(b=>b.offsetParent).every(b=>{const r=b.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1;})");
const tope=q=>p.ev("(()=>{const l=[...document.querySelectorAll('"+q+"')].filter(b=>b.offsetParent&&!b.disabled);return l.length&&l.every(b=>{const r=b.getBoundingClientRect();return r.height>=43.5&&r.width>=43.5;});})()");
const D='qa.s.mando.detenidos',fase=k=>D+".presos.filter(q=>q.fase==='"+k+"').length";
try{
  await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await p.open(process.env.JUEGO||'prueba.html',(process.env.LENGUA?'?lang='+process.env.LENGUA:'')+'#qa');await p.until('window.qa&&qa.modo==="menu"',30000);
  await pulsa('misiones');await sleep(300);await p.ev("qa.mision('turno')");await sleep(700);await p.ev("document.querySelector('[data-b=saltar]')?.click()");await sleep(500);await pulsa('turno:empieza');await sleep(1500);
  await corre('qa.s.time>5');await pulsa('turno:pausa');
  ok('se abre el panel de detenidos',await pulsa('turno:panel:detenidos'));await sleep(300);ok('el panel cabe',await dentro('#tu-panel')&&await p.ev("(()=>{const e=document.querySelector('#tu-panel');return e.scrollHeight<=e.clientHeight+2;})()"));ok('botones a medida del dedo',await tope('#tu-panel button'));await foto('1-panel');
  ok('se pide elegir lugar',await pulsa('turno:lugar'));await p.ev('qa.v.mira=qa.s.blocks.at(-1).x-qa.s.blocks.at(-1).len-14');await sleep(1800);await foto('2-elegir');
  await p.ev('qa.v.mira=qa.s.blocks[0].x-4');await sleep(1500);await toca(w/2,h*.55);await sleep(250);ok('no deja ponerlo encima de la mani',await p.ev('!'+D+'.lugar&&!!document.querySelector("#tu-radio .mal")'));
  await p.ev('qa.v.mira=Math.min(...qa.s.blocks.filter(b=>b.on).map(b=>b.x-b.len))-16');await sleep(1800);const y=await p.ev('qa.escena.pantalla(0,1.2)[1]');await toca(w*.4,y);await sleep(300);ok('se pone tocando la calle',await p.ev('!!'+D+'.lugar'),await p.ev('JSON.stringify('+D+'.lugar)'));
  await pulsa('turno:panel:detenidos');await p.ev("(()=>{const x=Math.min(...qa.s.blocks.filter(b=>b.on).map(b=>b.x-b.len));qa.ordenar(qa.s,'mirar',x);qa.pasa();let k=0;for(const q of qa.s.people.filter(q=>q.role==='mani'&&!q.kid&&q.id!==qa.s.ctrl).sort((a,b)=>a.x-b.x)){if(k++<5)q.visto=60;}})()");
  await pulsa('turno:equipo:vidal');await sleep(300);ok('se puede detener',await pulsa('turno:orden:detener'));await sleep(300);await pulsa('turno:orden:detener');
  await corre(fase('camino')+'>0');await p.ev('qa.v.mira=qa.s.people.find(q=>q.held).x');await sleep(1500);await foto('3-se-los-llevan',true);
  await corre(fase('lugar')+'>=3',30);await p.ev('qa.v.mira='+D+'.lugar.x+2');await sleep(1600);ok('se agrupan en el lugar',await p.ev(fase('lugar')+'>=3'),await p.ev(fase('lugar')));await foto('4-lugar',true);
  await contesta();await pulsa('turno:panel:detenidos');await sleep(200);if(!await p.ev("!document.querySelector('#tu-panel').hidden"))await pulsa('turno:panel:detenidos');await sleep(200);ok('se pide el furgón',await pulsa('turno:custodia:furgon'));await corre("qa.s.mando.detenidos.llega",40);await sleep(1200);await contesta();await foto('5-furgon',true);
  ok('suben',await pulsa('turno:custodia:subir'));await corre(fase('furgon')+'>=1&&'+fase('sube')+'>0');await sleep(500);await foto('6-suben',true);await corre('!'+D+'.sube&&!'+fase('sube'));await sleep(400);await contesta();ok('están todos en el furgón',await p.ev(fase('furgon')+'>=3'));
  ok('se los llevan',await pulsa('turno:custodia:llevar'));await corre('qa.s.vans.some(v=>v.viaje?.fuera&&v.viaje.total-v.viaje.queda>.2)');await sleep(300);await foto('7-se-va',true);await corre(D+'.llevados.length>=3');ok('en comisaría',await p.ev(D+'.llevados.length>=3'));
  ok('sin desbordar',await p.ev('document.documentElement.scrollWidth<=innerWidth'));ok('sin errores',!p.errors.length,JSON.stringify(p.errors.slice(0,2)));
}catch(e){ok('ERROR '+e.message,false,JSON.stringify(p.errors.slice(0,2)));await foto('error');}finally{await Promise.race([p.close(),sleep(2000)]);process.exit(mal?1:0);}
