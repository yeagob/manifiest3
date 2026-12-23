import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../src/sim.js';
import {ORDEN,APARTE} from '../src/levels.js';
import {bot} from './bot.js';
for(const l of [...ORDEN,...APARTE].filter(l=>l!=='grande'))test('la misión '+l+' se completa',()=>{const s=newGame(l,null,11),t=bot(s,'calma',300);assert(['vispera','mision','conseguido','resiste'].includes(s.ended?.kind),JSON.stringify(t.at(-1)));});
for(const e of ['calma','sentada','desvio','fuego','nada'])test('la mani final termina jugando en estilo '+e,()=>{const s=newGame('grande',null,11),t=bot(s,e,420);assert(['oye','aguanta','negro'].includes(s.ended?.kind),JSON.stringify(t.at(-1)));if(e==='calma')assert.equal(s.ended.kind,'oye');if(e==='nada')assert.notEqual(s.ended.kind,'oye');});
