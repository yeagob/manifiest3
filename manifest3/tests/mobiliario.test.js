import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,step,save,load,takeControl,poseOf} from '../src/sim.js';
import {lead,holds,queda,able} from '../src/nucleo.js';
import {act,actionsOf} from '../src/acciones.js';
import {DENTRO,empujado} from '../src/mobiliario.js';
import {AGUANTE,tope,enCalzada} from '../src/barricadas.js';
import {LEVELS,ORDEN} from '../src/levels.js';
const nueva=(nivel='cordon',tension=60)=>{const s=newGame(nivel,null,5);s.ev=null;s.cops=[];s.vans=[];s.tension=tension;const p=lead(s);p.activism=80;p.items=[];p.cant={};return {s,p};};
const corre=(s,t,i)=>{for(let n=0;n<t*30;n++)step(s,i);};
const junto=(p,o,d=-1.4)=>{p.x=p.ox=o.x+d;p.y=p.oy=o.y;p.ord='sola';p.stay=true;};
const hace=(s,p,id)=>{assert(act(s,id,p),id);while(p.act)step(s);};
const pieza=(s,k,n=0)=>s.objects.filter(o=>o.k===k)[n];
const cruza=(s,p,o)=>{junto(p,o);hace(s,p,'arrastrar');corre(s,5,{x:0,y:1});hace(s,p,'arrastrar');};
test('hay contenedores en el recorrido de todas las misiones',()=>{for(const k of ORDEN){const l=LEVELS[k].objects.filter(o=>o.k==='contenedor');assert(l.length>=2,k);l.map(o=>o.x).sort((a,b)=>a-b).forEach((x,i,t)=>assert(!i||x-t[i-1]>=15,k+x));}assert(Object.values(LEVELS).filter(L=>L.objects.some(o=>o.k==='obra')).length>=5);});
test('de un contenedor salen palos y cosas que lanzar, y se acaba',()=>{
  const {s,p}=nueva(),o=pieza(s,'contenedor'),visto=new Set();
  for(let i=0;i<DENTRO.length;i++){junto(p,o);hace(s,p,'rebuscar');p.items.forEach(k=>visto.add(k));}
  for(const k of ['palo','trasto','mechero'])assert(visto.has(k),k);assert(!actionsOf(s,p,30).some(a=>a.id==='rebuscar'));
});
test('en una mani tranquila o a una criatura no se le ofrece nada',()=>{
  const c=nueva('papel');junto(c.p,pieza(c.s,'contenedor'));for(const id of ['rebuscar','arrastrar'])assert.equal(act(c.s,id,c.p),false);
  const t=nueva('cordon',10);t.p.activism=50;junto(t.p,pieza(t.s,'contenedor'));assert.equal(act(t.s,'rebuscar',t.p),false);t.s.tension=60;assert(act(t.s,'rebuscar',t.p));
  const k=nueva();k.p.kid=true;junto(k.p,pieza(k.s,'contenedor'));for(const id of ['rebuscar','arrastrar'])assert.equal(act(k.s,id,k.p),false);
});
test('una botella se lanza como una piedra y pesa menos',()=>{
  const r=k=>{const {s,p}=nueva();p.items=[k];p.cant[k]=1;s.cops=[{id:'x',mode:'reserva',base:'reserva',x:p.x+5,y:p.y,hx:p.x+5,hy:p.y,ox:p.x+5,oy:p.y,cool:9,t:0,v:0,walk:0}];const a=s.tension;hace(s,p,'piedra');corre(s,1);assert(!holds(p,k));return s.tension-a;};
  assert(r('trasto')<r('piedra')-3);
});
test('se empuja más despacio que se anda, y se guarda a medias',()=>{
  const {s,p}=nueva(),o=pieza(s,'contenedor');junto(p,o);hace(s,p,'arrastrar');assert.equal(empujado(s,p),o);assert.equal(poseOf(s,p),'push');const x=o.x;corre(s,2,{x:1,y:0});assert(o.x>x+1&&o.x<x+4.5,String(o.x-x));
  const z=load(save(s));assert.equal(empujado(z,lead(z)).id,o.id);const q=s.people.find(q=>q!==p&&q.role==='mani'&&able(q)&&q.b===p.b);takeControl(s,q.id,true);step(s);assert(!o.por&&!p.empuja);
});
test('dos piezas juntas en la calzada hacen barricada, y una sola no',()=>{
  const {s,p}=nueva(),[a,b]=[pieza(s,'obra'),pieza(s,'obra',1)];cruza(s,p,a);assert(enCalzada(a)&&!a.bar&&!s.deeds.barricada);b.x=a.x+1.6;cruza(s,p,b);assert(a.bar&&b.bar);assert.equal(s.deeds.barricada,1);
});
test('la barricada frena a quien persigue hasta que la aparta',()=>{
  const {s}=nueva(),a=pieza(s,'contenedor'),b=pieza(s,'obra');for(const [o,y] of [[a,2.4],[b,4]]){o.x=0;o.y=y;o.bar=1;o.aguante=AGUANTE;}
  assert(tope(s,-5,5)<0);assert(tope(s,5,-5)>0);assert.equal(tope(s,3,6),6);assert.equal(tope(s,-99,20),20);
  const p=lead(s);const solo=()=>{s.people=s.people.filter(q=>q===p);};solo();p.x=8;p.y=3;p.stay=true;p.ord='sola';const c={id:'x',mode:'persigue',base:'reserva',target:p.id,x:-4,y:3,hx:-4,hy:3,ox:-4,oy:3,cool:0,t:0,v:0,walk:0,calm:false};s.cops=[c];
  for(let i=0;i<6*30;i++){c.t=0;c.mode='persigue';c.target=p.id;step(s);solo();}assert(c.x<0);for(let i=0;i<16*30&&!p.held;i++){c.t=0;step(s);solo();}assert(!a.bar||!b.bar);assert(c.x>0||p.held);
});
test('una barricada ardiendo no se aparta',()=>{
  const {s}=nueva(),o=pieza(s,'contenedor');o.x=0;o.y=3;o.bar=1;o.aguante=.1;o.fire=5;for(let i=0;i<60;i++){tope(s,-5,5);step(s);}assert(o.bar);
});
test('arde todo lo que puede arder, y las piedras no',()=>{
  const {s,p}=nueva();for(const k of ['obra','pales','papelera']){const v=pieza(s,k);s.charge=null;s.tension=60;p.items=['mechero'];junto(p,v);assert(act(s,'fuego',p,'o'+s.objects.indexOf(v)),k);while(p.act)step(s);assert(v.fire>0,k);}const e={id:99,k:'escombros',x:p.x+1,y:.8,life:100,fire:0};s.objects.push(e);junto(p,e);s.objects.filter(o=>o!==e).forEach(o=>o.dead=true);assert.equal(act(s,'fuego',p),false);
  const t=nueva();t.p.items=['mechero'];const o=pieza(t.s,'contenedor');o.y=3;o.bar=1;junto(t.p,o);hace(t.s,t.p,'fuego');assert(o.fire>0&&o.bar);
});
test('con un palo se rompe un escaparate y el palo se gasta',()=>{
  const {s,p}=nueva('cordon',10),l=s.locales.find(l=>!l.roto);p.x=p.ox=l.x+l.w/2;p.y=p.oy=-3;p.ord='sola';p.stay=true;assert.equal(act(s,'escaparate',p),false);p.items=['palo'];hace(s,p,'escaparate');
  assert(l.roto);assert.equal(queda(p,'palo'),2);
});
