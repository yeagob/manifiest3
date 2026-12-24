import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {LEVELS} from '../src/levels.js';
import {AGENTES,EQUIPOS} from '../src/agentes.js';
import {PLAN,FURGONES,saneaPlan,opcionesCharla,equipo,deEquipo,medidas,parte,cronicaMando,reservaX} from '../src/mando.js';
const turno=(seed=7,plan=PLAN)=>{const s=newGame('turno',null,seed);ordenar(s,'desplegar',plan);return s;};
const corre=(s,t,hasta=()=>false,cada=()=>{})=>{for(let i=0;i<t*30&&!s.ended&&!hasta(s);i++){step(s,{x:0,y:0,run:false});cada(s);}return s;};
const cola=s=>Math.min(...s.blocks.filter(b=>b.on).map(b=>b.x-b.len)),cabeza=s=>s.blocks.find(b=>b.kind==='cabeza').x;
const espera=s=>corre(s,200,s=>s.mando.orden.k==='disolver');

test('hay cinco equipos de seis agentes con su nombre y ninguno se repite',()=>{
  assert.equal(EQUIPOS.length,5);assert.ok(EQUIPOS.every(e=>e.gente.length===6));
  const l=Object.values(AGENTES);assert.equal(l.length,30);assert.equal(new Set(l.map(a=>a.name)).size,30);assert.ok(l.every(a=>a.frase&&a.temple));
});
test('un despliegue roto se arregla y los furgones siempre suman lo mismo',()=>{
  for(const p of [undefined,{},{ruiz:'tejado',furgones:{detras:9,delante:9}},{furgones:{detras:-4}}]){const q=saneaPlan(p);assert.ok(EQUIPOS.every(e=>['detras','delante','reserva'].includes(q[e.id])));assert.equal(q.furgones.detras+q.furgones.delante+q.furgones.reserva,FURGONES);}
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
