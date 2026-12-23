import test from 'node:test';import assert from 'node:assert/strict';
import {newGame} from '../src/sim.js';import {sanear,fijar,ordenes,DE_SERIE,TOPE} from '../src/fijadas.js';
test('de serie se tienen a mano andar y parar',()=>{assert.deepEqual(sanear(null),DE_SERIE);assert.deepEqual(DE_SERIE,['vamos','parad']);});
test('quitarlas todas se respeta y lo desconocido se descarta',()=>{assert.deepEqual(sanear([]),[]);assert.deepEqual(sanear(['parad','nada','parad']),['parad']);});
test('fijar otra con todo lleno saca la más antigua',()=>{let l=[...DE_SERIE];l=fijar(l,'ruido');assert.equal(l.length,TOPE);l=fijar(l,'sentaos');assert.deepEqual(l,['parad','ruido','sentaos']);assert.deepEqual(fijar(l,'ruido'),['parad','sentaos']);});
test('una orden fijada no sale antes de que el juego la abra',()=>{const s=newGame('gatos',null,3);assert.deepEqual(ordenes(s,['vamos','ruido']),[]);const g=newGame('leccion',null,3);assert.deepEqual(ordenes(g,['vamos','ruido']).map(o=>o.a),['grito:vamos','grito:ruido']);});
