import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step} from '../src/sim.js';
import {LEVELS} from '../src/levels.js';
import {cuantosAbren,cuantosCierran} from '../src/comitiva.js';
const anda=(s,n)=>{for(let i=0;i<n&&!s.ended;i++){s.ev=null;step(s);}};
test('un coche de policía abre la mani y otros la siguen, sin tocarla',()=>{
  for(const k of Object.keys(LEVELS)){
    const s=newGame(k);anda(s,300);if(s.ended)continue;const h=s.blocks.find(b=>b.id==='cabeza').x,z=Math.min(...s.blocks.filter(b=>b.on).map(b=>b.x-b.len)),abre=s.comitiva.filter(v=>v.abre),cierra=s.comitiva.filter(v=>!v.abre);
    assert.equal(abre.length,cuantosAbren(s),k);assert.equal(cierra.length,cuantosCierran(s),k);
    for(const v of abre)assert.ok(v.x>h||v.y<.5,k+' '+v.id);for(const v of cierra)assert.ok(v.x<z,k+' '+v.id);
  }
});
test('con quien manda la policía no hay coche que abra solo',()=>{assert.equal(cuantosAbren(newGame('turno')),0);});
test('la comitiva avanza con la mani',()=>{const k=Object.keys(LEVELS).find(k=>cuantosAbren(newGame(k))&&!LEVELS[k].cordon&&LEVELS[k].auto),s=newGame(k);anda(s,60);const a=s.comitiva.map(v=>v.x);anda(s,900);assert.ok(s.comitiva.some((v,i)=>v.x>a[i]+1));});
