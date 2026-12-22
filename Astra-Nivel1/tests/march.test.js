import test from 'node:test';
import assert from 'node:assert/strict';
import {
  fresh, leader, call, nearby, save, load, standing, phase, tick, command, regroup, takeControl,
  talk, radio, protest, followers, RULES, MAP, act, unavailable, resolveLine, aftermath,
  beginGait, finishGait, move, journal, newspaper, dist
} from '../src/sim.js';
const frames=(s,n,input)=>{for(let f=0;f<n;f++) tick(s,RULES.dt,input);};
const walk={x:0,z:-1};
function until(s,test,limit=4500,input){
  for(let i=0;i<limit;i++){
    if(test(s)) return i;
    tick(s,RULES.dt,input);
  }
  assert.fail('No progression: '+JSON.stringify({name:test.toString(),event:s.event,pos:leader(s),time:s.time,joined:s.joinedCount,standing:standing(s).length}));
}
function draft(){
  const s=fresh();
  call(s);talk(s);radio(s);frames(s,96);
  assert(s.joinedCount>=10);
  return s;
}
function tactical(tense=false){
  const s=draft();
  command(s,[],0,MAP.centre);
  until(s,s=>phase(s)===1);
  if(!tense) call(s);
  until(s,s=>leader(s).z<=60);
  assert(act(s,'paint'));
  if(tense){assert(act(s,'fire'));assert(act(s,'face'));}
  else {assert(act(s,'dance'));}
  until(s,s=>phase(s)===2);
  if(!tense) call(s);
  until(s,s=>s.event==='line');
  assert.equal(leader(s).z>=MAP.barrier,true);
  assert(resolveLine(s,tense?'shout':'quiet'));
  until(s,s=>!s.opening);
  until(s,s=>phase(s)===3);
  if(!tense)call(s);
  until(s,s=>leader(s).z<=-46);
  assert(protest(s));
  until(s,s=>s.cinematic);
  assert(!s.won&&s.hold===8);
  until(s,s=>s.event==='aftermath');
  assert(aftermath(s,tense?'record':'friend'));
  return s;
}
test('Eli recruits Inés and Luis; control changes to a named person',()=>{
  const s=fresh();
  assert.equal(nearby(s).name,'Inés');talk(s);assert.equal(s.joinedCount,6);assert(s.people[5].joined);
  takeControl(s,1);assert.equal(leader(s).name,'Marcos');assert.equal(takeControl(s,21),false);
});
test('four phase-specific calls: the active speaker cannot repeat them',()=>{
  const s=fresh();
  assert(call(s));assert.equal(s.joinedCount,7);assert.equal(call(s),false);
  for(const p of [1,2,3]){
    if(p===3){
      until(s,s=>s.event==='line',600,walk);resolveLine(s,'quiet');
    }
    until(s,s=>phase(s)===p,1500,walk);
    assert(call(s));assert.equal(call(s),false);
  }
  assert.deepEqual(s.contacts,[true,true,true,true]);
});
test('the route spans 140m, the quiet march is dispersed even with no incidents',()=>{
  const s=draft();
  until(s,s=>s.event==='line',1500,walk);
  assert(s.split);
  assert.equal(protest(s),false);
  const old=leader(s).z;
  frames(s,180,walk);
  assert.equal(leader(s).z,old);
  assert.equal(s.route,'');
  assert(resolveLine(s,'quiet'));assert(!resolveLine(s,'shout'));
  until(s,s=>leader(s).z<MAP.centre,1000,walk);
  assert(s.walking>140);
  assert(protest(s));until(s,s=>s.hold>2);
  tick(s,RULES.dt,walk);assert.equal(s.hold,0);
  assert(protest(s));until(s,s=>s.event==='aftermath');
  assert(s.cinematic&&!s.won&&s.rallySize>=10);
  assert.equal(s.fire,false);assert.equal(s.argued,false);
  assert(aftermath(s,'friend'));assert(s.over&&s.won);
  assert.match(newspaper(s).picture,/sin forcejeos/);
});
test('tactical route, market actions and aftermath have distinct consequences',()=>{
  const a=tactical(),b=tactical(true);
  assert(a.won&&b.won);
  assert(a.danced&&a.painted&&!a.fire);
  assert(b.fire&&b.argued&&b.painted&&!b.danced);
  assert(a.trust>b.trust);assert(a.tension<b.tension);
  assert(a.departures<b.departures);assert(a.affected<b.affected);
  assert(a.archive>b.archive);assert.notEqual(newspaper(a).friend,newspaper(b).friend);
});
test('a placard group can be detached then recalled',()=>{
  const s=fresh();command(s,[1,2],7,72);frames(s,310);
  assert.equal(s.people[2].mode,'station');assert.equal(leader(s).z,93);
  assert.equal(s.people[1].target,null);
  regroup(s);frames(s,240);assert.equal(s.people[1].mode,'follow');assert(s.people[1].z>90);
});
test('market-only actions cannot be spammed; the user can stop and listen',()=>{
  const s=draft();
  assert(!act(s,'paint'));assert(!act(s,'fire'));
  until(s,s=>leader(s).z<58,700,walk);
  assert(act(s,'paint'));assert(!act(s,'paint'));
  assert(act(s,'fire'));assert(!act(s,'fire'));
  const pressure=s.tension;assert(act(s,'care'));assert(!act(s,'care'));
  assert(s.tension<pressure);assert(!s.beat&&!s.dancing);
});
test('feet stop at a blocked edge despite repeated walking intent; bounded at extreme speeds',()=>{
  const s=fresh();
  frames(s,170,{x:1,z:0});
  const a=leader(s);assert.equal(a.x,MAP.right);
  const step=a.walk;frames(s,240,{x:1,z:0});
  assert.equal(a.gait,0);assert.equal(a.v,0);assert.equal(a.walk,step);
  const b=s.people[5];
  b.walk=0;
  beginGait(b);move(b,8,2,200,RULES.dt,MAP.north);finishGait(b,RULES.dt);
  assert(b.walk>0&&b.walk<=12.25*RULES.dt);
  b.x=MAP.left;
  for(let i=0;i<90;i++){beginGait(b);move(b,MAP.left-2,b.z,4,RULES.dt,MAP.north);finishGait(b,RULES.dt);}
  assert.equal(b.gait,0);
});
test('game saves at the cordon, during a cinematic and at the final decision',()=>{
  let s=draft();
  command(s,[],0,MAP.centre);until(s,s=>s.event==='line');
  s=load(save(s));assert(s);assert.equal(s.event,'line');
  resolveLine(s,'quiet');frames(s,780);assert(protest(s));
  until(s,s=>s.cinematic);frames(s,77);s=load(save(s));assert(s.cinematic);
  until(s,s=>s.event==='aftermath');s=load(save(s));assert(s);
  assert(aftermath(s,'record'));assert.equal(load(save(s)),null);
  assert.equal(load('mal'),null);assert.equal(load('{"version":1}'),null);
});
test('all pedestrians respect the pavilion, map and time limit',()=>{
  const s=fresh();
  for(let n=0;n<10920;n++){
    tick(s,RULES.dt,{x:Math.sin(n*.013),z:Math.cos(n*.013)});
    if(n%130===0) assert(s.people.every(p=>dist(p,{x:0,z:MAP.bandstand})>=MAP.radius-.00001));
  }
  assert(!s.won&&s.over);
  assert(s.people.every(p=>Number.isFinite(p.x+p.z+p.energy+p.angle+p.walk+p.gait)&&p.x>=MAP.left&&p.x<=MAP.right&&p.z>=MAP.north&&p.z<=MAP.south&&p.energy>=0));
});