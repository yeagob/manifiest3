import test from 'node:test';
import assert from 'node:assert/strict';
import {SECCIONES,seccionDe,FRENTE} from '../src/seccion.js';
import {ornato} from '../src/ornato.js';
const tramos=[{x0:-60,x1:0,id:'atras'},{x0:0,x1:60,id:'papel'},{x0:60,x1:120,id:'plaza'}],cruces=[{x0:30,x1:36,w:6,i:4,x:33,tipo:'calle'}],base={tramos,cruces,muros:[{x:10,w:4}],lotes:[],objetos:[],min:-60,max:120};
test('la calle de siempre no cambia y la ancha acaba igual de grande delante y al fondo',()=>{
  const {estrecha:a,ancha:b}=SECCIONES;assert.equal(seccionDe({}),a);assert.equal(seccionDe({calle:'ancha'}),b);
  for(const y of [-.3,0,3,6])assert(Math.abs(a.sc(y)-(.5+.5*y/6))<1e-9);assert.equal(b.sc(FRENTE),1);assert(Math.abs(b.sc(b.fachada)-a.sc(a.fachada))<1e-6);
});
test('todo lo que adorna la calle ancha queda detrás de la calzada, y la de siempre va sin adornos',()=>{
  assert.equal(ornato({sec:SECCIONES.estrecha,...base}).piezas.length,0);const {piezas}=ornato({sec:SECCIONES.ancha,...base});assert(piezas.length>10);
  for(const q of piezas){assert(q.y<0,q.k);if(q.k==='coche'&&q.o.ang!==Math.PI/2){assert(q.x<60,'coche en la plaza');assert(q.x<30||q.x>36,'coche en el cruce');assert(Math.abs(q.x-10)>3,'coche ante el muro libre');}}
});
