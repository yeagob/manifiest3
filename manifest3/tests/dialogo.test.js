import test from 'node:test';
import assert from 'node:assert/strict';
import {conversaciones,conversacion,empezar,vista,responder,agotada,C,registrar} from '../src/dialogo.js';
import {conversacionDe,datosDe} from '../src/conversaciones.js';
import {MIEDOS} from '../src/charlas-miedos.js';
import {CAST,FEARS,MOTIVES} from '../src/cast.js';
import {newGame,step,answer,save,load} from '../src/sim.js';
import {get,lead} from '../src/nucleo.js';
import {who} from '../src/gente.js';
import {ordenar} from '../src/ordenes.js';
const juego=(l='gatos')=>{const s=newGame(l,null,5);s.ev=null;return s;};
const TODAS=conversaciones();
test('cada persona del reparto tiene su conversación y hay temas para cualquiera',()=>{
  for(const c of CAST)assert(TODAS.some(q=>q.de===c.id),c.id);
  for(const m of [...Object.keys(MOTIVES),'peques'])assert(TODAS.filter(q=>q.para===m).length>=2,m);
  for(const f in FEARS)assert(MIEDOS[f],f);assert.equal(new Set(TODAS.map(c=>c.id)).size,TODAS.length);
});
test('ningún hilo lleva a un sitio que no existe ni queda suelto',()=>{
  for(const c of TODAS){
    const N=c.nodos,llega=new Set(['hola','vuelve']);assert(N.hola&&N.vuelve,c.id);assert(N.hola[1].length>1,c.id);
    for(const [id,[,ops=[]]] of Object.entries(N))for(const [,a] of ops){assert(N[a],c.id+'/'+id+' → '+a);llega.add(a);}
    for(const id in N)assert(llega.has(id),c.id+'/'+id+' suelto');
  }
});
test('las frases son cortas y las respuestas también',()=>{
  for(const c of TODAS)for(const [id,[dice,ops=[],m={}]] of Object.entries(c.nodos)){
    for(const t of [dice,...Object.values(m.con||{})])assert(t.length<=260,c.id+'/'+id+' '+t.length);
    assert((m.acota||'').length<=70,c.id+'/'+id);assert(ops.length<4);for(const [t] of ops)assert(t.length<=60,c.id+'/'+id+': '+t);
  }
});
test('nadie habla de quien tiene delante como si no estuviera',()=>{
  for(const c of TODAS)for(const [id,[dice,ops=[],m={}]] of Object.entries(c.nodos))for(const q of CAST){
    if(q.id===c.de)continue;const r=new RegExp('(^|[^\\p{L}])'+q.name+'([^\\p{L}]|$)','u');
    if(r.test(dice))assert(m.con?.[q.id],c.id+'/'+id+' nombra a '+q.name);for(const [t] of ops)assert(!r.test(t),c.id+'/'+id+' '+t);
  }
});
test('toda conversación termina, se elija lo que se elija',()=>{
  for(const c of TODAS)for(const f of [()=>0,n=>n-1,(n,k)=>k%n]){
    const d=empezar(c.id,c.de);let k=0;while(responder(d,f(vista(d).opciones.length,k))?.sigue)assert(++k<30,c.id);
    assert(k>0,c.id);
  }
});
test('lo que se elige abre un hilo distinto y no se repite al volver',()=>{
  const a=empezar('monica','monica'),b=empezar('monica','monica');responder(a,0);responder(b,1);assert.notEqual(vista(a).dice,vista(b).dice);assert(vista(a).yo);
  const v=vista(empezar('monica','monica',{dicho:a.dicho}));assert.equal(v.dice,conversacion('monica').nodos.vuelve[0]);assert.equal(v.opciones.length,3);
});
test('una conversación puede tener varias voces y vivir fuera de la partida',()=>{
  registrar([C('ana',{hola:['Empezamos.',[['Escuchar','b'],['Preguntar','b']]],vuelve:['Otra vez.'],b:['Yo digo que no.',[],{quien:'paco',fin:true}]},{id:'prueba-coro',aparte:true})]);
  const d=empezar('prueba-coro','ana');assert.equal(vista(d).quien,'ana');responder(d,0);assert.equal(vista(d).quien,'paco');assert.equal(vista(d).opciones.length,1);assert.equal(responder(d,0).sigue,false);
});
test('conversar abre el diálogo con la persona elegida, para el tiempo y recuerda lo dicho',()=>{
  const s=juego(),p=get(s,'carmen');assert(ordenar(s,'conversar','carmen'));assert.equal(s.ev.k,'dialogo');assert.equal(s.ev.id,'carmen');assert(s.deeds.hablar);
  const t=s.time;step(s);assert.equal(s.time,t);ordenar(s,'responder',0);assert.equal(s.ev.nodo,'bandera');assert.equal(p.known,3);
  const g=load(save(s));ordenar(g,'responder',1);assert.equal(g.ev.nodo,'parche');
  assert(ordenar(s,'dejar'));assert.equal(s.ev,null);assert(ordenar(s,'conversar','carmen'));assert.equal(s.ev.nodo,'vuelve');
});
test('cuando ya se ha dicho todo queda un saludo, no una ventana',()=>{
  const s=juego(),p=get(s,'juan')||get(s,'miguel');for(let k=0;k<40&&!agotada(conversacion(p.id),p.dicho);k++){if(!s.ev)ordenar(s,'conversar',p.id);ordenar(s,'responder',0);}
  s.ev=null;s.speech=[];assert.equal(conversacionDe(p),null);assert.equal(ordenar(s,'conversar',p.id),false);assert.equal(s.speech[0].id,p.id);
});
test('se puede conversar con gente sin nombre propio y no quedan huecos por rellenar',()=>{
  const s=juego('vispera');let n=0;
  for(const p of s.people.filter(p=>p.role==='mani'&&who(p.id).extra).slice(0,30)){if(!ordenar(s,'conversar',p.id)){s.ev=null;continue;}n++;for(let k=0;k<30&&s.ev;k++){const v=vista(s.ev,datosDe(p.id));assert(!/[{}]/.test(v.dice+v.opciones.join()),v.dice);answer(s,k%v.opciones.length);}assert.equal(s.ev,null);}
  assert(n>5);
});
test('no se conversa con quien se lleva ni con nadie mientras hay otra ventana',()=>{
  const s=juego();assert.equal(ordenar(s,'conversar',s.ctrl),false);assert.equal(ordenar(s,'conversar','nadie'),false);ordenar(s,'conversar','monica');assert.equal(ordenar(s,'conversar','carmen'),false);assert.equal(lead(s).id,'eli');
});
test('quien duda, quien mira y la capitana tienen su propia respuesta',()=>{
  const s=juego('vispera'),q=s.people.find(p=>p.role==='calle'&&!who(p.id).cerrado);assert(ordenar(s,'conversar',q.id));assert.equal(s.ev.k,'argue');s.ev=null;
  const p=get(s,'felipe');p.doubt=40;p.doubtWhy='crowd';assert(ordenar(s,'conversar','felipe'));assert.equal(s.ev.k,'calm');assert.equal(ordenar(s,'dejar'),false);
});
