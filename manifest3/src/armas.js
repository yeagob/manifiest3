import {tr} from './idioma.js';
import {rnd,clamp,gap,able,bump,suena} from './nucleo.js';
import {AGENTES,TEMPLES} from './agentes.js';
import {wound} from './policia.js';
import {registrar} from './relato.js';
import {impacto,LEVE,HERIDA,GRAVE} from './impactos.js';
import {avisa,enPie,deEquipo,equipo,cortoDe} from './mando.js';
export const EQUIPACION=tr({casco:'Casco',escudo:'Escudo',porra:'Porra',pelotas:'Pelotas de goma',gas:'Gases'});
export const DOTACION_BASE=['casco','escudo','porra','pelotas','gas'];
export const MUNICION={pelotas:12,gas:4};
export const ALCANZA={pelotas:18,gas:26};
export const RODEAN=5;
const DEFENSA=['casco','escudo','porra'],CADA=6,APUNTA=.6,SALE=.25,RECARGA={pelotas:1.4,gas:3},VELOCIDAD={pelotas:42,gas:15},MINIMO={pelotas:1.5,gas:5},IRA={pelotas:5,gas:8};
const ERROR={pelotas:.045,gas:.035},DA=.95,CERCA=7,ASUSTA=5,NUBE=4.5,DURA=18,AGUANTA=3,PIERDE=2.5,CORRO=2.2,SOLO=1.8;
export const lleva=(c,k)=>c.lleva?c.lleva.includes(k):DEFENSA.includes(k);
export const queda=(c,k)=>lleva(c,k)?c.municion?.[k]||0:0;
export const municion=(s,id,k)=>enPie(s,id).reduce((n,c)=>n+queda(c,k),0);
export function dotar(l,dotacion=DOTACION_BASE){
  l.forEach((c,i)=>{
    const arma=dotacion.includes('pelotas')&&(i%CADA===1||l.length===1)?'pelotas':dotacion.includes('gas')&&(i%CADA===4||l.length<5&&i===l.length-1)?'gas':'';
    c.lleva=dotacion.filter(k=>k===arma||DEFENSA.includes(k)&&!(k==='escudo'&&arma));c.municion=arma?{[arma]:MUNICION[arma]}:{};c.dispara=0;c.arma='';c.recarga=0;c.tiro=null;c.rodeado=0;c.perdido=[];
  });
}
export function noDispara(s,e,k){
  const l=deEquipo(s,e.id).filter(c=>lleva(c,k));
  return !l.length?tr('Nadie lo lleva'):e.lugar==='reserva'&&!e.sitio?tr('Está en la reserva. Úsalo de relevo'):e.orden==='cargar'?tr('Está cargando'):!municion(s,e.id,k)?tr('Se ha gastado la munición'):'';
}
const tirador=(s,id,k,x,y,listo)=>enPie(s,id).filter(c=>queda(c,k)>0&&(!listo||!c.recarga&&!c.dispara&&!(c.huye>0))).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
export function punteria(s,id,k,x,y,listo=false){
  const c=tirador(s,id,k,x,y,listo);if(!c||!Number.isFinite(x)||!Number.isFinite(y))return null;
  const Y=clamp(y,.6,5.7),dx=x-c.x,dy=Y-c.y,d=Math.hypot(dx,dy)||.01,q=clamp(d,MINIMO[k],ALCANZA[k])/d;
  return {c,x:c.x+dx*q,y:clamp(c.y+dy*q,.5,5.8),x0:c.x,y0:c.y,r:.3+d*q*ERROR[k],fin:0};
}
export function disparar(s,id,k,x,y){
  const m=s.mando;if(!m?.listo||s.ended)return false;const e=equipo(s,id);if(!e||!MUNICION[k]||noDispara(s,e,k))return false;
  const w=punteria(s,id,k,+x,+y,true);if(!w)return false;
  const c=w.c;c.tiro={k,x:w.x,y:w.y};c.arma=k;c.dispara=APUNTA;c.dir=w.x>c.x?1:-1;
  if(s.time-(e.avisoTiro??-99)>12)avisa(s,k==='gas'?tr('El equipo de {a} lanza gases.',{a:cortoDe(id)}):tr('El equipo de {a} dispara pelotas de goma.',{a:cortoDe(id)}),'mal',id);e.avisoTiro=s.time;
  return true;
}
function sale(s,c){
  const {k,x,y}=c.tiro,m=s.mando;c.tiro=null;if(!queda(c,k))return;c.municion[k]--;c.recarga=RECARGA[k];
  const d=Math.hypot(x-c.x,y-c.y),a=rnd(s)*Math.PI*2,r=Math.sqrt(rnd(s))*(.3+d*ERROR[k]);
  s.disparos.push({k:k==='gas'?'bote':'pelota',x:c.x,y:c.y,x0:c.x,y0:c.y,tx:x+Math.cos(a)*r,ty:clamp(y+Math.sin(a)*r,.4,5.8),t:0,dur:Math.max(.12,d/VELOCIDAD[k]),by:c.id});
  (m.tiros??={pelotas:0,gas:0})[k]++;m.ira=clamp(m.ira+IRA[k],0,100);registrar(s,'policia',c.x,'disparo');suena(s,k==='gas'?'lanzagases':'pelotazo',c.x);
  if(s.tension<45||s.blocks.some(b=>b.on&&b.st==='sienta'&&x<b.x+2&&x>b.x-b.len-2))for(const q of enPie(s,c.equipo))q.animo=clamp(q.animo-(AGENTES[q.id]?.temple==='dudas'?5:2),0,100);
}
const DONDE=[['pierna',.4],['torso',.67],['brazo',.87],['cabeza',.96],['ojo',1]];
function daPelota(s,q){
  const c=s.cops.find(c=>c.id===q.by),d=q.tx>q.x0?1:-1,cerca=Math.hypot(q.tx-q.x0,q.ty-q.y0)<CERCA;let b=null,min=DA;
  for(const p of s.people){
    if(p.role!=='mani'||p.hurt||p.held)continue;const g=Math.hypot(p.x-q.tx,p.y-q.ty);
    if(g<min&&!p.kid){min=g;b=p;}if(g<ASUSTA&&p.id!==s.ctrl){p.fear=clamp(p.fear+12,0,100);p.huye=Math.max(p.huye||0,1.8);p.huyeA=d;}
  }
  if(!b)return;const n=rnd(s),zona=DONDE.find(z=>n<z[1])[0],v=rnd(s),grave=b.id===s.ctrl?LEVE:zona==='ojo'?GRAVE:zona==='cabeza'?v<.5?GRAVE:HERIDA:v<(zona==='torso'?cerca?.7:.35:cerca?.4:.2)?HERIDA:LEVE;
  if(grave===LEVE){impacto(s,b,{por:c,con:'pelota',zona});return;}
  wound(s,b,{por:c,con:'pelota',zona,grave});s.mando.ira=clamp(s.mando.ira+(grave===GRAVE?14:6),0,100);bump(s,'tension',grave===GRAVE?8:3);
  if(c)c.animo=clamp(c.animo-(AGENTES[c.id]?.temple==='dudas'?12:4)*(grave-1),0,100);
  if(grave===GRAVE)avisa(s,zona==='ojo'?tr('{a} se lleva las manos a un ojo. Le ha dado una pelota.',{a:b.name}):tr('Una pelota le ha dado en la cabeza a {a}.',{a:b.name}),'mal',c?.equipo||'');
}
function gasear(s,g,dt){
  const dentro=p=>Math.hypot(p.x-g.x,(p.y-g.y)*.8)<g.r;
  for(const p of s.people){
    if(p.role!=='mani'||p.hurt||p.held||!dentro(p))continue;
    if(p.id!==s.ctrl){p.huye=Math.max(p.huye||0,1.1);p.huyeA=p.x>g.x?1:-1;p.act=null;p.pose='';}
    if(p.kid)continue;
    p.gas=(p.gas||0)+dt*g.fuerza;p.fear=clamp(p.fear+dt*16*g.fuerza,0,100);p.energy=clamp(p.energy-dt*7*g.fuerza,0,100);
    if(p.gas>.5&&!(s.time-p.gasT<30)){p.gasT=s.time;impacto(s,p,{por:{bando:'policia',id:g.by},con:'gas'});}
    if(p.gas>3.5&&p.id!==s.ctrl&&rnd(s)<dt*.015)wound(s,p,{por:{bando:'policia',id:g.by},con:'gas'});
  }
  for(const c of s.cops){
    if(c.fuera||c.herido||!dentro(c))continue;const sin=!lleva(c,'casco');c.cansancio=clamp(c.cansancio+dt*(sin?8:2)*g.fuerza,0,100);
    if(sin){c.miedo=clamp(c.miedo+dt*9*g.fuerza,0,100);if(!(s.time-c.gasT<30)){c.gasT=s.time;impacto(s,c,{por:{bando:'policia',id:g.by},con:'gas'});}}
  }
  if(g.fuerza>.4)for(const b of s.blocks)if(b.on&&b.st==='sienta'&&g.x<b.x+1&&g.x>b.x-b.len-1){b.st='para';avisa(s,tr('El gas levanta a quien se había sentado.'),'mal');}
}
export const rodeado=(s,c)=>{
  let a=0,b=0;for(const p of s.people)if(p.role==='mani'&&!p.kid&&!p.hurt&&Math.abs(p.x-c.x)<CORRO&&gap(p,c)<CORRO)p.x<c.x?a++:b++;
  return a>0&&b>0&&a+b>=RODEAN&&s.cops.filter(q=>q!==c&&!q.fuera&&!q.herido&&gap(q,c)<SOLO).length<2;
};
const QUITAN={porra:a=>tr('A {a} le han quitado la porra.',{a}),escudo:a=>tr('A {a} le han quitado el escudo.',{a}),casco:a=>tr('A {a} le han quitado el casco.',{a}),pelotas:a=>tr('A {a} le han quitado la pistola de pelotas.',{a}),gas:a=>tr('A {a} le han quitado el lanzador de gases.',{a})};
const SUELTA=['porra','escudo','casco','pelotas','gas'];
function arrebatar(s,c,dt){
  if(!rodeado(s,c)||s.tension<35){c.rodeado=Math.max(0,(c.rodeado||0)-dt*2);return;}
  const antes=c.rodeado||0,k=SUELTA.find(k=>lleva(c,k)),name=AGENTES[c.id]?.name||tr('Un agente');c.rodeado=antes+dt;c.miedo=clamp(c.miedo+dt*3*(TEMPLES[AGENTES[c.id]?.temple]?.miedo||1),0,100);
  if(!antes&&k)avisa(s,tr('{a} se ha quedado entre la gente. Sácalo de ahí o perderá el equipo.',{a:name}),'mal',c.equipo);
  if(c.rodeado<AGUANTA||!k)return;c.rodeado=AGUANTA-PIERDE;quitar(s,c,k);
  avisa(s,QUITAN[k](name),'mal',c.equipo);
}
export function quitar(s,c,k){
  c.lleva=(c.lleva||DEFENSA).filter(q=>q!==k);delete c.municion?.[k];(c.perdido??=[]).push(k);c.tiro=null;c.dispara=0;
  s.suelo.push({k,x:c.x+.4,y:c.y,n:1});if(s.suelo.length>40)s.suelo.shift();suena(s,'impacto',c.x);
}
export function armasStep(s,dt){
  s.disparos??=[];s.gases??=[];
  for(const c of s.cops){
    if(c.recarga>0)c.recarga=Math.max(0,c.recarga-dt);
    if(c.dispara>0){const antes=c.dispara;c.dispara=Math.max(0,c.dispara-dt);if(c.fuera||c.herido||c.huye>0){c.tiro=null;c.dispara=0;}else if(c.tiro&&antes>SALE&&c.dispara<=SALE)sale(s,c);if(!c.dispara)c.arma='';}
    if((s.tick+c.n)%6===0&&!c.fuera&&!c.herido)arrebatar(s,c,dt*6);
  }
  for(const q of s.disparos){
    q.t=Math.min(1,q.t+dt/q.dur);q.x=q.x0+(q.tx-q.x0)*q.t;q.y=q.y0+(q.ty-q.y0)*q.t;if(q.t<1)continue;
    if(q.k==='pelota')daPelota(s,q);else {s.gases.push({x:q.tx,y:q.ty,r:.8,t:0,dur:DURA,fuerza:.3,by:q.by});suena(s,'gases',q.tx);}
  }
  if(s.disparos.length)s.disparos=s.disparos.filter(q=>q.t<1);
  for(const g of s.gases){g.t+=dt;g.r=Math.min(NUBE,.8+g.t*1.5);g.fuerza=g.t<1?.3+g.t*.7:clamp(1-(g.t-6)/(g.dur-6),0,1);if(s.tick%6===0)gasear(s,g,dt*6);}
  if(s.gases.length)s.gases=s.gases.filter(g=>g.t<g.dur);
}
export const cosas=l=>l.map(k=>EQUIPACION[k].toLowerCase());
