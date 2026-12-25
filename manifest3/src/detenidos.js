import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
import {rnd,clamp,gap,get,block,column,total,able,say,pick,bump,suena,LEN} from './nucleo.js';
import {walkTo,pace} from './policia.js';
import {trayecto} from './viajes.js';
import {enviar,libreVehiculo,VEHICULOS} from './fuerza.js';
import {soltar} from './inventario.js';
import {VOZ} from './voces.js';
export const PLAZAS=VEHICULOS.celular.plazas;
export const VISTO=40;
export const ALCANCE=18;
export const POR_GUARDIA=3;
export const VUELVE=45;
const PAREJAS=2,RINDE=14,DEJAN=26,ANDA=1.9,SUBE=1.8,APRIETAN=5,ESCAPA=6,OLVIDO=10,FILAS=3,LIBRE=5,ENTRADA=2.5,ATRAS=-30;
export const nuevosDetenidos=()=>({lugar:null,presos:[],furgon:null,llega:false,sale:false,sube:false,turno:0,casa:null,vuelven:[],llevados:[],escapados:0,aviso:0});
export const detenidos=s=>s.mando.detenidos??=nuevosDetenidos();
export const cuentaDe=s=>{
  const l=detenidos(s).presos,n=k=>l.filter(q=>k.includes(q.fase)).length;
  return {calle:n(['sujeta','camino']),lugar:n(['lugar','sube']),furgon:n(['furgon']),llevados:detenidos(s).llevados.length,total:l.length};
};
const agente=(s,id)=>s.cops.find(c=>c.id===id);
const sirve=c=>!!c&&!c.fuera&&!c.herido&&!(c.huye>0);
const libre=c=>sirve(c)&&!c.tarea&&c.x>-9000;
const cola=s=>{const l=column(s),b=l[l.length-1];return b.x-b.len;};
export const atras=s=>Math.min(ATRAS,cola(s)-22,(detenidos(s).lugar?.x??0)-6);
const cabeza=s=>block(s,'cabeza').x;
const vacia=s=>total(s)<12;
export const detenible=(s,p)=>able(p)&&p.role==='mani'&&!p.kid&&p.id!==s.ctrl&&!p.salida&&(p.visto>0||s.mando.disuelve?.fase==='empuja'&&s.mando.disuelve.t>DEJAN);
const buscadas=(s,e)=>{const l=s.cops.filter(c=>c.equipo===e.id&&libre(c));if(!l.length)return [];const x=l.reduce((n,c)=>n+c.x,0)/l.length;return s.people.filter(p=>Math.abs(p.x-x)<ALCANCE&&detenible(s,p)&&!detenidos(s).presos.some(q=>q.id===p.id)).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x));};
export function puedeDetener(s,e){
  if(e.viaje)return tr('Va de camino');
  if(e.lugar==='reserva'&&!e.sitio)return tr('Está en la reserva. Úsalo de relevo');
  if(e.orden==='cargar')return tr('Está cargando');
  if(s.cops.filter(c=>c.equipo===e.id&&libre(c)).length<2)return tr('Hacen falta dos agentes por persona');
  return buscadas(s,e).length?'':tr('Nadie cerca ha tirado nada');
}
export function detener(s,e,avisa){
  const d=detenidos(s),l=buscadas(s,e).slice(0,PAREJAS);let n=0;
  for(const p of l){
    const par=s.cops.filter(c=>c.equipo===e.id&&libre(c)).sort((a,b)=>gap(a,p)-gap(b,p)).slice(0,2);if(par.length<2)break;
    for(const [i,c] of par.entries())c.tarea={k:'detener',p:p.id,i};d.presos.push({id:p.id,fase:'busca',t:0,equipo:e.id,agentes:par.map(c=>c.id)});n++;
    avisa(s,tr('Dos agentes van a por {name}.',{name:p.name}),'',e.id);
  }
  return n>0;
}
const suelta=(s,q)=>{for(const id of q.agentes){const c=agente(s,id);if(c)c.tarea=null;}q.agentes=[];};
const fuera=(d,q)=>{d.presos=d.presos.filter(w=>w!==q);};
function agarrar(s,q,p,avisa){
  q.fase='sujeta';q.t=0;p.held={by:q.agentes[0],t:0,preso:true};p.visto=0;p.act=null;p.pose='';p.huye=0;p.stay=false;p.tx=null;p.ord='fila';for(const k of [...p.items])if(k!=='dni'&&k!=='movil')soltar(s,k,p);
  const b=block(s,p.b);if(b)b.n--;s.stats.arrested.push(p.id);s.mando.ira=clamp(s.mando.ira+6,0,100);bump(s,'tension',6);suena(s,'abucheo',p.x);
  const v=s.people.filter(w=>w!==p&&able(w)&&gap(w,p)<9);if(v.length)say(s,pick(s,v),pick(s,VOZ.abucheo),2.8);
  avisa(s,detenidos(s).lugar?tr('Detienen a {name}.',{name:p.name}):tr('Detienen a {name}. Elige un lugar para los detenidos.',{name:p.name}),detenidos(s).lugar?'':'mal',q.equipo);
}
function escapa(s,q,p,avisa,texto){
  const d=detenidos(s);suelta(s,q);fuera(d,q);p.held=null;const b=block(s,p.b);if(b)b.n++;s.stats.arrested=s.stats.arrested.filter(i=>i!==p.id);d.escapados++;p.huye=2;p.huyeA=cabeza(s)>p.x?1:-1;if(s.mando.disuelve)p.salida=null;avisa(s,texto,'mal',q.equipo);
}
export const hueco=(l,i)=>[l.x+.5+Math.floor(i/FILAS)*.95,l.y+.35+(i%FILAS)*.55];
export const largo=n=>Math.max(3,Math.ceil(n/FILAS))*.95+.3;
export function noLugar(s,x){
  const n=largo(detenidos(s).presos.length),L=LEVELS[s.level];
  if(!s.mando.listo||s.ended)return tr('Ahora no se puede');
  if(x<atras(s)||x+n>L.length+4)return tr('Ahí se acaba la calle');
  if(!vacia(s)&&x+n>cola(s)-LIBRE&&x<cabeza(s)+LIBRE)return tr('Demasiado cerca de la mani');
  if(s.mando.salidas.some(q=>q.x>x-1.5&&q.x<x+n+1.5))return tr('Taparía una salida');
  if(detenidos(s).furgon||detenidos(s).presos.some(q=>q.fase==='furgon'))return tr('El furgón ya está en camino');
  return '';
}
export function ponerLugar(s,x,y,avisa){
  if(!Number.isFinite(x+y)||noLugar(s,x))return false;const d=detenidos(s),habia=!!d.lugar;d.lugar={x,y:y<3?.55:3.9};
  avisa(s,habia?tr('Los detenidos cambian de lugar.'):tr('Ya hay un lugar para los detenidos.'),'bien');suena(s,'filas',x);return true;
}
const vacio=(s,v)=>v.tipo==='celular'&&libreVehiculo(s,v);
export function noFurgon(s){
  const d=detenidos(s);if(!d.lugar)return tr('Primero elige el lugar de detenidos');if(d.furgon)return tr('Ya hay un furgón');
  return s.vans.some(v=>vacio(s,v))?'':tr('No queda ningún furgón libre');
}
const aparca=l=>l.x-3;
export function pedirFurgon(s,avisa){
  if(noFurgon(s))return false;const d=detenidos(s),x=aparca(d.lugar),v=s.vans.filter(v=>vacio(s,v)).map(v=>[trayecto(s,v.x,x).metros,v]).sort((a,b)=>a[0]-b[0])[0][1];
  if(!enviar(s,v.id,x))return false;d.casa=[v.x,v.y];v.grupo='detenidos';d.furgon=v.id;d.llega=false;d.sube=false;
  avisa(s,v.viaje.rodea?tr('El furgón da la vuelta por otras calles. Tardará un poco.'):tr('Viene un furgón a por los detenidos.'),'');return true;
}
const furgon=s=>{const d=detenidos(s);return d.furgon&&s.vans.find(v=>v.id===d.furgon);};
export const enFurgon=s=>detenidos(s).presos.filter(q=>q.fase==='furgon').length;
const espera=s=>{const d=detenidos(s);return !!furgon(s)&&d.llega&&!d.sale;};
const falta=s=>espera(s)?'':detenidos(s).sale?tr('El furgón ya se va'):tr('El furgón aún no ha llegado');
export function noSubir(s){
  if(falta(s))return falta(s);if(detenidos(s).sube)return tr('Ya están subiendo');
  if(enFurgon(s)>=PLAZAS)return tr('El furgón está lleno');return cuentaDe(s).lugar?'':tr('No hay nadie en el lugar de detenidos');
}
export function subir(s,avisa){if(noSubir(s))return false;detenidos(s).sube=true;avisa(s,tr('Los detenidos suben al furgón, de uno en uno.'),'');return true;}
export function noLlevar(s){return falta(s)||(detenidos(s).sube||detenidos(s).presos.some(q=>q.fase==='sube')?tr('Aún están subiendo'):enFurgon(s)?'':tr('El furgón está vacío'));}
export function llevar(s,avisa){
  if(noLlevar(s))return false;const d=detenidos(s),v=furgon(s),n=enFurgon(s);d.sube=false;const {viaje,luces,...van}=v;if(!enviar(s,v.id,null))return false;v.abierto=false;d.sale={van:{...van,abierto:false,grupo:null,y:d.casa[1]},casa:d.casa};
  avisa(s,n===1?tr('El furgón se lleva a una persona a comisaría.'):tr('El furgón se lleva a {n} personas a comisaría.',{n}),'bien');suena(s,'filas',v.x);return true;
}
const guardiasPara=n=>Math.ceil(n/POR_GUARDIA);
export const guardias=s=>s.cops.filter(c=>c.tarea?.k==='guarda'&&sirve(c));
function vigilar(s,dt,avisa){
  const d=detenidos(s),l=d.presos.filter(q=>q.fase==='lugar'||q.fase==='sube'),g=guardias(s),hacen=guardiasPara(l.length);
  if(g.length>hacen)for(const c of g.slice(hacen))c.tarea=null;
  else for(let i=g.length;i<hacen;i++){const c=s.cops.filter(c=>libre(c)&&!s.mando.equipos.some(e=>e.id===c.equipo&&e.orden==='cargar')).sort((a,b)=>Math.abs(a.x-d.lugar.x)-Math.abs(b.x-d.lugar.x))[0];if(!c)break;c.tarea={k:'guarda'};}
  guardias(s).forEach((c,i)=>{c.tarea.i=i;});if(!l.length){d.aprieta=0;return;}
  const n=largo(l.length),x=d.lugar.x+n/2;let gente=0;for(const p of s.people)if(able(p)&&p.role==='mani'&&!p.kid&&!p.salida&&Math.abs(p.x-x)<n/2+3)gente++;
  const cerca=guardias(s).filter(c=>Math.abs(c.x-x)<n/2+4).length,sola=!cerca&&!guardias(s).length;
  if(gente>=APRIETAN){bump(s,'tension',dt*.8);if(!d.avisado){d.avisado=true;avisa(s,tr('La mani ha llegado al lugar de detenidos y pide que los sueltes.'),'mal');}}else if(!gente)d.avisado=false;
  const pueden=sola?1:gente>=APRIETAN&&gente>cerca*5&&s.tension>45?1:0;d.aprieta=pueden?(d.aprieta||0)+dt:0;
  if(d.aprieta>(sola?OLVIDO:ESCAPA)){d.aprieta=0;const q=l.find(q=>q.fase==='lugar'),p=q&&get(s,q.id);if(p)escapa(s,q,p,avisa,sola?tr('Nadie vigilaba a {name} y se ha ido.',{name:p.name}):tr('La gente rodea el lugar y saca a {name}.',{name:p.name}));}
}
function presoStep(s,q,dt,avisa){
  const d=detenidos(s),p=get(s,q.id);q.t+=dt;
  if(q.fase==='furgon')return;
  if(!p||p.role!=='mani'||p.hurt){suelta(s,q);fuera(d,q);if(p?.hurt&&q.fase!=='busca')s.stats.arrested=s.stats.arrested.filter(i=>i!==q.id);return;}
  if(q.fase==='busca'||q.fase==='sujeta'||q.fase==='camino'){
    for(const id of q.agentes){const c=agente(s,id);if(!sirve(c)&&c)c.tarea=null;}q.agentes=q.agentes.filter(id=>agente(s,id)?.tarea);
    if(!q.agentes.length){if(q.fase==='busca')fuera(d,q);else escapa(s,q,p,avisa,tr('{name} se suelta. No queda nadie que le sujete.',{name:p.name}));return;}
  }
  if(q.fase==='busca'){
    if(q.t>RINDE||p.salida){suelta(s,q);fuera(d,q);avisa(s,tr('Pierden de vista a {name} entre la gente.',{name:p.name}),'',q.equipo);return;}
    if(q.agentes.some(id=>gap(agente(s,id),p)<.95))agarrar(s,q,p,avisa);return;
  }
  p.held.t=Math.min(p.held.t+dt,7);
  if(q.fase==='sujeta'){if(d.lugar&&q.t>1.5){q.fase='camino';q.t=0;}return;}
  const i=d.presos.filter(w=>w.fase!=='busca'&&w.fase!=='furgon'&&w.fase!=='sujeta').indexOf(q);
  if(q.fase==='sube'){
    const v=furgon(s);if(!espera(s)){q.fase='lugar';return;}
    p.held.sentada=false;if(walkTo(p,v.x+ENTRADA,v.y+.05,ANDA,dt)){q.fase='furgon';q.t=0;s.out[p.id]='arrested';p.role='arrested';suena(s,'filas',v.x);}return;
  }
  const [x,y]=hueco(d.lugar,i),lejos=Math.abs(x-p.x)>2.5,ya=walkTo(p,x,lejos?d.lugar.y<3?.4:5.7:y,ANDA,dt);
  p.held.sentada=ya&&!lejos;if(q.fase==='camino'&&ya&&!lejos){q.fase='lugar';q.t=0;suelta(s,q);p.dir=-1;}
}
function apartar(s,dt){
  const d=detenidos(s),l=d.lugar;if(!l)return;const n=largo(d.presos.length),x=l.x+n/2;
  for(const v of s.vans){if(v.id===d.furgon||v.viaje){delete v.y0;continue;}v.y0??=v.y;const y=Math.abs(v.x-x)<n/2+7?l.y<3?4.7:1.2:v.y0;v.y+=clamp(y-v.y,-1.6*dt,1.6*dt);}
}
function furgonStep(s,dt,avisa){
  const d=detenidos(s),v=furgon(s);
  for(const q of d.vuelven)if((q.t-=dt)<=0){const x=q.casa[0]>cabeza(s)?LEN(s)+40:cola(s)-70;s.vans.push({...q.van,x,viaje:null});enviar(s,q.van.id,q.casa[0]);}
  d.vuelven=d.vuelven.filter(q=>q.t>0);if(!d.furgon)return;
  if(!v){if(d.sale){for(const q of d.presos.filter(q=>q.fase==='furgon'))d.llevados.push(q.id);d.presos=d.presos.filter(q=>q.fase!=='furgon');d.vuelven.push({t:VUELVE,...d.sale});}d.furgon=null;d.llega=d.sale=d.sube=false;return;}
  if(d.sale)return;
  if(!d.llega){v.y+=clamp(d.lugar.y+.9-v.y,-1.2*dt,1.2*dt);if(!v.viaje){d.llega=true;v.y=d.lugar.y+.9;v.dir=-1;v.abierto=true;avisa(s,tr('El furgón está junto a los detenidos.'),'bien');}return;}
  const q=d.presos.filter(q=>q.fase==='lugar'),subiendo=d.presos.filter(q=>q.fase==='sube').length;d.turno=Math.max(0,d.turno-dt);if(!d.sube)return;
  if(enFurgon(s)+subiendo>=PLAZAS||!q.length){if(!subiendo){d.sube=false;avisa(s,enFurgon(s)>=PLAZAS?tr('El furgón está lleno. Ya puede irse.'):tr('Han subido todos. El furgón ya puede irse.'),'bien');}}
  else if(!d.turno){q[0].fase='sube';d.turno=SUBE;}
}
export function agenteStep(s,c,dt){
  const t=c.tarea,d=detenidos(s);if(!t)return false;if(!sirve(c)){c.tarea=null;return false;}
  if(t.k==='guarda'){
    if(!d.lugar){c.tarea=null;return false;}const n=largo(d.presos.filter(q=>q.fase==='lugar'||q.fase==='sube').length),i=t.i||0,x=d.lugar.x+(i%2?n+.35:-.45)+(i>1?(i%2?1:-1)*Math.floor(i/2)*.1:0),y=d.lugar.y+.35+(i>>1)%3*.6;
    c.mode='mando';if(walkTo(c,x,y,2.8,dt))c.dir=i%2?-1:1;pace(c,dt);return true;
  }
  const p=get(s,t.p);if(!p||!d.presos.some(q=>q.agentes.includes(c.id))){c.tarea=null;return false;}
  c.mode=p.held?'mando':'persigue';if(walkTo(c,p.x+(p.held?t.i?.55:-.55:0),p.y+(p.held?.04:0),p.held?2.8:4.1,dt)&&p.held)c.dir=t.i?-1:1;pace(c,dt);return true;
}
export function detenidosStep(s,dt,avisa){
  const d=detenidos(s);for(const p of s.people)if(p.visto>0)p.visto=Math.max(0,p.visto-dt);
  apartar(s,dt);furgonStep(s,dt,avisa);for(const q of [...d.presos])presoStep(s,q,dt,avisa);if(d.lugar)vigilar(s,dt,avisa);
}
export function faltanPorLlevar(s,avisa){
  const d=detenidos(s),n=d.presos.filter(q=>q.fase!=='busca').length;if(!n)return false;
  if(!d.aviso){d.aviso=1;avisa(s,n===1?tr('En la calle queda una persona detenida. Llévatela para acabar el turno.'):tr('En la calle quedan {n} personas detenidas. Llévatelas para acabar el turno.',{n}),'orden');}return true;
}
