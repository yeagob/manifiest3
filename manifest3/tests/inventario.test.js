import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {lead,holds,queda,dar,able} from '../src/nucleo.js';
import {act} from '../src/acciones.js';
import {OBJETOS,EQUIPO,DOTACION,DOTACION_GRUPO,PELIGROSOS,equipar,dotacionDe} from '../src/objetos.js';
import {pasar,noPasa,cercanos,soltar,recogible,recoger,ficha,LIMITE,PIEDRAS} from '../src/inventario.js';
const azar=n=>()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296;};
const base=(items=[])=>{const s=newGame('papel');s.ev=null;const a=lead(s);a.items=[...items];a.cant={};const p=s.people.find(p=>p!==a&&p.role==='mani'&&!p.kid&&able(p)&&p.b===a.b);p.x=a.x+1;p.y=a.y;p.items=[];p.cant={};return {s,a,p};};
test('las dotaciones son datos válidos y serializables',()=>{
  assert.deepEqual(JSON.parse(JSON.stringify([DOTACION,DOTACION_GRUPO])),[DOTACION,DOTACION_GRUPO]);
  for(const [t,g] of [...Object.keys(DOTACION).map(t=>[t,'']),...Object.keys(DOTACION_GRUPO).map(g=>[DOTACION[g]?g:'vecindario',g])]){
    const d=dotacionDe(t,g);
    for(const k of [...d.siempre,...d.nunca,...Object.keys(d.posibles),...Object.keys(d.infancia)])assert.ok(OBJETOS[k],t+' '+g+' '+k);
    for(const k of [...d.siempre,...Object.keys(d.posibles)])assert.ok(!d.nunca.includes(k),t+' '+g+' '+k);
  }
  for(const k of Object.keys(DOTACION))assert.ok(Array.isArray(EQUIPO[k]));
});
test('equipar respeta edad, vetos y tipo, y se repite con el mismo azar',()=>{
  for(const t of Object.keys(DOTACION))for(const g of ['',...Object.keys(DOTACION_GRUPO)]){
    const r=azar(3),q=azar(3);
    for(let i=0;i<300;i++){
      const kid=i%3===0,l=equipar(t,g,{kid},r);assert.deepEqual(l,equipar(t,g,{kid},q));
      assert.equal(new Set(l).size,l.length);for(const k of l)assert.ok(!dotacionDe(t,g).nunca.includes(k));
      if(kid){assert.ok(!l.some(k=>PELIGROSOS.includes(k)));assert.ok(!l.includes('dni')&&!l.includes('movil'));}else assert.ok(l.includes('movil'));
    }
  }
  const r=azar(9),n=t=>{let c=0;for(let i=0;i<1000;i++)c+=equipar(t,'',{},r).includes('dni');return c;};
  assert.ok(n('vecindario')>880);assert.ok(n('tapados')<320);
});
test('lo personal no se pasa ni se suelta',()=>{
  const {s,a,p}=base(['dni','movil','camara','poema']);
  for(const k of [...a.items]){assert.ok(noPasa(s,k,p));assert.equal(pasar(s,k,p.id),false);assert.equal(soltar(s,k),false);assert.ok(holds(a,k));}
});
test('nada peligroso llega a una criatura',()=>{
  const {s,p}=base([...PELIGROSOS]);p.kid=true;
  for(const k of PELIGROSOS){assert.ok(noPasa(s,k,p));assert.equal(pasar(s,k,p.id),false);assert.ok(!cercanos(s,k).includes(p));}
  s.suelo=[{k:'spray',n:3,x:p.x,y:p.y}];assert.equal(recoger(s,p),false);
  const t=newGame('cuidar');assert.ok(t.people.some(p=>p.kid));for(const p of t.people)if(p.kid)assert.ok(!p.items.some(k=>PELIGROSOS.includes(k)));
});
test('pasar conserva las cantidades',()=>{
  const {s,a,p}=base(['panfleto']);a.cant.panfleto=5;
  assert.equal(noPasa(s,'panfleto',p),'');assert.ok(pasar(s,'panfleto',p.id));assert.ok(!holds(a,'panfleto'));assert.equal(queda(p,'panfleto'),5);
  dar(a,'panfleto',2);assert.ok(pasar(s,'panfleto',p.id));assert.equal(queda(p,'panfleto'),7);
  assert.ok(pasar(s,'panfleto',a.id,p));assert.equal(queda(a,'panfleto'),7);assert.ok(!holds(p,'panfleto'));
});
test('no se pierde un objeto repetido y hay un límite',()=>{
  const {s,a,p}=base(['bandera']);p.items=['bandera'];assert.ok(noPasa(s,'bandera',p));assert.equal(pasar(s,'bandera',p.id),false);assert.ok(holds(a,'bandera'));
  p.items=['dni','movil','tiza','flor','cacerola','cartel'];assert.equal(p.items.length-2,LIMITE);assert.ok(noPasa(s,'bandera',p));p.items.pop();assert.equal(noPasa(s,'bandera',p),'');
  p.x=a.x+9;assert.ok(noPasa(s,'bandera',p));
});
test('soltar y recoger conservan el objeto',()=>{
  const {s,a,p}=base(['cartel']);a.cant.cartel=3;assert.ok(soltar(s,'cartel'));assert.ok(!holds(a,'cartel'));
  p.x=a.x;assert.equal(recogible(s,p).objeto,'cartel');assert.ok(recoger(s,p));assert.equal(queda(p,'cartel'),3);assert.equal(s.suelo.length,0);
});
test('las piedras salen de los escombros y tienen tope',()=>{
  const s=newGame('tapadas');s.ev=null;const a=lead(s),o=s.objects.find(o=>o.k==='escombros');a.x=o.x;a.y=o.y;a.items=[];a.cant={};
  let n=0;while(recoger(s)&&n<20)n++;assert.equal(n,PIEDRAS);assert.equal(queda(a,'piedra'),PIEDRAS);
  a.items=[];a.cant={};a.kid=true;assert.equal(recogible(s),null);
});
test('la ficha describe lo que se lleva',()=>{
  const {s,p}=base(['dni','panfleto']),[d,f]=ficha(s);
  assert.equal(d.abre,'dni');assert.ok(d.personal&&!d.sePuedeDar&&d.motivo);assert.ok(f.sePuedeDar&&!f.motivo);assert.equal(f.quedan,8);
  p.items=['flor'];assert.equal(ficha(s,p)[0].sePuedeDar,false);
});
test('el botiquín cura y se gasta',()=>{
  const {s,a,p}=base(['botiquin']);p.hurt=true;assert.ok(act(s,'botiquin',a));for(let i=0;i<60;i++)step(s);
  assert.ok(!p.hurt&&p.helped);assert.equal(queda(a,'botiquin'),3);
});
test('mismo azar, misma partida, también tras guardar',()=>{
  const j=()=>{const {s,p}=base(['cartel']);pasar(s,'cartel',p.id);for(let i=0;i<150;i++)step(s);return save(s);};
  assert.equal(j(),j());const {s}=base(['cartel']);soltar(s,'cartel');assert.deepEqual(load(save(s)).suelo,s.suelo);
});
