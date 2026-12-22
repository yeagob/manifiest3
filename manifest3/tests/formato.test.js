import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../src/formato.js';
import {aCodigo,deTexto} from '../src/biblioteca.js';
import {TIPOS,HACER} from '../src/objetivos.js';
import {step,save,load} from '../src/sim.js';
import {LEVELS} from '../src/levels.js';
import {RUTAS} from '../src/rutas.js';
import {lead} from '../src/nucleo.js';
import {ordenar} from '../src/ordenes.js';
import {bot} from './bot.js';
test('las plantillas son válidas y se pueden empezar con cualquier grupo',()=>{
  for(const k of ['barrio','varios']){const d=F.nuevaMani(k),r=F.revisar(d);assert.deepEqual(r,[],k);
    for(const e of d.equipos){const s=F.empezar(d,e.id);s.ev=null;assert.equal(s.ctrl,e.lead);for(let i=0;i<300;i++)step(s);assert.ok(s.people.every(p=>Number.isFinite(p.x+p.y)));}}
});
test('una mani nueva empieza en una ruta real de cada ciudad',()=>{
  for(const c of ['valencia','madrid','barcelona'])for(const k of ['barrio','varios']){const d=F.nuevaMani(k,c);assert.equal(d.mapa.ciudad,c);assert.deepEqual(F.revisar(d),[],c+' '+k);assert.deepEqual(F.sanear(JSON.parse(JSON.stringify(d))),d);assert.ok(d.ruta.some(g=>g.opts.length>1));}
});
test('sanear es estable y conserva una mani válida',()=>{const d=F.nuevaMani('varios');assert.deepEqual(F.sanear(JSON.parse(JSON.stringify(d))),d);});
test('sanear aguanta basura y quita marcado',()=>{
  for(const q of [null,5,'x',[],{nivel:7,ruta:{},equipos:'a'},{nivel:{blocks:[null,{kind:'constructor'},{kind:'__proto__'}],police:{vans:[{}],flank:'NaN'}},ruta:[{opts:[{id:'plaza',theme:'toString'}]}],equipos:[{foco:[{}],objetivos:[{t:'constructor'},{t:'hacer',k:'valueOf',n:1e9}]}]}])assert.ok(F.sanear(q).nivel.blocks.length);
  const d=F.nuevaMani();d.nivel.name='<img src=x onerror=1>';assert.ok(!/[<>"]/.test(F.sanear(d).nivel.name));
});
test('revisar avisa de lo que nadie puede cumplir',()=>{
  const d=F.nuevaMani();d.equipos[0].objetivos=[{t:'hacer',k:'tambor',n:1},{t:'cordon'}];const l=F.revisar(d);assert.ok(l.some(a=>a.grave&&/Nadie/.test(a.text)));assert.ok(l.some(a=>a.donde==='policia'));
});
test('multitud llega a diez mil y vuelve',()=>{const d=F.nuevaMani();F.multitud(d,10000);assert.ok(Math.abs(F.personas(d)-10000)<9);const s=F.empezar(d);s.ev=null;for(let i=0;i<60;i++)step(s);F.multitud(d,0);assert.equal(F.personas(d),164);});
test('el código de texto va y vuelve',async()=>{const d=F.nuevaMani('varios');assert.deepEqual((await deTexto(await aCodigo(d))).doc,d);await assert.rejects(deTexto('hola'));});
test('todos los objetivos se construyen y se evalúan',()=>{
  const d=F.nuevaMani('varios');d.nivel.cordon=1;
  for(const t of Object.keys(TIPOS))for(const k of t==='hacer'?Object.keys(HACER):['']){const o=F.plantillaObjetivo(t);if(k)o.k=k;d.equipos[1].objetivos=[{t:'hacer',k:'consigna',n:1},o];F.ajustar(d);const s=F.empezar(d,'grupo-2');s.ev=null;s.deeds.consigna=1;for(let i=0;i<60;i++)step(s);assert.ok(Number.isFinite(s.stage),t);}
});
test('una mani creada se termina jugando',()=>{const d=F.nuevaMani();const s=F.empezar(d);bot(s,'calma',900);assert.equal(s.ended?.kind,'mision',JSON.stringify([s.stage,s.time]));});
test('una partida de mani creada se guarda y se carga',()=>{const s=F.empezar(F.nuevaMani());s.ev=null;for(let i=0;i<30;i++)step(s);assert.ok(load(save(s)));});
test('dos manis con el mismo bloque no mezclan su gente ni sus objetos',()=>{
  const a=F.nuevaMani(),b=F.nuevaMani();b.nivel.blocks[1].kit=['ovni'];b.nivel.blocks[1].named=['vicente'];b.equipos[0].lead='vicente';b.equipos[0].objetivos=[{t:'hacer',k:'ovni',n:1}];
  assert.ok(F.validar(a).vale);assert.ok(F.validar(b).vale);const s=F.empezar(b);assert.equal(s.ctrl,'vicente');assert.ok(s.people.some(p=>p.b==='vecindario'&&p.items.includes('ovni')));
  const t=F.empezar(a);assert.ok(!t.people.some(p=>p.b==='vecindario'&&p.items.includes('ovni')));assert.ok(t.people.some(p=>p.id==='manuel'));
});
test('los tres grupos de la plantilla terminan también por la avenida',()=>{
  const d=F.nuevaMani('varios');
  for(const e of d.equipos){
    const s=F.empezar(d,e.id),h=()=>s.blocks[0].x;bot(s,'calma',400,s=>s.traffic>0&&h()>s.gate-2);
    if(!s.ended){for(let i=0;i<3000&&s.traffic>0;i++){const a=lead(s);if(s.ev)ordenar(s,'responder',0);if(a.x<s.gate-7)step(s,{x:1,y:0,run:true});else{ordenar(s,'accion','parar');step(s);}}assert.equal(s.traffic,0,e.id+' no puede parar el tráfico');bot(s,'calma',900);}
    assert.equal(s.ended?.kind,'mision',e.id+' se queda en '+s.stage);
  }
});
test('una ruta marcada en un mapa real se genera, se conserva y se termina',()=>{
  const d=F.nuevaMani('barrio'),mapa={ciudad:'valencia',puntos:[[-600,100],[200,-300]],largo:260};
  assert.equal(F.trazar(d,{ciudad:'atlantida',puntos:[[0,0],[9,9]]}),false);assert.ok(F.trazar(d,mapa));
  assert.ok(!F.revisar(d).some(a=>a.grave));assert.deepEqual(F.sanear(JSON.parse(JSON.stringify(d))),d);assert.ok(!JSON.stringify(d).includes('"via"'));
  const o=d.ruta[1].opts[0];o.theme='noche';o.name='Mi calle';assert.ok(F.trazar(d,{...mapa,largo:320}));
  assert.deepEqual([d.ruta[1].opts[0].theme,d.ruta[1].opts[0].name],['noche','Mi calle']);assert.equal(d.nivel.length,d.ruta.at(-1).to);
  const s=F.empezar(d,d.equipos[0].id);assert.equal(LEVELS[d.id].ciudad,'valencia');assert.ok(RUTAS[d.id].every(g=>g.opts.every(q=>q.via)));
  const huecos=RUTAS[d.id].flatMap(g=>g.opts.flatMap(q=>q.via.cruces.filter(c=>c.lado!=='frente')));assert.ok(huecos.length);
  for(const [l,w] of [[d.nivel.objects,2.6],[d.nivel.walls,6]])for(const o of l)assert.ok(huecos.every(c=>Math.abs(c.x-o.x)>=(c.w+w)/2),'algo tapa un cruce en '+o.x);
  bot(s,'calma',900);assert.equal(s.ended?.kind,'mision',JSON.stringify([s.stage,s.time,s.ended]));
});
