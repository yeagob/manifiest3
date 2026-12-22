import test from 'node:test';
import assert from 'node:assert/strict';
import {act,advance,start,GOAL} from './game.js';
function toStop(s){for(let i=0;i<90&&s.phase==='march';i++)s=advance(s);return s;}
function run(a,b,fast=false){
 let s=act(start(),'start');if(fast)s=act(s,'pace','fast');
 s=toStop(s);assert.equal(s.steps,24);assert.equal(s.phase,'choice');assert.equal(advance(s),s);
 s=toStop(act(s,'choose',a));assert.equal(s.steps,48);
 return toStop(act(s,'choose',b));
}
test('deliberate choices deliver the agreement with enough reserves',()=>{
 const s=run(0,1); assert.equal(s.phase,'end');assert.equal(s.steps,72);assert.equal(s.outcome,'win');
 assert.ok(s.people>=GOAL.people&&s.energy>=GOAL.energy&&s.trust>=GOAL.trust);
});
test('a large crowd without enough support earns only a hearing',()=>{assert.equal(run(1,1).outcome,'partial');});
test('rushing is faster and costs both energy and support',()=>{
 const s=act(start(),'start');const walk=advance(s), fast=advance(act(s,'pace','fast'));
 assert.ok(fast.steps>walk.steps);assert.ok(fast.energy<walk.energy);assert.ok(fast.trust<walk.trust);
 assert.equal(run(2,2,true).outcome,'fallback');
});
test('all branch and pacing combinations terminate with bounded values',()=>{
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(const fast of [true,false]){
  const s=run(a,b,fast);assert.equal(s.phase,'end');assert.ok(s.energy>=0&&s.energy<=100&&s.trust>=0&&s.trust<=100);
  assert.deepEqual(act(s,'reset'),start());
 }
});