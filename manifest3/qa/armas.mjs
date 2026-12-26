import {launch,sleep} from './cdp.mjs';
const n=process.argv[2]||'pc',out=process.argv[3]||'qa/armas',[w,h,m]={pc:[1280,760,false],vert:[390,844,true],hor:[844,390,true]}[n];
const p=await launch(w,h);let mal=0;const ok=(t,v,x='')=>{console.log((v?'BIEN ':'MAL  ')+n+' '+t+' '+x);if(!v)mal++;};
const foto=k=>p.shot(out+'/'+n+'-'+k+'.jpg');
const pulsa=a=>p.ev('(()=>{const b=document.querySelector(\'[data-a="'+a+'"]\');if(!b||b.disabled)return false;b.click();return true;})()');
const tope=q=>p.ev("(()=>{const l=[...document.querySelectorAll('"+q+"')].filter(b=>b.offsetParent&&!b.disabled);return l.length&&l.every(b=>{const r=b.getBoundingClientRect();return r.height>=43.5&&r.width>=43.5;});})()");
const dentro=q=>p.ev("[...document.querySelectorAll('"+q+"')].filter(b=>b.offsetParent).every(b=>{const r=b.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1;})");
const pisan=(a,b)=>p.ev("(()=>{const A=document.querySelector('"+a+"')?.getBoundingClientRect(),B=document.querySelector('"+b+"')?.getBoundingClientRect();return !!A&&!!B&&A.width&&B.width&&A.left<B.right-1&&B.left<A.right-1&&A.top<B.bottom-1&&B.top<A.bottom-1;})()");
const corre=async q=>{for(let k=0;k<90;k++){if(await p.ev('(()=>{let i=0;while(i++<150&&!('+q+')&&!qa.s.ended)qa.pasa();return !!('+q+')||!!qa.s.ended;})()'))return;await sleep(80);}};
const toca=async(x,y)=>{if(m){await p.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await p.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}else for(const type of ['mouseMoved','mousePressed','mouseReleased'])await p.send('Input.dispatchMouseEvent',{type,x,y,button:type==='mouseMoved'?'none':'left',clickCount:1});};
try{
  await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.modo==="menu"',30000);
  await p.ev("qa.mision('turno')");await sleep(700);await p.ev("document.querySelector('[data-b=saltar]')?.click()");await sleep(500);await pulsa('turno:empieza');await p.ev("(()=>{const e=qa.s.mando.equipos.find(e=>e.id==='ruiz');e.dotacion.push('pelotas','gas');for(const c of qa.s.cops)if(c.equipo==='ruiz'&&c.n%6>3){const k=c.n%6===5?'pelotas':'gas';c.lleva=['casco','porra',k];c.municion={[k]:k==='gas'?4:12};}})()");await corre("qa.s.mando.orden.k==='disolver'");await pulsa('turno:equipo:ruiz');await sleep(900);
  ok('salen las dos armas con su munición',await p.ev("['pelotas','gas'].every(k=>/\\d/.test(document.querySelector('[data-a=\"turno:arma:'+k+'\"]')?.textContent))"));
  ok('botones a medida del dedo',await tope('#tu-ordenes button'));ok('botones dentro de la pantalla',await dentro('#tu-ordenes button'));ok('no pisan nada',!await pisan('#tu-ordenes','#tu-equipos')&&!await pisan('#tu-ordenes','#tu-orden')&&!await pisan('#tu-ordenes','#tu-aviso'));await foto('1-ordenes');
  await pulsa('turno:arma:pelotas');await sleep(900);ok('se ve la diana',await p.ev('!!qa.v.tiro'));
  const en=await p.ev("(()=>{const [x,y]=qa.escena.pantalla(qa.s.blocks.find(b=>b.kind==='cabeza').x-2,3);return {x:Math.max(20,Math.min(innerWidth-20,x)),y};})()");await toca(en.x,en.y);await sleep(200);await foto('2-apunta');await corre('qa.s.mando.tiros?.pelotas>0');ok('un toque dispara',await p.ev('qa.s.mando.tiros?.pelotas===1'));
  await pulsa('turno:arma:pelotas');await sleep(200);ok('se baja el arma',await p.ev('!qa.v.tiro'));
  await pulsa('turno:arma:gas');await sleep(400);await toca(en.x,en.y);await corre('qa.s.gases.length&&qa.s.gases[0].t>3');ok('cae el gas',await p.ev('qa.s.gases.length===1'));await sleep(500);await foto('3-gas');await pulsa('turno:arma:gas');
  await pulsa('turno:agentes');await sleep(500);ok('la ficha dice qué lleva',await p.ev("/Lleva: /.test(document.querySelector('.tu-gente').innerHTML)"));await foto('4-equipo');await p.ev('qa.P.cerrar()');
  ok('sin desbordar',await p.ev('document.documentElement.scrollWidth<=innerWidth'));ok('sin errores',!p.errors.length,JSON.stringify(p.errors.slice(0,2)));
}catch(e){ok('ERROR '+e.message,false,JSON.stringify(p.errors.slice(0,2)));await foto('error');}finally{await Promise.race([p.close(),sleep(2000)]);process.exit(mal?1:0);}
