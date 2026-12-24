import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step} from '../src/sim.js';
import {lead,get,holds} from '../src/nucleo.js';
import {ordenar} from '../src/ordenes.js';
import {sirve,opciones,evaluar,destino,listo,clave,cosaDe,cosasCerca} from '../src/cosas.js';
import {USOS,dianas,sinDianas,puedeUsar} from '../src/usos.js';
import {OBJETOS} from '../src/objetos.js';
import {orden} from '../src/fijadas.js';
import {rutaDibujada} from '../src/mapa.js';
import {empezarParte,limpiarResultado} from '../src/huellas.js';
import {maniDe} from '../src/manis.js';
const nueva=(l,quien)=>{const s=newGame(l,null,5);s.ev=null;s.stage=9;if(quien)s.ctrl=quien;const p=lead(s);p.ord='sola';p.stay=true;return {s,p};};
const cosa=(s,k)=>({k:'objeto',o:s.objects.find(o=>o.k===k)});
const va=(s,p,q,id)=>{const d=destino(s,q,p);p.x=p.ox=d.x;p.y=p.oy=d.y;assert(listo(s,q,id));assert(ordenar(s,'accion',id,clave(s,q))!==false,id);while(p.act)step(s);};
test('en el desalojo, quien lleva mechero y líquido puede quemar el contenedor',()=>{
  const {s,p}=nueva('desalojo','leo'),q=cosa(s,'contenedor');assert(holds(p,'mechero')&&holds(p,'liquido'));p.x=q.o.x+12;
  assert(sirve(s,q));assert(opciones(s,q).ops.some(o=>o.id==='fuego'&&!o.con));assert(dianas(s,'liquido').some(w=>w.q.o===q.o));va(s,p,q,'fuego');assert(q.o.fire>0);
});
test('si no lo puede hacer quien manejas, dice quién puede de tu grupo',()=>{
  const {s,p}=nueva('desalojo','eli'),q=cosa(s,'contenedor');p.items=p.items.filter(k=>k!=='mechero');const o=opciones(s,q).ops.find(o=>o.id==='fuego');assert.equal(o.con,'leo');assert.match(o.name,/con Leo/);assert.match(o.a,/^relevo:leo\|o\d+\|fuego$/);
});
test('si nadie puede, explica por qué',()=>{
  const {s,p}=nueva('desalojo','monica');for(const q of s.people)if(q!==p)q.items=[];p.items=['mechero'];s.tension=10;p.activism=50;assert.match(sinDianas(s,'mechero'),/no se atreve/);p.activism=80;p.items=['liquido'];assert.match(sinDianas(s,'liquido'),/mechero/);
});
test('un cartel y una pintada caben en un contenedor y van con él',()=>{
  const {s,p}=nueva('papel','manuel'),q=cosa(s,'contenedor'),i=s.objects.indexOf(q.o);p.items=['cartel','spray'];p.cant={};
  va(s,p,q,'cartel');va(s,p,q,'pintada');assert.deepEqual(s.marks.filter(m=>m.o===i).map(m=>m.k),['cartel','pintada']);assert.equal(evaluar(s,p,q,'cartel').si,false);
});
test('con el espray también se pinta el suelo',()=>{
  const {s,p}=nueva('papel','manuel');p.items=['spray'];p.cant={};const q={k:'calzada',o:{x:p.x+3,y:4}};va(s,p,q,'pintada');const m=s.marks.at(-1);assert.equal(m.k,'suelo');assert(Math.abs(m.x-q.o.x)<.1);assert.equal(evaluar(s,p,q,'pintada').si,false);
});
test('sin poder hacer nada con ella, una pared es solo una pared',()=>{const {s,p}=nueva('papel','manuel');p.items=[];for(const q of s.people)if(q!==p)q.items=[];assert(!sirve(s,{k:'fachada',o:{x:p.x,y:0}}));p.items=['cartel'];assert(sirve(s,{k:'fachada',o:{x:p.x,y:0}}));});
test('de una clave se vuelve siempre a la misma cosa',()=>{
  const {s}=nueva('desalojo','eli');s.suelo.push({k:'palo',n:1,x:50,y:3});for(const [k,l] of [['objeto',s.objects],['suelto',s.suelo],['local',s.locales],['agente',s.cops]])for(const o of l)assert.equal(cosaDe(s,clave(s,{k,o})).o,o,k);
});
test('mirar lo que hay cerca no cambia la partida, y nunca marca más de cinco cosas',()=>{for(const l of ['gatos','papel','desalojo','grande']){const {s}=nueva(l),a=JSON.stringify(s);assert(cosasCerca(s).length<=5);assert.equal(JSON.stringify(s),a);}});
test('todo lo que se puede llevar y no es personal tiene un uso',()=>{for(const k of Object.keys(OBJETOS))if(!['dni','movil'].includes(k))assert(USOS[k],k);});
test('en el desalojo no se pide avanzar ni se dibuja una ruta hacia delante',()=>{
  const {s}=nueva('desalojo','eli'),m=rutaDibujada(s,320,200,true,60);assert.equal(orden(s,'vamos'),null);assert(m.includes('VUESTRA PUERTA')&&!m.includes('FINAL')&&!m.includes('class="acordada"'));assert(rutaDibujada(nueva('papel').s,320,200,true,60).includes('FINAL'));
});
test('las pintadas del suelo y los carteles de un contenedor los encuentra quien viene después',()=>{
  const doc=maniDe('c-barrioentero'),r=limpiarResultado({final:{kind:'mision'},marcas:[['suelo',30,3,2],['cartel',1,1,1,0],['cartel',9,1,1,99],['tiza',3,3,1,0]]},doc,'acera');assert.deepEqual(r.marcas,[['suelo',30,3,2],['cartel',1,1,1,0],['cartel',9,1,1],['tiza',3,3,1]]);
  const s=empezarParte({doc,equipo:'cuidados',semilla:5,huellas:[{equipo:'acera',resultado:r}]});assert.equal(s.marks.length,4);assert.equal(s.marks[1].o,0);assert.equal(s.marks[1].x,s.objects[0].x);
});
test('en las primeras manis se abre todo lo que se lleva y los contenedores responden',()=>{
  for(const l of ['gatos','vispera']){
    const s=newGame(l,null,5);s.ev=null;s.stage=0;for(const id of [s.ctrl,'monica'])for(const k of get(s,id).items)assert(['dni','movil'].includes(k)||puedeUsar(s,k,get(s,id)),l+' '+id+' '+k);
    const q=cosa(s,'contenedor');assert(sirve(s,q));assert.match(opciones(s,q).sub,/tranquila/);assert(cosasCerca(s).every(w=>w.q.k==='muro'));
  }
});
test('un muro libre se pinta y se empapela sin llevar nada encima',()=>{
  for(const [l,id] of [['vispera','mural'],['compas','pintada'],['cordon','cartel'],['desalojo','mural']]){
    const {s,p}=nueva(l),q={k:'muro',o:s.walls[0]};for(const r of s.people)r.items=r.items.filter(k=>!['spray','cartel'].includes(k));
    const o=opciones(s,q);assert(o.ops.some(w=>w.id==='mural'&&!w.con),l);assert(o.ops.some(w=>w.id==='cartel'&&!w.con),l);assert(sirve(s,q));va(s,p,q,id);
    if(id==='mural'){assert(q.o.art>=0);assert(!evaluar(s,p,q,'cartel').si);}else assert.equal(s.marks.at(-1).k,id);
  }
});
test('el material del muro es para quien manejas',()=>{
  const {s,p}=nueva('vispera'),q={k:'muro',o:s.walls[0]};p.items=[];assert(evaluar(s,p,q,'mural').si);assert(!evaluar(s,{...p,id:'otra'},q,'mural').si);assert(!evaluar(s,{...p,id:'otra'},q,'cartel').si);
});
test('cualquier adulto que manejes coge piedras de un montón',()=>{
  for(const l of ['desalojo','compas','cordon']){
    const {s,p}=nueva(l),q=cosa(s,'escombros');if(!q.o)continue;for(const r of s.people)if(r!==p)r.x=-99;p.items=[];p.cant={};p.activism=20;p.kid=false;const d=destino(s,q,p);p.x=d.x;p.y=d.y;
    assert(opciones(s,q).ops.some(o=>o.id==='coger'),l);for(let i=0;i<4;i++)assert(ordenar(s,'coger'));assert(!ordenar(s,'coger'));assert.match(opciones(s,q).sub,/más piedras/);
  }
});
