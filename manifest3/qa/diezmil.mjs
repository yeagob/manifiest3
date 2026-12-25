import {launch,sleep} from './cdp.mjs';
const n=process.argv[2]||'pc',out=process.argv[3]||'qa/turno',[w,h,m]={pc:[1280,760,false],vert:[390,844,true],hor:[844,390,true]}[n];
const p=await launch(w,h);let mal=0;const ok=(t,v,x='')=>{console.log((v?'BIEN ':'MAL  ')+n+' '+t+' '+x);if(!v)mal++;};
const foto=k=>p.shot(out+'/'+n+'-diezmil-'+k+'.jpg');
const pulsa=a=>p.ev('(()=>{const b=document.querySelector(\'button[data-a="'+a+'"]\');if(!b||b.disabled)return false;b.click();return true;})()');
const corre=async q=>{for(let k=0;k<120;k++){if(await p.ev('(()=>{let i=0;while(i++<60&&!('+q+')&&!qa.s.ended)qa.pasa();return !!('+q+')||!!qa.s.ended;})()'))return;await sleep(60);}};
const grupo=q=>p.ev('qa.s.mando.equipos.find(e=>'+q+')?.id');
try{
  await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.modo==="menu"',30000);
  await pulsa('misiones');await sleep(300);await pulsa('mision:diezmil');await sleep(1200);ok('todos los agentes repartidos',await p.ev('qa.turno.plan.grupos.reduce((n,g)=>n+g.n,0)===1300'));await foto('1-despliegue');
  const id=await p.ev('qa.turno.plan.grupos.find(g=>g.unidad==="antidisturbios").id'),antes=await p.ev('qa.turno.plan.grupos.length');await pulsa('turno:ficha:'+id);await p.ev("document.querySelector('.de-editor').scrollIntoView({block:'center'})");await sleep(400);await foto('2-editor');
  for(let i=0;i<4;i++){await pulsa('turno:g:n:-10');}ok('se quita gente',await p.ev('qa.turno.plan.grupos[0].n>=50&&qa.turno.plan.grupos[0].n<60'));await p.ev("qa.turno.menu('ficha:pena');qa.turno.menu('g:n:-10');qa.turno.menu('g:n:-10');qa.turno.menu('ficha:"+id+"')");await pulsa('turno:g:dota:escudo');ok('se quita el escudo',await p.ev('!qa.turno.plan.grupos[0].dotacion.includes("escudo")'));await pulsa('turno:g:dota:escudo');
  await pulsa('turno:g:nuevo');ok('se crea un grupo con quien sobra',await p.ev('qa.turno.plan.grupos.length')===antes+1);await pulsa('turno:g:lugar:cruce:5');ok('cierra una calle',await p.ev('qa.turno.plan.grupos.some(g=>g.lugar==="cruce:5")'));await sleep(300);await p.ev("document.querySelector('.de-editor').scrollIntoView({block:'center'})");await foto('3-nuevo');
  await pulsa('turno:empieza');await sleep(2500);ok('empieza el turno',await p.ev('qa.s.mando.listo&&qa.s.cops.length>1200'));await foto('4-turno');ok('nada se pisa',await p.ev("document.querySelector('#tu-ordenes').getBoundingClientRect().bottom<=document.querySelector('#tu-equipos').getBoundingClientRect().top+5"));
  await pulsa('turno:panel:mapa');await sleep(500);await foto('5-mapa');await pulsa('turno:panel:mapa');
  await p.ev("qa.turno.menu('equipo:"+await grupo("e.lugar.startsWith('cruce:')")+"')");await sleep(1800);await foto('6-cordon');
  await p.ev("qa.turno.menu('equipo:"+await grupo("e.lugar==='reserva'")+"')");await pulsa('turno:panel:mapa');await sleep(300);await pulsa('turno:sitio:detras');ok('sale un refuerzo',await p.ev('qa.s.mando.equipos.some(e=>e.viaje)'));await corre('qa.s.mando.equipos.some(e=>e.viaje?.fase==="va"&&e.viaje.queda<e.viaje.total*.6)');
  await p.ev("qa.turno.menu('equipo:"+await grupo("e.lugar==='delante'")+"')");await pulsa('turno:panel:mapa');await sleep(700);await foto('7-viaje');ok('el mapa cabe',await p.ev("(()=>{const r=document.querySelector('#tu-panel').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth;})()"));await pulsa('turno:panel:mapa');
  await corre("qa.s.mando.orden.k==='disolver'");await p.ev("qa.v.mira=qa.s.blocks[0].x");await sleep(1500);await foto('8-linea');
  const t=await p.ev('(()=>{const a=performance.now();for(let i=0;i<60;i++)qa.pasa();return (performance.now()-a)/60;})()');ok('cada paso cabe en su tiempo',t<16,t.toFixed(1)+' ms');
  await pulsa('turno:panel:disolver');await sleep(300);await foto('9-salidas');await pulsa('turno:disuelve');await corre('qa.s.ended');ok('la mani se disuelve entera',await p.ev("qa.s.ended?.kind==='dispersada'&&qa.s.mando.calle>9000"));
  await p.until("document.querySelector('[data-a=\"firma\"]')||document.querySelector('[data-a=\"vuelta\"]')",15000);await pulsa('firma');await p.until("document.querySelector('[data-a=\"vuelta\"]')",15000);await pulsa('vuelta');await sleep(700);ok('vuelven solo quienes tienen algo que contar',await p.ev("/1.?290/.test(document.querySelector('#modal').textContent)"));await foto('10-vuelta');
  ok('sin desbordar',await p.ev('document.documentElement.scrollWidth<=innerWidth'));ok('sin errores',!p.errors.length,JSON.stringify(p.errors.slice(0,2)));
}catch(e){ok('ERROR '+e.message,false,JSON.stringify(p.errors.slice(0,2)));await foto('error');}finally{await Promise.race([p.close(),sleep(2000)]);process.exit(mal?1:0);}
