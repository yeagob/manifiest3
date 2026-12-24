import test from 'node:test';
import assert from 'node:assert/strict';
import {LEVELS} from '../src/levels.js';
import {MANIS} from '../src/manis.js';
import {ASAMBLEAS} from '../src/asambleas.js';
import {newGame} from '../src/sim.js';
import {who} from '../src/gente.js';
const mitad=(l,donde)=>{const n=l.filter(id=>who(id).aire==='fem').length;assert(n*2>=l.length,donde+': '+n+' de '+l.length);};
test('en «Cuatro gatos» son mujeres cinco de las diez personas',()=>{
  const l=newGame('gatos').people.filter(p=>p.role==='mani').map(p=>p.id);assert.equal(l.length,10);assert.equal(l.filter(id=>who(id).aire==='fem').length,5);
});
test('en todas las manis, al menos la mitad del reparto son mujeres',()=>{for(const [k,l] of [...Object.entries(LEVELS),...MANIS.map(m=>[m.id,m.doc.nivel])])mitad(l.blocks.flatMap(b=>b.named||[]),k);});
test('en las asambleas, las mujeres son al menos la mitad y dicen al menos la mitad de los turnos',()=>{
  for(const [k,a] of Object.entries(ASAMBLEAS)){const e=a.escenas.find(e=>e.charla);mitad(e.gente.map(p=>p.id),k);mitad(e.charla.flatMap(t=>t.opciones?t.opciones.map(([,r])=>r.quien):[t.quien]),k+' charla');}
});
