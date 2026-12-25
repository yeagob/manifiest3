import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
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
  const l=Object.values(AGENTES);assert.equal(l.length,500);assert.equal(new Set(l.map(a=>a.name)).size,500);assert.ok(l.every(a=>a.frase&&a.temple&&a.age));
  assert.equal(Object.keys(LIDERES).length,24);Object.keys(LIDERES).forEach((id,i)=>assert.ok(AGENTES['m'+i*6].name.endsWith(LIDERES[id]),AGENTES['m'+i*6].name+' y '+LIDERES[id]));
});
test('la fuerza depende del tamaño de la mani: treinta agentes con cien personas y quinientos con diez mil',()=>{
  const a=recursos(100),b=recursos(10000);assert.equal(a.agentes,30);assert.equal(b.agentes,500);assert.equal(recursos(90000).agentes,500);assert.ok(!a.dotacion.pelotas&&!a.dotacion.gas&&b.dotacion.pelotas&&b.dotacion.gas);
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
