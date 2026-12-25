import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {estimar,noPuedeIr,cerrada} from '../src/traslados.js';
import {trayecto} from '../src/viajes.js';
import {LEVELS} from '../src/levels.js';
import {AGENTES,EQUIPOS,LIDERES} from '../src/agentes.js';
import {LUGARES,DOTACION,recursos,saneaPlan,planPara,gasto,libre,gentes,llevaDe,enviar} from '../src/fuerza.js';
import {opcionesCharla,equipo,deEquipo,medidas,parte,cronicaMando,reservaX} from '../src/mando.js';
const PLAN=planPara(100);
const turno=(seed=7,plan=PLAN)=>{const s=newGame('turno',null,seed);ordenar(s,'desplegar',plan);return s;};
const corre=(s,t,hasta=()=>false,cada=()=>{})=>{for(let i=0;i<t*30&&!s.ended&&!hasta(s);i++){step(s,{x:0,y:0,run:false});cada(s);}return s;};
const cola=s=>Math.min(...s.blocks.filter(b=>b.on).map(b=>b.x-b.len)),cabeza=s=>s.blocks.find(b=>b.kind==='cabeza').x;
const espera=s=>corre(s,200,s=>s.mando.orden.k==='disolver');

test('hay cinco equipos de seis agentes con su nombre y ninguno se repite',()=>{
  assert.equal(EQUIPOS.length,5);assert.ok(EQUIPOS.every(e=>e.gente.length===6));
  const l=Object.values(AGENTES);assert.equal(l.length,1300);assert.equal(new Set(l.map(a=>a.name)).size,1300);assert.ok(l.every(a=>a.frase&&a.temple&&a.age));
  assert.equal(Object.keys(LIDERES).length,24);Object.keys(LIDERES).forEach((id,i)=>assert.ok(AGENTES['m'+i*6].name.endsWith(LIDERES[id]),AGENTES['m'+i*6].name+' y '+LIDERES[id]));
});
test('la fuerza depende del tamaño de la mani: treinta agentes con cien personas y, con diez mil, 1.300 en Cataluña y 1.000 en Madrid',()=>{
  const a=recursos(100),b=recursos(10000);assert.equal(a.agentes,30);assert.equal(b.agentes,1300);assert.equal(recursos(10000,1000).agentes,1000);assert.equal(recursos(90000).agentes,1300);assert.ok(!a.dotacion.pelotas&&!a.dotacion.gas&&b.dotacion.pelotas&&b.dotacion.gas);
  let n=0;for(const g of [10,50,100,300,900,2500,6000,10000]){const r=recursos(g);assert.ok(r.agentes>=n);n=r.agentes;assert.equal(r.unidad.normal+r.unidad.antidisturbios,r.agentes);const l=libre(planPara(g),g);assert.equal(l.agentes,0,'con '+g);assert.ok(Object.values({...l.dotacion,...l.vehiculos}).every(v=>v>=0));}
});
test('un despliegue roto se arregla y nunca pasa de lo que hay',()=>{
  for(const p of [undefined,{},{ruiz:'tejado'},{grupos:[{id:'nadie'}]}])assert.deepEqual(saneaPlan(p,100),PLAN);
  const q=saneaPlan({grupos:[{id:'ruiz',unidad:'normal',n:900,lugar:'tejado',dotacion:['escudo','porra'],vehiculos:{furgon:99,tanque:2}},{id:'ruiz',unidad:'normal',n:6},{id:'soto',unidad:'antidisturbios',n:12,lugar:'delante',dotacion:['pelotas','escudo']}]},100);
  assert.equal(q.grupos.length,2);assert.equal(q.grupos[0].lugar,'reserva');assert.deepEqual(q.grupos[0].dotacion,['porra']);assert.deepEqual(q.grupos[1].dotacion,['escudo']);assert.ok(Object.values(gasto(q).vehiculos).every(n=>n<=recursos(100).vehiculos.furgon));assert.ok(libre(q,100).agentes>=0);
});
test('cada agente está en un solo grupo y lleva lo que se ha elegido para el suyo',()=>{
  for(const g of [100,1000,10000]){const l=gentes(planPara(g)).flat();assert.equal(l.length,recursos(g).agentes);assert.equal(new Set(l).size,l.length);}
  const g={dotacion:Object.keys(DOTACION)};for(let n=0;n<12;n++){const l=llevaDe(g,n);assert.ok(!(l.includes('escudo')&&(l.includes('pelotas')||l.includes('gas'))));}
  const s=turno();assert.ok(s.cops.every(c=>Array.isArray(c.lleva)&&c.clase===equipo(s,c.equipo).unidad));
});
test('un vehículo libre va adonde se le manda, tarda y se puede marchar',()=>{
  const s=turno(),v=s.vans.find(v=>v.tipo==='celular');assert.ok(v&&!v.grupo&&!v.viaje);const x=v.x-12;assert.ok(enviar(s,v.id,x));assert.ok(v.luces);assert.ok(!enviar(s,v.id,x));
  corre(s,20,()=>!v.viaje);assert.equal(v.x,x);assert.ok(!v.luces);assert.ok(enviar(s,v.id,cola(s)-20));assert.ok(v.viaje.rodea);assert.ok(enviar(s,s.vans[0].id,null));corre(s,60,()=>!v.viaje&&s.vans.length<PLAN.grupos.length);assert.ok(v.x<cola(s));
});
test('hasta que no se despliega no pasa nada y solo se despliega una vez',()=>{
  const s=newGame('turno',null,3);assert.equal(s.cops.length,0);assert.ok(ordenar(s,'desplegar',PLAN));assert.equal(s.cops.length,30);assert.ok(!ordenar(s,'desplegar',PLAN));
});
test('nadie rodea a la mani: sin orden de disolver, cada equipo va detrás o delante',()=>{
  corre(turno(),60,()=>false,s=>{if(s.tick%30)return;const a=cola(s),b=cabeza(s);for(const c of s.cops)if(!c.fuera&&!c.herido)assert.ok(c.x<a+1||c.x>b-1,c.id+' en '+c.x);});
});
test('al disolver, la reserva entra por los lados y no se pone en ninguna salida',()=>{
  const s=espera(turno());assert.ok(!ordenar(s,'disolver',[]));assert.ok(ordenar(s,'disolver',[0,1,2]));
  const dentro=s.mando.equipos.filter(e=>e.sitio);assert.ok(dentro.length);assert.ok(dentro.every(e=>s.mando.salidas.every(q=>Math.abs(q.x-e.sitio.x)>=6)));
  corre(s,200);assert.equal(s.ended?.kind,'dispersada');assert.ok(s.mando.calle>50);
});
test('las cargas de detrás empujan hacia delante y las de delante hacia atrás',()=>{
  for(const [id,d] of [['vidal',1],['ruiz',-1]]){const s=espera(turno());assert.ok(ordenar(s,'mandar',id,'cargar'));const x=equipo(s,id).x;corre(s,8);assert.ok((equipo(s,id).x-x)*d>0||s.charge?.hacia===d);}
});
test('el relevo cambia a quien está cansado por quien descansa',()=>{
  const s=corre(turno(),30);assert.ok(ordenar(s,'mandar','ruiz','relevar'));assert.equal(equipo(s,'ruiz').lugar,'reserva');assert.equal(equipo(s,'pena').lugar,'delante');
  const antes=medidas(s,'ruiz').cansancio;corre(s,12);assert.ok(medidas(s,'ruiz').cansancio<antes);assert.ok(equipo(s,'ruiz').x>=reservaX(s)-6);
});
test('abrir el paso lleva a la mani a la plaza y cuenta como desobedecer',()=>{
  const s=corre(turno(),200,s=>opcionesCharla(s).some(q=>q.id==='paso')&&cabeza(s)>LEVELS.turno.cordon-5);assert.ok(ordenar(s,'dialogar','paso'));corre(s,120);
  assert.equal(s.ended?.kind,'paso');assert.equal(s.mando.obedece,'abre');assert.equal(parte(s).gente.length,30);assert.ok(cronicaMando(s).titular);
});
test('sin dar ninguna orden, el turno acaba solo',()=>{
  const s=corre(turno(),600);assert.ok(s.ended);assert.ok(['desborda','vuelven'].includes(s.ended.kind));
});
test('el miedo saca a un agente de la fila y la rabia le hace pegar sin orden',()=>{
  const s=espera(turno()),[a,b]=deEquipo(s,'ruiz');a.miedo=99;b.rabia=99;b.cool=0;b.huye=0;const p=s.people.find(p=>p.role==='mani'&&!p.kid&&p.id!==s.ctrl);
  corre(s,3,()=>s.mando.sinOrden>0,()=>{p.x=b.x-1;p.y=b.y;});corre(s,.5);assert.ok(a.huye>0);assert.ok(s.mando.sinOrden>0);assert.ok(b.pega>0);
});
test('un turno guardado sigue igual',()=>{
  const s=espera(turno(11)),q=load(save(s));corre(s,20);corre(q,20);assert.equal(save(s),save(q));
});
test('en las demás misiones no hay nadie al mando',()=>{
  const s=newGame('cordon',null,2);assert.equal(s.mando,null);assert.ok(!ordenar(s,'mandar','ruiz','cargar'));assert.ok(!ordenar(s,'disolver',[0]));
});

const grupo=(s,l)=>s.mando.equipos.find(e=>e.lugar===l);
test('un grupo que cambia de lado rodea la mani por las calles, tarda y llega con sus vehículos',()=>{
  const s=turno(),e=grupo(s,'delante'),p=estimar(s,e,'detras');assert.ok(p.rodea&&p.metros>300&&p.segundos>8&&p.linea.length>3);
  assert.ok(ordenar(s,'trasladar',e.id,'detras'));assert.equal(e.lugar,'viaje');assert.ok(!ordenar(s,'mandar',e.id,'linea'));assert.ok(!ordenar(s,'trasladar',e.id,'reserva'));
  corre(s,6);assert.ok(s.cops.filter(c=>c.equipo===e.id).every(c=>c.x<-900));corre(s,120,()=>!e.viaje);assert.equal(e.lugar,'detras');corre(s,2);
  assert.ok(s.cops.filter(c=>c.equipo===e.id).every(c=>c.x<cola(s)+1));assert.ok(s.vans.filter(v=>v.grupo===e.id).every(v=>!v.viaje&&v.lugar==='detras'&&v.x<cola(s)));
});
test('sin vehículos se tarda más y un viaje puede complicarse',()=>{
  const s=turno(),e=grupo(s,'delante'),con=estimar(s,e,'detras');e.vehiculos={};const sin=estimar(s,e,'detras');assert.ok(sin.andando&&sin.segundos>con.segundos);
  let tarde=0;for(let k=1;k<14;k++){const s=turno(k),e=grupo(s,'delante');ordenar(s,'trasladar',e.id,'detras');let q=e.viaje;corre(s,120,()=>!e.viaje,()=>{q=e.viaje||q;});assert.ok(!e.viaje);if(q.tarde>0&&q.motivo)tarde++;}assert.ok(tarde>1&&tarde<13,tarde+' de 13');
});
test('una calle prohibida sin cerrar deja pasar gente y con cordón no',()=>{
  const cerrar=l=>({grupos:PLAN.grupos.map(g=>({...g,lugar:g.id==='luna'?l:g.lugar}))}),plan0=newGame('turno',null,5).mando,i=plan0.prohibidas[0],abierta=turno(5,cerrar('detras')),con=turno(5,cerrar('cruce:'+i));
  corre(abierta,70);corre(con,70);assert.ok(cerrada(con,i));assert.equal(con.mando.colados[i],0);assert.ok(abierta.mando.colados[i]>0);assert.ok(abierta.mando.aviso.some(a=>a.kind==='orden'&&a.text.includes(abierta.mando.salidas[i].name)));
});
test('siempre queda una calle por la que salir',()=>{
  const m=newGame('turno',null,3).mando,q=saneaPlan({grupos:['ruiz','soto','vidal'].map((id,i)=>({id,unidad:'normal',n:4,lugar:'cruce:'+i}))},100,m.salidas.length);assert.equal(q.grupos.filter(g=>g.lugar.startsWith('cruce:')).length,m.salidas.length-1);
  const s=turno(3,{grupos:[...q.grupos.slice(0,2),{id:'luna',unidad:'normal',n:6,lugar:'reserva'}]});assert.ok(noPuedeIr(s,equipo(s,'luna'),'cruce:2'));assert.ok(!ordenar(s,'trasladar','luna','cruce:2'));
  corre(s,3);assert.ok(!ordenar(s,'disolver',[0]));assert.ok(ordenar(s,'disolver',[2]));
});
test('con diez mil personas se mandan escuadrones y la calle se vacía del todo',()=>{
  const s=newGame('diezmil',null,3);assert.ok(ordenar(s,'desplegar',s.mando.plan));assert.equal(s.cops.length,1300);assert.ok(s.mando.equipos.every(e=>e.n>=50));assert.equal(newGame('diezmilmadrid',null,3).mando.plan.grupos.reduce((n,g)=>n+g.n,0),1000);assert.ok(s.mando.prohibidas.every(i=>s.mando.salidas[i]));
  corre(s,30);const t=performance.now();for(let i=0;i<120;i++)step(s,{x:0,y:0,run:false});assert.ok((performance.now()-t)/120<20);
  corre(s,300,s=>s.mando.orden.k==='disolver');assert.ok(ordenar(s,'disolver',s.mando.salidas.map((_,i)=>i)));corre(s,300);assert.equal(s.ended?.kind,'dispersada');assert.ok(s.mando.calle>9000);assert.ok(load(save({...s,ended:null})));
});
test('en una mani grande no hay grupos de menos de cincuenta y en una pequeña sí',()=>{
  for(const g of [1000,1500,3000,10000])assert.ok(planPara(g).grupos.every(q=>q.n>=50),'con '+g);assert.ok(planPara(100).grupos.every(q=>q.n<50));
  const q=saneaPlan({grupos:[{id:'ruiz',unidad:'normal',n:20},{id:'soto',unidad:'normal',n:70}]},10000);assert.deepEqual(q.grupos.map(g=>g.n),[70]);
});
test('el camino por el mapa evita la calle que ocupa la mani',()=>{
  const s=turno(),largo=trayecto(s,-20,LEVELS.turno.cordon),corto=trayecto(s,LEVELS.turno.cordon,LEVELS.turno.cordon+10);assert.ok(largo.metros>corto.metros*3);assert.ok(largo.calles.length>4&&largo.calles.some(c=>c.name));
});
