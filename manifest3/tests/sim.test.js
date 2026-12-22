import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/sim.js';
import {get,lead,block,column,total,able,holds,has,mine,atHead} from '../src/nucleo.js';
import {CAST,byId,FEARS,MOTIVES} from '../src/cast.js';
import {who,crew,KINDS} from '../src/gente.js';
import {OBJETOS} from '../src/objetos.js';
import {LEVELS,ORDEN,APARTE} from '../src/levels.js';
import {RUTAS} from '../src/rutas.js';
import {STAGES,stage} from '../src/etapas.js';
import {ACCIONES,act,actionsOf} from '../src/acciones.js';
import {ordenar,ORDENES} from '../src/ordenes.js';
import {startCharge} from '../src/policia.js';
const run=(s,t,i)=>{for(let k=0;k<t*30&&!s.ended;k++){s.ev=null;G.step(s,i);}};
const nueva=(l='grande',seed=5)=>{const s=G.newGame(l,null,seed);s.ev=null;return s;};
const put=(s,id,x,y=3)=>Object.assign(get(s,id),{x,y,ox:x,oy:y,ord:'sola',stay:true});

test('cada persona con nombre tiene vida, miedo, motivo e historia propios',()=>{
  const why=new Set(),fears=new Set();
  for(const c of CAST){assert(FEARS[c.fear]&&MOTIVES[c.motive],c.id);assert.equal(c.story.length,3);assert(c.fearText&&c.hint&&c.age>17);why.add(c.why);fears.add(c.fearText);c.items.forEach(i=>assert(OBJETOS[i],i));}
  assert.equal(why.size,CAST.length);assert.equal(fears.size,CAST.length);
});
test('la gente generada también tiene identidad completa y grupo',()=>{
  const ids=LEVELS.grande.blocks.flatMap(b=>crew(b));assert(ids.length>9500);assert.equal(new Set(ids).size,ids.length);
  for(const i of ids){const c=who(i);assert(c.name&&c.job&&c.why&&c.fearText&&c.story.every(Boolean)&&c.pan,i);c.items.forEach(k=>assert(OBJETOS[k],k));}
  assert(ids.filter(i=>who(i).mate).length/ids.length>.8);
});
test('las criaturas no llevan nada peligroso ni van en bloques de riesgo',()=>{
  for(const L of Object.values(LEVELS))for(const b of L.blocks)for(const i of crew(b)){const c=who(i);if(!c.kid)continue;assert.equal(b.kind,'familias');assert(!c.items.some(k=>['mechero','liquido','piedra','spray'].includes(k)));}
});
test('todas las misiones tienen ruta, objetivos y alguien al frente',()=>{
  for(const l of [...ORDEN,...APARTE]){const s=nueva(l);assert(RUTAS[l]&&STAGES[l].length>=4,l);assert.equal(s.ctrl,LEVELS[l].lead);assert(mine(s,lead(s)),l);for(const b of LEVELS[l].blocks)assert(KINDS[b.kind],b.kind);}
});
test('solo se carga la gente cercana y al volver se la recuerda',()=>{
  const s=nueva();assert(total(s)>9500);assert(s.people.filter(p=>p.role==='mani').length<1300);
  const p=s.people.find(p=>p.b==='batucada'&&who(p.id).extra);p.known=2;p.activism=91;const id=p.id;
  ordenar(s,'zona','cola');run(s,1);assert.equal(get(s,id),undefined);assert(lead(s).b==='cola');
  ordenar(s,'zona','batucada');run(s,1);assert.equal(get(s,id).known,2);assert.equal(get(s,id).activism,91);
});
test('gritar desde la cabeza mueve toda la mani y pararla la detiene',()=>{
  const s=nueva('vispera');s.stage=2;assert(atHead(s,lead(s)));const x=block(s,'cabeza').x;ordenar(s,'grito','vamos');run(s,6);assert(block(s,'cabeza').x>x+2);
  const h=G.headOf(s,block(s,'cabeza'));if(h.id!==s.ctrl)ordenar(s,'controlar',h.id);ordenar(s,'grito','parad');run(s,3);const y=block(s,'cabeza').x;run(s,3);assert(Math.abs(block(s,'cabeza').x-y)<.3);
});
test('quien lleva un grupo puede pedirle que le siga y que vuelva',()=>{
  const s=nueva();const p=s.people.find(p=>p.b==='vecindario'&&G.leads(p)&&G.pandilla(p).length>2);assert(ordenar(s,'controlar',p.id));assert(ordenar(s,'gente','venid'));assert(G.following(s));
  ordenar(s,'gente','volved');assert(!G.following(s));
});
test('en una misión solo se maneja a su grupo',()=>{const s=nueva('compas');const p=s.people.find(p=>p.b!=='batucada'&&p.role==='mani'&&able(p));assert.equal(ordenar(s,'controlar',p.id),false);assert.notEqual(s.ctrl,p.id);});
test('hablar revela la historia y sube el activismo',()=>{const s=nueva('gatos');s.stage=1;const p=get(s,'monica'),v=p.activism;const a=lead(s);Object.assign(a,{x:p.x-.5,y:p.y,ox:p.x-.5,oy:p.y});for(const q of s.people)if(q!==p&&q!==a&&q.role==='mani')q.talkAt=s.time;assert(ordenar(s,'hablar'));for(let i=0;i<60&&!s.ev;i++)G.step(s);assert.equal(s.ev.k,'dialogo');assert(p.activism>v);assert.equal(p.known,1);});
test('el motivo acertado convence más que el errado',()=>{
  const L=Object.keys(MOTIVES),r=[true,false].map(ok=>{const s=nueva('papel');const p=s.people.find(p=>p.role==='calle'),m=who(p.id).motive;s.ev={k:'argue',id:p.id,car:null};ordenar(s,'responder',ok?L.indexOf(m):L.findIndex(k=>k!==m));return p;});
  assert.equal(r[0].role,'mani');assert.equal(r[1].role,'calle');
});
test('el miedo sin escuchar acaba en abandono y escuchado se afronta',()=>{for(const oye of [true,false]){const s=nueva('vispera');s.stage=2;const p=get(s,'felipe');p.doubt=5;p.doubtWhy=who('felipe').fear;if(oye){s.ev={k:'calm',id:'felipe',opts:[p.doubtWhy,'x','y']};ordenar(s,'responder',0);assert(p.faced&&!p.doubt);}else {run(s,20);assert.equal(p.role,'gone');}}});
test('un suceso abierto detiene la partida hasta responder',()=>{const s=G.newGame('papel',null,3);assert.equal(s.ev.k,'brief');G.step(s);assert.equal(s.tick,0);ordenar(s,'responder',0);G.step(s);assert.equal(s.tick,1);});
test('pasar un objeto lo cambia de manos y el DNI no se da',()=>{
  const s=nueva('papel'),a=lead(s),p=s.people.find(p=>p.role==='mani'&&p!==a&&able(p)&&!p.kid&&Math.hypot(p.x-a.x,p.y-a.y)<2.5);a.items=['dni','bocina'];p.items=[];
  assert.equal(ordenar(s,'pasar','dni',p.id),false);assert(ordenar(s,'pasar','bocina',p.id));assert(holds(p,'bocina')&&!holds(a,'bocina'));
});
test('la sentada protege y detiene una carga',()=>{const s=nueva();startCharge(s,30);assert(s.charge);for(const b of column(s))b.st='sienta';s.pace=0;run(s,8);assert.equal(s.charge,null);});
test('si nadie tiene lo que pide la misión, alguien del grupo lo aporta',()=>{const s=nueva('papel');for(const p of s.people)p.items=p.items.filter(k=>k!=='cartel');run(s,3);assert(s.people.some(p=>mine(s,p)&&holds(p,'cartel')));});
test('todas las acciones se pueden hacer sin romper la partida',()=>{
  for(const q of ACCIONES){const s=nueva('grande');if(q.id==='parar'){s.traffic=1;s.gate=60;block(s,'cabeza').x=113;}const a=lead(s);a.items=Object.keys(OBJETOS);a.tag='';a.activism=95;act(s,q.id,a);run(s,4);assert(Number.isFinite(s.tension+s.ambient),q.id);}
  const s=nueva();assert(actionsOf(s,lead(s)).length<=4);
});
test('las órdenes solo llevan texto y números',()=>{assert.equal(ordenar(nueva(),'inventada'),false);assert(Object.keys(ORDENES).length>10);});
test('la misma semilla da la misma partida y guardar la conserva',()=>{
  const s=nueva('papel'),t=nueva('papel');run(s,4);run(t,4);assert.equal(G.save(s),G.save(t));const u=G.load(G.save(s));run(s,4);run(u,4);assert.deepEqual(JSON.parse(G.save(u)),JSON.parse(G.save(s)));assert.equal(G.load('{}'),null);assert.equal(G.load('x'),null);
});
test('nada produce valores inválidos',()=>{const s=nueva();run(s,20);for(const p of s.people)assert(Number.isFinite(p.x+p.y+p.energy+p.fear),p.id);for(const b of s.blocks)assert(!b.on||Number.isFinite(b.x+b.len+b.en),b.id);assert(stage(s));});
