import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/sim.js';
import {get,lead,gap,grupo,mani} from '../src/nucleo.js';
import {who} from '../src/gente.js';
import {charlar,infilStep,infiltrar,pistasDe,sospecha,rasgos,esquiva,PRUEBAS,TIPOS} from '../src/infiltrado.js';
import {trato} from '../src/trato.js';
import {MISIONES} from '../src/misiones.js';
const nueva=(seed=7)=>{const s=G.newGame('tapadas',null,seed);s.ev=null;s.stage=MISIONES.tapadas.findIndex(x=>x.id==='infiltrado');s.stageT=0;return s;};
const charla=(s,p,i)=>{s.ev={k:'charla',id:p.id};G.answer(s,i);};
const inocentes=s=>mani(s).filter(p=>p.b==='tapados'&&p.id!==s.infil.id&&p.id!==s.ctrl);
test('hay una sola persona infiltrada, ajena a tu gente',()=>{
  for(let seed=1;seed<26;seed++){
    const s=nueva(seed),p=get(s,s.infil.id);
    assert.equal(p.b,'tapados');assert.ok(!grupo(lead(s)).includes(p.id)&&!who(p.id).lid&&who(p.id).extra);
    assert.deepEqual(s.infil.rasgos.length,TIPOS.length);
    for(const q of inocentes(s))assert.ok(rasgos(s,q).length<PRUEBAS);
  }
});
test('hay gente inocente con pistas falsas',()=>{const s=nueva();assert.ok(inocentes(s).filter(p=>rasgos(s,p).length).length>5);});
test('sin pruebas suficientes no se descubre a nadie y tiene coste',()=>{
  const s=nueva(),p=get(s,s.infil.id),v=s.ambient;charla(s,p,2);
  assert.equal(s.infil.found,false);assert.ok(s.ambient<v);assert.equal(trato(s,lead(s),p).motivo,'enfado');
  s.time+=61;infilStep(s,1/30);assert.equal(p.no,false);assert.ok(trato(s,lead(s),p).ok);
  const q=inocentes(s).find(q=>!grupo(lead(s)).includes(q.id)),m=q.fear;charla(s,q,2);assert.ok(q.fear>m&&q.no);
});
test('mirar dos veces seguidas no da dos pistas',()=>{
  const s=nueva(),p=get(s,s.infil.id);charla(s,p,1);assert.equal(s.ev.k,'pista');G.answer(s,0);assert.equal(s.ev.k,'charla');G.answer(s,1);assert.equal(pistasDe(s,p).length,1);
});
test('la misión se completa jugando y el estado se guarda',()=>{
  const s=nueva();let n=0;
  while(!s.infil.found&&s.time<200&&!s.ended){
    const a=lead(s),p=get(s,s.infil.id);
    if(s.ev){if(s.ev.k==='charla')G.answer(s,sospecha(s,p).seguro?2:s.infil.mirada?.t===s.time?0:1);else G.answer(s,0);continue;}
    const d=gap(a,p);if(d<1.5&&!s.talk&&++n%30===0){const q=G.near(s);if(q&&q.p!==p){for(const o of s.people)if(o!==p)o.talkAt=s.time;}G.interact(s);}
    G.step(s,d>=1.5?{x:p.x-a.x,y:(p.y-a.y)*1.6,run:true}:{x:0,y:0});
  }
  assert.ok(s.infil.found,'a los '+s.time+' s con '+pistasDe(s,{id:s.infil.id}).length+' pistas');assert.equal(s.deeds.infiltrado,1);
  G.step(s);assert.ok(s.stage>MISIONES.tapadas.findIndex(x=>x.id==='infiltrado'));
  assert.deepEqual(JSON.parse(JSON.stringify(s.infil)),s.infil);
});
test('mismo azar, mismo resultado, y guardar no cambia la partida',()=>{
  const run=corte=>{let s=nueva(5);for(let i=0;i<1500&&!s.ended;i++){if(corte&&i===700)s=JSON.parse(JSON.stringify(s));if(s.ev)G.answer(s,0);G.step(s);}return JSON.stringify([s.infil,s.tension,s.seed]);};
  assert.equal(run(false),run(false));assert.equal(run(true),run(false));
});
test('sin vigilancia provoca, y al acercarse se calla',()=>{
  const s=nueva(),p=get(s,s.infil.id),a=lead(s);a.x=p.x-8;s.infil.plant=0;const v=s.tension;infilStep(s,.1);assert.equal(s.infil.plan,7);
  a.x=p.x;a.y=p.y;infilStep(s,.1);assert.equal(s.infil.plan,null);assert.equal(s.tension,v);
  a.x=p.x-8;s.infil.plant=0;infilStep(s,.1);infilStep(s,8);assert.ok(s.tension>v);
});
test('trato: tu gente y quien necesita ayuda siempre están; el resto tiene motivos',()=>{
  const s=nueva(),a=lead(s),antes=JSON.stringify(s),vistos=new Set();
  for(const p of s.people){const t=trato(s,a,p);if(!t.ok){vistos.add(t.motivo);assert.ok(t.frase);}}
  assert.equal(JSON.stringify(s),antes);
  for(const i of grupo(a)){const p=get(s,i);if(p)assert.ok(trato(s,a,p).ok);}
  const c=s.people.find(p=>!trato(s,a,p).ok);assert.ok(esquiva(s,a,c));c.doubt=5;assert.ok(trato(s,a,c).ok);
  const libres=s.people.filter(p=>trato(s,a,p).ok).length/s.people.length;console.log([...vistos].join(' '),'disponibles',libres.toFixed(2));assert.ok(libres>.3);
});
test('trato: confianza, prisa y compañía',()=>{
  const s=G.newGame('grande',null,3);s.ev=null;const a=lead(s),b=s.blocks.find(b=>b.in&&b.kind!=='cabeza'),l=s.people.filter(p=>p.b===b.id&&!who(p.id).cerrado&&!grupo(a).includes(p.id));
  b.run=3;assert.ok(l.every(p=>['prisa'].includes(trato(s,a,p).motivo)));b.run=0;
  let n=0;for(let t=0;t<140;t+=20){s.time=t;n+=l.filter(p=>trato(s,a,p).motivo==='acompanado').length;}assert.ok(n>0);
  const q=l[0];q.tag='tapado';a.activism=20;assert.equal(trato(s,a,q).motivo,'confianza');a.activism=80;assert.notEqual(trato(s,a,q).motivo,'confianza');
});
test('un bloque sin candidatos no rompe la partida',()=>{const s=G.newGame('vispera');s.infil=null;infiltrar(s,'nadie');assert.equal(s.infil,null);infilStep(s,.1);assert.equal(charlar(s,{},5,null),false);});
