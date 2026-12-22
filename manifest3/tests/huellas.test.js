import test from 'node:test';
import assert from 'node:assert/strict';
import {MANIS,maniDe} from '../src/manis.js';
import {validar} from '../src/formato.js';
import {empezarParte,resumir,limpiarResultado,cerrarJornada,limpiarCarry} from '../src/huellas.js';
import * as G from '../src/sim.js';
import {get} from '../src/nucleo.js';
import {bot} from './bot.js';
const pasa=(o)=>JSON.parse(JSON.stringify(o));
const jugar=(doc,equipo,huellas=[],carry=null,max=600)=>{const s=empezarParte({doc,equipo,semilla:11,huellas,carry});bot(s,'calma',max);return s;};
const entrega=(doc,equipo,s)=>({equipo,resultado:limpiarResultado(pasa(resumir(s)),doc,equipo)});
const vacio={final:{kind:'mision'}};
test('las manis en compañía son válidas y caben en la base de datos',()=>{for(const m of MANIS){const v=validar(maniDe(m.id));assert(v.vale,m.id+JSON.stringify(v.avisos));assert.equal(v.doc.id,m.id);assert(JSON.stringify(v.doc).length<65536);}assert.equal(maniDe('nada'),null);});
for(const m of MANIS.slice(0,2))test('cada equipo termina «'+m.name+'» con las huellas de los anteriores',()=>{
  const doc=maniDe(m.id),l=[];
  for(const e of doc.equipos){const s=jugar(doc,e.id,l);assert.equal(s.ended?.kind,'mision',e.id+' '+s.stage+' '+JSON.stringify(s.ev));l.push(entrega(doc,e.id,s));}
  const c=cerrarJornada(doc,l);assert.equal(c.equipos.filter(e=>e.jugado).length,doc.equipos.length);assert(['oye','aguanta'].includes(c.kind),c.kind);assert(JSON.stringify(l).length<60000*l.length);
  const s=empezarParte({doc,equipo:doc.equipos[0].id,semilla:3,carry:limpiarCarry(pasa(c.carry))});assert(Object.keys(c.carry).length);G.step(s);
});
test('lo que deja un equipo lo encuentra el siguiente',()=>{
  const doc=maniDe('c-barrioentero'),r=limpiarResultado({...vacio,med:{tension:40,local:20},ruta:['imprenta','solaria','plaza'],marcas:[['cartel',50,0,1],['tiza',52,3,2]],muros:[[0,2]],objetos:[[0,'dead'],[1,'bar']],locales:[[0,'roto'],[0,'quemado'],[1,'pintado'],['length','roto'],[999,'roto']],sumadas:[['familias','calle3']]},doc,'acera');
  const antes=empezarParte({doc,equipo:'cuidados',semilla:5}),s=empezarParte({doc,equipo:'cuidados',semilla:5,huellas:[{equipo:'acera',resultado:r}]});
  assert.equal(s.marks.length,2);assert.equal(s.walls[0].art,2);assert(s.objects[0].dead&&s.objects[1].bar);assert.equal(s.route[1],'solaria');assert.deepEqual(r.locales,[[0,'roto'],[1,'pintado']]);assert(s.locales[0].roto&&!s.locales[0].quemado&&s.locales[1].pintado&&!antes.locales[0].roto);assert.equal(s.tension,antes.tension+20);assert.equal(get(s,'calle3').b,'familias');assert.equal(s.people.filter(p=>p.id==='calle3').length,1);
  const q=resumir(s);assert.deepEqual([q.marcas,q.muros,q.objetos,q.locales,q.sumadas,q.med.tension],[[],[],[],[],[],0]);s.locales[0].quemado=true;assert.deepEqual(resumir(s).locales,[[0,'quemado']]);assert.deepEqual(G.load(G.save(s)).heredado,pasa(s.heredado));
});
test('las huellas no dejan sin objetivos a quien viene después',()=>{
  const doc=maniDe('c-barrioentero'),r=limpiarResultado({...vacio,muros:[0,1,2,3].map(i=>[i,1]),objetos:[0,1,2,3,4].map(i=>[i,'dead'])},doc,'cabecera'),s=empezarParte({doc,equipo:'acera',semilla:5,huellas:[{equipo:'cabecera',resultado:r}]});
  assert.equal(s.walls.filter(w=>w.art<0).length,1);
  const d=maniDe('c-trespulsos');d.equipos[0].objetivos.unshift({t:'hacer',k:'pitada',n:1},{t:'hacer',k:'barricada',n:1});const q=limpiarResultado({...vacio,ruta:[null,'callejones'],objetos:d.nivel.objects.map((o,i)=>[i,'dead'])},d,'grupo-2'),z=empezarParte({doc:d,equipo:'grupo-1',semilla:5,huellas:[{equipo:'grupo-2',resultado:q}]});
  assert.equal(z.route[1],null);assert.equal(z.objects.filter(o=>!o.dead).length,1);
});
test('un resultado inventado se limpia o se rechaza',()=>{
  const doc=maniDe('c-barrioentero');for(const x of [null,1,'x',[],{},{final:{kind:'__proto__'}}])assert.equal(limpiarResultado(x,doc,'acera'),null);assert.equal(limpiarResultado(vacio,doc,'nadie'),null);
  const r=limpiarResultado({final:{kind:'mision',score:1e99,lost:NaN},med:{local:1e9,ambient:'<b>'},hechos:{constructor:5,cartel:1e9,'<img>':1},marcas:[['constructor',1],['cartel',Infinity],['cartel',9e9,-5,99]],muros:[['__proto__',1],[0,99],[0,1]],objetos:[[0,'<b>'],[99,'dead']],sumadas:[['cabeza','eli'],['cabeza','calle1'],['cola','calle1']],ruta:['<b>'],mem:{manuel:{activism:1e9,extra:'<b>'},eli:{valor:1},__proto__:{}}},doc,'acera');
  assert.equal(r.final.score,20000);assert.equal(r.med.local,100);assert.deepEqual(r.hechos,{cartel:999});assert.equal(r.marcas.length,1);assert.deepEqual(r.muros,[[0,4]]);assert.deepEqual(r.objetos,[]);assert.deepEqual(r.sumadas,[['cabeza','calle1']]);assert.deepEqual(Object.keys(r.mem),['manuel']);assert.equal(r.mem.manuel.activism,100);assert(!JSON.stringify(r).includes('<'));
  const s=empezarParte({doc,equipo:'cabecera',semilla:1,huellas:[{equipo:'acera',resultado:r}]});for(let i=0;i<60;i++){s.ev=null;G.step(s);}assert(s.people.every(p=>Number.isFinite(p.x+p.y)));
});
test('sin jugadas la jornada se cierra a oscuras',()=>{assert.equal(cerrarJornada(maniDe('c-trespulsos'),[]).kind,'negro');});
