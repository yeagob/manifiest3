import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,answer,takeControl} from '../src/sim.js';
import {lead,dar} from '../src/nucleo.js';
import {LEVELS,ORDEN,APARTE} from '../src/levels.js';
import {act,actionsOf} from '../src/acciones.js';
import {MARCAS,CLASES,estadoLocal,localEn} from '../src/locales.js';
const nueva=(tipo,nivel='grande')=>{const s=newGame(nivel,null,5);if(s.ev)answer(s,0);s.cops=[];for(const i of [1,2]){s.ev={k:'cruce',i};answer(s,0);}s.traffic=0;const p=lead(s),l=s.locales.find(l=>l.tipo===tipo&&l.x>0);p.x=p.ox=l.x+1;p.y=p.oy=-3;p.activism=90;return {s,p,l};};
const corre=(s,t)=>{for(let i=0;i<t*30;i++){s.cops=[];step(s);}};
test('los locales no se pisan entre sí ni tapan los muros',()=>{for(const k of [...ORDEN,...APARTE]){const l=newGame(k).locales;l.sort((a,b)=>a.x-b.x).forEach((q,i)=>{assert(MARCAS[q.tipo].some(m=>m.id===q.marca)&&CLASES[q.tipo]);if(i)assert(q.x>=l[i-1].x+l[i-1].w);for(const w of LEVELS[k].walls)assert(q.x>=w.x+w.w/2||q.x+q.w<=w.x-w.w/2);});}});
test('todas las misiones con ruta larga tienen locales de las cuatro clases',()=>{for(let r=0;r<3;r++){const s=newGame('grande');for(const e of [1,2]){s.ev={k:'cruce',i:e};answer(s,Math.min(r,e));}for(const k in CLASES)assert(s.locales.some(q=>q.tipo===k),r+k);assert(s.locales.filter(q=>q.x>60).length>=2&&s.locales.some(q=>q.x>60&&q.tipo!=='comercio'),'ruta '+r);s.locales.forEach((q,i)=>assert.equal(q.id,i));}});
test('una piedra rompe el local que se tiene delante y solo ese',()=>{
  const {s,p,l}=nueva('banco');p.items=['piedra'];assert.equal(localEn(s,p),l);assert(actionsOf(s,p,9).some(a=>a.id==='escaparate'&&a.name.includes('Ladrillo')||a.name.includes('Comisión')));
  assert(act(s,'escaparate',p));corre(s,2.5);assert.equal(estadoLocal(l),'roto');assert.equal(s.locales.filter(q=>q.roto).length,1);assert(!p.items.includes('piedra'));
});
test('romper un banco no cuesta lo mismo que romper una tienda del barrio',()=>{
  const r=k=>{const {s,p}=nueva(k);s.local=60;s.ambient=60;p.items=['pancarta'];assert(act(s,'escaparate',p));const a=s.local;corre(s,1);return s.local-a;};
  assert(r('comercio')<r('banco')-10);
});
test('solo arde un local con el cristal roto, y al final queda quemado',()=>{
  const {s,p,l}=nueva('multinacional');p.items=['mechero'];dar(p,'liquido');assert.equal(act(s,'incendio',p),false);l.roto=true;assert(act(s,'incendio',p));corre(s,2);assert.equal(estadoLocal(l),'ardiendo');l.fuego=.1;corre(s,.5);assert.equal(estadoLocal(l),'quemado');
});
test('una criatura no puede atacar un local',()=>{const {s,p}=nueva('banco');p.kid=true;p.items=['piedra','mechero'];assert.equal(act(s,'escaparate',p),false);});
