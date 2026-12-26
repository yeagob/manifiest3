import test from 'node:test';
import assert from 'node:assert/strict';
import {esquivar,aparcados,despejado} from '../src/estorbos.js';
const coches=aparcados([{k:'coche',x:10,y:-.75,o:{ang:0}},{k:'arbol0',x:14,y:-2.4,o:{ang:0}}]);
const anda=(p,m)=>{for(let i=0;i<600&&Math.hypot(m.x-p.x,m.y-p.y)>.2;i++){const d=esquivar(p,{x:m.x-p.x,y:m.y-p.y},coches),n=Math.hypot(d.x,d.y);p.x+=d.x/n*.06;p.y+=d.y/n*.06;assert(!(Math.abs(p.x-10)<2.1&&Math.abs(p.y+.75)<.7),'atraviesa el coche');}return p;};
test('se rodea un coche aparcado para subir a la acera, para bajar y para ir por la calzada',()=>{
  assert.equal(coches.length,1);
  for(const [a,b] of [[[10.4,2],[10,-3]],[[9,-3],[10.5,2]],[[4,-.75],[16,-.75]],[[16,-.6],[4,-.9]],[[8,-3],[11.5,3]]]){const p=anda({x:a[0],y:a[1]},{x:b[0],y:b[1]});assert(Math.hypot(p.x-b[0],p.y-b[1])<=.2,a+' '+b);}
});
test('lejos de los coches no cambia el paso y nadie elige como destino el interior de uno',()=>{
  const i={x:1,y:0,run:true};assert.equal(esquivar({x:0,y:3},i,coches),i);const w=despejado({x:10,y:-.5},coches);assert(w.y>0);assert(despejado({x:10,y:-1.2},coches).y<-1.5);
});
