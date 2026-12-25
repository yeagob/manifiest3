import test from 'node:test';
import assert from 'node:assert/strict';
import {EFECTOS,CAPAS,efecto,efectosStep,pintarEfecto,pintarGas,pintarDisparo,pintarLuces} from '../src/particulas.js';
import {vehiculoDe,encendidas,claseDe,tieneDe,cocheDe} from '../src/dotacion.js';
import {newGame,step} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
const pinta=f=>{const l=[];f((...a)=>l.push(a));return l;};
test('un efecto dura lo suyo y no cambia las reglas',()=>{
  const s={time:10};for(const k of Object.keys(EFECTOS))efecto(s,k,3,2);efecto(s,'nada',3,2);assert.equal(s.efectos.length,6);
  s.time=10.3;efectosStep(s);assert.ok(!s.efectos.some(e=>e.k==='fogonazo'));s.time=20;efectosStep(s);assert.equal(s.efectos.length,0);
  for(let i=0;i<300;i++)efecto(s,'polvo',i,1);assert.equal(s.efectos.length,60);
});
test('cada efecto pinta siempre lo mismo en el mismo instante',()=>{
  for(const k of Object.keys(EFECTOS)){const e={n:4,k,x:0,y:0,dir:1,h:1,t0:0},a=pinta(p=>pintarEfecto(e,.1,p));assert.ok(a.length>0,k);assert.deepEqual(a,pinta(p=>pintarEfecto(e,.1,p)));assert.ok(a.flat().every(v=>typeof v==='string'||Number.isFinite(v)),k);assert.equal(pinta(p=>pintarEfecto(e,9,p)).length,0);}
});
test('la nube se aclara al disiparse y desaparece',()=>{
  const g={x:4,y:3,r:2,t:1,dur:10,fuerza:1},al=f=>pinta(p=>pintarGas({...g,fuerza:f},1,2,p)).reduce((n,q)=>n+q[6],0);
  assert.ok(al(1)>al(.3)&&al(.3)>0);assert.equal(al(0),0);assert.equal(CAPAS.length,3);
  for(const k of ['pelota','bote'])assert.ok(pinta(p=>pintarDisparo({k,x:2,y:2,x0:0,y0:2,tx:5,ty:2,t:.4,dur:1},1,p)).length>1);
});
test('las luces se turnan y con menos movimiento quedan fijas',()=>{
  const L=[[-1,-2],[1,-2]],lados=(t,calma)=>new Set(pinta(p=>pintarLuces(L,t,0,1,calma,p)).map(q=>Math.sign(q[1])));
  assert.deepEqual([...lados(0,false)],[-1]);assert.deepEqual([...lados(.26,false)],[1]);assert.equal(lados(0,true).size,2);assert.equal(lados(.26,true).size,2);
  let cambios=0,antes='';for(let i=0;i<1000;i++){const q=[...lados(i/1000,false)].join();if(q!==antes)cambios++;antes=q;}assert.ok(cambios<=6);
});
test('una mani pequeña lleva patrullas y una grande, furgones',()=>{
  const a=newGame('papel'),b=newGame('grande');assert.ok(a.vans.every(v=>['patrulla','moto'].includes(vehiculoDe(a,v))));
  const t=new Set(b.vans.map(v=>vehiculoDe(b,v)));for(const k of ['antidisturbios','furgon','ambulancia'])assert.ok(t.has(k),k);
  assert.equal(vehiculoDe(a,{id:'z1',tipo:'coche'}),'patrulla');assert.equal(vehiculoDe(a,{id:'z1',tipo:'celular'}),'celular');
  assert.ok(a.cops.every(c=>claseDe(a,c)==='normal'));assert.ok(b.cops.some(c=>claseDe(b,c)==='antidisturbios'));assert.equal(claseDe(a,{clase:'antidisturbios'}),'antidisturbios');
  assert.ok(tieneDe({},'casco'));assert.ok(!tieneDe({lleva:['porra']},'casco'));assert.equal(cocheDe({id:'coche1',n:1}),'taxi');
});
test('las luces se encienden con tensión, en una carga o si alguien las enciende',()=>{
  const s=newGame('grande'),v=s.vans[0];s.tension=0;assert.ok(!encendidas(s,v));assert.ok(encendidas(s,{...v,luces:true}));s.tension=60;assert.ok(encendidas(s,v));s.tension=0;s.charge={};assert.ok(encendidas(s,v));
});
test('la partida limpia los efectos sola',()=>{const s=newGame('grande');s.ev=null;efecto(s,'impacto',2,2);for(let i=0;i<60;i++)step(s);assert.equal(s.efectos.length,0);});
test('al mando de la policía, quien juega enciende y apaga las luces',()=>{
  const s=newGame('turno');ordenar(s,'desplegar',s.mando.plan);s.tension=0;const v=s.vans[0];assert.ok(ordenar(s,'luces',true));assert.ok(encendidas(s,v));ordenar(s,'luces',false);s.tension=90;assert.ok(!encendidas(s,v));assert.ok(encendidas(s,{...v,luces:true}));
});
