import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step} from '../src/sim.js';
import {lead} from '../src/nucleo.js';
import {ordenar} from '../src/ordenes.js';
import {TIRO,apuntar,caida,enOrden,altura} from '../src/lanzamiento.js';
const nueva=(l='desalojo',k='piedra')=>{const s=newGame(l,null,5);s.ev=null;s.stage=9;s.cops=[];const p=lead(s);p.ord='sola';p.stay=true;p.kid=false;p.items=[k];p.cant={[k]:4};return {s,p};};
const tira=(s,p,w,k='piedra')=>{assert(ordenar(s,'accion','piedra',enOrden(k,w))!==false);let ultima=null;for(let i=0;i<120&&(p.act||s.stones.length||!ultima);i++){step(s);if(s.stones[0])ultima={...s.stones[0]};}return ultima;};
test('la puntería no pasa del alcance y se abre con la distancia',()=>{
  const {s,p}=nueva();p.x=40;p.y=3;const cerca=apuntar(s,p,43,3),lejos=apuntar(s,p,90,3),atras=apuntar(s,p,-90,5);
  assert.equal(cerca.x,43);assert(Math.abs(lejos.x-40-TIRO)<1e-9);assert(Math.hypot(atras.x-40,atras.y-3)<=TIRO+1e-9);assert(cerca.r<lejos.r);
});
test('cae dentro del círculo que se ha visto',()=>{
  const {s,p}=nueva();for(let i=0;i<4;i++){const w=apuntar(s,p,p.x-9,4),k=tira(s,p,w);assert(Math.hypot(k.tx-w.x,k.ty-w.y)<=w.r+.011);}
  assert(!p.items.includes('piedra'));assert.equal(s.stats.stones,4);
});
test('apuntar a un cristal lo rompe, también con una botella y con cualquiera',()=>{
  for(const k of ['piedra','trasto']){const {s,p}=nueva('desalojo',k),l=s.locales[1];p.x=p.ox=58;p.activism=20;const w=apuntar(s,p,l.x+l.w/2,-4);assert.match(caida(s,w),/cristal de Banco Ladrillo/);tira(s,p,w,k);assert(l.roto);assert.match(caida(s,w),/ya está roto/);}
});
test('en una mani tranquila la piedra no rompe nada',()=>{const {s,p}=nueva('compas'),l=s.locales.find(l=>l.w>4);p.x=p.ox=l.x+l.w/2;tira(s,p,apuntar(s,p,p.x,-4));assert(s.locales.every(l=>!l.roto));});
test('contra la policía da en un escudo; al suelo no da a nadie',()=>{
  const c=x=>({id:'x',mode:'reserva',base:'reserva',x,y:3,hx:x,hy:3,ox:x,oy:3,cool:9,t:0,v:0,walk:0}),r=x=>{const {s,p}=nueva();p.y=p.oy=3;s.cops=[c(p.x-4)];const w=apuntar(s,p,p.x+x,3),t=caida(s,w);tira(s,p,w);return [t,s.log.some(l=>/escudo/.test(l.text))];};
  assert.deepEqual(r(-4),['Caerá donde está la policía',true]);assert.deepEqual(r(5),['Caerá en la calle',false]);
});
test('sale de la mano y acaba en el suelo o a la altura del cristal',()=>{assert(altura(0,0)>1);assert(altura(.5,0)>2);assert(Math.abs(altura(1,0))<1e-9);assert(altura(1)>1);});
test('una orden mal escrita no lanza nada raro',()=>{const {s,p}=nueva();ordenar(s,'accion','piedra','tlibro|x|y');for(let i=0;i<60;i++)step(s);assert(s.stones.every(k=>Number.isFinite(k.tx)));});
