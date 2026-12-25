import {launch,sleep} from './cdp.mjs';
const n=process.argv[2]||'pc',out=process.argv[3]||'qa/turno',[w,h,m]={pc:[1280,760,false],vert:[390,844,true],hor:[844,390,true]}[n];
const p=await launch(w,h);let mal=0;const ok=(t,v,x='')=>{console.log((v?'BIEN ':'MAL  ')+n+' '+t+' '+x);if(!v)mal++;};
const foto=k=>p.shot(out+'/'+n+'-'+k+'.jpg');
const pulsa=a=>p.ev('(()=>{const b=document.querySelector(\'[data-a="'+a+'"]\');if(!b||b.disabled)return false;b.click();return true;})()');
const tope=q=>p.ev("(()=>{const l=[...document.querySelectorAll('"+q+"')].filter(b=>b.offsetParent&&!b.disabled);return l.length&&l.every(b=>{const r=b.getBoundingClientRect();return r.height>=43.5&&r.width>=43.5;});})()");
const dentro=q=>p.ev("[...document.querySelectorAll('"+q+"')].filter(b=>b.offsetParent).every(b=>{const r=b.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1;})");
const pisan=(a,b)=>p.ev("(()=>{const A=document.querySelector('"+a+"')?.getBoundingClientRect(),B=document.querySelector('"+b+"')?.getBoundingClientRect();return !!A&&!!B&&A.width&&B.width&&A.left<B.right-1&&B.left<A.right-1&&A.top<B.bottom-1&&B.top<A.bottom-1;})()");
const corre=async q=>{for(let k=0;k<90;k++){if(await p.ev('(()=>{let i=0;while(i++<150&&!('+q+')&&!qa.s.ended)qa.pasa();return !!('+q+')||!!qa.s.ended;})()'))return;await sleep(120);}};
try{
  await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.modo==="menu"',30000);
  await pulsa('misiones');await sleep(300);ok('está en Misiones',await p.ev("!!document.querySelector('[data-a=\"mision:turno\"]')"));await pulsa('mision:turno');await sleep(900);
  ok('se abre el despliegue',await p.ev("/Dónde pones/.test(document.querySelector('#modal').textContent)"));await foto('1-despliegue');ok('botones del despliegue a medida del dedo',await tope('#modal button'));
  await pulsa('turno:ficha:luna');await pulsa('turno:zona:delante');ok('el equipo cambia de sitio',await p.ev("qa.turno.plan.grupos.find(g=>g.id==='luna').lugar==='delante'"));
  await pulsa('turno:empieza');await sleep(1800);ok('empieza el turno',await p.ev('qa.s.mando.listo&&qa.turno.activo()'));await foto('2-turno');
  await pulsa('turno:equipo:'+await p.ev('qa.s.mando.equipos[0].id'));await sleep(500);ok('salen las órdenes',await p.ev("document.querySelectorAll('[data-a^=\"turno:orden:\"]').length===5"));await foto('3-ordenes');
  ok('órdenes a medida del dedo',await tope('#tu-ordenes button'));ok('órdenes dentro de la pantalla',await dentro('#tu-ordenes button'));
  ok('nada se pisa',!await pisan('#tu-mapa','#tu-sistema')&&!await pisan('#tu-orden','#tu-mapa')&&!await pisan('#tu-orden','#tu-sistema')&&!await pisan('#tu-ordenes','#tu-equipos')&&!await pisan('#tu-orden','#tu-aviso')&&!await pisan('#tu-mapa','#tu-aviso')&&!await pisan('#tu-sistema','#tu-aviso'));
  await pulsa('turno:agentes');await sleep(500);ok('se ven los seis agentes',await p.ev("document.querySelectorAll('.tu-gente img').length===6"));await foto('4-agentes');await p.ev('qa.P.cerrar()');
  await corre("qa.s.mando.orden.k==='disolver'");ok('llega la orden de disolver',await p.ev("qa.s.mando.orden.k==='disolver'"));await p.ev("qa.turno.menu('equipo:ruiz');qa.v.mira=qa.s.blocks.find(b=>b.kind==='cabeza').x");await sleep(1200);await foto('5-disolver');
  await pulsa('turno:panel:disolver');await sleep(300);ok('se eligen las salidas',await p.ev("document.querySelectorAll('.tu-salidas button').length>=2"));ok('el panel cabe',await dentro('#tu-panel')&&await p.ev("(()=>{const e=document.querySelector('#tu-panel');return e.scrollHeight<=e.clientHeight+2;})()"));await foto('6-salidas');
  await pulsa('turno:disuelve');ok('se da la orden',await p.ev('!!qa.s.mando.disuelve'));await corre("qa.s.mando.disuelve?.fase!=='aviso'&&qa.s.mando.disuelve?.t>6");await sleep(1200);await foto('7-dispersion');
  await corre('qa.s.ended');await p.until("document.querySelector('.pr-titular, .prensa, .diario')||document.querySelector('[data-a=\"vuelta\"]')",15000);await sleep(1200);await foto('8-portada');
  ok('la portada lleva foto',await p.ev("document.querySelector('.pr-diario figure img')?.naturalWidth>100"));ok('hay portada',await p.ev("!!document.querySelector('[data-a=\"vuelta\"]')"));await pulsa('vuelta');await sleep(700);ok('vuelven treinta agentes',await p.ev("document.querySelectorAll('.tu-vuelta img').length===30"));await foto('9-vuelta');
  await pulsa('restart');await sleep(700);ok('repetir abre el despliegue',await p.ev("/Dónde pones/.test(document.querySelector('#modal').textContent)&&qa.turno.plan.grupos.find(g=>g.id==='luna').lugar==='delante'"));
  await pulsa('menu');await sleep(600);ok('al salir se quita',await p.ev("document.querySelector('#turno').hidden&&qa.modo==='menu'"));
  await p.ev("qa.mision('cordon')");await sleep(800);ok('La fila azul sigue igual',await p.ev("qa.modo==='juego'&&!qa.s.mando&&qa.v.yo===''"));
  ok('sin desbordar',await p.ev('document.documentElement.scrollWidth<=innerWidth'));ok('sin errores',!p.errors.length,JSON.stringify(p.errors.slice(0,2)));
}catch(e){ok('ERROR '+e.message,false,JSON.stringify(p.errors.slice(0,2)));await foto('error');}finally{await Promise.race([p.close(),sleep(2000)]);process.exit(mal?1:0);}
