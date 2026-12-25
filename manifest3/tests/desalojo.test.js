import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/sim.js';
import {bot} from './bot.js';
import {act,actionsOf} from '../src/acciones.js';
import {get,lead,able,mine,holds,gap} from '../src/nucleo.js';
import {LEVELS} from '../src/levels.js';
import {recuento,cronica,banco,frentes} from '../src/desalojo.js';
import {portada} from '../src/portada.js';

const nueva=n=>{const s=G.newGame('desalojo',null,n);G.answer(s,0);return s;};
const paso=(s,x,y,r=1)=>{const a=lead(s),dx=x-a.x,dy=y-a.y;G.step(s,Math.hypot(dx,dy)<r?{x:0,y:0}:{x:dx,y:dy*1.6,run:true});return Math.hypot(dx,dy)<r;};
const libre=s=>{if(s.charla?.k==='dialogo')G.dejar(s);else if(s.ev||s.charla)G.answer(s,0);};
const terminar=(s,hacer=()=>G.step(s))=>{while(!s.ended&&s.time<300){libre(s);hacer(s);}return s;};
const contraElBanco=(s,quemar)=>terminar(s,()=>{
  const l=banco(s),a=lead(s);if(!l||a.act||l.roto&&(!quemar||l.fuego||l.quemado)){paso(s,53,2.2,2);return;}
  const p=s.people.find(p=>able(p)&&mine(s,p)&&p.activism>=70&&(!quemar||holds(p,'mechero')));if(p&&p.id!==s.ctrl)G.takeControl(s,p.id);
  if(paso(s,l.x+l.w/2,-3,.8)){const q=actionsOf(s,lead(s)).find(q=>q.id===(l.roto?'incendio':'escaparate'));if(q&&!q.dis)act(s,q.id,lead(s));}
});
const sacando=s=>terminar(s,()=>{
  const a=lead(s),van=s.people.filter(p=>p.fuera),miedo=s.people.filter(p=>p.doubt>0&&!p.hurt&&!p.held&&!p.kid).sort((p,q)=>gap(p,a)-gap(q,a))[0];
  if(van.length&&(van.length>3||!miedo||gap(miedo,a)>12))paso(s,LEVELS.desalojo.salida-2,2.4);else if(miedo){if(paso(s,miedo.x,miedo.y,2)&&!a.act&&actionsOf(s,a).some(q=>q.id==='sacar'))act(s,'sacar',a);}else paso(s,53,2.2,2);
});

test('el disturbio llega siempre y carga cuatro veces si la puerta aguanta',()=>{
  for(const n of [1,2,3]){const s=nueva(n);let alto=0;bot(s,'calma',300,s=>{alto=Math.max(alto,s.tension);return false;});assert.ok(alto>=54);assert.ok(s.flags.charge);assert.equal(s.ended.kind,'resiste');assert.equal(s.desalojo.hechas,4);}
});
test('sin nadie que organice la defensa, la imprenta se cierra',()=>{
  for(const n of [1,2,3]){const s=nueva(n);bot(s,'nada',300);assert.equal(s.ended.kind,'cerrada');assert.equal(s.desalojo.puerta,0);assert.match(portada(s),/Cierran la imprenta/);}
});
test('romper el banco aleja a la policía y quemarlo cambia la portada',()=>{
  const s=contraElBanco(nueva(4),false);assert.ok(s.desalojo.roto);assert.ok(!s.desalojo.fuego);
  const q=contraElBanco(nueva(4),true);assert.ok(q.desalojo.fuego);assert.match(cronica(q).titular,/arde el banco/i);
});
test('quien tiene miedo te sigue hasta la salida y vuelve a casa',()=>{
  const s=sacando(nueva(5)),r=recuento(s);assert.ok(r.salvadas>=3);assert.equal(s.stats.left.length,0);
  for(const id of s.desalojo.salvadas)assert.equal(s.out[id],'salvo');
  assert.ok(r.vuelven<=r.de);assert.ok(cronica(s).cifras.some(([n])=>n===r.salvadas));
});
test('quien se queda en blanco no se marcha por su cuenta',()=>{
  const s=nueva(6);while(s.time<60&&!s.people.some(p=>p.doubt>0))G.step(s);const id=s.people.find(p=>p.doubt>0).id;
  while(s.time<60&&s.desalojo.fase!=='carga'){libre(s);G.step(s);};assert.equal(get(s,id).role,'mani');assert.ok(get(s,id).doubt>0);
});
test('la partida se puede guardar y el marcador cuenta los cuatro frentes',()=>{
  const s=nueva(7);for(let i=0;i<900;i++)G.step(s);assert.deepEqual(JSON.parse(JSON.stringify(s.desalojo)),s.desalojo);assert.equal(frentes(s).length,4);
});
