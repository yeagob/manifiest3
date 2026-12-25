import test from 'node:test';
import assert from 'node:assert/strict';
import {conversaciones,conversacion,empezar,vista,responder,agotada,C,registrar} from '../src/dialogo.js';
import {conversacionDe,datosDe} from '../src/conversaciones.js';
import {MIEDOS} from '../src/charlas-miedos.js';
import {CAST,FEARS,MOTIVES} from '../src/cast.js';
import {newGame,step,answer,save,load} from '../src/sim.js';
import {get,lead,gap} from '../src/nucleo.js';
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
test('conversar abre el diálogo con la persona elegida sin parar el tiempo y recuerda lo dicho',()=>{
  const s=juego(),p=get(s,'carmen');p.dicho=Object.keys(conversacion('sala-carmen').nodos).map(n=>'sala-carmen/'+n);assert(ordenar(s,'conversar','carmen'));assert.equal(s.charla.k,'dialogo');assert.equal(s.charla.id,'carmen');assert(s.deeds.hablar);
  const t=s.time;step(s);assert(s.time>t);ordenar(s,'responder',0);assert.equal(s.charla.nodo,'bandera');assert.equal(p.known,3);
  const g=load(save(s));ordenar(g,'responder',1);assert.equal(g.charla.nodo,'parche');
  assert(ordenar(s,'dejar'));assert.equal(s.charla,null);assert(ordenar(s,'conversar','carmen'));assert.equal(s.charla.nodo,'vuelve');
});
test('cuando ya se ha dicho todo queda un saludo, no una ventana',()=>{
  const s=juego(),p=get(s,'juan')||get(s,'miguel');for(let k=0;k<40&&!agotada(conversacion(p.id),p.dicho);k++){if(!s.charla)ordenar(s,'conversar',p.id);ordenar(s,'responder',0);}
  s.charla=null;s.speech=[];assert.equal(conversacionDe(p),null);assert.equal(ordenar(s,'conversar',p.id),false);assert.equal(s.speech[0].id,p.id);
});
test('se puede conversar con gente sin nombre propio y no quedan huecos por rellenar',()=>{
  const s=juego('papel');let n=0;
  for(const p of s.people.filter(p=>p.role==='mani'&&who(p.id).extra).slice(0,30)){if(!ordenar(s,'conversar',p.id)){s.charla=null;continue;}n++;for(let k=0;k<30&&s.charla;k++){const v=vista(s.charla,datosDe(p.id));assert(!/[{}]/.test(v.dice+v.opciones.join()),v.dice);answer(s,k%v.opciones.length);}assert.equal(s.charla,null);}
  assert(n>5);
});
test('no se conversa con quien se lleva y al hablar con otra persona se cierra la anterior',()=>{
  const s=juego();assert.equal(ordenar(s,'conversar',s.ctrl),false);assert.equal(ordenar(s,'conversar','nadie'),false);ordenar(s,'conversar','monica');assert(ordenar(s,'conversar','carmen'));assert.equal(s.charla.id,'carmen');assert.equal(lead(s).id,'eli');
});
test('quien duda, quien mira y la capitana tienen su propia respuesta',()=>{
  const s=juego('vispera'),q=s.people.find(p=>p.role==='calle');assert(ordenar(s,'conversar',q.id));assert.equal(s.charla.k,'argue');s.charla=null;
  const p=get(s,'felipe');p.doubt=40;p.doubtWhy='crowd';assert(ordenar(s,'conversar','felipe'));assert.equal(s.charla.k,'calm');assert.equal(ordenar(s,'dejar'),true);
});
test('la mani sigue mientras se habla y la charla va con ella',()=>{
  const s=juego(),p=get(s,'monica');s.stage=2;Object.assign(lead(s),{x:p.x-1.2,ox:p.x-1.2,y:p.y});ordenar(s,'grito','vamos');for(let i=0;i<90;i++)step(s);assert(ordenar(s,'conversar','monica'));const x=lead(s).x;
  for(let i=0;i<600;i++)step(s);assert(lead(s).x-x>8,'anda '+(lead(s).x-x));assert.equal(s.charla?.id,'monica');assert(gap(lead(s),p)<4);
});
test('si te alejas, la conversación se corta y se avisa',()=>{
  const s=juego();assert(ordenar(s,'conversar','monica'));for(let i=0;i<200&&s.charla;i++)step(s,{x:-1,y:0,run:true});
  assert.equal(s.charla,null);assert.match(s.log[0].text,/a medias/);const g=juego();ordenar(g,'conversar','monica');ordenar(g,'controlar','monica');assert.equal(g.charla,null);
});
test('quien mira desde la acera acompaña mientras habla y se le puede convencer hablando',()=>{
  const s=juego('vispera'),a=lead(s),p=s.people.find(p=>p.role==='calle');Object.assign(a,{x:p.x-1,y:p.y,ox:p.x-1,oy:p.y});assert(ordenar(s,'conversar',p.id));assert.equal(s.charla.k,'argue');
  const mal=Object.keys(MOTIVES).findIndex(m=>m!==who(p.id).motive);p.support=22;ordenar(s,'responder',mal);assert.equal(s.charla.k,'dialogo');assert(conversacion(s.charla.conv).id.startsWith('acera-'));
  a.x+=4;for(let i=0;i<90;i++)step(s);assert(gap(a,p)<3,'lejos '+gap(a,p));for(let k=0;k<20&&s.charla&&p.role==='calle';k++)ordenar(s,'responder',0);assert.equal(p.role,'mani');
});
test('se puede hablar con cualquiera que tenga hueco para hacerlo',()=>{
  const s=juego('grande');let n=0;for(const p of s.people.filter(p=>p.id!==s.ctrl&&['mani','calle'].includes(p.role))){s.charla=null;s.time+=200;if(ordenar(s,'conversar',p.id)||p.dicho.length)n++;}
  assert(n/s.people.length>.75,n+' de '+s.people.length);
});
