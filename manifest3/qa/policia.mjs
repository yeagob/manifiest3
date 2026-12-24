import {launch,sleep} from './cdp.mjs';
const n=process.argv[2]||'pc',out=process.argv[3]||'qa/policia',[w,h,m]={pc:[1280,760,false],vert:[390,844,true],hor:[844,390,true]}[n];
const p=await launch(w,h);let mal=0;const ok=(t,v,x='')=>{console.log((v?'BIEN ':'MAL  ')+n+' '+t+' '+x);if(!v)mal++;};
const foto=k=>p.shot(out+'/'+n+'-'+k+'.jpg');
const en=x=>p.ev('(()=>{const S=qa.s,L=qa.lead(S),pon=(q,x,y)=>{q.x=q.ox=x;q.y=q.oy=y;q.ord="sola";q.stay=true;q.tx=null;};'+x+'})()');
const empieza=async id=>{await p.ev("qa.mision('"+id+"')");await sleep(500);await en('S.ev=null;qa.P.cerrar();');};
try{
  await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.modo==="menu"',30000);
  await empieza('desalojo');await p.until("qa.s.charge?.fase==='forma'&&qa.s.charge.t>3.1",60000);await foto('1-forma');
  ok('la línea está formada',await en("const l=S.cops.filter(c=>c.mode==='carga'&&!c.fondo);return Math.max(...l.map(c=>c.x))-Math.min(...l.map(c=>c.x))<1.2"));
  await p.until("qa.s.charge?.fase==='avanza'&&qa.s.cops.some(c=>c.golpe>.2)",20000);await foto('2-carga');ok('la prensa toma partido',await en("return S.relato?.primero==='policia'"));
  await p.until("qa.s.people.some(q=>q.held)",60000);await sleep(500);await foto('3-detencion');
  const b=await p.ev("(()=>{const b=document.querySelector('#detencion button');if(!b)return null;const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.height,r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight]})()");
  ok('el aviso de detención se ve y se toca',b&&b[2]>=44&&b[3],JSON.stringify(b));ok('la mani abuchea',await en("return S.blocks.some(b=>b.chant==='¡SOLTADLE!')"));
  await en("S.relato={primero:'mani',hecho:'cristal',por:'lidia',t:20};S.desalojo.puerta=0;S.desalojo.fase='cae';S.desalojo.t=.2;");await p.until('!!qa.s.ended',9000);await sleep(1500);await p.ev("document.querySelector('[data-a^=\"portada:\"]')?.click()");await sleep(700);
  ok('la portada lleva la entradilla',await p.ev("/antes de cualquier carga/.test(document.querySelector('.pr-entradilla')?.textContent||'')"));await foto('4-portada');
  await empieza('leccion');await en("S.pace=1;window.pon=t=>{S.tension=t;};");
  const mira=x=>p.ev('(()=>{const S=qa.s;qa.v.mira='+x+';S.eye=qa.v.mira;})()');
  await en("window.fija=setInterval(()=>{if(qa.s.tension>50)qa.s.tension=70;},200);S.tension=70;");await p.until('qa.s.fila',9000);await sleep(4500);await mira('S.fila.x+4');await sleep(3500);await foto('5-linea');
  ok('la línea está detrás',await en("const l=S.cops.filter(c=>c.mode==='fila'),b=S.blocks.filter(b=>b.on).at(-1);return l.length>4&&l.every(c=>Math.abs(c.x-S.fila.x)<1.6&&c.x<b.x-b.len)"));
  await p.ev('clearInterval(window.fija)');await en("S.tension=95;qa.v.mira=null;");await p.until("qa.s.charge?.fase==='avanza'",12000);await sleep(400);const e=await p.ev("(()=>{const b=document.querySelector('#detencion .carga');if(!b)return null;const r=b.getBoundingClientRect();return [r.height,r.left>=0&&r.right<=innerWidth]})()");
  await sleep(1200);await mira('S.charge.alas[0].x+3');await sleep(3200);await foto('6-desde-atras');ok('carga desde atrás',await en("return S.charge?.lado==='detras'"));
  await p.until('!qa.s.charge',20000);await en("S.eye=S.blocks[0].x-20;S.tension=95;");await p.until("qa.s.charge?.k==='disolver'",9000);await mira('S.charge.x');await sleep(2300);await foto('7-disolver-entra');await p.until("qa.s.charge?.fase==='avanza'",9000);await sleep(3000);await foto('8-disolver');await mira('S.charge.salidas.slice().sort((a,b)=>Math.abs(a-S.charge.x)-Math.abs(b-S.charge.x))[0]');await sleep(1800);await foto('9-salida');
  ok('hay salidas',await en("return S.charge.salidas.length>0"));ok('el aviso de la carga lejana cabe',e&&e[0]>=44&&e[1],JSON.stringify(e));
  ok('sin desbordar',await p.ev('document.documentElement.scrollWidth<=innerWidth'));ok('sin errores',!p.errors.length,JSON.stringify(p.errors.slice(0,2)));
}catch(e){ok('ERROR '+e.message,false);await foto('error');}finally{await Promise.race([p.close(),sleep(2000)]);process.exit(mal?1:0);}
