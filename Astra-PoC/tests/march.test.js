import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,leader,call,nearby,save,load,standing,phase,tick,command,regroup,takeControl,talk,radio,protest,followers,RULES,MAP} from '../src/sim.js';
const frames=(s,n,input)=>{for(let f=0;f<n;f++)tick(s,RULES.dt,input);};
function rally(){
 const s=fresh();
 call(s);talk(s);radio(s);frames(s,88);
 return s;
}
test('first person recruits a specific pair, not a random number',()=>{
 const s=fresh();assert.equal(nearby(s).name,'Inés');talk(s);assert.equal(s.joinedCount,6);assert(s.people[5].joined);
 takeControl(s,1);assert.equal(leader(s).name,'Marcos');assert.equal(takeControl(s,21),false);
});
test('the mobile has one distinct, nonrepeatable action at each stage',()=>{
 const s=fresh();assert(call(s));assert.equal(s.joinedCount,7);assert.equal(call(s),false);
 frames(s,108,{x:0,z:-1});assert.equal(phase(s),1);assert(call(s));assert(s.media>=20);
 frames(s,345,{x:0,z:-1});assert.equal(phase(s),2);assert(call(s));assert.equal(call(s),false);
 frames(s,450,{x:0,z:1});assert.equal(phase(s),2);assert.deepEqual(s.contacts,[true,true,true]);
});
test('march orders and protest succeed; arriving alone or just walking by does not',()=>{
 const s=rally();assert(s.joinedCount>=10);assert.equal(protest(s),false);
 command(s,[],0,-26);frames(s,630);
 assert.equal(phase(s),2);assert.equal(s.hold,0);assert.equal(s.over,false);assert(protest(s));
 frames(s,90);assert(standing(s).length>=10);assert(s.hold>0);frames(s,280);assert(s.won);assert.equal(s.hold,8);
});
test('walking breaks the hold and regrouping cancels orders',()=>{
 const s=rally();command(s,[],0,-26);frames(s,600);protest(s);frames(s,80);
 assert(s.hold>0);tick(s,RULES.dt,{x:1,z:0});assert.equal(s.hold,0);assert.equal(s.rallied,false);
 command(s,[1,2],-9,-22);assert.equal(s.people[1].mode,'move');regroup(s);assert.equal(s.people[1].target,null);
});
test('a halted subgroup can be detached then recalled',()=>{
 const s=fresh();command(s,[1,2],7,5);frames(s,310);assert.equal(s.people[2].mode,'station');assert.equal(leader(s).z,23);
 assert.equal(s.people[1].target,null);regroup(s);frames(s,240);assert.equal(s.people[1].mode,'follow');assert(s.people[1].z>20);
});
test('save validates input and restores ongoing movement',()=>{
 const s=rally();command(s,[],0,-28);frames(s,123);const a=load(save(s));
 assert(a);assert.deepEqual(a.contacts,s.contacts);assert.equal(a.joinedCount,s.joinedCount);assert.equal(a.people[0].target.z,s.people[0].target.z);
 frames(a,480);assert.equal(phase(a),2);assert.equal(load('mal'),null);assert.equal(load('{"version":1}'),null);s.people[7].x=Infinity;assert.equal(load(save(s)),null);
});
test('manual on-foot route can reach the same ending independently',()=>{
 const s=rally();frames(s,433,{x:0,z:-1});frames(s,30);protest(s);frames(s,360);assert(s.won);
});
test('long run keeps agents inside the map and finite; a time-out is not a win',()=>{
 const s=fresh();radio(s);for(let n=0;n<6400;n++)tick(s,RULES.dt,{x:Math.sin(n*.013),z:Math.cos(n*.013)});
 assert(!s.won&&s.over);assert.equal(s.people.length,42);
 assert(s.people.every(p=>Number.isFinite(p.x+p.z+p.energy+p.angle)&&p.x>=MAP.left&&p.x<=MAP.right&&p.z>=MAP.north&&p.z<=MAP.south&&p.energy>=0));
});