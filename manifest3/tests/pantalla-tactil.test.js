import test from 'node:test';import assert from 'node:assert/strict';
import {ACCIONES} from '../src/acciones.js';import {DE_VOZ,HUECOS,ranuras,vacias,nombreDe} from '../src/fijadas.js';import {trazoDe} from '../src/dibujos.js';import {empuje,RADIO} from '../src/palanca.js';
const o=(...l)=>l.map(k=>({k})),ks=l=>l.map(q=>q?.k||'');
test('todo lo que puede salir abajo tiene dibujo y nombre',()=>{
  for(const k of [...ACCIONES.map(a=>a.id),...DE_VOZ,'venid','volved','bailad','coger','rescue','help','calm'])assert(trazoDe(k),k);
  for(const k of [...ACCIONES.map(a=>'hacer:'+a.id),...DE_VOZ,'grupo','bailad'])assert(nombreDe(k),k);
});
test('cada cosa conserva su hueco aunque otras vengan y se vayan',()=>{
  let r=ranuras([]);assert.deepEqual(r.puestas,vacias());
  r=ranuras(o('a','b'));assert.deepEqual(ks(r.puestas),['a','b','','']);
  r=ranuras(o('b'),r.memoria);assert.deepEqual(ks(r.puestas),['','b','','']);
  r=ranuras(o('c','b'),r.memoria);assert.deepEqual(ks(r.puestas),['','b','c','']);
  r=ranuras(o('b','a','c'),r.memoria);assert.deepEqual(ks(r.puestas),['a','b','c','']);
  r=ranuras(o('d','e','c','b'),r.memoria);assert.equal(r.puestas.filter(Boolean).length,HUECOS);assert.equal(ks(r.puestas)[1],'b');assert.equal(ks(r.puestas)[2],'c');
});
test('la palanca no hace nada en el centro y corre al pasar el borde',()=>{
  assert.deepEqual(empuje(3,3),{x:0,y:0,run:false});const a=empuje(RADIO*.8,0);assert(a.x>0&&!a.y&&!a.run);assert(empuje(0,-RADIO*2).run);assert(empuje(0,-RADIO).y<0);
});
