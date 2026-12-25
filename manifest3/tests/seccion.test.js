import test from 'node:test';
import assert from 'node:assert/strict';
import {SECCION,FRENTE,FACHADA,BORDILLO,PIE,JUNTO,ACERA,APARCA,CARRIL,enAcera,alPie} from '../src/seccion.js';
import {ornato,obras} from '../src/ornato.js';
import {LEVELS} from '../src/levels.js';
const tramos=[{x0:-60,x1:0,id:'atras'},{x0:0,x1:60,id:'papel'},{x0:60,x1:120,id:'plaza'}],cruces=[{x0:30,x1:36,w:6,i:4,x:33,tipo:'calle'}],zona=[{k:'obra',x:48},{k:'escombros',x:50},{k:'obra',x:52}],base={tramos,cruces,muros:[{x:10,w:4}],lotes:[],objetos:zona,min:-60,max:120},de=(l,k)=>l.filter(q=>k.test(q.k==='objeto'?q.o.k:q.k));
test('la calle va de la fachada al frente en orden y el frente conserva su tamaño',()=>{
  const l=[FACHADA,PIE,JUNTO,ACERA,BORDILLO,CARRIL[0],APARCA,CARRIL[1],FRENTE];l.forEach((y,i)=>assert(!i||y>l[i-1],String(y)));
  assert.equal(SECCION.sc(FRENTE),1);assert(SECCION.sc(FACHADA)>.45);assert(enAcera({y:ACERA})&&!enAcera({y:APARCA}));assert(alPie({y:JUNTO})&&!alPie({y:APARCA}));
});
test('todo lo que adorna la calle queda detrás de la calzada',()=>{
  const {piezas}=ornato(base);assert(piezas.length>20);
  for(const q of piezas){assert(q.y<.2,q.k);if(q.k==='coche'){assert(q.x<60,'coche en la plaza');assert(q.x<30||q.x>36,'coche en el cruce');assert(Math.abs(q.x-10)>3,'coche ante el muro libre');assert(Math.abs(q.x-50)>4,'coche en la obra');}}
});
test('hay más árboles que farolas, alguna boca de incendios y nada tapa un muro libre',()=>{
  const {piezas,alcorques}=ornato(base),a=de(piezas,/^arbol/);assert(a.length>=12);assert.equal(alcorques.length,a.length);assert(a.length>de(piezas,/^farola/).length);assert(de(piezas,/^boca$/).length>=1);
  for(const q of a)assert(Math.abs(q.x-10)>2.5,String(q.x));assert(new Set(a.map(q=>q.k)).size>=3);
});
test('los escombros de las misiones salen de una zona en obras con conos y aviso',()=>{
  assert.equal(obras(zona).length,1);const {piezas,zanjas}=ornato(base);assert.equal(zanjas.length,1);assert.equal(de(piezas,/^cono$/).length,2);assert.equal(de(piezas,/^(aviso|arena)$/).length,2);
  for(const k in LEVELS)for(const z of obras(LEVELS[k].objects))assert(z.x1-z.x0<9,k);
});
