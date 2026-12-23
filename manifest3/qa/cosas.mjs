import {launch,sleep} from './cdp.mjs';
const n=process.argv[2]||'pc',out=process.argv[3]||'qa/cosas',[w,h,m]={pc:[1280,760,false],vert:[390,844,true],hor:[844,390,true]}[n];
const p=await launch(w,h);let mal=0;const ok=(t,v,x='')=>{console.log((v?'BIEN ':'MAL  ')+n+' '+t+' '+x);if(!v)mal++;};
const foto=k=>p.shot(out+'/'+n+'-'+k+'.jpg'),en=x=>p.ev('(()=>{const S=qa.s,L=qa.lead(S),pon=(q,x,y)=>{q.x=q.ox=x;q.y=q.oy=y;q.ord="sola";q.stay=true;q.tx=null;};'+x+'})()');
const empieza=async(l,x)=>{await p.ev("qa.mision('"+l+"')");await sleep(400);await en("S.ev=null;qa.P.cerrar();S.cops=[];"+x);await sleep(2000);};
const caja=q=>p.ev("(()=>{const b=[...document.querySelectorAll('"+q+"')].find(b=>b.offsetParent&&!b.disabled);if(!b)return null;b.scrollIntoView({block:'nearest',inline:'nearest'});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width,r.height,r.left>=0&&r.right<=innerWidth+1,document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('[data-a]')===b]})()");
async function pulsa(t,q){let b=null;for(let i=0;i<20&&!b;i++){b=await caja(q);if(!b)await sleep(120);}ok(t,b&&b[4]&&b[5]&&(!m||b[2]>=43&&b[3]>=43),JSON.stringify(b));if(b)await p.click(b[0],b[1]);await sleep(350);}
const pronto=(t,x)=>p.until(x,9000).then(()=>ok(t,true),()=>ok(t,false));
try{
  await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.modo==="menu"',30000);
  await empieza('desalojo',"S.desalojo.t=99;qa.hacer('controlar','eli');pon(qa.lead(S),44.5,1.6);");await foto('1-marcas');await pulsa('la marca del contenedor','#marcadas [data-a="ver:o0"]');await foto('2-opciones');
  await pulsa('quemar con Leo','#etiqueta [data-a$="|o0|fuego"]');await pronto('Leo va y lo quema','qa.s.ctrl==="leo"&&qa.s.objects[0].fire>0');await sleep(400);await foto('3-arde');
  await empieza('desalojo',"S.desalojo.t=99;qa.hacer('controlar','leo');pon(qa.lead(S),45,1.6);");await pulsa('el líquido de la tarjeta','.lleva [data-a$="|liquido"]');await foto('4-elegir');await pulsa('un destino de abajo','#acciones [data-a^="cosa:"]');await pronto('arde','qa.s.objects.some(o=>o.fire>0)');
  await en("pon(L,61,1.6)");await sleep(1500);await pulsa('las piedras','#marcadas [data-a="ver:o1"]');await pulsa('coger una piedra','#etiqueta [data-a$="|coger"]');await pronto('lleva una piedra','qa.lead(qa.s).items.includes("piedra")');
  await empieza('papel',"L.items=['cartel','spray'];L.cant={};pon(L,62,1.8);");await pulsa('los carteles de la tarjeta','.lleva [data-a$="|cartel"]');await foto('5-cartel');await pulsa('el contenedor marcado','#marcadas [data-a="cosa:o0|cartel"]');await pronto('cartel en el contenedor','qa.s.marks.some(m=>m.k==="cartel"&&m.o===0)');
  await pulsa('el espray','.lleva [data-a$="|spray"]');const q=await p.ev("(()=>{const L=qa.lead(qa.s),[x,y]=qa.escena.pantalla(L.x+1.6,3.6);return [x,y]})()");await p.click(...q);await pronto('pintada en el suelo','qa.s.marks.some(m=>m.k==="suelo")');await sleep(400);await foto('6-pintado');
  await empieza('desalojo',"S.desalojo.t=99;qa.hacer('controlar','leo');pon(qa.lead(S),43,2);");await p.ev("qa.P.accion('hablar')");await sleep(2200);await pulsa('en primera persona, el contenedor','.oj-caras [data-a="ojos:mira:o0"]');await sleep(900);await foto('7-primera');await pulsa('quemar desde primera persona','.oj-botones [data-a$="|fuego"]');await pronto('arde','qa.s.objects[0].fire>0');
  await p.ev("qa.P.accion('mapa')");await sleep(900);await foto('8-mapa');
  await p.ev("qa.mision('gatos')");await sleep(500);await en("S.ev=null;qa.P.cerrar()");await sleep(900);await pulsa('la cacerola en la primera mani','.lleva [data-a$="|cacerola"]');await pronto('suena','qa.s.deeds.ruido>0');
  await empieza('vispera',"S.stage=1;S.pace=1;S.flags.go=true;qa.hacer('controlar','monica');");await pulsa('los panfletos en la víspera','.lleva [data-a$="|panfleto"]');await pronto('va a la acera y reparte','qa.s.deeds.panfletos>0');await foto('9-panfletos');
  ok('sin desbordar',await p.ev('document.documentElement.scrollWidth<=innerWidth'));ok('sin errores',!p.errors.length,JSON.stringify(p.errors.slice(0,2)));
}catch(e){ok('ERROR '+e.message,false);await foto('error');}finally{await Promise.race([p.close(),sleep(2000)]);process.exit(mal?1:0);}
