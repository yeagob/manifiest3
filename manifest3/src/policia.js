import {LEVELS} from './levels.js';
import {rnd,clamp,gap,get,block,column,log,say,pick,bump,able,holds,LEN,suena,ABUCHEO} from './nucleo.js';
import {soltar} from './inventario.js';
import {tope} from './barricadas.js';
import {camaraEn,registrar} from './relato.js';
import {VOZ} from './voces.js';
import {tr} from './idioma.js';
const POST=4.6,ENTEREZA=.94;
export const VISTO=40;
export const ARROPA=4;
export const FORMA=3.5;
export const LLEVAR=7;
const JUNTO=3,PERSIGUEN=2,AVANCE=1.7,RECORRE=13,EN_FILA=10,FILA_SUBE=60,FILA_BAJA=48,DELANTE=8,OYEN=45,EXCUSA=90;
const cop=(id,mode,x,y,o={})=>({id,mode,base:mode,x,y,hx:x,hy:y,ox:x,oy:y,dir:-1,v:0,walk:0,cool:0,t:0,target:null,calm:false,...o});
export function deploy(s){
  const P=LEVELS[s.level].police,L=LEVELS[s.level],l=s.cops=[];
  for(let i=0;i<P.flank;i++)l.push(cop('f'+i,'poste',-99,(i+(P.lado||0))%2?.42:5.95,{n:i}));
  for(let i=0;i<P.tail;i++)l.push(cop('t'+i,'cola',-99,.9+(i%7)*.75,{n:i}));
  for(let i=0;i<P.reserve;i++)l.push(cop('r'+i,'reserva',P.rx+Math.floor(i/9)*1.05,.75+(i%9)*.6));
  for(let i=0;i<(P.line||0);i++)l.push(cop('c'+i,'linea',L.cordon+Math.floor(i/10)*.95+(i%2)*.2,.75+(i%10)*.54));
  s.vans=[...P.vans.map((off,i)=>({id:'v'+i,off,x:-99,y:1.6+(i%3)*1.5})),...P.park.map((x,i)=>({id:'p'+i,x,y:i%2?4.9:.8}))];
}
export function walkTo(p,x,y,sp,dt){
  const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy);if(d<.05)return true;
  const k=Math.min(1,sp*dt/d);p.x+=dx*k;p.y+=dy*k;if(Math.abs(dx)>.12)p.dir=dx>0?1:-1;return d<.25;
}
export function pace(p,dt){
  const v=Math.hypot(p.x-p.ox,p.y-p.oy)/dt;p.v=p.v*.7+v*.3;if(p.v<.12)p.v=0;p.walk=(p.walk+v*dt*2.5)%6.2832;p.ox=p.x;p.oy=p.y;
}
export function chase(s,p){
  const c=s.cops.filter(c=>!c.calm&&!c.cool&&c.mode!=='persigue'&&c.mode!=='carga'&&c.base!=='linea'&&gap(c,p)<18).sort((a,b)=>(a.mode==='fila')-(b.mode==='fila')||gap(a,p)-gap(b,p))[0];
  if(c){c.mode='persigue';c.target=p.id;c.t=0;}return c;
}
export function witness(s,p,r,grave=''){
  if(p.kid||LEVELS[s.level].calma)return false;
  if(grave)registrar(s,'mani',p.x,grave);
  const c=s.cops.find(c=>!c.calm&&!c.cool&&c.base!=='linea'&&gap(c,p)<r);
  if(!c||rnd(s)<.25)return false;
  p.visto=VISTO;s.excusa=s.time;
  log(s,tr('Un agente ha visto lo que ha hecho {name}. Que no se quede sin gente alrededor.',{name:p.name}),'bad');return true;
}
export const arropada=(s,p)=>{let n=0;for(const q of s.people)if(q!==p&&Math.abs(q.x-p.x)<JUNTO&&able(q)&&!q.kid&&gap(q,p)<JUNTO&&++n>=ARROPA)return true;return false;};
function vigilar(s,dt){
  const toca=s.tick%10===0&&!s.charge,van=toca?s.cops.filter(c=>c.mode==='persigue').length:0;let n=van;
  for(const p of s.people){
    if(!(p.visto>0))continue;p.visto=Math.max(0,p.visto-dt);
    if(!toca||n>=PERSIGUEN||p.role!=='mani'||p.held||p.hurt||s.cops.some(c=>c.target===p.id)||arropada(s,p)||camaraEn(s,p.x))continue;
    if(chase(s,p)){n++;log(s,tr('Un agente va a por {name}, que se ha quedado sin gente alrededor.',{name:p.name}),'bad');}
  }
}
function detener(s,p,c){
  p.held={by:c.id,t:0};p.act=null;p.pose='';p.huye=0;c.mode='persigue';c.target=p.id;c.t=0;suena(s,'abucheo',p.x);
  log(s,tr('¡Están deteniendo a {name}! Rodeadle entre tres.',{name:p.name}),'bad');
  const l=s.people.filter(q=>q!==p&&able(q)&&gap(q,p)<9).sort((a,b)=>gap(a,p)-gap(b,p));for(const q of l.filter((q,i)=>i%2===0).slice(0,3))say(s,q,pick(s,VOZ.abucheo),2.8);
}
function abuchear(s){
  const l=s.people.filter(p=>p.held&&p.role==='mani');
  for(const b of s.blocks){
    const si=b.on&&!s.cancion&&l.some(p=>p.x<b.x+OYEN&&p.x>b.x-b.len-OYEN);
    if(si&&b.chant!==ABUCHEO){b.antes={chant:b.chant,ct:b.ct,heard:b.heard||0};b.chant=ABUCHEO;b.ct=99;b.heard=0;}
    else if(!si&&b.antes){if(b.chant===ABUCHEO){b.chant=b.antes.chant;b.ct=b.antes.ct;b.heard=b.antes.heard;}b.antes=null;}
  }
  if(l.length&&s.tick%75===0)suena(s,'abucheo',l[0].x,l[0].held.t>4?tr('¡Fuera!'):'');
}
export function rescue(s,p,by,force){
  const crew=s.people.filter(q=>q!==p&&able(q)&&gap(q,p)<4.5).length;
  if(!force&&crew<3){log(s,tr('Hacen falta tres personas para rodear a {name}.',{name:p.name}),'bad');return false;}
  const h=s.cops.find(c=>c.id===p.held.by);p.held=null;p.visto=0;if(h){h.mode=h.base;h.target=null;h.cool=9;}
  s.stats.rescued++;bump(s,'tension',force?14:4);bump(s,'ambient',5);if(force)by.fichado=true;
  log(s,force?tr('A empujones, soltáis a {name}.',{name:p.name}):tr('Rodeáis a {name}. El agente lo deja.',{name:p.name}),'join');return true;
}
export function openLine(s,how){
  if(s.open)return;s.open=true;s.flags.opened=how;
  s.cops.filter(c=>c.base==='linea').forEach((c,i)=>{c.base=c.mode='reserva';c.hy=i%2?.4:6;c.hx=c.x+4+Math.floor(i/2)*.9;c.calm=how!=='fuerza';});
  for(const b of s.blocks)if(b.st==='sienta')b.st='anda';
  s.pace=1;const f=s.npcs.find(n=>n.id==='ferrer');if(f){f.tx=f.x+2;f.ty=.6;}
  log(s,how==='fuerza'?tr('El cordón se rompe a empujones.'):how==='sentada'?tr('Nadie se mueve. El cordón se abre.'):tr('La fila se abre en silencio.'),'goal');
}
const enCabeza=(s,x)=>{const h=block(s,'cabeza');return h?.on&&h.x>x-3&&h.x<x+28;};
function formar(s,x,n,mode){
  const l=s.cops.filter(c=>c.base!=='linea'&&!c.calm&&!c.casa&&(mode==='carga'||c.mode!=='persigue')&&!s.people.some(p=>p.held?.by===c.id)).sort((a,b)=>(b.mode==='fila')-(a.mode==='fila')||Math.abs(a.x-x)-Math.abs(b.x-x)).slice(0,n).sort((a,b)=>a.y-b.y),filas=Math.ceil(l.length/EN_FILA),ancho=Math.ceil(l.length/Math.max(1,filas));
  l.forEach((c,i)=>{if(Math.abs(c.x-x)>19){c.x=c.ox=x+9+(i%4);c.y=c.oy=.8+(i%9)*.55;}c.mode=mode;c.target=null;c.t=0;c.golpe=0;c.fondo=i%filas;c.sitio=.85+(Math.floor(i/filas)+.5)*4.7/ancho;});return l.length;
}
const enSuSitio=(c,x,v,dt)=>{if(walkTo(c,x+c.fondo*.95,c.sitio,v,dt))c.dir=-1;};
function filaStep(s,dt){
  const f=s.fila,h=block(s,'cabeza'),L=LEVELS[s.level];
  if(s.charge)return;
  if(!f){
    if(s.tension<FILA_SUBE||s.desalojo||L.calma||s.final||!h.on||Math.abs(h.x-s.eye)>30||L.cordon&&!s.open&&h.x>L.cordon-16)return;
    const x=Math.min(LEN(s)+4,h.x+DELANTE);if(!formar(s,x,EN_FILA,'fila'))return;s.fila={x};log(s,tr('La policía forma una línea y la mantiene. Si la tensión sigue subiendo, cargará.'),'bad');return;
  }
  if(s.tension<FILA_BAJA||s.final){s.fila=null;for(const c of s.cops)if(c.mode==='fila')c.mode=c.base;log(s,tr('La línea de policía se deshace.'),'goal');return;}
  f.x=Math.min(L.cordon&&!s.open?L.cordon-3:LEN(s)+4,Math.max(f.x,h.x+DELANTE));
}
export function startCharge(s,dur=13,scripted=false,{x=scripted?block(s,'cabeza').x:s.eye,n=scripted?16:12,hasta}={}){
  if(s.charge)return;
  const at=clamp(x,-900,LEN(s)),frente=s.fila?s.fila.x:enCabeza(s,at)?block(s,'cabeza').x+6:at+9;s.fila=null;
  const van=formar(s,frente,n,'carga');s.charge={t:0,dur:dur+FORMA,scripted,sat:0,x:at,fase:'forma',frente,hasta:hasta??frente-RECORRE*(scripted?1.4:1),presas:0,max:Math.max(1,Math.round(van/5))};
  s.flags.charge=true;suena(s,'shield',frente);log(s,tr('La policía cierra la línea. ¡Se ha autorizado la carga!'),'bad');
}
export function stopCharge(s,why){
  s.charge=null;s.tension=Math.min(s.tension,40);s.cops.forEach(c=>{if(c.mode==='carga'){c.mode=c.base;c.cool=8;c.golpe=0;}});log(s,why,'goal');
}
const sentada=(s,p)=>block(s,p.b)?.st==='sienta'&&p.ord==='fila';
function cargaStep(s,dt,near){
  const q=s.charge;if(!q||!q.fase)return;
  if(q.fase==='forma'){if(q.t<FORMA)return;q.fase='avanza';suena(s,'shield',q.frente);log(s,tr('¡Carga policial! Avanzan todos a la vez. Apartaos o sentaos.'),'bad');registrar(s,'policia',q.frente,'carga');}
  const l=near(q.frente,4),libres=l.filter(p=>p.role==='mani'&&!p.hurt&&!p.held);
  if(!libres.some(p=>sentada(s,p)&&p.x<q.frente&&p.x>q.frente-1.3))q.frente=Math.min(q.frente,Math.max(q.hasta,tope(s,q.frente,q.frente-AVANCE*dt)));
  if(s.cops.some(c=>c.mode==='carga'))for(const p of libres)if(!sentada(s,p)&&p.x>q.frente-.9&&p.x<q.frente+.6)p.x=q.frente-.9;
}
function golpear(s,c,dt,near){
  const q=s.charge;c.golpe=Math.max(0,(c.golpe||0)-dt);c.pausa=Math.max(0,(c.pausa||0)-dt);if(q.fase!=='avanza'||c.pausa)return;
  let b=null,min=1.5;for(const p of near(c.x,2)){if(p.hurt||p.kid||p.held||p.role!=='mani'||p.x>c.x+.3)continue;const d=gap(p,c);if(d<min){min=d;b=p;}}
  if(!b)return;const sit=sentada(s,b);c.pausa=1.5;
  if(q.presas<q.max&&b.id!==s.ctrl&&q.t>FORMA+3&&(sit?!!s.desalojo:b.visto>0||b.doubt>0&&rnd(s)<.5||rnd(s)<.06)){q.presas++;detener(s,b,c);return;}
  if(sit)return;
  c.golpe=.6;if(b.id!==s.ctrl&&!(b.doubt>0)){b.huye=2.2;b.act=null;b.pose='';}
  if(c.cool)return;c.cool=s.desalojo?6:3.6;suena(s,'impacto',c.x);
  if(b.jump||rnd(s)<(s.desalojo?b.doubt>0?0:ENTEREZA:.42))b.fear=clamp(b.fear+16,0,100);else wound(s,b);
}
export function wound(s,p){
  if(p.hurt||p.kid||p.role!=='mani')return;
  p.hurt=true;p.huye=0;p.pose='';p.act=null;p.raised=false;p.held=null;p.jump=0;p.ord='solo';p.tx=null;s.stats.hurt.push(p.id);suena(s,'caida',p.x);
  bump(s,'media',3*(s.live?2:1));bump(s,'ambient',-3);log(s,tr('{name} ha caído.',{name:p.name}),'bad');
}
export function copsStep(s,dt,near){
  const col=column(s),last=col[col.length-1],tail=last.x-last.len,far=s.eye;
  filaStep(s,dt);cargaStep(s,dt,near);vigilar(s,dt);
  const posts=s.cops.filter(c=>c.base==='poste').length,half=Math.floor(posts/2)*POST/2;
  for(const c of s.cops){
    c.cool=Math.max(0,c.cool-dt);const antes=c.x;
    if(c.mode==='poste'){
      const k=c.n%2,row=Math.floor(c.n/2),span=Math.max(1,Math.ceil(posts/2))*POST;let h=row*POST+k*POST*.5;h+=Math.round((far-h)/span)*span;
      const lim=LEVELS[s.level].cordon&&!s.open?LEVELS[s.level].cordon-8:LEN(s);if(h>lim)h=lim-(row%6)*1.1;
      if(Math.abs(h-c.x)>half+6){c.x=c.ox=h;}c.hx=h;if(Math.abs(c.hx-c.x)>.3||Math.abs(c.hy-c.y)>.2)walkTo(c,c.hx,c.hy,2.4,dt);else c.dir=c.n%3?1:-1;
    } else if(c.mode==='cola'){
      const hx=tope(s,c.x,tail-3.2-Math.floor(c.n/7)*1.1);if(Math.abs(hx-c.x)>30){c.x=c.ox=hx;}if(Math.abs(hx-c.x)>.5||Math.abs(c.hy-c.y)>.2)walkTo(c,hx,c.hy,3,dt);c.dir=1;
    } else if(c.mode==='reserva'||c.mode==='linea'){
      if(Math.hypot(c.hx-c.x,c.hy-c.y)>.25)walkTo(c,c.hx,c.hy,2.6,dt);else c.dir=-1;
    } else if(c.mode==='corte'){
      if(!s.cut){c.mode=c.base;continue;}const x=s.cut.x+(c.k%2)*.5,y=.8+Math.floor(c.k/2)*.8;if(Math.abs(c.x-x)>24){c.x=c.ox=x;c.y=c.oy=.3;}if(walkTo(c,x,y,3.4,dt))c.dir=c.k%2?-1:1;
    } else if(c.mode==='fila'){
      if(s.fila)enSuSitio(c,s.fila.x,3.6,dt);else c.mode=c.base;
    } else if(c.mode==='persigue'){
      const p=get(s,c.target);c.t+=dt;const suelta=t=>{c.mode=c.base;c.target=null;c.cool=8;if(t)log(s,t,'');};
      if(!p||p.role!=='mani'||p.hurt)suelta('');
      else if(p.held){if(p.held.by!==c.id){c.mode=c.base;c.target=null;}else walkTo(c,p.x+.6,p.y,3,dt);}
      else if(c.t>14||gap(c,p)>18)suelta(tr('El agente pierde de vista a {name}.',{name:p.name}));
      else if(!s.charge&&s.tick%5===0&&camaraEn(s,p.x))suelta(tr('Hay una cámara delante. El agente se lo piensa y deja a {name}.',{name:p.name}));
      else if(!s.charge&&s.tick%5===0&&arropada(s,p))suelta(tr('{name} se mete entre la gente y el agente se da la vuelta.',{name:p.name}));
      else {walkTo(c,p.x,p.y,3.6,dt);if(gap(c,p)<.9)detener(s,p,c);}
    } else if(c.mode==='carga'){
      if(!s.charge){c.mode=c.base;continue;}
      enSuSitio(c,s.charge.frente,s.charge.fase==='forma'?6:3.4,dt);golpear(s,c,dt,near);
    }
    if(c.mode==='persigue'||c.mode==='carga')c.x=tope(s,antes,c.x);c.x=Math.min(c.x,LEN(s)+8);c.y=clamp(c.y,.3,6.1);pace(c,dt);
  }
  for(const v of s.vans)if(v.off!==undefined){const x=tope(s,v.x-2.6,tail-6+v.off+2.6)-2.6;if(Math.abs(x-v.x)>30)v.x=x;v.x+=clamp(x-v.x,-3*dt,3*dt);}
  for(const p of s.people)if(p.held){
    const c=s.cops.find(c=>c.id===p.held.by);if(!c||c.target!==p.id){p.held=null;continue;}
    const camara=!s.charge&&camaraEn(s,p.x);p.held.t+=dt*(camara?.5:1);
    if(p.held.t>5&&!s.charge&&holds(p,'dni')&&!p.fichado&&(camara||s.tension<45)){p.held=null;p.visto=0;p.fichado=true;c.mode=c.base;c.target=null;c.cool=14;log(s,camara?tr('Con {name} grabando, solo identifican a {name2} y le dejan seguir. La próxima vez no será igual.',{name:camara.name,name2:p.name}):tr('Identifican a {name} con su DNI y le dejan seguir. La próxima vez no será igual.',{name:p.name}),'bad');continue;}
    if(p.held.t>LLEVAR){for(const k of [...p.items])soltar(s,k,p);p.role='arrested';p.held=null;s.out[p.id]='arrested';s.stats.arrested.push(p.id);c.mode=c.base;c.target=null;c.cool=14;bump(s,'media',5*(s.live?2:1));bump(s,'tension',-6);const b=block(s,p.b);if(b)b.n--;log(s,tr('Han detenido a {name}.',{name:p.name}),'bad');}
  }
  abuchear(s);
}
export function cutStep(s,dt){
  if(s.cut){
    const c=s.cut,b=block(s,c.b);c.t+=dt;if(b.st==='anda')b.st='para';
    if(c.hold<=0||c.t>45){s.cut=null;s.cutCool=40;for(const q of s.blocks)if(q.st==='para'&&q.kind!=='cabeza')q.st='anda';log(s,c.hold<=0?tr('La mani vuelve a ser una sola.'):tr('La policía abre el paso. Habéis perdido tiempo.'),'goal');}
    return;
  }
  s.cutCool=Math.max(0,s.cutCool-dt);if(s.cutCool||s.guard||s.tension<16||s.charge||!(s.time-s.excusa<EXCUSA))return;
  const l=column(s);let hit=null;
  for(let i=1;i<l.length;i++){const g=l[i-1].x-l[i-1].len-l[i].x;if(g>9&&l[i].x>-20){hit=[l[i],l[i].x+g/2];break;}}
  s.gapT=hit?s.gapT+dt:0;
  if(hit&&s.gapT>6&&!camaraEn(s,hit[1])){
    s.gapT=0;s.cut={b:hit[0].id,x:hit[1],hold:14,t:0};bump(s,'tension',8);
    s.cops.filter(c=>c.base!=='linea'&&c.mode===c.base).sort((a,b)=>Math.abs(a.x-hit[1])-Math.abs(b.x-hit[1])).slice(0,14).forEach((c,k)=>{c.mode='corte';c.k=k;});
    log(s,tr('La policía aprovecha el hueco y corta la mani en dos. Grita «¡Vamos!» desde el bloque de atrás.'),'bad');
  }
}

