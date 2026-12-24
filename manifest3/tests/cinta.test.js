import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/sim.js';
import {lead,block} from '../src/nucleo.js';
import {ordenar} from '../src/ordenes.js';
import {crearCinta,crearPase,podar,guion,objetivo,suceso,MAXIMO,LARGO} from '../src/cinta.js';
import {encuadra,giroDe,TOMAS,LADO,BAJO,ALTO} from '../src/vuelo.js';
const graba=(nivel,segundos,{cada=()=>{}}={})=>{
  const s=G.newGame(nivel,null,9),c=crearCinta(),hacer=(o,...d)=>{c.orden(s,o,d);return ordenar(s,o,...d);};c.empieza('a');const rastro=new Map();
  for(let i=0;i<segundos*30&&!s.ended;i++){if(s.ev)hacer('responder',0);const e={x:i%90<60?1:0,y:i%200<30?-1:0,run:false};cada(s,i,hacer);rastro.set(s.tick,[lead(s).x,block(s,'cabeza').x]);c.paso(s,e);G.step(s,e);}
  return {s,c,rastro};
};
test('la cinta guarda pocos planos, con el principio y el final',()=>{
  const {s,c}=graba('gatos',150,{cada:(s,i,h)=>{if(i===60)h('grito','vamos');}});
  assert.ok(c.planos.length<=MAXIMO);assert.ok(c.planos.length>=8);assert.equal(c.planos[0].t,0);const f=c.planos.at(-1);assert.equal(f.t+f.dura,s.tick);
  assert.ok(c.planos.every((p,i,l)=>!i||p.t>l[i-1].t));
});
test('el pase repite lo que pasó: la misma gente en los mismos sitios',()=>{
  const {c,rastro}=graba('papel',60,{cada:(s,i,h)=>{if(i%400===50)h('grito','consigna',0);}}),p=crearPase(c.planos);
  for(let k=0;k<p.planos.length;k++){assert.ok(p.pon(k));while(p.avanza());const r=rastro.get(p.s.tick-1);assert.ok(Math.abs(lead(p.s).x-r[0])<.6,'quien se maneja se separa '+k);assert.ok(Math.abs(block(p.s,'cabeza').x-r[1])<.3,'la cabeza se separa '+k);assert.ok(p.u>.99);}
});
test('al podar caen los planos sin nada que contar y quedan los que cuentan algo',()=>{
  const l=Array.from({length:30},(_,i)=>({t:i*LARGO*30,dura:LARGO*30,n:i===13?8:0,arranca:i===5}));podar(l);
  assert.equal(l.length,MAXIMO);assert.equal(l[0].t,0);assert.ok(l.some(p=>p.n===8));assert.ok(l.some(p=>p.arranca));assert.deepEqual(l.slice(-2).map(p=>p.t/LARGO/30),[28,29]);
});
test('el guion abre con la salida, va a los sucesos y cierra subiendo',()=>{
  const l=Array.from({length:7},(_,i)=>({t:i*1000,dura:210,n:i===3?8:0})),g=guion(l,i=>i===6);
  assert.equal(g[0].toma,'salida');assert.equal(g[3].toma,'momento');assert.deepEqual(g.slice(-2).map(q=>[q.toma,q.de,q.partes]),[['cierre',0,2],['cierre',1,2]]);assert.equal(guion(l.slice(0,1))[0].toma,'cierre');
});
test('una carga manda sobre lo demás',()=>{const s=G.newGame('grande',null,3);s.uni.share=.9;assert.equal(suceso(s).n,4);s.charge={x:12};assert.deepEqual([suceso(s).n,suceso(s).x],[8,12]);});
test('el dron nunca sale de la calle, mira en diagonal y ve las caras',()=>{
  for(const lado of [1,-1])for(const t in TOMAS)for(let u=0;u<=1;u+=.1)for(const y of [.5,3,5.6]){
    const c=encuadra(t,u,{x:20,y,largo:60},{lado}),g=giroDe(c,390,844);assert.ok(g.y>=LADO[0]&&g.y<=LADO[1]);assert.ok(g.sube>=BAJO&&g.sube<=ALTO);assert.ok(Math.cos(g.ang)<-.55,t+' no ve las caras');assert.ok(g.alto<-.1&&g.alto>=-.6,t+' no mira hacia abajo');assert.ok(Number.isFinite(g.x+g.campo));
  }
  const s=G.newGame('gatos',null,3);assert.equal(objetivo(s,{n:0},'frente').x,block(s,'cabeza').x);assert.equal(objetivo(s,{n:8,x:4,y:2},'momento').x,4);
});
