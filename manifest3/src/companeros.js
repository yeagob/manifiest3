import {LEVELS} from './levels.js';
import {who,PANDA} from './gente.js';
import {encuadre,ojo,puedeFoto,conCamara,fotoDe} from './prensa.js';
import {frases,compartirComo,AQUI} from './redes.js';
import {DE_PANDILLA} from './autonomia.js';
import {walkTo} from './policia.js';
import {caracter,presion} from './caracter.js';
import {VOZ} from './voces.js';
import {rnd,clamp,gap,get,lead,block,able,holds,queda,gastar,edge,pick,say,log,bump,Y0,Y1,hablando} from './nucleo.js';
export const MAXIMO=12;
export const CORREA=9;
export const UMBRAL=.38;
const VISTA=12;
const FACHADA=1.1;
const comun=Object.fromEntries(DE_PANDILLA.map(c=>[c.id,c]));
const riesgo=s=>s.charge?1:clamp((s.tension-35)/50,0,1);
const cerca=(s,p,r,f)=>{let b=null,m=r;for(const q of s.people){if(q===p||Math.abs(q.x-p.x)>r||!f(q))continue;const d=gap(p,q);if(d<m){m=d;b=q;}}return b;};
const sobra=(p,k)=>holds(p,k)&&queda(p,k)>1;
const ocupada=(s,k,id,yo)=>Object.entries(s.companeros.m).some(([i,e])=>i!==yo&&e.plan&&e.plan.k===k&&e.plan.con===id);
const ladoDe=(s,p,q,d=.85)=>[q.x+(p.x<q.x?-d:d),q.y];
const companera=(s,p)=>{const m=who(p.id).mate,q=m&&get(s,m);return q&&able(q)&&gap(p,q)<VISTA?q:null;};
const dela=(s,q)=>s.companeros.ids.includes(q.id)||q.id===s.ctrl;
const centro=p=>clamp(3.2+(p.h%5-2)*.2,Y0,Y1);
const HUIDA={
  police:(s,p)=>{const c=policia(s,p);return ['uniformes',c?p.x+(c.x>p.x?-3:3):p.x,centro(p)];},
  papers:(s,p)=>HUIDA.police(s,p),charge:(s,p)=>HUIDA.police(s,p),
  crowd:(s,p)=>['apretura',p.x,.95],
  fire:(s,p)=>{const o=s.objects.filter(o=>o.fire>0).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];return ['humo',o?p.x+(o.x>p.x?-CORREA:CORREA):p.x-4,centro(p)];},
  camera:(s,p)=>{const v=s.live&&get(s,s.live)||lead(s);return ['objetivo',v?p.x+(v.x>p.x?-6:6):p.x,p.y];},
  alone:(s,p)=>{const q=companera(s,p)||lead(s);return ['soledad',...(q?ladoDe(s,p,q):[p.x,p.y])];}
};
const policia=(s,p)=>{let b=null,m=14;for(const c of s.cops){const d=gap(c,p);if(!c.calm&&d<m){m=d;b=c;}}return b;};
const huida=(s,p)=>(HUIDA[s.charge?'charge':who(p.id).fear]||((s,p)=>['agobio',p.x-2.5,centro(p)]))(s,p);
const AFIN={trabajo:['cordon','cabecera','multitud'],barrio:['mural','pared','pitada','gigantes'],gente:['ayuda','baile','flor','sentada']};
const DELICADOS=['carga','detencion','fuego','barricada','cordon'];
const mente=(s,p)=>s.companeros.m[p.id];
const suya=(s,p)=>s.photos.find(f=>f.n===mente(s,p)?.foto);
function mira(s,p){
  const vistos=s.companeros.asuntos;let mejor=null;
  for(let i=0;i<4;i++){const e=encuadre(s,ojo(p,i*Math.PI/2)),v=e.puntos/75+(AFIN[who(p.id).motive].includes(e.id)?.15:0)-(vistos.includes(e.id)?.25:0);if(!mejor||v>mejor.v)mejor={v,id:e.id};}
  return mejor;
}
function dichos(s,p,f=null){
  const ya=(s.red?.posts||[]).map(q=>q.text),avisa=caracter(p).compromiso>.6&&s.tension<40;
  return frases(s,p,f).map((t,i)=>[t,i]).filter(([t])=>!ya.includes(t)&&(t!==AQUI||avisa)).map(([,i])=>i);
}
const redPara=(s,p,k)=>s.charge||s.tension>55||DELICADOS.includes(k)?'revuelo':who(p.id).motive==='barrio'||!k?'corrillo':'postal';
export const COMPORTAMIENTOS=[
  {id:'huir',urge:true,espera:16,vel:3.4,pose:'',dur:2.5,vale:(s,p,c)=>s.charge&&block(s,p.b)?.st==='sienta'?0:Math.max(presion(p)>.6?.4+presion(p)*.5:0,s.charge&&!s.charge.scripted&&Math.abs(s.charge.x-p.x)<16?1.2-c.arrojo*.8:0),
    ir:(s,p)=>huida(s,p).slice(1),empieza(s,p){say(s,p,pick(s,VOZ[huida(s,p)[0]]),2.6);},hacer(s,p){p.fear=Math.max(0,p.fear-14);}},
  {id:'arropar',urge:true,espera:12,vel:3.4,pose:'talk',dur:18,vale:(s,p,c,q)=>.4+c.cuidado*.5+(who(p.id).mate===q.id?.2:0)-riesgo(s)*(1-c.arrojo)*.3,
    con:(s,p)=>cerca(s,p,VISTA,q=>q.doubt>0&&q.role==='mani'&&(dela(s,q)||who(p.id).mate===q.id)&&!(s.companeros.arropadas[q.id]>s.time)&&!ocupada(s,'arropar',q.id,p.id)),sigue:(s,p,q)=>q.doubt>0&&q.role==='mani',
    empieza(s,p,q){s.companeros.arropadas[q.id]=s.time+90;say(s,p,pick(s,VOZ.arropar),3);},durante(s,p,q,dt){q.doubt+=dt*.7;q.fear=Math.max(0,q.fear-dt*2);}},
  {id:'auxiliar',urge:true,espera:6,vel:3.8,pose:'talk',dur:7,vale:(s,p,c,q)=>.5+c.cuidado*.5+(dela(s,q)?.25:0)-riesgo(s)*(1-c.arrojo)*.7,
    con:(s,p)=>cerca(s,p,VISTA,q=>q.hurt&&!q.helped&&q.role==='mani'&&!ocupada(s,'auxiliar',q.id,p.id)),sigue:(s,p,q)=>q.hurt&&!q.helped,
    empieza(s,p){say(s,p,pick(s,VOZ.auxiliar),3);},hacer(s,p,q){
      if(s.level==='cuidar'&&!s.deeds.cuidar||s.ev)return;if(sobra(p,'botiquin'))gastar(s,p,'botiquin');
      q.hurt=false;q.helped=true;q.energy=Math.max(35,q.energy*.6);q.fear=20;q.ord='fila';s.stats.helped.push(q.id);bump(s,'ambient',2);log(s,p.name+' levanta a '+q.name+' por su cuenta.','join');}},
  {id:'rodear',urge:true,espera:8,vel:4.4,pose:'alto',dur:6,vale:(s,p,c,q)=>.2+c.arrojo*.6+c.compromiso*.2+(dela(s,q)?.25:0)-(['police','papers','shout'].includes(who(p.id).fear)?.3:0),
    con:(s,p)=>cerca(s,p,VISTA,q=>!!q.held),sigue:(s,p,q)=>!!q.held,lado:1.4,empieza(s,p){say(s,p,pick(s,VOZ.rodear),2.6);}},
  {id:'foto',espera:60,comun:30,quieto:true,pose:'record',dur:1.8,puede:(s,p,c)=>puedeFoto(p)&&(conCamara(p)||c.expresivo>.2),
    vale:(s,p,c)=>{const m=mira(s,p);return (m.id==='calle'?(m.v<0?0:.18):m.v*.55)+c.expresivo*.4-riesgo(s)*(1-c.arrojo)*.3;},
    hacer(s,p){
      const c=caracter(p),f=fotoDe(s,p,!conCamara(p)&&!s.charge&&c.sociable>.55&&rnd(s)<.4);if(!f)return;
      s.companeros.asuntos=[...s.companeros.asuntos,f.k].slice(-3);
      if(c.expresivo>=.4&&holds(p,'movil')&&!(DELICADOS.includes(f.k)&&c.cuidado>.6)){mente(s,p).foto=f.n;mente(s,p).piensa=s.time+1;}}},
  {id:'compartir',espera:3,quieto:true,pose:'record',dur:2.4,puede:(s,p)=>!!suya(s,p)&&holds(p,'movil')&&dichos(s,p,suya(s,p)).length>0,vale:(s,p,c)=>.75+c.expresivo*.2,
    hacer(s,p){const f=suya(s,p);if(!f)return;const l=dichos(s,p,f);if(l.length&&compartirComo(s,p,redPara(s,p,f.k),f.n,pick(s,l)))mente(s,p).foto=0;}},
  {id:'texto',espera:90,comun:45,quieto:true,pose:'record',dur:2.6,puede:(s,p,c)=>!p.kid&&holds(p,'movil')&&c.expresivo>.25&&dichos(s,p).length>0,vale:(s,p,c)=>.06+c.expresivo*.35+(s.charge?.2:0)+(s.uni.share>=.6?.12:0),
    hacer(s,p){const l=dichos(s,p);if(l.length)compartirComo(s,p,redPara(s,p,''),0,pick(s,l));}},
  {id:'charlar',espera:45,vel:2,pose:'talk',dur:5,vale:(s,p,c)=>.2+c.sociable*.45-riesgo(s)*.3,con:(s,p)=>companera(s,p),sigue:(s,p,q)=>able(q),
    empieza(s,p){const e=s.companeros.m[p.id];if(!e.hablo&&s.speech.length<2)say(s,p,who(p.id).hint,3.6);e.hablo=true;},durante(s,p,q,dt){p.fear=Math.max(0,p.fear-dt*1.5);q.fear=Math.max(0,q.fear-dt*1.5);}},
  {id:'descansar',espera:25,pose:'sit',dur:7,puede:(s,p)=>p.energy<40&&!s.charge&&(block(s,p.b)?.v??0)<.3,vale:(s,p)=>.4+(40-p.energy)*.02,empieza(s,p){say(s,p,pick(s,VOZ.descanso),2.6);},durante(s,p,q,dt){p.energy=clamp(p.energy+dt*3,0,100);}},
  {id:'bailar',espera:30,pose:'dance',dur:8,puede:(s,p)=>comun.bailar.puede(s,p),vale:(s,p,c)=>.08+c.juego*.55+(p.energy<55?.1:0)-riesgo(s)*.6},
  {id:'repartir',espera:18,vel:2.6,pose:'talk',dur:1,puede:(s,p)=>sobra(p,'panfleto')&&comun.repartir.puede(s,p),vale:(s,p,c)=>.25+c.compromiso*.35+c.sociable*.15,ir:(s,p)=>[p.x,FACHADA],hacer:(s,p)=>comun.repartir.hacer(s,p)},
  {id:'cartel',espera:22,vel:2.6,pose:'paint',dur:1.1,puede:(s,p)=>sobra(p,'cartel')&&comun.cartel.puede(s,p),vale:(s,p,c)=>.25+c.compromiso*.4-riesgo(s)*.2,ir:(s,p)=>[p.x,FACHADA],hacer:(s,p)=>comun.cartel.hacer(s,p)},
  {id:'pintada',espera:30,vel:2.6,pose:'paint',dur:1.4,puede:(s,p)=>!p.kid&&sobra(p,'spray')&&comun.pintada.puede(s,p),vale:(s,p,c)=>.05+c.compromiso*.35+c.arrojo*.3-(policia(s,p)&&gap(policia(s,p),p)<5?.25:0),ir:(s,p)=>[p.x,FACHADA],hacer:(s,p)=>comun.pintada.hacer(s,p)},
  {id:'tiza',espera:20,pose:'suelo',dur:1.8,puede:(s,p)=>sobra(p,'tiza')&&!s.marks.some(m=>m.k==='tiza'&&gap(m,p)<1.2),vale:(s,p,c)=>.15+c.juego*.45-riesgo(s)*.4,
    hacer(s,p){gastar(s,p,'tiza');s.marks.push({k:'tiza',x:p.x+p.dir*.5,y:p.y,n:Math.floor(rnd(s)*4)});if(s.marks.length>160)s.marks.shift();}}
];
const porId=Object.fromEntries(COMPORTAMIENTOS.map(c=>[c.id,c]));
const estado=s=>s.companeros||(s.companeros={ids:[],m:{},comun:{},arropadas:{},asuntos:[]});
export function companeros(s){
  const a=lead(s);if(!a)return [];
  const foco=LEVELS[s.level].foco||[a.b],l=[...(PANDA[who(a.id).pan]||[]),...LEVELS[s.level].blocks.filter(b=>foco.includes(b.id)).flatMap(b=>b.named||[])];
  return [...new Set(l)].filter(i=>{const p=i!==s.ctrl&&get(s,i);return p&&p.role==='mani';}).slice(0,MAXIMO);
}
const dispuesta=(s,p)=>able(p)&&p.role==='mani'&&!p.act&&(p.ord==='fila'||p.ord==='sigue')&&!p.jump&&!p.micro&&p.pose!=='music'&&p.id!==s.ctrl&&p.id!==s.live&&!hablando(s,p.id)&&p.id!==s.infil?.id&&!s.porta?.includes(p.id)&&!block(s,p.b)?.act&&!s.autonomia?.recados?.some(q=>q.id===p.id);
function soltar(s,p,e){
  const c=porId[e.plan.k];e.libre=s.time;if(p&&e.plan.fase==='hacer'&&p.pose===c.pose)p.pose='';if(p&&p.ord==='fila')p.stay=false;e.plan=null;
}
function opciones(s,p,e,soloUrge){
  const c=caracter(p),l=[];
  for(const q of COMPORTAMIENTOS){
    if(soloUrge&&!q.urge||p.ord==='sigue'&&!q.quieto||e.esperas[q.id]>s.time||q.comun&&s.companeros.comun[q.id]>s.time||q.puede&&!q.puede(s,p,c))continue;
    const con=q.con?q.con(s,p):null;if(q.con&&!con)continue;
    let v=q.vale(s,p,c,con);if(e.ultimo===q.id)v*=.7;if(!q.urge&&v>.15)v+=Math.min(.2,(s.time-e.libre)/120);if(v>=UMBRAL)l.push({k:q.id,v,con:con?.id||''});
  }
  return l;
}
function decide(s,p,e){
  const l=opciones(s,p,e,!!e.plan);if(!l.length)return;
  for(const o of l)o.v+=rnd(s)*.2;const o=l.reduce((a,b)=>b.v>a.v?b:a);
  if(e.plan){if(porId[e.plan.k].urge)return;soltar(s,p,e);}
  const c=porId[o.k],q=o.con&&get(s,o.con);for(const k in e.esperas)if(e.esperas[k]<=s.time)delete e.esperas[k];
  e.esperas[o.k]=s.time+c.espera*(.8+rnd(s)*.4);if(c.comun)s.companeros.comun[o.k]=s.time+c.comun;
  const [x,y]=c.ir?c.ir(s,p):q?ladoDe(s,p,q,c.lado):[p.x,p.y];
  e.plan={k:o.k,con:o.con,x:clamp(x,p.x-CORREA,Math.min(p.x+CORREA,edge(s))),y:clamp(y,Y0,Y1),fase:c.ir||c.con?'ir':'hacer',t:0};e.ultimo=o.k;if(p.ord==='fila')p.stay=true;
  c.empieza?.(s,p,q);
}
function actua(s,p,e,dt){
  const o=e.plan,c=porId[o.k],q=o.con?get(s,o.con):null;o.t+=dt;
  if(c.con&&(!q||c.sigue&&!c.sigue(s,p,q))||o.fase==='ir'&&o.t>7){soltar(s,p,e);return;}
  if(o.fase==='ir'){
    if(q){const [x,y]=ladoDe(s,p,q,c.lado);o.x=x;o.y=clamp(y,Y0,Y1);}
    if(!walkTo(p,o.x,o.y,c.vel*(.75+p.energy*.0026),dt))return;o.fase='hacer';o.t=0;
  }
  if(q&&q.x!==p.x)p.dir=q.x>p.x?1:-1;p.pose=c.pose;c.durante?.(s,p,q,dt);
  if(o.t<c.dur)return;c.hacer?.(s,p,q);soltar(s,p,e);
}
export function companerosStep(s,dt){
  const a=estado(s);
  if(s.tick%30===0||a.de!==s.ctrl){
    a.de=s.ctrl;a.ids=companeros(s);
    for(const i in a.m)if(!a.ids.includes(i)){if(a.m[i].plan)soltar(s,get(s,i),a.m[i]);delete a.m[i];}
    a.ids.forEach((i,n)=>{if(!a.m[i])a.m[i]={plan:null,piensa:s.time+2+n*.4,libre:s.time,esperas:{},ultimo:''};});
  }
  if(s.arranque>0||s.rueda){for(const i of a.ids){const e=a.m[i];if(e.plan)soltar(s,get(s,i),e);e.piensa=s.time+8;}return;}
  for(const i of a.ids){
    const e=a.m[i];if(!e.plan&&e.piensa>s.time)continue;
    const p=get(s,i);if(!p||!dispuesta(s,p)){if(e.plan)soltar(s,p,e);e.piensa=s.time+1;continue;}
    if(e.piensa<=s.time){e.piensa=s.time+(e.plan?1:1.5+rnd(s)*1.5);decide(s,p,e);}
    if(e.plan)actua(s,p,e,dt);
  }
}
export const intencion=(s,id)=>s.companeros?.m[id]?.plan?.k||'';
