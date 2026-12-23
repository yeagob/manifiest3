import {launch,sleep} from './cdp.mjs';
const n=process.argv[2]||'pc',out=process.argv[3]||'qa/mobiliario',[w,h,m]={pc:[1280,760,false],vert:[390,844,true],hor:[844,390,true]}[n];
const p=await launch(w,h);let mal=0;const ok=(t,v,x='')=>{console.log((v?'BIEN ':'MAL  ')+n+' '+t+' '+x);if(!v)mal++;};
const foto=k=>p.shot(out+'/'+n+'-'+k+'.jpg');
const en=x=>p.ev('(()=>{const S=qa.s,L=qa.lead(S),pon=(q,x,y)=>{q.x=q.ox=x;q.y=q.oy=y;q.ord="sola";q.stay=true;q.tx=null;};'+x+'})()');
const boton=id=>p.ev(`(()=>{const b=document.querySelector('#acciones [data-a="hacer:${id}"]');if(!b||b.disabled)return null;const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.height,r.right<=innerWidth&&r.left>=0]})()`);
async function pulsa(id){let b=null;for(let i=0;i<20&&!b;i++){await sleep(120);b=await boton(id);}ok('botón '+id,b&&b[3]&&(!m||b[2]>=44),JSON.stringify(b));if(b)await p.click(b[0],b[1]);}
const anda=async(k,x)=>{await p.down(k);try{await p.until(x,9000);}finally{await p.up(k);}};
try{
  await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await p.open(process.env.JUEGO||'prueba.html');await p.until('window.qa&&qa.modo==="menu"',30000);
  await p.ev("qa.mision('papel')");await sleep(500);await en("S.ev=null;qa.P.cerrar();pon(L,147,2.6);");await sleep(3500);await foto('1-recorrido');
  await p.ev("qa.mision('cordon')");await sleep(500);await en("S.ev=null;qa.P.cerrar();S.tension=66;S.cops=S.cops.filter(c=>c.base==='linea');L.activism=75;L.items=['dni','megafono'];const o=S.objects.find(o=>o.k==='contenedor'&&o.x===60);pon(L,o.x-1.3,1);");await sleep(2500);
  await foto('2-junto');await pulsa('rebuscar');await sleep(500);await foto('3-rebuscar');await sleep(1200);ok('saca algo',await en("return L.items.some(k=>['palo','trasto','mechero'].includes(k))"),await en('return L.items.join()'));
  for(let i=0;i<3;i++){await en('S.tension=66');await pulsa('rebuscar');await sleep(1700);}ok('lleva palo y botellas',await en("return L.items.includes('palo')&&L.items.includes('trasto')"),await en('return L.items.join()'));
  await pulsa('arrastrar');await sleep(500);await anda('KeyD','qa.lead(qa.s).x>61.2');await p.down('KeyS');await sleep(700);await foto('4-empujar');await p.up('KeyS');await anda('KeyS','qa.lead(qa.s).y>2.7');await pulsa('arrastrar');await sleep(500);ok('en la calzada',await en("return S.objects.find(o=>o.x>60.5&&o.x<65&&o.y>1.5)?.y>1.5"));
  await en("S.tension=66;pon(L,64.2,1);");await sleep(500);await pulsa('arrastrar');await sleep(500);await anda('KeyS','qa.lead(qa.s).y>4');await anda('KeyA','qa.lead(qa.s).x<62');await pulsa('arrastrar');await sleep(500);ok('barricada',await en('return S.deeds.barricada===1'),await en("return JSON.stringify(S.objects.filter(o=>o.y>1.5).map(o=>[o.k,+o.x.toFixed(1),+o.y.toFixed(1),o.bar]))"));
  await en("const b=S.objects.filter(o=>o.bar),x=Math.max(...b.map(o=>o.x));S.tension=66;const t=S.people.filter(q=>q.role==='mani'&&!q.kid&&q!==L).slice(0,5);pon(L,x-3,3.4);S.people.filter(q=>q.role==='mani'&&q!==L&&!t.includes(q)&&q.x>x-24&&q.x<x+9).forEach(q=>{q.x-=40;q.ox=q.x;});t.forEach((q,i)=>pon(q,x-3-i*.6,1.8+i*.7));S.cops=S.cops.slice(0,6).map((c,i)=>({...c,mode:'persigue',base:'reserva',target:t[i%t.length].id,x:x+3+i*.5,ox:x+3+i*.5,y:1.4+i*.7,cool:0,t:0,calm:false}));");await sleep(2200);await foto('5-barricada');
  ok('la policía no pasa',await en("const x=Math.max(...S.objects.filter(o=>o.bar).map(o=>o.x));return S.cops.every(c=>c.x>x)"));
  await en("S.tension=66;const o=S.objects.find(o=>o.bar&&o.k==='contenedor');if(!L.items.includes('mechero'))L.items.push('mechero');L.held=null;pon(L,o.x-1.8,o.y+.3);");await sleep(300);await pulsa('fuego');await sleep(2600);await foto('6-fuego');ok('arde',await en("return S.objects.some(o=>o.bar&&o.fire>0)"));
  await en("L.held=null;L.act=null;");await pulsa('piedra');await sleep(800);await foto('7-lanzar');
  ok('sin desbordar',await p.ev('document.documentElement.scrollWidth<=innerWidth'));ok('sin errores',!p.errors.length,JSON.stringify(p.errors.slice(0,2)));
}catch(e){ok('ERROR '+e.message,false);await foto('error');}finally{await Promise.race([p.close(),sleep(2000)]);process.exit(mal?1:0);}
