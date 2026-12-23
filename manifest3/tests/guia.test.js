import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../src/sim.js';
import {LEVELS,ORDEN,APARTE} from '../src/levels.js';
import {STAGES,end} from '../src/etapas.js';
import {titular} from '../src/portada.js';
import {GUIAS,guia,abierto} from '../src/guia.js';
import {total,get} from '../src/nucleo.js';
import {bot} from './bot.js';
test('la progresión empieza con diez personas y cada mani es mayor que la anterior',()=>{const l=ORDEN.map(k=>total(newGame(k)));assert.equal(l[0],10);l.slice(1).forEach((n,i)=>assert(n>l[i]&&n<=l[i]*2.2,l.join()));assert(l[1]<=20&&l.at(-1)<=100);});
test('la última mani de la progresión termina consiguiéndolo',()=>{const s=newGame(ORDEN.at(-1));end(s,LEVELS[s.level].cierre);assert.equal(titular(s),'La imprenta no se cierra');});
test('la primera mani gana gente al cantar por el camino y no pierde a nadie',()=>{for(let k=1;k<9;k++){const s=newGame('gatos',null,k);assert(s.people.some(p=>p.role==='calle'));bot(s,'calma',300);assert.equal(s.ended.kind,'mision');assert(total(s)>10&&total(s)<17,String(total(s)));assert.equal(s.cantados.length,3);assert.equal(s.stats.arrested.length+s.stats.left.length,0);}});
test('cada guía corresponde a un objetivo y señala a alguien que existe',()=>{for(const [l,g] of Object.entries(GUIAS))for(const id of Object.keys(g)){const n=STAGES[l].findIndex(q=>q.id===id);assert(n>=0,l+' '+id);const s=newGame(l);s.stage=n;const q=guia(s);assert(q.raton&&q.dedo);assert(!q.quien||get(s,q.quien)||s.npcs.some(p=>p.id===q.quien),l+' '+id);}});
test('la pantalla se abre poco a poco y fuera de la progresión está entera',()=>{
  const s=newGame('gatos');for(const k of ['pedir','mapa','acciones','gente'])assert(!abierto(s,k),k);s.stage=3;assert(abierto(s,'pedir')&&abierto(s,'grito:vamos')&&!abierto(s,'grito:corred')&&!abierto(s,'grito:parad'));s.stage=4;assert(abierto(s,'consigna')&&abierto(s,'grito:parad'));
  assert(abierto(s,'mapa')&&!abierto(newGame('gatos'),'mapa'));for(const l of APARTE)for(const k of ['mapa','pedir','gente','consigna','grito:corred'])assert(abierto(newGame(l),k));
});
