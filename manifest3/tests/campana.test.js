import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {LEVELS,ORDEN,ORDEN_POLICIA} from '../src/levels.js';
import {AGENTES} from '../src/agentes.js';
import {NPC} from '../src/cast.js';
import {ICONOS} from '../src/iconos.js';
import {LLAMADAS,TIPOS} from '../src/llamadas.js';
import {EFECTOS,FUERZAS,MARCAS,CONTESTAR,encargos,efectosDe} from '../src/campana.js';
import {PREVIAS,DECIDES,opcionesDe,porDefecto} from '../src/preparaciones.js';
import {quedan} from '../src/precinto.js';
const paz={objetivo:'acompanar',actitud:'calma',fuerza:'contener',vitaminas:'agua'};
const sale=(l,q=paz,marcas={confianza:50,barrio:50,animo:60})=>{const s=newGame(l,{policia:marcas},7);ordenar(s,'consigna',{...porDefecto(l),...q});ordenar(s,'desplegar',s.mando.plan);return s;};
const corre=(s,t,hasta=()=>false,cada=()=>{})=>{for(let i=0;i<t*30&&!s.ended&&!hasta(s);i++){cada(s);step(s,{x:0,y:0,run:false});}return s;};
const acompana=s=>{if(s.tick===30)ordenar(s,'mandar','ruiz','acompanar');};

test('la campaña de la policía recorre la misma causa que la de la mani, de la plaza a la puerta de la imprenta',()=>{
  assert.deepEqual(ORDEN_POLICIA,['poligatos','polivispera','polipapel','policompas','turno','polidesalojo']);
  for(const id of ORDEN_POLICIA){const L=LEVELS[id];assert.ok(L.name&&L.pide&&L.mando,id);assert.ok(!ORDEN.includes(id));if(L.espejo)assert.ok(LEVELS[L.espejo],id);}
});
test('cada servicio tiene su preparación, con gente que existe y con el discurso repartido entre sus escenas',()=>{
  for(const id of [...ORDEN_POLICIA,'diezmil','diezmilmadrid']){
    const P=PREVIAS[id];assert.ok(P,id);const pasos=P.escenas.flatMap(e=>e.pasos),d=pasos.filter(p=>p.decide).map(p=>p.decide);assert.ok(d.includes('objetivo')&&d.includes('actitud'),id);assert.equal(new Set(d).size,d.length);
    for(const e of P.escenas){for(const g of e.gente)assert.ok(AGENTES[g.id]||NPC[g.id],id+' '+g.id);for(const p of e.pasos)assert.ok(e.gente.some(g=>g.id===p.quien),id+' habla '+p.quien);}
    for(const k of Object.keys(DECIDES))for(const o of opcionesDe(id,k)){assert.ok(ICONOS.includes(o.i),o.i);assert.ok(EFECTOS[k][o.id],k+' '+o.id);}
  }
  assert.ok(PREVIAS.diezmil.escenas.length>PREVIAS.poligatos.escenas.length);
});
test('las llamadas tienen tres respuestas distintas, con dibujo y con consecuencia',()=>{
  for(const [id,q] of Object.entries(LLAMADAS)){assert.ok(TIPOS[q.tipo],id);assert.equal(q.ops.length,3,id);for(const o of q.ops)assert.ok(ICONOS.includes(o.i)&&o.t&&o.dice&&o.r&&Object.keys(o.e).length,id+' '+o.t);}
  for(const id of ORDEN_POLICIA)for(const [,k] of LEVELS[id].llaman)assert.ok(LLAMADAS[k],id+' '+k);
});
test('la consigna solo se da antes de salir y cambia cómo sale la gente',()=>{
  const a=sale('turno'),b=sale('turno',{objetivo:'violencia',actitud:'dura',fuerza:'todo',vitaminas:'todos'}),m=(s,k)=>s.cops.reduce((n,c)=>n+c[k],0)/s.cops.length;
  assert.ok(m(b,'rabia')>m(a,'rabia')+20);assert.ok(m(b,'animo')<m(a,'animo'));assert.ok(m(b,'miedo')<m(a,'miedo'));assert.ok(b.mando.ira>a.mando.ira);
  assert.ok(!ordenar(a,'consigna',paz));const s=newGame('turno',null,3);assert.ok(!ordenar(s,'consigna',{...paz,fuerza:'tanques'}));
  assert.ok(efectosDe(s,'objetivo','cerrar').confianza>0&&efectosDe(s,'objetivo','acompanar').confianza<0);
});
test('faltar a la palabra sobre la fuerza baja el ánimo una sola vez',()=>{
  const s=corre(sale('turno'),200,s=>s.mando.orden.k==='disolver');const antes=s.cops[0].animo;assert.ok(ordenar(s,'mandar','ruiz','cargar'));assert.deepEqual(s.mando.campana.rotas,['porras']);assert.ok(s.cops[0].animo<antes);assert.equal(FUERZAS.length,4);
});
test('el primer servicio enseña seguimiento, cuidado y vigilancia, y la mani espera a que se ordene acompañarla',()=>{
  const s=sale('poligatos');assert.deepEqual(encargos(s).slice(0,3).map(q=>q.id),['seguir','cuidar','vigilar']);const x=s.blocks[0].x;corre(s,8);assert.equal(s.blocks[0].x,x);
  assert.ok(ordenar(s,'mandar','ruiz','acompanar'));corre(s,60,s=>s.mando.campana.llamada);assert.ok(s.mando.campana.llamada);assert.ok(ordenar(s,'contestar',1));
  assert.ok(ordenar(s,'trasladar','vidal','cruce:0'));corre(s,240);assert.equal(s.ended?.kind,'acompanada');assert.ok(encargos(s).every(q=>q.ok),JSON.stringify(encargos(s).filter(q=>!q.ok)));
});
test('cada orden se oye por la radio y el equipo contesta',()=>{
  const s=sale('polivispera');corre(s,1);ordenar(s,'mandar','ruiz','linea');assert.equal(s.mando.aviso[0].de,'central');corre(s,2);assert.ok(s.mando.aviso.some(a=>a.kind==='responde'&&a.de==='ruiz'));
});
test('si no contestas, el equipo decide por su cuenta según la actitud',()=>{
  const s=corre(sale('polivispera'),90,s=>s.mando.campana.llamada);assert.ok(!ordenar(s,'contestar',9));corre(s,CONTESTAR+1);assert.deepEqual(s.mando.campana.hechas[0],{id:s.mando.campana.hechas[0].id,i:0,solos:true});
});
test('la mani tranquila llega acompañada y las marcas pasan al servicio siguiente',()=>{
  const s=corre(sale('polivispera'),300);assert.equal(s.ended?.kind,'acompanada');for(const k of MARCAS){const n=s.mando.campana.marcas[k];assert.ok(Number.isInteger(n)&&n>=0&&n<=100,k+' '+n);}
  const t=newGame('polipapel',{policia:s.mando.campana.marcas},7);assert.deepEqual(t.mando.campana.marcas,s.mando.campana.marcas);
});
test('el desalojo empieza por leer la orden y puede acabar en calma, a golpes o en otro día',()=>{
  let s=sale('polidesalojo');corre(s,3);for(const k of ['tiempo','brazos','empujar','aplazar'])assert.ok(!ordenar(s,'puerta',k),k);
  assert.ok(ordenar(s,'puerta','leer'));const n=quedan(s);assert.ok(ordenar(s,'puerta','tiempo'));corre(s,55);assert.ok(quedan(s)<n);assert.ok(ordenar(s,'puerta','brazos'));corre(s,400);assert.equal(s.ended?.kind,'precintada');assert.equal(s.impactos.length,0);
  s=sale('polidesalojo');corre(s,3);ordenar(s,'puerta','leer');assert.ok(ordenar(s,'puerta','aplazar'));corre(s,10);assert.equal(s.ended?.kind,'aplazada');assert.ok(s.mando.campana.marcas.confianza<50);
});
test('un servicio a medias se guarda y se sigue igual',()=>{
  const s=corre(sale('poligatos'),40,s=>s.mando.campana.llamada,acompana),t=load(save(s));assert.ok(t.mando.campana.llamada);for(const q of [s,t]){ordenar(q,'contestar',0);corre(q,15);}assert.equal(save(t),save(s));
});
