import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/sim.js';
import {block,lead,get,able,dar,ABUCHEO} from '../src/nucleo.js';
import {LEVELS} from '../src/levels.js';
import {witness,startCharge,arropada,chase,FORMA,VISTO} from '../src/policia.js';
import {registrar,entradilla} from '../src/relato.js';
import {poseOf} from '../src/sim.js';

const nueva=(l='tapadas',n=5)=>{const s=G.newGame(l,null,n);s.ev=null;s.infil=null;s.photos=[];return s;};
const corre=(s,t,f=()=>{})=>{for(let i=0;i<t*30&&!s.ended;i++){s.ev=null;G.step(s);f(s);}};
const aparta=(s,p,x=-90)=>{Object.assign(p,{x,ox:x,y:3,oy:3,ord:'sola',stay:true,tx:null});for(const q of s.people)if(q!==p&&Math.abs(q.x-x)<6)q.x=q.ox=x+12;};
const agente=(s,x)=>{const c=s.cops.find(c=>c.base!=='linea');Object.assign(c,{x,ox:x,y:3,oy:3,mode:'reserva',base:'reserva',hx:x,hy:3,cool:0,calm:false});s.cops=[c];return c;};
const visto=(s,p)=>{for(let i=0;i<20&&!(p.visto>0);i++)witness(s,p,18,'fuego');assert(p.visto>0);};
const alguien=s=>s.people.find(p=>p.role==='mani'&&able(p)&&!p.kid&&p!==lead(s));

test('sin delito visto la policía no detiene a nadie antes de la carga',()=>{
  const s=nueva(),p=alguien(s);s.tension=55;corre(s,20,s=>{s.tension=55;aparta(s,p);agente(s,-88);});assert(!p.held);assert.equal(s.stats.arrested.length,0);
});
test('a quien han visto solo le detienen si se queda sin gente alrededor',()=>{
  const s=nueva(),p=alguien(s),l=s.people.filter(q=>q!==p&&able(q)&&!q.kid&&q!==lead(s)).slice(0,5);s.tension=20;aparta(s,p);agente(s,-86);visto(s,p);
  const junta=()=>l.forEach((q,i)=>{Object.assign(q,{x:p.x-.6-i*.2,y:2.6+i*.3,ord:'sola',stay:true,tx:null,doubt:0,fear:0});});
  junta();assert(arropada(s,p));corre(s,5,junta);assert(!p.held);
  for(const q of l)q.x-=40;corre(s,6,()=>{for(const q of l)q.x=Math.min(q.x,p.x-30);});assert(p.held);
});
test('una cámara delante frena al agente y alarga la detención',()=>{
  const s=nueva(),p=alguien(s),c=s.people.find(q=>q!==p&&able(q)&&!q.kid&&q!==lead(s));aparta(s,p);agente(s,-86);visto(s,p);dar(c,'camara');
  const graba=()=>Object.assign(c,{x:p.x-5,y:3,ord:'sola',stay:true,tx:null,doubt:0,fear:0});graba();corre(s,6,graba);assert(!p.held);assert(p.visto<VISTO);
});
test('al detener a alguien la mani entera abuchea y después retoma su cántico',()=>{
  const s=nueva(),p=alguien(s),b=block(s,p.b);b.chant='¡PRUEBA!';b.ct=60;aparta(s,p,b.x-2);const c=agente(s,b.x-1);p.visto=9;c.mode='persigue';c.target=p.id;
  for(let i=0;i<30&&!p.held;i++){for(const q of s.people)if(q!==p)q.x-=.0001;if(!p.held){p.held={by:c.id,t:0};}G.step(s);}
  assert.equal(b.chant,ABUCHEO);const q=s.people.find(q=>q.b===b.id&&q!==p&&able(q)&&q.id!==s.ctrl&&!q.pose&&!q.act&&!q.stay);if(q)assert.equal(poseOf(s,q),'chant');
  p.held=null;c.mode=c.base;G.step(s);assert.equal(b.chant,'¡PRUEBA!');
});
test('la carga forma primero y avanza toda en la misma línea',()=>{
  const s=nueva('cordon');s.open=true;s.eye=block(s,'cabeza').x;startCharge(s,12);const q=s.charge,van=s.cops.filter(c=>c.mode==='carga');assert(van.length>4);
  const x=q.frente;corre(s,FORMA-.2);assert.equal(q.frente,x);assert.equal(s.stats.hurt.length,0);
  for(const c of s.cops.filter(c=>c.mode==='carga'))assert(Math.abs(c.x-(q.frente+c.fondo*.95))<.6,c.id);
  corre(s,4);assert(q.frente<x-2);for(const c of s.cops.filter(c=>c.mode==='carga'))assert(Math.abs(c.x-(q.frente+c.fondo*.95))<.8,c.id);
});
test('con la tensión alta la policía forma una línea y la mantiene delante de la cabeza',()=>{
  const s=nueva();corre(s,8,s=>{s.tension=70;s.eye=block(s,'cabeza').x;});assert(s.fila);const l=s.cops.filter(c=>c.mode==='fila');assert(l.length>4);
  for(const c of l)assert(Math.abs(c.x-s.fila.x)<1.5);assert(s.fila.x>block(s,'cabeza').x+5);s.tension=20;G.step(s);assert.equal(s.fila,null);assert(!s.cops.some(c=>c.mode==='fila'));
});
test('la prensa se pone de parte de quien no empezó',()=>{
  const s=nueva(),p=alguien(s);assert.equal(registrar(s,'mani',p.x,'fuego'),false);assert.equal(s.relato,null);
  dar(p,'camara');const local=s.local;assert(registrar(s,'mani',p.x,'fuego'));assert(s.local<local);assert.equal(registrar(s,'policia',p.x,'carga'),false);assert.match(entradilla(s),/antes de cualquier carga/);
  const t=nueva(),l=t.local;assert(registrar(t,'policia',0,'carga'));assert(t.local>l);assert.match(entradilla(t),/cargó primero/);
});
test('las criaturas no se detienen ni en plena carga',()=>{
  const s=G.newGame('grande',null,3);s.ev=null;const b=block(s,'familias');s.eye=b.x-3;G.sync(s);s.tension=70;startCharge(s,20,false,{x:b.x-3,n:16});corre(s,20,s=>{s.eye=b.x-3;});
  for(const p of s.people)if(p.kid)assert(!p.held&&!p.hurt);
});
test('las partidas guardadas antes siguen funcionando',()=>{
  const s=nueva('papel');corre(s,2);const v=JSON.parse(G.save(s));delete v.fila;delete v.relato;delete v.excusa;const t=G.load(JSON.stringify(v));assert(t);corre(t,3);assert(Number.isFinite(t.tension));
});
