import {LEVELS} from './levels.js';
import {rnd,clamp,gap,get,block,column,log,bump,able,holds,LEN,suena} from './nucleo.js';
import {soltar} from './inventario.js';
import {tope} from './barricadas.js';
const POST=4.6,ENTEREZA=.88;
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
  const c=s.cops.filter(c=>!c.calm&&!c.cool&&c.mode!=='persigue'&&c.mode!=='carga'&&c.base!=='linea'&&gap(c,p)<18).sort((a,b)=>gap(a,p)-gap(b,p))[0];
  if(c){c.mode='persigue';c.target=p.id;c.t=0;}return c;
}
export function witness(s,p,r){
  if(p.kid||LEVELS[s.level].calma)return false;
  const c=s.cops.find(c=>!c.calm&&!c.cool&&c.base!=='linea'&&gap(c,p)<r);
  if(!c||rnd(s)<.25)return false;
  if(!chase(s,p))return false;
  log(s,'¡Un agente ha visto a '+p.name+'!','bad');return true;
}
export function rescue(s,p,by,force){
  const crew=s.people.filter(q=>q!==p&&able(q)&&gap(q,p)<4.5).length;
  if(!force&&crew<3){log(s,'Hacen falta tres personas para rodear a '+p.name+'.','bad');return false;}
  const h=s.cops.find(c=>c.id===p.held.by);p.held=null;if(h){h.mode=h.base;h.target=null;h.cool=9;}
  s.stats.rescued++;bump(s,'tension',force?14:4);bump(s,'ambient',5);if(force)by.fichado=true;
  log(s,force?'A empujones, soltáis a '+p.name+'.':'Rodeáis a '+p.name+'. El agente lo deja.','join');return true;
}
export function openLine(s,how){
  if(s.open)return;s.open=true;s.flags.opened=how;
  s.cops.filter(c=>c.base==='linea').forEach((c,i)=>{c.base=c.mode='reserva';c.hy=i%2?.4:6;c.hx=c.x+4+Math.floor(i/2)*.9;c.calm=how!=='fuerza';});
  for(const b of s.blocks)if(b.st==='sienta')b.st='anda';
  s.pace=1;const f=s.npcs.find(n=>n.id==='ferrer');if(f){f.tx=f.x+2;f.ty=.6;}
  log(s,how==='fuerza'?'El cordón se rompe a empujones.':how==='sentada'?'Nadie se mueve. El cordón se abre.':'La fila se abre en silencio.','goal');
}
export function startCharge(s,dur=13,scripted=false,{x=scripted?block(s,'cabeza').x:s.eye,n=scripted?16:12}={}){
  if(s.charge)return;
  const at=clamp(x,-900,LEN(s)),l=s.cops.filter(c=>c.base!=='linea').sort((a,b)=>Math.abs(a.x-at)-Math.abs(b.x-at)).slice(0,n);
  l.forEach((c,i)=>{if(Math.abs(c.x-at)>19){c.x=c.ox=at+17+(i%4);c.y=c.oy=.8+(i%9)*.55;}c.mode='carga';c.target=null;c.t=0;c.calm=false;});
  s.charge={t:0,dur,scripted,sat:0,x:at};s.flags.charge=true;suena(s,'shield',at+6);log(s,'¡Carga policial!','bad');
}
export function stopCharge(s,why){
  s.charge=null;s.tension=Math.min(s.tension,40);s.cops.forEach(c=>{if(c.mode==='carga'){c.mode=c.base;c.cool=8;}});log(s,why,'goal');
}
export function wound(s,p){
  if(p.hurt||p.kid||p.role!=='mani')return;
  p.hurt=true;p.pose='';p.act=null;p.raised=false;p.held=null;p.jump=0;p.ord='solo';p.tx=null;s.stats.hurt.push(p.id);suena(s,'caida',p.x);
  bump(s,'media',3*(s.live?2:1));bump(s,'ambient',-3);log(s,p.name+' ha caído.','bad');
}
export function copsStep(s,dt,near){
  const col=column(s),last=col[col.length-1],tail=last.x-last.len,far=s.eye;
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
    } else if(c.mode==='persigue'){
      const p=get(s,c.target);c.t+=dt;
      if(!p||p.role!=='mani'||p.hurt||(!p.held&&(c.t>14||gap(c,p)>18))){c.mode=c.base;c.target=null;c.cool=8;if(p&&p.role==='mani'&&!p.hurt)log(s,'El agente pierde de vista a '+p.name+'.','');}
      else if(p.held){if(p.held.by!==c.id){c.mode=c.base;c.target=null;}else walkTo(c,p.x+.6,p.y,3,dt);}
      else {walkTo(c,p.x,p.y,3.6,dt);if(gap(c,p)<.9){p.held={by:c.id,t:0};p.act=null;log(s,'Están deteniendo a '+p.name+'. ¡Rodeadle!','bad');}}
    } else if(c.mode==='carga'){
      let b=null,min=99;for(const p of near(c.x,9)){if(p.hurt||p.kid||p.role!=='mani')continue;const sit=block(s,p.b)?.st==='sienta',d=gap(p,c)+(sit?4:0);if(d<min){min=d;b=p;}}
      if(!b){walkTo(c,s.charge.x-2,c.y,3,dt);}
      else {
        const sit=block(s,b.b)?.st==='sienta'&&b.ord==='fila',d=gap(b,c);
        if(d>(sit?1.5:.8))walkTo(c,b.x,b.y,s.charge.scripted?2.6:3.2,dt);
        else if(!sit&&!c.cool){c.cool=5.5;if(b.jump||rnd(s)<(s.desalojo?b.doubt>0?0:ENTEREZA:.58))b.fear=clamp(b.fear+16,0,100);else wound(s,b);}
      }
    }
    if(c.mode==='persigue'||c.mode==='carga')c.x=tope(s,antes,c.x);c.x=Math.min(c.x,LEN(s)+8);c.y=clamp(c.y,.3,6.1);pace(c,dt);
  }
  for(const v of s.vans)if(v.off!==undefined){const x=tope(s,v.x-2.6,tail-6+v.off+2.6)-2.6;if(Math.abs(x-v.x)>30)v.x=x;v.x+=clamp(x-v.x,-3*dt,3*dt);}
  for(const p of s.people)if(p.held){
    const c=s.cops.find(c=>c.id===p.held.by);if(!c||c.target!==p.id){p.held=null;continue;}
    p.held.t+=dt;
    if(p.held.t>5&&holds(p,'dni')&&!p.fichado&&s.tension<45){p.held=null;p.fichado=true;c.mode=c.base;c.target=null;c.cool=14;log(s,'Identifican a '+p.name+' con su DNI y le dejan seguir. La próxima vez no será igual.','bad');continue;}
    if(p.held.t>7){for(const k of [...p.items])soltar(s,k,p);p.role='arrested';p.held=null;s.out[p.id]='arrested';s.stats.arrested.push(p.id);c.mode=c.base;c.target=null;c.cool=14;bump(s,'media',5*(s.live?2:1));bump(s,'tension',-6);const b=block(s,p.b);if(b)b.n--;log(s,'Han detenido a '+p.name+'.','bad');}
  }
}
export function cutStep(s,dt){
  if(s.cut){
    const c=s.cut,b=block(s,c.b);c.t+=dt;if(b.st==='anda')b.st='para';
    if(c.hold<=0||c.t>45){s.cut=null;s.cutCool=40;for(const q of s.blocks)if(q.st==='para'&&q.kind!=='cabeza')q.st='anda';log(s,c.hold<=0?'La mani vuelve a ser una sola.':'La policía abre el paso. Habéis perdido tiempo.','goal');}
    return;
  }
  s.cutCool=Math.max(0,s.cutCool-dt);if(s.cutCool||s.guard||s.tension<16||s.charge)return;
  const l=column(s);let hit=null;
  for(let i=1;i<l.length;i++){const g=l[i-1].x-l[i-1].len-l[i].x;if(g>9&&l[i].x>-20){hit=[l[i],l[i].x+g/2];break;}}
  s.gapT=hit?s.gapT+dt:0;
  if(hit&&s.gapT>6){
    s.gapT=0;s.cut={b:hit[0].id,x:hit[1],hold:14,t:0};bump(s,'tension',8);
    s.cops.filter(c=>c.base!=='linea'&&c.mode===c.base).sort((a,b)=>Math.abs(a.x-hit[1])-Math.abs(b.x-hit[1])).slice(0,14).forEach((c,k)=>{c.mode='corte';c.k=k;});
    log(s,'La policía aprovecha el hueco y corta la mani en dos. Grita «¡Vamos!» desde el bloque de atrás.','bad');
  }
}

