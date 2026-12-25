import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,cycle} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {lead,get,block,mine,grupo,separada,haySon,meta} from '../src/nucleo.js';
import {pasar} from '../src/inventario.js';
import {delante,puesto,rodeo} from '../src/lona.js';
import {actionsOf} from '../src/acciones.js';
import {stage} from '../src/etapas.js';
import {LEVELS,ORDEN} from '../src/levels.js';
const run=(s,t,i)=>{for(let k=0;k<t*30;k++){if(s.ev)s.ev=null;step(s,typeof i==='function'?i():i);}};
test('el grupo empieza con dos personas y crece poco a poco',()=>{const l=ORDEN.map(k=>grupo(lead(newGame(k))).length);assert.equal(l[0],2);l.slice(1).forEach((n,i)=>assert.equal(n,l[i]+1));});
test('solo se lleva a la gente del grupo, aunque con los demás se hable',()=>{
  const s=newGame('gatos');assert.equal(ordenar(s,'controlar','carmen'),false);assert(ordenar(s,'controlar','monica'));cycle(s);assert.equal(s.ctrl,'eli');
  const a=lead(s),p=get(s,'carmen');Object.assign(a,{x:p.x-.5,y:p.y});assert(!mine(s,p));assert(ordenar(s,'hablar','carmen'));assert.equal(s.talk.id,'carmen');
});
test('tras el «¡Vamos!» se camina con la mani sin pulsar nada, y las teclas mandan',()=>{
  const s=newGame('gatos'),a=lead(s);run(s,1);const x=a.x;run(s,3);assert.equal(a.x,x);ordenar(s,'grito','vamos');run(s,12);assert(a.x>x+8);assert(!separada(s));
  const y=a.x;run(s,2,{x:-1,y:0});assert(a.x<y-3);
});
test('la pancarta no se atraviesa y se rodea por la acera',()=>{
  const s=newGame('gatos'),a=lead(s),b=block(s,'cabeza');for(const y of [1,3,5.4]){a.y=y;run(s,6,{x:1,y:0,run:true});assert(!delante(b,a),'altura '+y);}
  for(const m of [{x:b.x+6,y:3},{x:b.x-6,y:3}]){run(s,14,()=>{const [x,y]=rodeo(a,m.x,m.y,b);return Math.hypot(m.x-a.x,m.y-a.y)<.35?{x:0,y:0}:{x:x-a.x,y:(y-a.y)*1.6};});assert(Math.hypot(m.x-a.x,m.y-a.y)<.5,JSON.stringify([a.x-b.x,a.y]));}
});
test('la pancarta lleva siempre una persona a cada lado',()=>{
  for(const l of Object.keys(LEVELS)){const s=newGame(l,null,3),b=block(s,'cabeza');assert(s.porta?.[0]&&s.porta[1]&&s.porta[0]!==s.porta[1],l);assert(!s.porta.includes(s.ctrl));if(l==='grande')continue;
    s.pace=1;run(s,15);s.porta.forEach((id,i)=>{const p=get(s,id),[x,y]=puesto(b,i);assert(Math.hypot(p.x-x,p.y-y)<.6,l);});}
  const s=newGame('gatos'),id=s.porta[0];get(s,id).hurt=true;run(s,4);assert(s.porta[0]&&s.porta[0]!==id);
});
const enPlaza=()=>{const s=newGame('gatos'),b=block(s,'cabeza');s.stage=6;s.pace=0;b.x=72;for(const p of s.people)if(p.role==='mani')p.x=p.ox=b.x-3;return s;};
test('el tutorial acaba con tres cánticos distintos en la plaza y todos en corro alrededor de Mónica',()=>{
  const s=enPlaza(),m=get(s,'monica'),coros=[];run(s,4);
  for(let n=0;n<3;n++){assert(ordenar(s,'grito','consigna',n));run(s,3);coros.push(block(s,'cabeza').coro);assert.equal(s.cancion.fin,n===2);assert.equal(ordenar(s,'grito','consigna',2),false);run(s,s.cancion.dur);assert.equal(s.cancion,null);if(n<2)assert.equal(ordenar(s,'grito','consigna',n),false);}
  const l=s.rueda.map(id=>get(s,id));assert(l.length>=7);for(const p of l)if(p.id!==s.ctrl){const d=Math.hypot(p.x-m.x,p.y-m.y);assert(d>1.5&&d<3.9,p.id+d);}assert(l.some(p=>p.x<m.x)&&l.some(p=>p.x>m.x)&&l.some(p=>p.y<m.y)&&l.some(p=>p.y>m.y));
  assert(coros[0]<coros[1]&&coros[1]<coros[2]&&coros[2]>=8,coros.join());assert.equal(new Set(s.cantados).size,3);assert.equal(s.ended.kind,'mision');
});
test('nadie canta en la primera mani si no se pide',()=>{
  const s=newGame('gatos');s.stage=3;ordenar(s,'grito','vamos');run(s,38,()=>{assert(s.blocks.every(b=>!b.chant&&!b.noise));return {x:0,y:0};});assert.equal(s.stats.joined,0);
});
test('un cántico por el camino suma a alguien de la acera y luego vuelve el murmullo',()=>{
  const s=newGame('gatos'),b=block(s,'cabeza'),q=s.people.find(p=>p.role==='calle');s.stage=4;s.pace=1;q.x=q.hx=b.x-2;run(s,1);assert(ordenar(s,'grito','consigna'));run(s,8);assert(s.stats.joined>0);run(s,14);assert.equal(b.chant,'');
});
test('pasar de largo por la plaza obliga a repetir, y pararse antes no cuenta',()=>{
  const s=newGame('gatos');s.stage=4;ordenar(s,'grito','vamos');run(s,15);ordenar(s,'grito','parad');run(s,5);assert.equal(stage(s).id,'llegar');assert(meta(s).faltan>0);ordenar(s,'grito','vamos');
  for(let k=0;k<4000&&!s.ended;k++)step(s);assert.equal(s.ended.kind,'largo');
});
test('primero cantan tres o cuatro y al repetir se anima el resto',()=>{
  const s=newGame('gatos'),b=block(s,'cabeza'),a=lead(s),m=get(s,'monica');s.stage=4;Object.assign(a,{x:m.x-1,y:m.y,ord:'fila'});const l=[];
  for(let n=0;n<4;n++){assert(ordenar(s,'grito','consigna'));run(s,2.5);l.push(b.coro);run(s,22);assert.equal(b.coro,0);}assert(l[0]>=3&&l[0]<=5,l.join());assert(l[1]>l[0]&&l[3]===10,l.join());
});
test('se le puede pedir a Marcos que ponga música y que la quite',()=>{
  const s=newGame('gatos'),a=lead(s),p=get(s,'marcos');Object.assign(a,{x:p.x-2,y:p.y});assert(ordenar(s,'musica'));run(s,6);assert.equal(p.pose,'music');assert(haySon(s,a));assert(ordenar(s,'musica'));assert.equal(p.pose,'');
});
test('la cacerola es de Eli y se puede tocar o dar a Mónica',()=>{
  const s=newGame('gatos'),a=lead(s),m=get(s,'monica');assert(a.items.includes('cacerola'));Object.assign(a,{x:m.x-1,y:m.y});assert(ordenar(s,'accion','cacerola'));run(s,2);assert(block(s,'cabeza').noise>0);
  assert(pasar(s,'cacerola','monica'));assert(m.items.includes('cacerola')&&!a.items.includes('cacerola'));
});
test('cantar va primero y bailar solo sale si hay música cerca',()=>{
  const s=newGame('gatos'),a=lead(s),l=()=>actionsOf(s,a,9).map(q=>q.id);assert.equal(l()[0],'cantar');assert(!haySon(s,a)&&!l().includes('bailar'));
  const p=get(s,'marcos');p.x=a.x+2;p.y=a.y;p.pose='music';assert(l().includes('bailar'));
});
test('los locales se atacan en los disturbios y no en las manis tranquilas',()=>{
  for(const [n,t,si] of [['tapadas',60,true],['tapadas',10,false],['papel',60,false]]){const s=newGame(n,null,3),a=lead(s),l=s.locales.find(q=>q.x>0);a.activism=50;a.items=[];a.x=l.x+1;a.y=-3;s.tension=t;assert.equal(actionsOf(s,a,2).some(q=>q.id==='escaparate'),si,n+t);}
});
test('quien habla contigo te espera y la charla no se corta',()=>{
  const s=newGame('gatos'),a=lead(s),p=get(s,'monica');p.x-=8;Object.assign(a,{x:p.x-1.5,y:p.y,ord:'sola'});assert(ordenar(s,'hablar','monica'));const x=p.x;
  for(let k=0;k<40&&!s.charla;k++)step(s,{x:0,y:0});assert.equal(s.charla?.k,'dialogo');assert(Math.abs(p.x-x)<.1);
});
