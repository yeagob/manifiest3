import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {LEVELS} from '../src/levels.js';
import {planPara} from '../src/fuerza.js';
import {PUEDE,equipo,parte,deEquipo} from '../src/mando.js';
import {detenidos,cuentaDe,detenible,noLugar,noFurgon,noSubir,noLlevar,guardias,PLAZAS,VISTO} from '../src/detenidos.js';
const PLAN=planPara(100);
const turno=(seed=7)=>{const s=newGame('turno',null,seed);ordenar(s,'desplegar',PLAN);return s;};
const corre=(s,t,hasta=()=>false,cada=()=>{})=>{for(let i=0;i<t*30&&!s.ended&&!hasta(s);i++){step(s,{x:0,y:0,run:false});cada(s);}return s;};
const cola=s=>Math.min(...s.blocks.filter(b=>b.on).map(b=>b.x-b.len)),gente=s=>s.blocks.reduce((n,b)=>n+(b.on?b.n:0),0);
const cerca=(s,n=1)=>{const x=cola(s);s.eye=x;step(s,{x:0,y:0,run:false});return s.people.filter(p=>p.role==='mani'&&!p.kid&&p.id!==s.ctrl&&!p.held&&!p.hurt).sort((a,b)=>a.x-b.x).slice(0,n);};
const lugar=s=>{let x=cola(s)-12;while(noLugar(s,x)&&x>-40)x--;assert.ok(ordenar(s,'custodiar','lugar',x,1));return x;};
const conPresos=(n=2,seed=7)=>{const s=corre(turno(seed),6);lugar(s);for(const p of cerca(s,n))p.visto=VISTO;assert.ok(ordenar(s,'mandar','vidal','detener'));corre(s,60,s=>cuentaDe(s).lugar>=n);return s;};

test('solo se puede detener a quien se ha visto tirar algo, y nunca a una criatura',()=>{
  const s=corre(turno(),6);assert.ok(PUEDE.detener(s,equipo(s,'vidal')));assert.ok(!ordenar(s,'mandar','vidal','detener'));
  const [p]=cerca(s);p.visto=VISTO;assert.equal(PUEDE.detener(s,equipo(s,'vidal')),'');p.kid=true;assert.ok(!detenible(s,p));
});
test('quien está detenido sigue en la calle y va andando al lugar con dos agentes',()=>{
  const s=corre(turno(),6);lugar(s);const [p]=cerca(s);p.visto=VISTO;const n=gente(s);assert.ok(ordenar(s,'mandar','vidal','detener'));
  corre(s,14,()=>!!p.held);assert.ok(p.held);assert.equal(gente(s),n-1);assert.equal(deEquipo(s,'vidal').filter(c=>c.tarea).length,2);
  let salto=0,x=p.x;corre(s,60,s=>cuentaDe(s).lugar===1,()=>{salto=Math.max(salto,Math.abs(p.x-x));x=p.x;});
  assert.equal(cuentaDe(s).lugar,1);assert.ok(salto<.2);assert.ok(s.people.includes(p));assert.ok(Math.abs(p.x-detenidos(s).lugar.x)<4);
});
test('sin lugar elegido, la detención espera donde está',()=>{
  const s=corre(turno(),6),[p]=cerca(s);p.visto=VISTO;ordenar(s,'mandar','vidal','detener');corre(s,20);assert.equal(cuentaDe(s).calle,1);assert.equal(cuentaDe(s).lugar,0);
  const x=p.x;corre(s,5);assert.ok(Math.abs(p.x-x)<.01);lugar(s);corre(s,60,s=>cuentaDe(s).lugar===1);assert.equal(cuentaDe(s).lugar,1);
});
test('el lugar no puede ir encima de la mani, en una salida ni fuera de la calle',()=>{
  const s=corre(turno(),6);assert.ok(noLugar(s,cola(s)+4));assert.ok(noLugar(s,-60));assert.ok(noLugar(s,LEVELS.turno.length+40));
  const q=s.mando.salidas.find(q=>q.x>s.blocks[0].x+10);if(q)assert.ok(noLugar(s,q.x-1));assert.ok(!ordenar(s,'custodiar','lugar',cola(s)+4,1));assert.equal(detenidos(s).lugar,null);
});
test('dos equipos no detienen a la vez a la misma persona',()=>{
  const s=corre(turno(),6);for(const p of cerca(s,1))p.visto=VISTO;assert.ok(ordenar(s,'mandar','vidal','detener'));assert.ok(!ordenar(s,'mandar','luna','detener'));assert.equal(detenidos(s).presos.length,1);
});
test('alguien vigila a los detenidos y el resto vuelve a su equipo',()=>{
  const s=conPresos(2);corre(s,3);assert.equal(guardias(s).length,1);assert.equal(s.cops.filter(c=>c.tarea).length,1);
});
test('primero se agrupan, después suben de uno en uno y el furgón se los lleva',()=>{
  const s=conPresos(2);assert.ok(noSubir(s));assert.ok(noLlevar(s));assert.ok(ordenar(s,'custodiar','furgon'));assert.ok(noFurgon(s));
  corre(s,60,s=>!noSubir(s));assert.ok(noLlevar(s));assert.ok(ordenar(s,'custodiar','subir'));const visto=new Set();
  corre(s,40,s=>cuentaDe(s).furgon===2&&!detenidos(s).sube,s=>visto.add(cuentaDe(s).furgon));assert.ok(visto.has(1));assert.equal(cuentaDe(s).furgon,2);
  assert.ok(ordenar(s,'custodiar','llevar'));corre(s,60,s=>cuentaDe(s).llevados===2);assert.equal(cuentaDe(s).llevados,2);assert.equal(cuentaDe(s).total,0);
  assert.ok(detenidos(s).llevados.every(id=>s.out[id]==='arrested'&&!s.people.some(p=>p.id===id)));
  assert.ok(noFurgon(s));corre(s,120,s=>!noFurgon(s));assert.equal(noFurgon(s),'');
});
test('en un furgón no suben más de los que caben',()=>{
  const s=conPresos(2);s.tension=20;for(const p of cerca(s,PLAZAS)){p.held={by:'',t:7,preso:true};s.blocks.find(b=>b.id===p.b).n--;detenidos(s).presos.push({id:p.id,fase:'lugar',t:0,equipo:'vidal',agentes:[]});}
  ordenar(s,'custodiar','furgon');corre(s,90,s=>!noSubir(s));ordenar(s,'custodiar','subir');corre(s,120,s=>cuentaDe(s).furgon>=PLAZAS&&!detenidos(s).sube);assert.equal(cuentaDe(s).furgon,PLAZAS);assert.ok(cuentaDe(s).lugar>=1);
});
test('sin nadie que vigile, los detenidos se van y vuelven a la mani',()=>{
  const s=conPresos(1);s.mando.prohibidas=[];corre(s,20);const n=gente(s);corre(s,25,s=>!cuentaDe(s).total,s=>{for(const c of s.cops)c.herido=c.fuera=true;});assert.equal(cuentaDe(s).total,0);assert.equal(detenidos(s).escapados,1);assert.equal(gente(s),n+1);assert.equal(s.stats.arrested.length,0);
});
test('el turno no acaba mientras quede alguien detenido en la calle',()=>{
  const s=conPresos(1);ordenar(s,'disolver',[0,1,2]);corre(s,260);assert.ok(!s.ended);assert.equal(cuentaDe(s).total,1);
  ordenar(s,'custodiar','furgon');corre(s,80,s=>!noSubir(s));ordenar(s,'custodiar','subir');corre(s,30,s=>!noLlevar(s)&&!detenidos(s).sube);ordenar(s,'custodiar','llevar');corre(s,40);
  assert.equal(s.ended?.kind,'dispersada');assert.ok(parte(s).cifras.some(([n,t])=>n===1&&/person/.test(t)));
});
test('una partida guardada con detenidos sigue igual',()=>{
  const s=conPresos(2);ordenar(s,'custodiar','furgon');const q=load(save(s));corre(s,20);corre(q,20);assert.equal(save(s),save(q));
});
test('en una mani de diez mil también se detiene y se traslada',()=>{
  const s=newGame('diezmil');ordenar(s,'desplegar',s.mando.plan);s.eye=cola(s);corre(s,5);const e=s.mando.equipos.find(e=>e.lugar==='detras');
  assert.ok(ordenar(s,'custodiar','lugar',cola(s)-12,1));for(const p of cerca(s,2))p.visto=VISTO;assert.ok(ordenar(s,'mandar',e.id,'detener'));corre(s,40,s=>cuentaDe(s).lugar===2);assert.equal(cuentaDe(s).lugar,2);
  assert.ok(ordenar(s,'custodiar','furgon'));corre(s,300,s=>!noSubir(s));assert.ok(ordenar(s,'custodiar','subir'));corre(s,30,s=>!noLlevar(s));assert.ok(ordenar(s,'custodiar','llevar'));corre(s,60,s=>cuentaDe(s).llevados===2);assert.equal(cuentaDe(s).llevados,2);
});
test('un equipo que va de camino no detiene, y quien vigila se queda aunque su equipo se vaya',()=>{
  const s=conPresos(1);corre(s,2);const [c]=guardias(s),e=equipo(s,c.equipo);assert.ok(ordenar(s,'trasladar',e.id,e.lugar==='detras'?'reserva':'detras'));assert.ok(e.viaje);assert.ok(PUEDE.detener(s,e));
  corre(s,40,s=>!e.viaje,()=>assert.ok(Math.abs(c.x-detenidos(s).lugar.x)<8));assert.equal(cuentaDe(s).lugar,1);
});
test('los coches que siguen a la mani dejan libre el lugar de detenidos',()=>{
  const s=conPresos(1),l=detenidos(s).lugar;corre(s,8);for(const v of s.comitiva)if(!v.abre&&v.x>l.x-5&&v.x<l.x+5)assert.ok(v.y>4);
});
