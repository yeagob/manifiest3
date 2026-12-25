import test from 'node:test';import assert from 'node:assert/strict';
import {newGame} from '../src/sim.js';import {lead} from '../src/nucleo.js';import {sanear,fijar,anotar,barra,orden,propias,HUECOS} from '../src/fijadas.js';import {sirve,opciones} from '../src/cosas.js';
const ks=l=>l.map(q=>q.k),usa=(...l)=>l.reduce(anotar,[]);
test('de serie no hay nada fijado y lo desconocido se descarta',()=>{assert.deepEqual(sanear(null),[]);assert.deepEqual(sanear(['parad','nada','parad','hacer:cantar','hacer:nada']),['parad','hacer:cantar']);});
test('fijar otra con todo lleno saca la más antigua',()=>{let l=['vamos','parad','ruido','sentaos'];assert.equal(l.length,HUECOS);l=fijar(l,'hacer:cantar');assert.deepEqual(l,['parad','ruido','sentaos','hacer:cantar']);assert.deepEqual(fijar(l,'ruido'),['parad','sentaos','hacer:cantar']);});
test('lo reciente no pasa de cuatro y la nueva ocupa el sitio de la que hace más que no se usa',()=>{assert.deepEqual(ks(usa('vamos','parad','ruido','sentaos','vamos','grupo')),['vamos','grupo','ruido','sentaos']);assert.deepEqual(ks(usa('vamos','nada')),['vamos']);});
test('vamos, parad y cantar solo salen si se han usado o están fijados',()=>{
  const s=newGame('leccion',null,3),son=['vamos','parad','hacer:cantar'];assert(!ks(barra(s,[],[])).some(k=>son.includes(k)));
  assert(ks(barra(s,[],usa('vamos','hacer:cantar'))).includes('vamos'));assert(ks(barra(s,['parad'],[])).includes('parad'));
});
test('nunca hay más de cuatro además de «Pedir», y lo fijado no se pierde',()=>{
  for(const n of ['gatos','vispera','papel','compas','cordon','leccion']){const s=newGame(n,null,3);const l=barra(s,['vamos','parad'],usa('ruido','sentaos','hacer:cantar','corred'));assert(l.length<=HUECOS,n);assert.equal(new Set(ks(l)).size,l.length);if(orden(s,'vamos'))assert(ks(l).includes('vamos'),n);}
});
test('una orden fijada no sale antes de que el juego la abra',()=>{const s=newGame('gatos',null,3);assert(!ks(barra(s,['vamos','ruido'],[])).some(k=>['vamos','ruido'].includes(k)));});
test('del contenedor se elige qué hacer igual de cerca que de lejos',()=>{
  const s=newGame('cordon',null,3),p=lead(s),o=s.objects.find(o=>o.k==='contenedor'),q={k:'objeto',o};s.stage=9;s.tension=70;p.activism=80;
  p.y=o.y;for(const d of [20,1]){p.x=o.x-d;assert(sirve(s,q));const l=opciones(s,q).ops.map(a=>a.id);assert(l.includes('rebuscar')&&l.includes('arrastrar'),l.join());}assert(!ks(barra(s,[],[])).includes('hacer:rebuscar'));
  p.empuja=s.objects.indexOf(o)+1;o.por=p.id;assert(ks(barra(s,['vamos','parad','ruido','sentaos'],[])).includes('hacer:arrastrar'));
});
test('en una mani tranquila los contenedores no ofrecen nada y lo dicen',()=>{const s=newGame('gatos',null,3),o=s.objects.find(o=>o.k==='contenedor');assert(sirve(s,{k:'objeto',o}));const l=opciones(s,{k:'objeto',o});assert(!l.ops.length&&l.sub);});
test('en un desalojo, sacar a quien tiene miedo y el banco salen aunque la barra esté llena',()=>{
  const s=newGame('desalojo',null,3),p=lead(s),q=s.people.find(q=>q.role==='mani'&&!q.kid&&q!==p),l=s.locales.find(l=>l.tipo==='banco'),llena=usa('vamos','parad','ruido','sentaos');s.stage=1;s.tension=70;
  q.doubt=40;p.x=q.x-.5;p.y=q.y;assert(ks(barra(s,[],llena)).includes('hacer:sacar'));
  p.x=l.x+l.w/2;p.y=-3;const b=barra(s,[],llena);assert(ks(b).includes('hacer:escaparate'),ks(b).join());assert(b.length<=HUECOS);
});
