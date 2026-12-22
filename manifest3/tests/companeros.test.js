import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step} from '../src/sim.js';
import {get,lead,gap,holds,queda,has} from '../src/nucleo.js';
import {who} from '../src/gente.js';
import {LEVELS} from '../src/levels.js';
import {startCharge} from '../src/policia.js';
import {caracter} from '../src/caracter.js';
import {companeros,companerosStep,intencion,COMPORTAMIENTOS,MAXIMO} from '../src/companeros.js';
const DT=1/30;
const nueva=(l,seed=7)=>{const s=newGame(l,null,seed);s.ev=null;return s;};
const solo=(s,n,ver)=>{for(let i=0;i<n;i++){s.time+=DT;s.tick++;companerosStep(s,DT);ver?.(s);}return s;};
const juego=(s,n,ver)=>{for(let i=0;i<n&&!s.ended;i++){s.ev=null;step(s);ver?.(s);}return s;};
const plan=(s,p,k,con='',o={})=>{solo(s,1);s.companeros.ids=[p.id];s.companeros.de=s.ctrl;s.companeros.m={[p.id]:{plan:{k,con,x:p.x,y:p.y,fase:'hacer',t:0,...o},piensa:s.time+99,libre:s.time,esperas:{},ultimo:k}};p.stay=true;};
test('la misma semilla da las mismas decisiones y el estado sobrevive a JSON',()=>{
  const a=juego(nueva('papel'),900),b=juego(nueva('papel'),900);assert.equal(JSON.stringify(a),JSON.stringify(b));
  const c=JSON.parse(JSON.stringify(a));juego(a,600);juego(c,600);assert.equal(JSON.stringify(a),JSON.stringify(c));
});
test('los compañeros son su pandilla y la gente con nombre de su grupo, nunca quien se maneja',()=>{
  for(const l of Object.keys(LEVELS)){const s=nueva(l),c=companeros(s),foco=LEVELS[l].foco||[lead(s).b];assert.ok(c.length>1&&c.length<=MAXIMO,l+' '+c.length);assert.ok(!c.includes(s.ctrl));for(const i of c)assert.ok(foco.includes(get(s,i).b),i);}
});
test('el carácter sale de cada persona',()=>{
  const s=nueva('grande'),l=s.people.filter(p=>p.role==='mani').map(caracter);
  for(const c of l)for(const v of Object.values(c))assert.ok(v>=0&&v<=1);
  assert.ok(new Set(l.map(c=>JSON.stringify(c))).size>l.length*.9);
});
test('hacen cosas distintas, no cuentan hechos y no agotan objetos',()=>{
  for(const l of ['papel','cuidar','grande']){
    const s=nueva(l),k=new Set(),tenia=Object.fromEntries(companeros(s).map(i=>[i,[...get(s,i).items]]));
    solo(s,5400,s=>{for(const i of s.companeros.ids){const q=intencion(s,i);if(q)k.add(q);}});
    assert.ok(k.size>=3,l+' '+[...k]);assert.deepEqual(s.deeds,{});assert.deepEqual(s.segDeeds,{});
    for(const i in tenia)assert.deepEqual(get(s,i).items,tenia[i]);
  }
});
test('comparten fotos y textos solo quienes pueden y quieren',()=>{
  let fotos=0,posts=0;for(const l of ['vispera','papel','cuidar','directo','grande']){
    const s=nueva(l);let n=0,m=0;juego(s,2700,s=>{
      for(const f of s.photos)if(f.ia&&f.n>m){m=f.n;fotos++;assert.ok(!who(f.by).kid&&who(f.by).fear!=='camera'&&f.by!==s.ctrl,f.by);}
      for(const q of s.red?.posts||[])if(q.n>n&&!who(q.by)?.kid&&s.companeros.ids.includes(q.by)){n=q.n;posts++;assert.ok(q.text);assert.ok(who(q.by).fear!=='camera'&&!who(q.by).tags.includes('tapado'));}});
    assert.ok(!s.deeds.foto&&!s.deeds.publicar);
  }
  assert.ok(fotos>3&&posts>3,fotos+' '+posts);
});
test('en una carga, quien menos se atreve se aparta y quien más, aguanta',()=>{
  const s=nueva('cordon');solo(s,1);startCharge(s,30);const h=COMPORTAMIENTOS.find(c=>c.id==='huir'),p=get(s,s.companeros.ids[0]);p.fear=0;s.charge.x=p.x;
  assert.ok(h.vale(s,p,{arrojo:.1})>h.vale(s,p,{arrojo:.9}));
});
test('arropar alarga la duda, pero no la resuelve',()=>{
  const s=nueva('papel'),[a,b]=companeros(s).map(i=>get(s,i)),d=a.doubt=20;b.x=a.x+1;b.y=a.y;plan(s,b,'arropar',a.id);
  solo(s,60);assert.ok(a.doubt>d&&a.doubt<d+2);assert.ok(a.doubt>0);
});
test('levantar a alguien no completa la misión de cuidados',()=>{
  for(const l of ['cuidar','papel']){const s=nueva(l),[a,b]=companeros(s).map(i=>get(s,i));a.hurt=true;b.x=a.x+1;b.y=a.y;plan(s,b,'auxiliar',a.id);solo(s,240);assert.equal(a.hurt,l==='cuidar');assert.equal(b.stay,false);assert.equal(b.pose,'');}
});
test('al tomar el control de alguien ocupado, queda libre',()=>{
  const s=nueva('papel'),p=get(s,companeros(s)[0]);plan(s,p,'charlar',companeros(s)[1]);p.pose='talk';s.ctrl=p.id;solo(s,1);assert.equal(p.stay,false);assert.equal(p.pose,'');assert.equal(intencion(s,p.id),'');
});
test('quien sigue a quien se maneja no se va por su cuenta',()=>{
  const s=nueva('papel');for(const i of companeros(s))get(s,i).ord='sigue';
  solo(s,3600,s=>{for(const i of s.companeros.ids)assert.ok(['','foto','compartir','texto'].includes(intencion(s,i)));});
});
test('nadie se queda atascado ni se aleja de su sitio',()=>{
  const s=nueva('compas'),t={};let peor=0;
  juego(s,3600,s=>{for(const i of s.companeros?.ids||[]){t[i]=intencion(s,i)?(t[i]||0)+DT:0;peor=Math.max(peor,t[i]);}});assert.ok(peor<40,'ocupado '+peor);
});
test('el coste cabe en un móvil',()=>{
  for(const l of ['papel','grande']){const s=nueva(l);solo(s,300);const t=performance.now();solo(s,6000);const m=(performance.now()-t)/6000;console.log('ms por paso',l,m.toFixed(4));assert.ok(m<.2);}
});
