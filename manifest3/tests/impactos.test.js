import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {planPara} from '../src/fuerza.js';
import {wound} from '../src/policia.js';
import {impacto,CON,ZONAS} from '../src/impactos.js';
const corre=(s,t,hasta=()=>false)=>{for(let i=0;i<t*30&&!s.ended&&!hasta(s);i++)step(s,{x:0,y:0,run:false});return s;};
const adulta=s=>s.people.find(p=>p.role==='mani'&&!p.kid&&p.id!==s.ctrl);

test('una herida dice a quién, quién, con qué, dónde y cómo de grave',()=>{
  const s=newGame('turno',null,3);ordenar(s,'desplegar',planPara(100));const p=adulta(s),c=s.cops[0];wound(s,p,{por:c,con:'porra'});
  const [r]=s.impactos;assert.deepEqual(r.a,{bando:'mani',id:p.id});assert.deepEqual(r.por,{bando:'policia',id:c.id});assert.equal(r.con,'porra');assert.equal(r.grave,2);assert.ok(ZONAS.includes(r.zona));assert.equal(r.orden,true);assert.equal(r.graba,'');
});
test('si alguien lo graba, se apunta quién',()=>{
  const s=newGame('turno',null,3);ordenar(s,'desplegar',planPara(100));const p=adulta(s);p.pose='record';wound(s,s.people.find(q=>q!==p&&!q.kid&&q.id!==s.ctrl&&q.role==='mani'&&Math.abs(q.x-p.x)<10),{con:'porra'});assert.ok(s.impactos[0].graba);
});
test('a las criaturas nunca les alcanza nada',()=>{
  const s=newGame('turno',null,3);assert.equal(impacto(s,{id:'x',kid:true,x:0,y:0,role:'mani'},{con:'gas'}),null);assert.equal(s.impactos.length,0);
});
test('cada persona herida en una carga queda anotada una vez como herida',()=>{
  const s=newGame('turno',null,7);ordenar(s,'desplegar',planPara(100));corre(s,200,s=>s.mando.orden.k==='disolver');for(let i=0;i<3;i++){ordenar(s,'mandar','ruiz','cargar');corre(s,14);}
  const l=s.impactos.filter(r=>r.a.bando==='mani'&&r.grave>1);assert.ok(l.length);assert.deepEqual(l.map(r=>r.a.id).sort(),[...s.stats.hurt].sort());assert.ok(s.impactos.every(r=>CON.includes(r.con)&&ZONAS.includes(r.zona)));
  const h=s.cops.filter(c=>c.herido||c.baja==='herido').map(c=>c.id).sort();assert.deepEqual(s.impactos.filter(r=>r.a.bando==='policia'&&r.grave>1).map(r=>r.a.id).sort(),h);
});
test('los impactos se guardan con la partida',()=>{
  const s=newGame('turno',null,3);ordenar(s,'desplegar',planPara(100));wound(s,adulta(s),{con:'caida'});assert.deepEqual(load(save(s)).impactos,s.impactos);
});
