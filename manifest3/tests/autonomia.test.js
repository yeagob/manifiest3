import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step} from '../src/sim.js';
import {get,lead,block,grupo} from '../src/nucleo.js';
import {LEVELS} from '../src/levels.js';
import {autonomo,autonomiaStep,DE_BLOQUE,DE_PANDILLA} from '../src/autonomia.js';
const DT=1/30;
const nueva=(l,seed=7)=>{const s=newGame(l,null,seed);s.ev=null;return s;};
const solo=(s,n,ver)=>{for(let i=0;i<n;i++){s.time+=DT;s.tick++;autonomiaStep(s,DT);ver?.(s);}return s;};
const juego=(s,n)=>{for(let i=0;i<n&&!s.ended;i++){if(s.ev)s.ev=null;step(s);}return s;};
test('el mismo azar da el mismo resultado',()=>{
  const a=juego(nueva('papel'),900),b=juego(nueva('papel'),900);assert.equal(JSON.stringify(a),JSON.stringify(b));
});
test('quien lleva un bloque decide qué es autónomo',()=>{
  const s=nueva('papel');assert.equal(autonomo(s,'vecindario'),false);assert.equal(autonomo(s,'batucada'),true);
  const g=nueva('grande');assert.equal(autonomo(g,lead(g).b),false);assert.equal(autonomo(g,'batucada'),true);
  assert.equal(autonomo(g,'batucada',['batucada','cola']),false);assert.equal(autonomo(g,lead(g).b,['batucada']),true);
  g.asientos=[{foco:['batucada']},{foco:['cola']}];assert.equal(autonomo(g,'batucada'),false);assert.equal(autonomo(g,'cola'),false);assert.equal(autonomo(g,'familias'),true);
});
const suave=k=>!!DE_PANDILLA.find(c=>c.id===k).suave;
test('ningún bloque llevado actúa entero ni gasta nada, y no se mueve quien se maneja, ni su pandilla',()=>{
  for(const l of ['papel','compas','corro','tapadas','grande']){
    const s=nueva(l);let n=0;const g=grupo(lead(s));
    solo(s,9000,s=>{const e=s.autonomia.activo;if(e){n++;assert.ok(autonomo(s,e.b));}for(const r of s.autonomia.recados){n++;assert.ok(suave(r.k)||autonomo(s,get(s,r.id).b));assert.ok(!g.includes(r.id));}});
    assert.ok(n>0,l);for(const q of s.shows)assert.ok(autonomo(s,q.b));
  }
});
test('con todos los bloques llevados solo queda lo suave',()=>{
  const s=nueva('papel');s.asientos=[{id:'a',foco:s.blocks.map(b=>b.id),ctrl:s.ctrl,eye:s.eye,ev:null,talk:null}];const m=s.marks.length;
  solo(s,3000,s=>assert.ok(!s.autonomia.activo&&s.autonomia.recados.every(r=>suave(r.k))));assert.equal(s.marks.length,m);
});
test('en compañía respeta a las personas y grupos de cada asiento',()=>{
  const s=nueva('grande'),q=s.people.find(p=>p.b==='batucada'&&p.role==='mani');s.asientos=[{foco:['cabeza'],ctrl:s.ctrl,eye:s.eye,talk:null},{foco:['batucada'],ctrl:q.id,eye:q.x,talk:null}];s.ctrl='';let n=0;
  solo(s,9000,s=>{const e=s.autonomia.activo;if(e){n++;assert.ok(!['cabeza','batucada'].includes(e.b));}for(const r of s.autonomia.recados){n++;assert.ok(suave(r.k)||!['cabeza','batucada'].includes(get(s,r.id).b));}});assert.ok(n>0);
});
test('no cuenta hechos',()=>{
  for(const l of ['papel','compas','cuidar','grande']){const s=nueva(l);solo(s,9000);assert.deepEqual(s.deeds,{});assert.deepEqual(s.segDeeds,{});}
});
test('gasta objetos de verdad y suelta a la persona al acabar',()=>{
  const s=nueva('compas'),p=s.people.find(p=>p.b==='vecindario'&&!p.kid&&p.role==='mani');
  p.items=['cartel'];p.cant={};p.pose='';s.marks=[];s.autonomia={bloque:99,pandilla:99,esperas:{},activo:null,recados:[{id:p.id,k:'cartel',x:p.x,y:1.1,t:0,va:true}]};p.stay=true;
  solo(s,300);assert.equal(p.cant.cartel,5);assert.equal(s.marks[0].k,'cartel');assert.equal(p.stay,false);assert.equal(p.pose,'');
});
test('dar mueve el objeto con lo que le queda',()=>{
  const s=nueva('compas'),l=s.people.filter(p=>p.b==='vecindario'&&!p.kid&&p.role==='mani'),p=l.find(p=>grupo(p).some(i=>i!==p.id&&l.some(q=>q.id===i))),q=l.find(q=>q!==p&&grupo(p).includes(q.id));
  for(const i of grupo(p)){const r=get(s,i);if(r&&r!==p&&r!==q)r.kid=true;}
  p.items=['panfleto'];p.cant={panfleto:3};q.items=[];q.cant={};q.x=p.x+1;q.y=p.y;const c=DE_PANDILLA.find(c=>c.id==='dar');
  assert.ok(c.puede(s,p));c.hacer(s,p);assert.deepEqual(p.items,[]);assert.deepEqual(q.items,['panfleto']);assert.equal(q.cant.panfleto,3);
});
test('al tomar el control de alguien ocupado, queda libre',()=>{
  const s=nueva('grande'),p=s.people.find(p=>p.b!==lead(s).b&&p.role==='mani'&&!p.kid);
  p.stay=true;p.pose='dance';s.autonomia={bloque:99,pandilla:99,esperas:{},activo:null,recados:[{id:p.id,k:'bailar',x:p.x,y:p.y,t:1,va:false}]};s.ctrl=p.id;
  autonomiaStep(s,DT);assert.deepEqual(s.autonomia.recados,[]);assert.equal(p.stay,false);assert.equal(p.pose,'');
});
test('el estado sobrevive a JSON a media partida',()=>{
  const a=juego(nueva('papel'),600),b=JSON.parse(JSON.stringify(a));
  juego(a,600);juego(b,600);assert.equal(JSON.stringify(a),JSON.stringify(b));
});
test('una sentada termina y el bloque vuelve a andar',()=>{
  const s=nueva('compas'),b=block(s,'familias'),c=DE_BLOQUE.find(c=>c.id==='sentarse');s.tension=80;b.st='anda';assert.ok(c.puede(s,b));
  c.hacer(s,b);s.autonomia={bloque:99,pandilla:99,esperas:{},activo:{b:b.id,k:'sentarse',t:0},recados:[]};solo(s,60);assert.equal(b.st,'sienta');solo(s,150);assert.equal(b.st,'anda');
});
test('ningún bloque se queda parado para siempre',()=>{
  const s=nueva('compas');s.tension=75;const t={};let peor=0;
  for(let i=0;i<2700&&!s.ended;i++){if(s.ev)s.ev=null;step(s);s.tension=Math.min(80,Math.max(70,s.tension));for(const b of s.blocks)if(b.on&&autonomo(s,b.id)){t[b.id]=b.st==='sienta'||b.st==='corro'?(t[b.id]||0)+DT:0;peor=Math.max(peor,t[b.id]);}}
  assert.ok(peor<20,'parado '+peor);
});
test('el coste no crece con el tamaño de la mani',()=>{
  const mide=l=>{const s=nueva(l);solo(s,600);const t=performance.now();solo(s,12000);return (performance.now()-t)/12000;};
  const chica=mide('papel'),grande=mide('grande');console.log('ms por paso',chica.toFixed(4),grande.toFixed(4),'bloques',LEVELS.papel.blocks.length,LEVELS.grande.blocks.length);assert.ok(grande<.2);
});
