import {JUNTO} from './seccion.js';
import {LEVELS} from './levels.js';
import {OBJETOS} from './objetos.js';
import {noPasa} from './inventario.js';
import {chantsOf} from './gritos.js';
import {walkTo} from './policia.js';
import {COMMON,who} from './gente.js';
import {caracter} from './caracter.js';
import {rnd,clamp,gap,get,lead,block,column,mid,able,holds,grupo,dar,queda,gastar,bump,say,pick,haySon,enFachada} from './nucleo.js';
import {tr} from './idioma.js';
const ALCANCE=24;
export const A_LA_VEZ=4;
const puestos=s=>s.asientos||[{ctrl:s.ctrl,eye:s.eye,talk:s.talk||s.charla}];
export function autonomo(s,id,llevados=s.asientos?.flatMap(a=>a.foco||[])){
  const l=llevados||LEVELS[s.level].foco;return l?!l.includes(id):id!==lead(s)?.b;
}
const marca=(s,m)=>{s.marks.push(m);if(s.marks.length>160)s.marks.shift();};
const libre=(s,x,r)=>!s.marks.some(m=>enFachada(m)&&Math.abs(m.x-x)<r);
const quieta=s=>!!LEVELS[s.level].auto||!s.pace;
const corro=(s,b,k,r,dur)=>{b.st='corro';b.act={k,t:0,dur};s.shows.push({k,b:b.id,by:'',x:mid(b),y:3.4,r,t:0,dur});};
const acera=(s,p)=>s.people.filter(q=>q.role==='calle'&&gap(q,p)<4.4);
const cedible=(s,p,q)=>p.items.find(k=>OBJETOS[k].uses>1&&k!=='liquido'&&!holds(q,k)&&!noPasa(s,k,q,p));
const receptor=(s,p)=>grupo(p).map(i=>get(s,i)).find(q=>q&&q!==p&&able(q)&&!q.kid&&!q.act&&q.b===p.b&&q.id!==s.infil?.id&&gap(p,q)<3&&cedible(s,p,q));
export const DE_BLOQUE=[
  {id:'ritmo',tipos:['batucada'],peso:4,espera:12,puede:s=>!s.beatT,hacer(s){s.beat=(s.beat+1)%4;bump(s,'ambient',1);}},
  {id:'teatro',tipos:['artistas'],peso:2,espera:35,puede:(s,b)=>quieta(s)&&!s.charge&&b.st==='anda'&&b.len>5,hacer(s,b){corro(s,b,'teatro',2.5,11);}},
  {id:'gigantes',tipos:['artistas'],peso:2,espera:30,puede:(s,b)=>quieta(s)&&!s.charge&&b.st==='anda',hacer(s,b){corro(s,b,'gigantes',1.2,11);}},
  {id:'tizas',tipos:['familias'],peso:3,espera:14,puede:(s,b)=>!b.aside,hacer(s,b){marca(s,{k:'tiza',x:mid(b)+rnd(s)*4-2,y:1+rnd(s)*4,n:Math.floor(rnd(s)*4)});}},
  {id:'ruido',tipos:['vecindario','instituto'],peso:2,espera:25,puede:(s,b)=>!b.noise,hacer(s,b){b.noise=8;}},
  {id:'consigna',tipos:[],peso:2,espera:20,puede:(s,b)=>!b.chant,hacer(s,b){b.chant=pick(s,chantsOf(s,b).filter(c=>!COMMON.includes(c)));b.ct=16;}},
  {id:'despacio',tipos:[],peso:9,espera:25,puede:(s,b)=>b.en<35&&b.v>.3&&!s.charge,dur:8,durante(s,b,dt){b.v=Math.min(b.v,.8);b.en=clamp(b.en+dt*.6,0,100);}},
  {id:'sentarse',tipos:['familias','cola','vecindario','sindicato'],peso:9,espera:45,puede:(s,b)=>s.tension>=70&&b.st==='anda'&&!b.act&&!b.aside,dur:6,sigue:(s,b)=>b.st==='sienta'&&s.tension>=60,hacer(s,b){b.st='sienta';b.run=0;},acabar(s,b){if(b.st==='sienta')b.st='anda';}}
];
export const DE_PANDILLA=[
  {id:'repartir',tipos:[],peso:4,gusto:c=>c.compromiso+c.sociable,espera:12,pose:'talk',dur:1,sitio:(s,p)=>[p.x,JUNTO],puede:(s,p)=>holds(p,'panfleto')&&acera(s,{x:p.x,y:JUNTO}).length>0,
    hacer(s,p){gastar(s,p,'panfleto');for(const q of acera(s,p))q.support=Math.max(q.support,Math.min(80,q.support+20));s.leaflets.push({x:p.x+p.dir*.7,y:p.y});if(s.leaflets.length>40)s.leaflets.shift();}},
  {id:'cartel',tipos:[],peso:3,gusto:c=>c.compromiso*2,espera:15,pose:'paint',dur:1.1,sitio:(s,p)=>[p.x,JUNTO],puede:(s,p)=>holds(p,'cartel')&&libre(s,p.x,.7),
    hacer(s,p){if(!libre(s,p.x,.7))return;gastar(s,p,'cartel');marca(s,{k:'cartel',x:p.x,n:Math.floor(rnd(s)*4)});}},
  {id:'pintada',tipos:['tapados','instituto'],peso:3,gusto:c=>c.arrojo+c.compromiso,espera:20,pose:'paint',dur:1.4,sitio:(s,p)=>[p.x,JUNTO],puede:(s,p)=>!p.kid&&holds(p,'spray')&&libre(s,p.x,1.1),
    hacer(s,p){if(!libre(s,p.x,1.1))return;gastar(s,p,'spray');marca(s,{k:'pintada',x:p.x,n:Math.floor(rnd(s)*6)});}},
  {id:'bailar',tipos:[],peso:1,suave:true,gusto:c=>c.juego*2,espera:18,pose:'dance',dur:7,puede:(s,p)=>s.tension<60&&haySon(s,p)&&puestos(s).every(a=>{const q=get(s,a.ctrl);return !q||gap(p,q)>5;})},
  {id:'retratar',tipos:[],peso:1,suave:true,gusto:c=>c.expresivo*2,espera:9,pose:'record',dur:1.8,puede:(s,p)=>!p.kid&&(holds(p,'movil')||holds(p,'camara'))},
  {id:'charlar',tipos:[],peso:1,suave:true,gusto:c=>c.sociable*2,espera:7,pose:'talk',dur:4,puede:(s,p)=>{const m=who(p.id).mate,q=m&&get(s,m);return !!q&&able(q)&&gap(p,q)<2.4;}},
  {id:'dar',tipos:[],peso:2,gusto:c=>c.cuidado*2,espera:20,pose:'talk',dur:.8,puede:(s,p)=>!!receptor(s,p),
    hacer(s,p){const q=receptor(s,p);if(!q)return;const k=cedible(s,p,q),n=queda(p,k);p.items=p.items.filter(i=>i!==k);delete p.cant[k];dar(q,k,n);say(s,q,pick(s,[tr('Trae, me encargo.'),tr('Lo llevo yo un rato.'),tr('Pásamelo.')]),2.4);}}
];
const estado=s=>s.autonomia||(s.autonomia={bloque:16,pandilla:6,esperas:{},activo:null,recados:[]});
function elegir(s,a,lista,tipo,clave,x,peso=c=>c.peso){
  const l=lista.filter(c=>peso(c)>0&&(!c.tipos.length||c.tipos.includes(tipo))&&!(a.esperas[clave+c.id]>s.time)&&c.puede(s,x));
  let n=rnd(s)*l.reduce((t,c)=>t+peso(c),0);return l.find(c=>(n-=peso(c))<0)||null;
}
function apuntar(s,a,clave,c){
  for(const k in a.esperas)if(a.esperas[k]<=s.time)delete a.esperas[k];a.esperas[clave+c.id]=s.time+c.espera;
}
function decideBloque(s,a){
  const l=column(s).filter(b=>b.in&&!b.act&&b.st!=='sienta'&&autonomo(s,b.id));if(!l.length)return;
  const b=pick(s,l),c=elegir(s,a,DE_BLOQUE,b.kind,b.id+':',b);if(!c)return;
  apuntar(s,a,b.id+':',c);c.hacer?.(s,b);if(c.dur)a.activo={b:b.id,k:c.id,t:0};
}
function sigueBloque(s,a,dt){
  const e=a.activo,c=DE_BLOQUE.find(c=>c.id===e.k),b=block(s,e.b);e.t+=dt;
  if(b&&b.on&&autonomo(s,b.id)&&e.t<c.dur&&(!c.sigue||c.sigue(s,b))){c.durante?.(s,b,dt);return;}
  a.activo=null;if(b)c.acabar?.(s,b);
}
const manejadas=s=>puestos(s).flatMap(a=>{const p=get(s,a.ctrl);return p?grupo(p):[];});
const hablando=(s,id)=>puestos(s).some(a=>a.talk?.id===id);
const disponible=(s,p,g)=>p.role==='mani'&&able(p)&&p.ord==='fila'&&!p.stay&&!p.act&&!p.pose&&!g.includes(p.id)&&p.id!==s.live&&!s.porta?.includes(p.id)&&!hablando(s,p.id)&&p.id!==s.infil?.id&&!s.companeros?.ids.includes(p.id)&&puestos(s).some(a=>Math.abs(p.x-a.eye)<ALCANCE);
function decidePandilla(s,a){
  const g=manejadas(s);
  for(let i=0;i<10;i++){
    const p=pick(s,s.people),b=p&&block(s,p.b);if(!p||!b||!b.in||b.st==='sienta'||b.act||b.aside||!disponible(s,p,g))continue;
    const libre=autonomo(s,p.b),r=caracter(p),c=elegir(s,a,DE_PANDILLA,b.kind,'*',p,c=>libre||c.suave?c.peso*c.gusto(r):0);if(!c)continue;
    apuntar(s,a,'*',c);const [x,y]=c.sitio?c.sitio(s,p):[p.x,p.y];p.stay=true;a.recados.push({id:p.id,k:c.id,x,y,t:0,va:!!c.sitio});return;
  }
}
function siguePandilla(s,a,e,dt){
  const c=DE_PANDILLA.find(c=>c.id===e.k),p=get(s,e.id),b=p&&block(s,p.b);e.t+=dt;
  const fuera=!p||p.role!=='mani'||!able(p)||p.act||p.ord!=='fila'||!c.suave&&!autonomo(s,p.b)||s.companeros?.ids.includes(p.id)||manejadas(s).includes(p.id)||hablando(s,p.id)||s.charge||b.st==='sienta'||e.va&&e.t>7;
  if(!fuera){
    if(e.va){if(!walkTo(p,e.x,e.y,2.6,dt))return;e.va=false;e.t=0;}
    p.pose=c.pose;if(e.t<c.dur)return;c.hacer?.(s,p);
  }
  a.recados=a.recados.filter(q=>q!==e);if(p){p.stay=false;if(p.pose===c.pose)p.pose='';}
}
export function autonomiaStep(s,dt){
  if(!s.asientos&&!lead(s))return;const a=estado(s);
  if(a.activo)sigueBloque(s,a,dt);else if((a.bloque-=dt)<=0){a.bloque=7+rnd(s)*6;decideBloque(s,a);}
  for(const e of [...a.recados])siguePandilla(s,a,e,dt);
  if(!s.charge&&a.recados.length<A_LA_VEZ&&(a.pandilla-=dt)<=0){a.pandilla=2+rnd(s)*3;decidePandilla(s,a);}
}
