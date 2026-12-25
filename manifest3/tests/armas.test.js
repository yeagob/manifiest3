import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {deEquipo,equipo,parte,cronicaMando,vuelta} from '../src/mando.js';
import {llevaDe,planPara} from '../src/fuerza.js';
import {armar,lleva,queda,municion,disparar,punteria,noDispara,rodeado,quitar,MUNICION,ALCANZA} from '../src/armas.js';
import {recogible} from '../src/inventario.js';
const turno=(seed=7)=>{const s=newGame('turno',null,seed);ordenar(s,'desplegar',planPara(100));for(const e of s.mando.equipos)if(e.unidad==='antidisturbios'){e.dotacion.push('pelotas','gas');for(const c of deEquipo(s,e.id)){c.lleva=llevaDe(e,c.n);armar(c);}}return s;};
const corre=(s,t,hasta=()=>false)=>{for(let i=0;i<t*30&&!s.ended&&!hasta(s);i++)step(s,{x:0,y:0,run:false});return s;};
const ante=s=>corre(s,200,s=>s.mando.orden.k==='disolver'),cabeza=s=>s.blocks.find(b=>b.kind==='cabeza');
const apunta=(s,k)=>ordenar(s,'disparar','ruiz',k,cabeza(s).x-2,3);

test('cada agente lleva lo que manda su grupo y quien lleva un arma no lleva escudo',()=>{
  const s=turno(),l=deEquipo(s,'ruiz');assert.equal(l.filter(c=>lleva(c,'pelotas')).length,1);assert.equal(l.filter(c=>lleva(c,'gas')).length,1);assert.equal(l.filter(c=>lleva(c,'escudo')).length,4);
  assert.ok(l.every(c=>lleva(c,'casco')&&lleva(c,'porra')&&!(lleva(c,'escudo')&&(lleva(c,'pelotas')||lleva(c,'gas')))));
  assert.equal(l.filter(c=>queda(c,'gas')===MUNICION.gas).length,1);assert.ok(s.cops.filter(c=>c.clase==='normal').every(c=>c.lleva.join()==='porra'));
});
test('se dispara a donde se apunta, sin pasar del alcance, y gasta munición',()=>{
  const s=ante(turno()),n=municion(s,'ruiz','pelotas'),w=punteria(s,'ruiz','pelotas',-900,3);assert.ok(Math.hypot(w.x-w.x0,w.y-w.y0)<=ALCANZA.pelotas+.1);
  assert.ok(apunta(s,'pelotas'));assert.ok(!apunta(s,'pelotas'));corre(s,1);assert.equal(municion(s,'ruiz','pelotas'),n-1);assert.equal(s.mando.tiros.pelotas,1);
  for(let i=0;i<20;i++){apunta(s,'pelotas');corre(s,2);}assert.equal(municion(s,'ruiz','pelotas'),0);assert.ok(noDispara(s,equipo(s,'ruiz'),'pelotas'));assert.ok(!apunta(s,'pelotas'));
  const l=s.impactos.filter(r=>r.con==='pelota');assert.ok(l.length);assert.ok(l.every(r=>r.a.bando==='mani'&&r.por.bando==='policia'&&r.zona));assert.ok(l.filter(r=>r.zona==='ojo').every(r=>r.grave===3||r.a.id===s.ctrl));
});
test('la reserva no dispara, ni quien no lleva el arma, ni con un sitio imposible',()=>{
  const s=ante(turno());assert.ok(!ordenar(s,'disparar','pena','pelotas',cabeza(s).x,3));assert.ok(!ordenar(s,'disparar','ruiz','agua',0,3));assert.ok(!ordenar(s,'disparar','ruiz','pelotas',NaN,3));
  for(const c of deEquipo(s,'ruiz'))c.lleva=c.lleva.filter(k=>k!=='pelotas');assert.ok(!apunta(s,'pelotas'));assert.ok(!disparar(newGame('cordon',null,2),'ruiz','gas',0,3));
});
test('el gas levanta la sentada, hace huir y se disipa',()=>{
  const s=ante(turno());cabeza(s).st='sienta';assert.ok(apunta(s,'gas'));corre(s,4);assert.equal(s.gases.length,1);assert.notEqual(cabeza(s).st,'sienta');corre(s,2);
  assert.ok(s.impactos.some(r=>r.con==='gas'&&r.zona==='pulmones'&&r.grave===1));corre(s,25);assert.equal(s.gases.length,0);
});
test('ni las pelotas ni el gas hieren a las criaturas',()=>{
  const s=ante(turno());for(const p of s.people)if(p.role==='mani'&&p.id!==s.ctrl)p.kid=true;for(let i=0;i<6;i++){apunta(s,'pelotas');apunta(s,'gas');corre(s,3);}
  const ids=new Set(s.people.filter(p=>p.kid).map(p=>p.id));assert.ok(!s.impactos.some(r=>['pelota','gas'].includes(r.con)&&ids.has(r.a.id)));assert.ok(!s.people.some(p=>p.kid&&p.hurt));
});
test('un agente rodeado pierde la porra, el escudo y el casco, y quedan en el suelo',()=>{
  const s=ante(turno()),c=deEquipo(s,'ruiz')[0],l=s.people.filter(p=>p.role==='mani'&&!p.kid&&p.id!==s.ctrl).slice(0,6);
  const x=c.x;s.open=true;for(let i=0;i<30*14;i++){s.tension=70;s.mando.tira=99;step(s,{x:0,y:0,run:false});c.x=x;l.forEach((p,j)=>{p.hurt=false;p.huye=0;p.x=c.x+(j%2?1:-1);p.y=c.y+(j-2.5)*.2;});for(const q of s.cops)if(q!==c)q.x=c.x+30;}
  assert.ok(rodeado(s,c));assert.deepEqual(c.perdido.slice(0,3),['porra','escudo','casco']);for(const k of ['porra','escudo','casco'])assert.ok(s.suelo.some(o=>o.k===k));assert.match(vuelta(s,{...c,herido:false,baja:'',pega:0}),/Le falta/);
});
test('en fila con los suyos nadie pierde nada',()=>{
  const s=corre(ante(turno()),20,s=>s.open);assert.ok(s.cops.every(c=>!c.perdido.length));
});
test('sin porra se hiere menos y sin escudo se aguanta menos',()=>{
  const heridos=quita=>{let n=0;for(const seed of [7,11,23,31]){const s=ante(turno(seed));if(quita)for(const c of s.cops)c.lleva=['casco'];for(let i=0;i<3;i++){ordenar(s,'mandar','ruiz','cargar');corre(s,12);}n+=s.impactos.filter(r=>r.a.bando==='mani'&&r.grave>1).length;}return n;};
  assert.ok(heridos(true)<heridos(false));
});
test('lo que cae al suelo no lo puede coger nadie de la mani',()=>{
  const s=ante(turno()),c=s.cops[0],p=s.people.find(p=>p.id===s.ctrl);quitar(s,c,'casco');Object.assign(s.suelo.at(-1),{x:p.x,y:p.y});assert.notEqual(recogible(s,p)?.objeto,'casco');
});
test('una partida con gas y pelotas en el aire se guarda y sigue igual',()=>{
  const s=ante(turno(11));apunta(s,'gas');corre(s,3);apunta(s,'pelotas');corre(s,.5);const q=load(save(s));corre(s,15);corre(q,15);assert.equal(save(s),save(q));
});
test('el parte y la portada cuentan lo que se disparó',()=>{
  const s=ante(turno());apunta(s,'pelotas');corre(s,2);apunta(s,'gas');corre(s,2);assert.ok(parte(s).cifras.some(q=>q[0]===1&&/pelota/.test(q[1])));s.ended={kind:'vuelven'};assert.match(cronicaMando(s).texto.join(' '),/pelotas de goma y lanzó gases/);
});
