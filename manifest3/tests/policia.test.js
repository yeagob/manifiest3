import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/sim.js';
import {block,lead,get,able,dar,ABUCHEO} from '../src/nucleo.js';
import {LEVELS} from '../src/levels.js';
import {witness,startCharge,arropada,mandar,FORMA,VISTO} from '../src/policia.js';
import {analizar,decidir,encierra,entradas,opciones} from '../src/analisis.js';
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
  const s=nueva('cordon');s.open=true;s.eye=block(s,'cabeza').x;startCharge(s,12,false,{lado:'delante'});const q=s.charge,a=q.alas[0],van=s.cops.filter(c=>c.mode==='carga');assert(van.length>4);
  const x=a.x;corre(s,FORMA-.2);assert.equal(a.x,x);assert.equal(s.stats.hurt.length,0);
  for(const c of s.cops.filter(c=>c.mode==='carga'))assert(Math.abs(c.x-(a.x+c.fondo*.95))<.6,c.id);
  corre(s,4);assert(a.x<x-2);for(const c of s.cops.filter(c=>c.mode==='carga'))assert(Math.abs(c.x-(a.x+c.fondo*.95))<.8,c.id);
});
test('con la tensión alta la policía forma una línea y la mantiene detrás de la cola',()=>{
  const s=nueva();corre(s,8,s=>{s.tension=70;s.eye=block(s,'cabeza').x;});assert(s.fila);const l=s.cops.filter(c=>c.mode==='fila');assert(l.length>4);
  for(const c of l)assert(Math.abs(c.x-s.fila.x)<1.5);assert(s.fila.x<analizar(s).cola);s.tension=20;corre(s,1,s=>{s.tension=20;});assert.equal(s.fila,null);assert(!s.cops.some(c=>c.mode==='fila'));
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
  const s=nueva('papel');corre(s,2);const v=JSON.parse(G.save(s));delete v.fila;delete v.relato;delete v.excusa;delete v.ultima;delete v.hueco;v.cops.push({...v.cops[0],id:'f0',mode:'poste',base:'poste',n:0});v.charge={t:4,dur:9,fase:'avanza',frente:50};const t=G.load(JSON.stringify(v));assert(t);corre(t,3);assert(Number.isFinite(t.tension));assert(!t.cops.some(c=>c.mode==='poste'));
});
const RATO=['tapadas','leccion','directo','papel'];
test('la policía acompaña por detrás y por delante, nunca a los lados',()=>{
  for(const l of RATO){const s=nueva(l);s.pace=1;corre(s,20,s=>{s.tension=20;});const {cola,cabeza}=analizar(s);assert(s.cops.length);for(const c of s.cops)assert(c.x<cola||c.x>cabeza,l+' '+c.id);assert(s.cops.filter(c=>c.x<cola).length>s.cops.filter(c=>c.base==='delante').length);}
});
test('la primera carga empieza desde atrás y empuja hacia la salida de delante',()=>{
  const s=nueva('leccion');s.pace=1;corre(s,3);s.tension=95;corre(s,.5);assert.equal(s.charge.lado,'detras');const a=s.charge.alas[0],x=a.x;assert(x<analizar(s).cola);assert.equal(a.dir,1);
  corre(s,FORMA+4);assert(a.x>x+2);for(const c of s.cops.filter(c=>c.mode==='carga'))assert(c.x<=a.x+.6,c.id);
});
test('si vuelve a dispararse la tensión disuelve por los lados y deja salidas',()=>{
  const s=nueva('leccion');s.pace=1;corre(s,3);s.tension=95;corre(s,20);assert.equal(s.charge,null);const n=analizar(s).gente;s.tension=95;corre(s,.5);
  const q=s.charge;assert.equal(q.k,'disolver');assert(entradas(analizar(s)).some(e=>e.x===q.x));assert.deepEqual(q.alas.map(a=>a.dir),[1,-1]);corre(s,16);
  assert(q.van>0&&q.van<=q.tope);assert(analizar(s).gente<n);corre(s,30);assert(!s.people.some(p=>p.role==='gone'&&p.sale));assert(!s.cops.some(c=>c.mode==='retira'));
});
test('nunca se da una orden que encierre a la mani',()=>{
  const s=nueva('cordon');s.blocks[0].x=LEVELS.cordon.cordon-6;const l=analizar(s);assert(l.cerrado);assert(encierra(l,{k:'cargar',lado:'detras'}));assert(encierra(l,{k:'linea',lado:'detras'}));assert.equal(encierra(l,{k:'cargar',lado:'delante'}),'');
  assert.equal(mandar(s,{k:'cargar',lado:'detras'}),false);assert.equal(s.charge,null);assert(encierra(l,{k:'cargar',lado:'lados',x:0}));
  for(const tension of [20,62,95])for(const ultima of [-999,0]){s.tension=tension;s.ultima=ultima;assert.equal(encierra(analizar(s),decidir(s)),'');}
  for(const o of opciones(s))assert.equal(typeof o.pega,'string');
});
test('con la calle cortada delante, la policía de atrás se aparta',()=>{
  const s=nueva('cordon');s.blocks[0].x=LEVELS.cordon.cordon-6;corre(s,8,s=>{s.tension=20;});const {cola}=analizar(s);for(const c of s.cops.filter(c=>c.base==='cola')){assert(c.x<cola-10,c.id);assert(c.y<1||c.y>5.4,c.id);}
});
