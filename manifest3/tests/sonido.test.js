import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {RECETAS,SR,azar} from '../src/sintesis.js';
import {silabas,cantico,habla,murmullo,ovacion,acto,compas,PASO} from '../src/coro.js';
import {EVENTOS,CAPAS,RITMOS,GOLPES,TEMAS,ACTO,CANALES,ESTILOS,estiloDe} from '../src/catalogo-sonido.js';
import {MUSICAS} from '../src/musicas.js';
import {escuchar,cerca,lado,tallaDe,parteDe} from '../src/oido.js';
import {ACCIONES,act} from '../src/acciones.js';
import {KINDS,LEMAS} from '../src/gente.js';
import {LEVELS} from '../src/levels.js';
import {newGame,step,grito,save,load} from '../src/sim.js';
import {suena,lead,block} from '../src/nucleo.js';
import {startCharge} from '../src/policia.js';
const src=new URL('../src/',import.meta.url),nivel=d=>{let m=0,e=0;for(const v of d){m=Math.max(m,Math.abs(v));e+=v*v;}return {pico:m,rms:20*Math.log10(Math.sqrt(e/d.length))};};
test('todo evento lleva a un sonido que existe',()=>{
  for(const [id,e] of Object.entries(EVENTOS)){assert.ok(e.voz||RECETAS[e.receta],id);assert.ok(CANALES[e.canal],id);assert.ok(e.vol>0&&e.vol<=1,id);}
  for(const c of Object.values(CAPAS)){assert.ok(c.receta==='murmullo'||RECETAS[c.receta]?.bucle);assert.ok(CANALES[c.canal]);}
  for(const t of Object.values(TEMAS))assert.ok(MUSICAS[t.musica]);
  for(const q of [...RITMOS.batucada,...Object.entries(RITMOS).filter(([k])=>k!=='batucada').map(([,v])=>v)])for(const [g,l] of Object.entries(q)){assert.equal(l.length,16);assert.ok(RECETAS[g]&&GOLPES[g],g);}
});
test('toda acción suena y nadie pide un sonido que no está',()=>{
  for(const a of ACCIONES)assert.ok(EVENTOS[a.id],'Falta el sonido de '+a.id);
  for(const f of fs.readdirSync(src).filter(f=>f.endsWith('.js')&&f!=='musicas.js'&&f!=='recortes.js')){const t=fs.readFileSync(new URL(f,src),'utf8');for(const m of t.matchAll(/\b(?:sonar|suena)\((?:s,)?'(\w+)'/g))assert.ok(EVENTOS[m[1]],f+' pide '+m[1]);}
});
test('las recetas salen iguales, sin saturar ni callar',()=>{
  for(const [k,q] of Object.entries(RECETAS)){const a=q.hacer(azar(5)),b=q.hacer(azar(5)),n=nivel(a);assert.ok(a.every(Number.isFinite),k);assert.ok(n.pico>.8&&n.pico<=.9,k);assert.ok(n.rms>-32,k+' '+n.rms);assert.deepEqual(a.slice(0,400),b.slice(0,400),k);if(q.bucle)assert.ok(Math.abs(a[0]-a.at(-1))<.35,k+' salta al repetirse');else assert.ok(Math.abs(a.at(-1))<.05,k+' se corta');}
});
test('las consignas se cantan sílaba a sílaba y a compás',()=>{
  assert.deepEqual(silabas('¡BARRIO SÍ, HOTELES NO!').map(q=>q.fuerte),[true,false,true,false,true,false,true]);
  assert.equal(silabas('¡QUEREMOS QUEDARNOS!').length,6);
  for(const L of Object.values(LEVELS))assert.ok(L);
  const c=cantico('¡SE NOS OYE!','grupo');for(const p of c.partes)p();const n=nivel(c.datos);assert.ok(n.pico>.8&&n.rms>-26);
  assert.ok(Math.abs(c.datos.length/c.sr/(8*PASO)%1)<1e-3);
  assert.ok(cantico('...').datos.length>0);assert.ok(habla('¡Hola!').datos.length>1000);assert.ok(murmullo(3,3).partes.length>3);
});
test('el cántico final empieza en una voz, crece y acaba a tiempo',()=>{
  for(const texto of ['¡DE AQUÍ NO NOS MUEVEN!','¡ESTO NO ES EL FIN, ES EL PRINCIPIO!','¡SE NOS OYE!'])for(const dur of [24,30]){
    const l=acto(texto,dur),v=l.filter(q=>['una','pocas','grupo','multitud'].includes(q.que)),fin=l.find(q=>q.que==='ovacion').t;
    for(const q of l){assert.ok(ACTO[q.que]&&Number.isFinite(q.t)&&q.t>=0&&q.t<dur+1,q.que);assert.ok(q.tono>.7&&q.tono<1.4,texto+' '+q.tono);}
    {assert.equal(v[0].que,'una');assert.equal(v.at(-1).que,'multitud');assert.ok(Math.abs(fin-(dur-4.2))<.01);}
    assert.ok(Math.abs(v.at(-1).t+compas(texto).dur/v.at(-1).tono-fin)<.01);
  }
  const o=ovacion();for(const p of o.partes)p();assert.ok(o.datos.every(Number.isFinite)&&nivel(o.datos).pico>.8);
});
test('cada consigna de un bloque tiene su estilo y los tres cánticos de la plaza se distinguen',()=>{
  for(const [k,b] of Object.entries(KINDS)){const e=b.chants.map(estiloDe);assert.equal(new Set(e).size,e.length,k);}
  for(const l of LEMAS)assert.equal(new Set(['¡'+l.text+'!',...KINDS.cabeza.chants].map(estiloDe)).size,3);
  assert.ok(ESTILOS[estiloDe('¡OTRA COSA!')]);
  for(const e of Object.values(ESTILOS))for(const [g,p] of Object.entries(e.golpes)){assert.equal(p.length,16);assert.ok(RECETAS[g]&&ACTO[g],g);}
  for(const texto of ['¡AQUÍ VIVE GENTE!',...KINDS.cabeza.chants])for(const [dur,cierra] of [[10,false],[12,false],[16,true],[30,true]]){
    const l=acto(texto,dur,{estilo:ESTILOS[estiloDe(texto)],cierra}),v=l.filter(q=>['una','pocas','grupo','multitud'].includes(q.que));
    assert.equal(l.some(q=>q.que==='ovacion'),cierra);assert.ok(v.length>=2&&v.every(q=>q.tono>.7&&q.tono<1.4),texto+' '+dur);assert.equal(v.at(-1).que,'multitud');
  }
});
test('la cacerolada empieza con una y crece con quien se suma',()=>{
  const s=newGame('gatos'),p=lead(s);s.ev=null;s.eye=p.x;for(const q of s.people){q.items=q.items.filter(i=>i!=='cacerola');q.pose='';}
  const oye=()=>escuchar(s).ritmos.cacerolada;assert.equal(oye().vol,0);
  p.pose='cacerola';assert.equal(oye().cuantas,1);assert.ok(oye().vol>.9);
  p.pose='';block(s,p.b).noise=10;assert.equal(oye().cuantas,1);for(const q of s.people.filter(q=>q.b===p.b).slice(0,4))q.items.push('cacerola');assert.equal(oye().cuantas,4);
});
test('se oye a quien canta: tres o cuatro al principio y más según se suman',()=>{
  const s=newGame('gatos'),b=block(s,'cabeza');s.eye=b.x;b.chant='';assert.equal(escuchar(s).coros.length,0);b.chant='¡DE AQUÍ NO NOS MUEVEN!';
  const con=n=>{b.coro=n;return escuchar(s).coros[0]?.talla;};assert.deepEqual([0,1,3,4,6,10].map(con),[undefined,'una','unas','unas','pocas','grupo']);assert.equal(tallaDe(900),'multitud');
  s.cancion={k:'plaza',ch:b.chant,t:0,dur:12};assert.deepEqual([3,6,8,10].map(n=>{b.coro=n;return parteDe(escuchar(s).parte);}),['unas','pocas','grupo','multitud']);delete b.coro;assert.equal(escuchar(s).parte,1);
});
const caida=(d,sr)=>{const k=Math.round(sr*.02),l=[];for(let i=0;i+k<=d.length;i+=k){let e=0;for(let j=i;j<i+k;j++)e+=d[j]*d[j];l.push(10*Math.log10(e/k+1e-9));}const m=Math.max(...l);let u=l.length-1;while(l[u]<=m-10)u--;let f=u;while(f<l.length&&l[f]>m-40)f++;return (f-u)*.02;};
test('con una o pocas voces el final se apaga despacio y no se corta',()=>{
  for(const texto of ['¡LA IMPRENTA NO SE CIERRA!',...KINDS.cabeza.chants])for(const talla of ['una','unas','pocas']){
    const c=cantico(texto,talla,7,ESTILOS[estiloDe(texto)]);for(const p of c.partes)p();assert.ok(c.datos.every(Number.isFinite)&&nivel(c.datos).pico<=.9);assert.ok(caida(c.datos,c.sr)>=.3,texto+' '+talla+' '+caida(c.datos,c.sr));assert.equal(c.dur,compas(texto).dur);assert.ok(c.datos.length/c.sr>c.dur+1&&Math.abs(c.datos.at(-1))<.002);
  }
  const c=cantico('¡SE NOS OYE!','grupo');assert.ok(Math.abs(c.datos.length/c.sr-c.dur)<1e-3);
});
test('hablar con alguien aleja la calle y al acabar vuelve',()=>{
  const s=newGame('gatos');assert.equal(escuchar(s).charla,false);s.charla={id:'monica'};assert.equal(escuchar(s).charla,true);s.charla=null;assert.equal(escuchar(s).charla,false);
});
test('las músicas pesan poco y dicen cuánto duran',()=>{
  let n=0;for(const [k,q] of Object.entries(MUSICAS)){n+=q.datos.length*.75;assert.ok(q.dur>10,k);}
  assert.ok(n<600*1024,'Pesan '+Math.round(n/1024)+' KB');
});
test('se oye según la gente, la distancia y lo que pasa',()=>{
  assert.equal(cerca(0,0),1);assert.equal(cerca(0,80),0);assert.ok(lado(0,-10)<0&&lado(0,10)>0);
  const poca=escuchar(newGame('gatos')),mucha=escuchar(newGame('grande'));assert.ok(mucha.capas.murmullo>poca.capas.murmullo*2);assert.ok(poca.capas.ciudad>mucha.capas.ciudad);
  for(const id of Object.keys(LEVELS)){const s=newGame(id);s.ev=null;for(let i=0;i<300;i++)step(s);const e=escuchar(s);for(const v of Object.values(e.capas))assert.ok(v>=0&&v<=1,id);assert.ok(e.coros.length<=3);for(const q of e.coros)assert.ok(q.vol>0&&q.vol<=1&&Math.abs(q.lado)<=1);}
  const s=newGame('compas');s.ev=null;s.eye=block(s,'batucada').x;assert.equal(escuchar(s).ritmos.batucada.vol,1);startCharge(s);assert.equal(escuchar(s).capas.sirena,1);
  const p=lead(s);p.pose='music';s.eye=p.x;assert.equal(escuchar(s).baile.vol,1);
});
test('la simulación avisa de lo que suena, sin crecer ni estorbar al guardar',()=>{
  const s=newGame('gatos');s.ev=null;assert.ok(grito(s,'vamos'));assert.deepEqual([s.sonidos.at(-1).id,s.sonidos.at(-1).dato],['grito','¡VAMOS!']);
  s.voiceT=0;assert.ok(act(s,'cantar',lead(s)));assert.equal(s.sonidos.at(-1).id,'cantar');for(let i=0;i<40;i++)suena(s,'golpe',i);assert.equal(s.sonidos.length,12);assert.equal(load(save(s)).sonidoN,s.sonidoN);
});
