import {ACERA,PIE,APARCA} from './seccion.js';
import {FEARS,MOTIVES,REPLIES} from './cast.js';
import {who,register,reunir,crew,slots,STREET,DRIVERS,LEMAS,PANDA,COMMON} from './gente.js';
import {autonomiaStep,autonomo} from './autonomia.js';
import {companerosStep} from './companeros.js';
import {localesDe,localesDelCruce,localesStep,romperLocal} from './locales.js';
import {recogible,recoger} from './inventario.js';
import {aterriza} from './lanzamiento.js';
import {infiltrar,infilStep,esquiva,charlar,oculto} from './infiltrado.js';
import {prensaStep} from './prensa.js';
import {redesStep} from './redes.js';
import {LEVELS,ORDEN,bloquesDe} from './levels.js';
import {RUTAS,PRIZES,segAt,optOf,deviated} from './rutas.js';
import {DT,VERSION,Y0,Y1,ALREDEDOR,CORTE,clamp,gap,rnd,pick,get,lead,block,column,total,kindOf,nameOf,mid,able,holds,has,lemaOf,log,say,bump,deed,edge,headMax,crowdNear,atHead,voice,LEN,mine,deMision,grupo,haySon,disturbio,llegada,dar,queda,suena,meta,enMeta,canta,coro,hablando,ABUCHEO} from './nucleo.js';
import {GRITOS,chantsOf,canto,obey,finishWave} from './gritos.js';
import {deploy,walkTo,pace,copsStep,cutStep,openLine,stopCharge,wound,rescue,witness,adaptar} from './policia.js';
import {mobiliarioStep} from './mobiliario.js';
import {barricadasStep,esquivar,estorbos,lastre} from './barricadas.js';
import {actStep,poseAct} from './acciones.js';
import {desalojoStep,nuevoDesalojo} from './desalojo.js';
import {mandoStep,nuevoMando,preparar,adaptarMando} from './mando.js';
import {efectosStep} from './particulas.js';
import {comitivaStep} from './comitiva.js';
import {stage,stages,end,STAGES,CANTICOS} from './etapas.js';
import {portaStep,puesto,rodeo,contener} from './lona.js';
import {empezar,responder} from './dialogo.js';
import {conversacionDe,deLaAcera} from './conversaciones.js';
import {tr} from './idioma.js';
export const WINDOW=30;
for(const L of Object.values(LEVELS))register(L.blocks);
const defs=s=>bloquesDe(s.level,s.refuerzo);
const cache=new Map();
const montar=b=>{cache.clear();reunir(b);};
export function layout(d,b){const n=b.extra.length,k=s=>s+d.n+'+'+n,q=k(d.id);if(!cache.has(q)){if(cache.size>400)cache.clear();cache.set(q,slots(d,n));}return cache.get(q);}
export const roster=(s,b)=>{const d=defs(s).find(d=>d.id===b.id);return [...crew(d),...b.extra];};
export const pandilla=grupo;
export function person(id,x,y,role,b=null){
  const c=who(id),h=[...id].reduce((a,q)=>(a*31+q.charCodeAt(0))>>>0,7);
  return {id,name:c.name,b,role,kid:!!c.kid,x,y,ox:x,oy:y,hx:x,hy:y,dir:1,v:0,walk:h%63/10,h:h%997,jump:0,pose:'',stay:false,act:null,ord:'fila',tx:null,ty:null,sx:0,sy:0,
    energy:72+h%26,fear:h%14,valor:c.valor,activism:c.activism,support:22+h%26,known:0,dicho:[],faced:false,items:[...c.items],cant:{},tag:'',raised:h%5<2,brio:0,doubt:0,doubtWhy:'',hurt:false,helped:false,held:null,talkAt:-99,micro:0,fichado:false};
}
const PERRO=4;
const KEEP=['activism','valor','known','dicho','faced','items','cant','tag','fichado','hurt','helped'];
function remember(s,p){
  const c=who(p.id);if(p.known||p.faced||p.fichado||p.hurt||p.helped||p.activism!==c.activism||p.valor!==c.valor||p.items.join()!==c.items.join())s.mem[p.id]=Object.fromEntries(KEEP.map(k=>[k,p[k]]));
}
const recall=(s,p)=>s.mem[p.id]?Object.assign(p,s.mem[p.id]):p;
function hydrate(s,b){
  const d=defs(s).find(d=>d.id===b.id),l=layout(d,b),ids=roster(s,b),k=b.len/b.full,here=new Set(s.people.map(p=>p.id));
  if(b.fueron)for(let i=ids.length-1;i>=0&&b.fueron>0;i--)if(!s.out[ids[i]]){s.out[ids[i]]='gone';b.fueron--;}
  ids.forEach((id,i)=>{
    if(s.out[id])return;const [sx,sy]=l.at[i];
    if(here.has(id)){const p=get(s,id);p.sx=sx;p.sy=sy;return;}
    const p=recall(s,person(id,b.x-sx*k,sy,'mani',b.id));p.sx=sx;p.sy=sy;p.energy=clamp(p.energy+b.en-80,10,100);
    if(b.fresh){p.y=p.oy=ACERA;p.x=p.ox=b.x-sx*.5;}s.people.push(p);
  });
  b.in=true;b.fresh=false;
}
export function sync(s){
  const a=lead(s),f=[s.eye,...a?[a.x]:[],...s.charge?.alas?s.charge.alas.map(q=>q.x):[]];
  for(const b of s.blocks){
    if(!b.on)continue;const d=Math.min(...f.map(x=>x>b.x?x-b.x:x<b.x-b.len?b.x-b.len-x:0));
    if(!b.in&&d<WINDOW)hydrate(s,b);
    else if(b.in&&d>WINDOW+9){b.in=false;s.people=s.people.filter(p=>{if(p.b!==b.id||p.role!=='mani'||p.id===s.ctrl||p.held||p.doubt>0||p.ord!=='fila')return true;remember(s,p);return false;});}
  }
}
export function jumpTo(s,id){const b=block(s,id);if(!b||!b.on)return false;s.eye=mid(b);sync(s);const p=headOf(s,b);if(p&&deMision(s,p))takeControl(s,p.id,true);return true;}
export const headOf=(s,b)=>{const l=s.people.filter(p=>p.b===b.id&&able(p)),n=defs(s).find(d=>d.id===b.id).named?.[0];return l.find(p=>p.id===n)||l.find(p=>who(p.id).lid)||l[0];};

export function newGame(level=ORDEN[0],carry=null,seed=7){
  const L=LEVELS[level],refuerzo=carry?.refuerzo?.para===level?carry.refuerzo.n:L.refuerzo||0,blocks=bloquesDe(level,refuerzo);montar(blocks);
  const s={version:VERSION,level,refuerzo,seed,time:0,ctrl:'',eye:L.start-6,stage:0,stageT:0,stamp:0,log:[],speech:[],ev:null,charla:null,ended:null,easy:false,
    lema:L.lema||'imprenta',route:RUTAS[level].map((g,i)=>g.opts.length===1?g.opts[0].id:null),seg:0,segDeeds:{},prize:{},deeds:{},flags:{},
    ambient:carry?.ambient??42,local:carry?.local??18,media:carry?.media??6,tension:L.tension??14,
    pace:L.auto&&!L.desalojo&&!L.precinto?1:0,paceT:0,infil:null,desalojo:L.desalojo?nuevoDesalojo():null,mando:L.mando?nuevoMando():null,red:null,portada:null,momentos:null,autoFoto:0,rollo:'',horn:0,hornT:0,blocks:[],people:[],out:{},mem:{...(carry?.mem||{})},cops:[],vans:[],impactos:[],disparos:[],gases:[],npcs:[],objects:[],walls:[],locales:localesDe(level),suelo:[],cars:[],stones:[],marks:[],leaflets:[],shows:[],waves:[],photos:[],porta:null,cancion:null,cantados:[],rueda:null,arranque:0,unidas:0,unidaT:0,
    shot:0,flash:0,photoT:0,orderT:0,speechT:0,voiceT:0,beat:0,beatT:0,doubtAt:0,phone:0,called:[],live:null,viewers:0,legal:false,radio:false,
    charge:null,fila:null,relato:null,excusa:-999,ultima:-999,hueco:0,cut:null,cutCool:12,gapT:0,guard:!!L.auto&&!L.infiltrado,final:null,hold:0,sitT:0,traffic:0,gate:0,uni:{ch:'',share:0,best:0},open:!L.cordon,tick:0,
    stats:{joined:0,left:[],hurt:[],helped:[],arrested:[],rescued:0,walls:0,burned:0,stones:0,talks:0,faced:[],peak:0,honks:0}};
  let x=L.start;
  for(const d of blocks){
    const on=!d.off&&!d.wait,b={id:d.id,kind:d.kind,on,n:d.n,extra:[],x,len:1,full:1,v:0,st:on&&(!L.auto||L.desalojo||L.precinto)?'para':'anda',run:0,noise:0,chant:'',ct:2+rnd(s)*10,act:null,en:82,in:false,fresh:false,aside:false};
    s.blocks.push(b);if(!on)continue;b.full=b.len=layout(d,b).len;x-=b.len+.8;
  }
  for(const b of s.blocks)if(b.on&&b.kind!=='cabeza')b.st='anda';
  const home=s.blocks.find(b=>defs(s).find(d=>d.id===b.id).named?.includes(L.lead));s.eye=mid(home);sync(s);s.ctrl=L.lead;const a=lead(s);if(L.at){[a.x,a.y]=L.at;a.ord='sola';}a.ox=a.x;a.oy=a.y;s.eye=a.x;
  for(const [id,l] of Object.entries(L.lleva||{}))for(const k of l)dar(get(s,id),k);
  if(L.infiltrado)infiltrar(s,L.infiltrado);
  s.objects=L.objects.map((o,id)=>({id,...o,life:100,fire:0}));s.walls=L.walls.map(w=>({...w,art:-1}));
  const [from,to,groups]=L.peds;for(let g=0;g<groups;g++){const gx=from+(to-from)*(g+.2+rnd(s)*.6)/groups;STREET[g%STREET.length].forEach((id,i)=>{const p=person(id,gx+i*.8,ACERA-.15+rnd(s)*.3,'calle');p.dir=-1;if(L.paseo)p.vaga=[1,0,-1][g%3];if(!i&&g%PERRO===1&&!p.kid){p.perro=true;p.vaga=g%2?-1:1;}s.people.push(p);});}
  if(s.mando)preparar(s,carry?.policia);else deploy(s);
  if(L.cordon)s.npcs.push({id:'ferrer',name:tr('Capitana Ferrer'),x:L.cordon-1.3,y:3.2,ox:0,oy:0,dir:-1,v:0,walk:0,asked:-99});
  if(L.blocks===LEVELS.grande.blocks||level==='papel')s.npcs.push({id:'dario',name:tr('Darío'),x:54,y:ACERA,ox:54,oy:ACERA,dir:-1,v:0,walk:0,given:false});
  log(s,tr('{name}. {total} personas en la calle.',{name:L.name,total:total(s)}),'goal');
  if(level==='grande')s.ev={k:'lema'};else if(L.auto)s.ev={k:'brief'};
  sync(s);portaStep(s);return s;
}
export const carryFrom=s=>{s.people.forEach(p=>remember(s,p));const mem={};for(const [k,v] of Object.entries(s.mem))if(who(k)&&!who(k).extra)mem[k]={...v,hurt:false,helped:false,items:[...who(k).items]};return {ambient:Math.round(40+s.ambient/5),local:Math.round(12+s.local/3),media:Math.round(4+s.media/3),mem};};

export function enlist(s,id,why=''){
  const b=block(s,id);if(!b||b.on)return false;
  const i=s.blocks.indexOf(b),prev=s.blocks.slice(0,i).reverse().find(q=>q.on),d=defs(s).find(d=>d.id===id);
  b.full=layout(d,b).len;b.len=b.full*.45;b.x=prev.x-prev.len-.8;b.on=true;b.fresh=true;b.st='anda';b.v=0;s.stats.joined+=b.n;
  log(s,tr('{nameOf}: {n} personas se suman a la mani.',{nameOf:nameOf(b),n:b.n})+(why?' '+why:''),'join');bump(s,'ambient',7);if(b.kind==='tapados')bump(s,'tension',9);sync(s);return true;
}
function join(s,p,why=''){
  const ids=pandilla(p).map(i=>get(s,i)).filter(q=>q&&q.role==='calle'),b=column(s).filter(b=>b.in).sort((a,c)=>Math.abs(mid(a)-p.x)-Math.abs(mid(c)-p.x))[0]||column(s)[0];
  for(const q of ids){q.role='mani';q.b=b.id;q.ord='fila';q.fear=0;b.extra.push(q.id);b.n++;s.stats.joined++;}
  const d=defs(s).find(d=>d.id===b.id),l=layout(d,b),r=roster(s,b);b.full=l.len;for(const q of s.people)if(q.b===b.id){const i=r.indexOf(q.id);if(i>=0)[q.sx,q.sy]=l.at[i];}
  bump(s,'local',1.2);bump(s,'ambient',1.5);deed(s,'sumar');log(s,(ids.length>1?tr('{name} y su gente se suman a la mani.',{name:p.name}):tr('{name} se suma a la mani.',{name:p.name}))+why,'join');
}
function leave(s,p){
  p.role='gone';p.pose='';p.act=null;p.doubt=0;p.raised=false;p.tx=p.x-26;s.out[p.id]='gone';s.stats.left.push(p.id);bump(s,'ambient',-3);const b=block(s,p.b);if(b)b.n--;
  log(s,tr('{name} se marcha a casa.',{name:p.name}),'bad');if(p.id===s.ctrl)passControl(s);
}
export function passControl(s){
  const a=lead(s),l=s.people.filter(p=>p!==a&&able(p)&&deMision(s,p)&&!oculto(s,p.id)).sort((p,q)=>mine(s,q)-mine(s,p)||(a?gap(p,a)-gap(q,a):0)),n=l[0];
  if(!n){end(s,'disuelta');return;}s.ctrl=n.id;n.stay=false;log(s,tr('Ahora caminas como {name}.',{name:n.name}),'goal');
}
export function takeControl(s,id,salto=false){
  const p=get(s,id);if(!p||!able(p)||p.id===s.ctrl||s.ev)return false;
  if(!salto&&!mine(s,p)){say(s,p,pick(s,[tr('Voy con mi gente, luego te veo.'),tr('Aquí nos organizamos solas.'),tr('Nosotras vamos a lo nuestro.')]),2.6);return false;}
  if(oculto(s,id)){say(s,p,tr('Yo voy a lo mío.'),2.6);return false;}
  const o=lead(s);if(o){o.stay=false;o.micro=0;if(o.ord==='sola'){o.ord='fila';o.tx=null;}for(const i of pandilla(o)){const q=get(s,i);if(q&&q.ord==='sigue')q.ord='fila';}}
  s.ctrl=id;p.ord=p.ord==='sigue'?'fila':p.ord;s.talk=null;s.charla=null;s.flags.swap=true;return true;
}
export function cycle(s){
  const a=lead(s);if(!a)return;const l=pandilla(a).filter(i=>{const q=get(s,i);return q&&able(q);});
  takeControl(s,l[(l.indexOf(a.id)+1)%l.length]);
}
export const leads=p=>!!who(p.id).lid||p.activism>=60&&pandilla(p).length>1;
export function gente(s,k){
  const a=lead(s);if(!a||!leads(a)||s.ev)return false;
  const l=pandilla(a).filter(i=>i!==a.id).map(i=>get(s,i)).filter(p=>p&&able(p));if(!l.length){log(s,tr('Tu gente está lejos.'),'');return false;}
  if(k==='bailad'&&!haySon(s,a)){log(s,tr('Hace falta música para bailar.'),'');return false;}
  for(const p of l){p.ord=k==='venid'?'sigue':'fila';p.tx=null;p.stay=false;if(k==='bailad'){p.ord='fila';p.pose='dance';}}
  if(k==='venid'){deed(s,'gente');say(s,a,pick(s,[tr('Venid conmigo.'),tr('Por aquí, todos juntos.'),tr('No os separéis.')]));log(s,l.length>1?tr('{n} personas te siguen.',{n:l.length}):tr('Una persona te sigue.'),'');}
  else if(k==='volved')log(s,tr('Tu gente vuelve a su sitio.'),'');
  return true;
}
export function volver(s){const a=lead(s);if(!a)return;a.ord='fila';a.tx=null;a.stay=false;}
export const conMusica=s=>{const a=lead(s);return a?s.people.filter(p=>p!==a&&p.role==='mani'&&able(p)&&!p.act&&holds(p,'musica')&&!s.porta?.includes(p.id)&&gap(p,a)<12).sort((p,q)=>gap(p,a)-gap(q,a))[0]||null:null;};
export function pedirMusica(s){
  const a=lead(s),p=conMusica(s);if(!p||!able(a)||s.ev||s.ended)return false;const si=p.pose!=='music';
  p.pose=si?'music':'';p.stay=false;say(s,a,si?tr('{name}, pon algo.',{name:p.name}):tr('{name}, quita la música.',{name:p.name}),2.4);if(si){deed(s,'musica');log(s,tr('{name} pone el radiocasete.',{name:p.name}),'join');}return true;
}
export const following=s=>{const a=lead(s);return !!a&&pandilla(a).some(i=>get(s,i)?.ord==='sigue');};
export function grito(s,k,n=-1){
  const a=lead(s),g=GRITOS.find(g=>g.id===k);if(!a||!g||!able(a)||s.ev||s.ended||s.voiceT>0)return false;
  const b=block(s,a.b);let ch='';
  if(k==='consigna'){if(s.cancion){log(s,tr('Dejad que acabe este cántico.'),'');return false;}ch=canto(s,b,n);if(!ch){log(s,tr('Ese ya lo habéis cantado. Elige otro.'),'');return false;}if(holds(a,'megafono'))s.flags.megafono=true;}
  if(k==='vamos'){a.quieto=99;if(llegada(s))log(s,tr('Ya habéis llegado.'),'');}
  s.voiceT=2;say(s,a,ch||g.say,2.4);suena(s,'grito',a.x,ch||g.say);s.waves.push({k,ch,x:a.x,y:a.y,r:0,max:voice(s,a),n:0,head:atHead(s,a),done:[]});a.energy=Math.max(4,a.energy-2);return true;
}
function cancionStep(s,dt){
  const c=s.cancion;if(!c)return;c.t+=dt;for(const b of column(s)){b.chant=c.ch;b.ct=6;b.heard=1;}
  if(!enMeta(s)){s.cancion=null;log(s,tr('Os habéis movido antes de acabar el cántico.'),'bad');return;}
  if(c.t>=c.dur){s.cancion=null;s.cantados.push(c.ch);for(const b of column(s)){b.chant='';b.ct=0;}const n=CANTICOS-s.cantados.length;if(n>0)log(s,n>1?tr('Quedan {n} cánticos.',{n}):tr('Queda un cántico.'),'join');}
}
function cantarEnMeta(s,w){
  if(w.k!=='consigna'||s.cancion||!enMeta(s)||!w.done.includes('cabeza')||s.cantados.includes(w.ch))return;
  const fin=s.cantados.length===CANTICOS-1;s.cancion={k:'plaza',ch:w.ch,t:0,dur:fin?16:12,fin};
}
function wavesStep(s,dt){
  for(const w of s.waves){
    w.r+=dt*(w.max>90?120:15);
    for(const b of s.blocks){if(!b.on||w.done.includes(b.id))continue;const d=w.x>b.x?w.x-b.x:w.x<b.x-b.len?b.x-b.len-w.x:0;if(d<Math.min(w.r,w.max)){w.done.push(b.id);if(d<w.max*.8){obey(s,b,w);w.n+=w.max>90?b.n:Math.min(b.n,crowdNear(s,w.x,w.max));}}}
    if(w.r>=w.max){w.end=true;w.n=Math.min(w.n,total(s));finishWave(s,w);cantarEnMeta(s,w);}
  }
  s.waves=s.waves.filter(w=>!w.end);
}
export function near(s,solo=''){
  const a=lead(s);if(!a||a.held||a.hurt)return null;
  const best=(l,r,f)=>{let b=null,m=solo?ALREDEDOR:r;for(const p of l){if(p===a||solo&&p.id!==solo||!f(p))continue;const d=gap(a,p);if(d<m){m=d;b=p;}}return b;};
  let p=best(s.people,3.2,p=>p.held);if(p)return {k:'rescue',p,label:tr('Rodear a {name}',{name:p.name})};
  p=best(s.people,2.4,p=>p.hurt&&!p.helped&&p.role==='mani');if(p)return {k:'help',p,label:tr('Ayudar a {name}',{name:p.name})};
  p=best(s.people,2.6,p=>p.role==='mani'&&p.doubt>0);if(p)return {k:'calm',p,label:tr('Escuchar a {name}',{name:p.name})};
  p=best(s.npcs,2.8,p=>p.id==='ferrer'&&!s.open&&s.time-p.asked>5);if(p)return {k:'captain',p,label:tr('Hablar con la capitana')};
  p=best(s.npcs,2.4,p=>p.id==='dario'&&!p.given&&!holds(a,'panfleto'));if(p)return {k:'dario',p,label:tr('Pedir panfletos a Darío')};
  p=best(s.cars,3.2,c=>c.who&&!c.honk&&c.v<.3&&s.time-(c.talkAt??-9)>6);if(p)return {k:'driver',p,label:tr('Hablar con quien conduce')};
  const c=!solo&&recogible(s,a);p=best(s.people,2.4,p=>p.role==='calle'&&!p.no&&s.time-p.talkAt>6);if(c&&(!p||gap(a,c.p)<gap(a,p)))return c;if(p)return {k:'calle',p,label:tr('Hablar con {name}',{name:p.name})};
  const gente=pandilla(a);p=best(s.people,1.9,p=>p.role==='mani'&&able(p)&&gente.includes(p.id)&&s.time-p.talkAt>14)||best(s.people,1.7,p=>p.role==='mani'&&able(p)&&!p.no&&s.time-p.talkAt>14);
  return p?{k:'mani',p,label:tr('Hablar con {name}',{name:p.name})}:null;
}
export function interact(s,solo=''){
  const n=near(s,solo),a=lead(s);if(!n||s.ev||s.ended||s.talk||a.act)return false;
  if(n.k==='pick')return recoger(s,a);
  if(n.k==='rescue'){if(rescue(s,n.p,a,false))deed(s,'rescate');return true;}
  if(n.p.id===s.charla?.id&&(n.k!=='calm'||s.charla.k==='calm'))return true;
  if(n.k==='captain'){abrir(s,{k:'captain',id:'ferrer'});return true;}
  if(a.pose==='dance')a.pose='';
  s.talk={k:n.k,id:n.p.id,t:0,dur:n.k==='help'?1.8:n.k==='calm'?.4:.8};if(n.p.x!==a.x)a.dir=n.p.x>a.x?1:-1;return true;
}
const talker=(s,t)=>t.k==='driver'||t.car?s.cars.find(c=>c.id===t.id):s.npcs.find(n=>n.id===t.id)||get(s,t.id);
function finishTalk(s){
  const {k,id}=s.talk,a=lead(s),p=talker(s,s.talk);s.talk=null;if(!p)return;const nueva=s.time-(p.talkAt??-99)>14;p.talkAt=s.time;s.stats.talks++;
  if(k==='dario'){p.given=true;dar(a,'panfleto');log(s,tr('Darío te pasa un taco de panfletos.'),'join');return;}
  if(k==='help'){p.helped=true;p.hurt=false;p.energy=Math.max(35,p.energy*.6);p.ord='fila';p.fear=20;s.stats.helped.push(p.id);bump(s,'ambient',3);deed(s,'cuidar');say(s,p,tr('Gracias por parar. Puedo andar.'));log(s,tr('{name} atiende a {name2}.',{name:a.name,name2:p.name}),'join');return;}
  if((k==='calle'||k==='mani')&&esquiva(s,a,p))return;
  if(k==='calle'||k==='driver'){abrir(s,{k:'argue',id,car:k==='driver'?p.who:null});return;}
  if(k==='calm'){
    const all=Object.keys(FEARS).filter(f=>f!==p.doubtWhy),o=[p.doubtWhy,pick(s,all)];let z=pick(s,all);while(o.includes(z))z=pick(s,all);o.push(z);
    for(let i=2;i>0;i--){const j=Math.floor(rnd(s)*(i+1));[o[i],o[j]]=[o[j],o[i]];}abrir(s,{k:'calm',id,opts:o});return;
  }
  if(s.infil&&!s.infil.found&&p.b===LEVELS[s.level].infiltrado){abrir(s,{k:'charla',id});return;}
  causa(s,p,nueva);
}
function causa(s,p,nueva=true){
  if(nueva){p.activism=clamp(p.activism+(p.kid?2:9),0,100);p.fear=Math.max(0,p.fear-14);}deed(s,'hablar');
  p.known=Math.max(1,p.known);const c=conversacionDe(p);
  if(!c){say(s,p,who(p.id).hint);return;}
  dialogar(s,p,c);
}
function contestar(s,e,i,p){
  const r=responder(e,i);if(!r)return;if(!p||!r.sigue){cortar(s);return;}
  const {cuenta,calma,valor,activa,apoyo}=r.efecto;p.dicho=[...e.dicho];
  p.known=Math.max(p.known,cuenta);p.fear=Math.max(0,p.fear-calma);p.valor=clamp(p.valor+valor,0,100);p.activism=clamp(p.activism+activa,0,100);
  if(apoyo&&p.role==='calle'){p.support=clamp(p.support+apoyo,0,100);if(p.support>=80)join(s,p);}
}

export function conversar(s,id){
  const a=lead(s),n=s.npcs.find(n=>n.id===id),c=s.cars.find(c=>c.id===id||c.who===id),p=get(s,id)||n||c;
  if(!a||!p||p===a||s.ev||s.ended||a.act||a.held||a.hurt)return false;
  if(s.charla?.id===p.id&&(!p.doubt||s.charla.k==='calm'))return true;
  if(p.held||p.hurt||id==='ferrer')return interact(s,id);
  const k=n?id==='dario'&&!n.given?'dario':'':c?'driver':p.doubt>0?'calm':['calle','mani'].includes(p.role)?p.role:'';if(!k)return false;
  if((k==='calle'||k==='driver')&&s.time-(p.talkAt??-9)<=6){if(k==='calle')say(s,p,tr('Déjame pensarlo un momento.'));return false;}
  cortar(s);if(a.pose==='dance')a.pose='';if(p.x!==a.x)a.dir=p.x>a.x?1:-1;
  s.talk={k,id:p.id,t:0,dur:0};finishTalk(s);return !!s.charla;
}
const abrir=(s,c)=>{cortar(s);s.charla={...c,lleva:s.ctrl};};
function dialogar(s,p,c){abrir(s,{k:'dialogo',...empezar(c.id,p.id,{con:s.ctrl,dicho:p.dicho||[]})});p.dicho=[...s.charla.dicho];}
function cortar(s){
  const c=s.charla;if(!c)return false;const p=get(s,c.id);if(p)p.talkAt=s.time;
  if(c.k==='captain')s.npcs.find(n=>n.id==='ferrer').asked=s.time;s.charla=null;return true;
}
export function dejar(s){
  if(!s.ev)return cortar(s);if(s.ev.k!=='brief')return false;s.ev=null;return true;
}
const anda=p=>p.role==='mani'||p.role==='calle';
function charlaStep(s,quieto,dt){
  const c=s.charla;if(!c)return;const a=lead(s),p=talker(s,c);
  if(!a||!p||c.lleva!==s.ctrl||a.hurt||a.held||p.hurt||p.held||p.role&&!anda(p)||c.k==='captain'&&s.open){cortar(s);return;}
  if(c.k==='argue'&&p.role==='mani'){const q=conversacionDe(p);if(q)dialogar(s,p,q);else cortar(s);return;}
  if(gap(a,p)>CORTE){cortar(s);log(s,tr('Te alejas y la conversación con {x} se queda a medias.',{x:p.name||who(c.car)?.name}),'');return;}
  if(!quieto||!anda(p)||p.act||p.ord==='sigue'||s.porta?.includes(p.id))return;
  const lado=p.x<a.x?-1:1,x=a.x+lado*1.15,y=p.role==='calle'?p.hy:clamp(p.y,a.y-.9,a.y+.9),d=Math.hypot(x-p.x,y-p.y);
  if(d>.3)walkTo(p,x,y,Math.min(4.6,.5+d*1.4),dt);else p.dir=a.v>.3?a.dir:-lado;
}
export function answer(s,i){
  const e=s.ev||s.charla,a=lead(s);if(!e)return;const p=e.id?get(s,e.id):null;
  if(e.k==='lema'){const l=LEMAS[i];if(!l)return;s.lema=l.id;s.ev=null;if(l.id==='barrio')bump(s,'local',8);if(l.id==='gente')bump(s,'ambient',8);log(s,tr('La cabecera despliega la pancarta: «{text}».',{text:l.text}),'goal');}
  else if(e.k==='argue'){
    const m=Object.keys(MOTIVES)[i];if(!m)return;s.charla=null;const c=who(e.car||e.id),ok=m===c.motive;
    if(e.car){const q=s.cars.find(q=>q.id===e.id);if(!q)return;if(ok){q.honk=8;s.stats.honks++;deed(s,'pitada');bump(s,'local',2.5);bump(s,'media',1.5);log(s,tr('{name} baja la ventanilla y pita con vosotros.',{name:c.name}),'join');for(const o of s.cars)if(o!==q&&!o.honk&&Math.abs(o.x-q.x)<4.5&&rnd(s)<.3){o.honk=6;s.stats.honks++;deed(s,'pitada');}}else log(s,tr('{name} sube la ventanilla. Prueba otra vez en un momento.',{name:c.name}),'');return;}
    p.support=clamp(p.support+(ok?70:22)+(LEMAS.find(l=>l.id===s.lema).motive===c.motive?12:0)+s.local*.15,0,100);p.talkAt=s.time;bump(s,'local',ok?1.5:.5);
    if(p.support>=80){say(s,p,pick(s,REPLIES.join));join(s,p);}else {const c=deLaAcera(p);if(c)dialogar(s,p,c);else {say(s,p,pick(s,REPLIES.no));log(s,tr('{name} se lo está pensando.',{name:p.name}),'');}}
  } else if(e.k==='calm'){
    const f=e.opts[i];if(!f)return;s.charla=null;p.talkAt=s.time;
    if(f===p.doubtWhy){if(!p.faced&&f===who(p.id).fear){p.faced=true;s.stats.faced.push(p.id);log(s,tr('{name} mira su miedo de frente: {name2}.',{name:p.name,name2:FEARS[f].name.toLowerCase()}),'join');}if(f==='tired')p.energy=clamp(p.energy+45,0,100);p.fear=0;p.valor=clamp(p.valor+6,0,100);p.doubt=0;p.known=Math.max(1,p.known);say(s,p,pick(s,REPLIES.thanks));bump(s,'ambient',3);deed(s,'calmar');}
    else {p.doubt=Math.max(6,p.doubt-4);say(s,p,pick(s,REPLIES.wrong));}
  } else if(e.k==='dialogo')contestar(s,e,i,p);
  else if(e.k==='brief')s.ev=null;
  else if(e.k==='charla'){if(charlar(s,e,i,p))causa(s,p);}
  else if(e.k==='pista')abrir(s,{k:'charla',id:e.id});
  else if(e.k==='cruce'){
    const g=RUTAS[s.level][e.i],o=g.opts[i];if(!o)return;s.ev=null;s.route[e.i]=o.id;localesDelCruce(s,g,o);
    if(!o.ok){bump(s,'tension',9);bump(s,'media',5);log(s,tr('La mani se sale de lo acordado: {name}.',{name:o.name}),'goal');}else {bump(s,'tension',-4);log(s,tr('Seguís la ruta acordada: {name}.',{name:o.name}),'goal');}
    if(o.id==='avenida'){s.traffic=1;s.gate=g.x+3;}
    for(const b of s.blocks)if(b.st==='para'&&b.kind!=='cabeza')b.st='anda';
  } else if(e.k==='captain'){
    const c=s.npcs.find(n=>n.id==='ferrer');s.charla=null;c.asked=s.time;
    if(i===0){if(s.tension<34){openLine(s,'palabra');say(s,c,tr('Diez minutos. Y nadie corre.'));}else {say(s,c,tr('Con ese ambiente, no. Vuelve cuando baje.'));bump(s,'tension',-3);}}
    else if(i===1){const h=s.people.find(p=>holds(p,'flor')&&able(p));if(h&&s.tension<62){h.items=h.items.filter(x=>x!=='flor');deed(s,'flor');openLine(s,'flor');say(s,c,'... Pasad. Por la acera.');log(s,tr('{name} le da la flor.',{name:h.name}),'join');}else say(s,c,h?tr('Guárdate eso.'):tr('¿Qué quieres?'));}
    else if(i===2){bump(s,'tension',20);bump(s,'media',5);say(s,c,tr('¡Firmes!'));}
  } else if(e.k==='after'){s.ev=null;s.flags.after=i?'testimonio':'acompanar';if(!i){if(p&&p.hurt){p.hurt=false;p.helped=true;s.stats.helped.push(p.id);}bump(s,'ambient',14);}else bump(s,'media',16);end(s,'final');}
}
export const hasPhone=s=>s.people.some(p=>p.role==='mani'&&holds(p,'movil')&&able(p));
export function call(s,id){
  const c=LEVELS[s.level].calls.find(c=>c.id===id);if(!c||s.phone>0||s.called.includes(id)||c.seg>s.seg||!hasPhone(s))return false;
  s.called.push(id);s.phone=14;if(c.block)enlist(s,c.block);
  if(id==='radio'){s.radio=true;log(s,tr('Radio San Telmo conecta con la calle.'),'join');}if(id==='asesoria'){s.legal=true;log(s,tr('La asesoría legal está avisada.'),'join');}return true;
}
export function jump(s){const a=lead(s);if(a&&!a.jump&&able(a)&&!s.ev)a.jump=.001;}

function blocksStep(s,dt){
  const col=column(s),safe=s.tension<60&&!s.charge;let prev=null;
  if(s.paceT>0){s.paceT-=dt;if(s.paceT<=0&&s.pace===2)s.pace=1;}
  col.forEach((b,i)=>{
    b.run=Math.max(0,b.run-dt);b.noise=Math.max(0,b.noise-dt);
    if(b.act){b.act.t+=dt;if(b.act.t>=b.act.dur){b.act=null;b.st='anda';}}
    let want=0;const tired=.75+b.en*.003;
    if(b.kind==='cabeza'){
      let lim=headMax(s);const g=RUTAS[s.level],n=g.findIndex((q,k)=>!s.route[k]);if(n>0)lim=Math.min(lim,g[n].x-1);if(s.traffic>0)lim=Math.min(lim,s.gate);if(s.charge?.lado==='delante'&&s.charge.alas[0].x>b.x-8)lim=Math.min(lim,b.x);
      if(b.st==='sienta'&&s.pace===0)want=0;else if(s.arranque>0)s.arranque-=dt;else if(s.pace)want=Math.min(s.pace===2?2.7:1.15,Math.max(0,lim-b.x)*1.5)*tired;
      if(LEVELS[s.level].auto){if(col.some((q,k)=>k&&col[k-1].x-col[k-1].len-q.x>7&&!q.hueco))want=0;if(col.some(q=>q.hueco)&&s.time%2<1.2)want=0;}
      if(want>.02&&b.st!=='anda')b.st='anda';
    } else if(b.st==='anda'){const d=prev.x-prev.len-.8-b.x;want=d>.02?Math.min(d*1.4,b.run>0?3.4:1.72)*tired:0;}
    b.v+=clamp(want-b.v,-dt*3,dt*1.6);if(b.v<.005)b.v=0;b.x+=b.v*dt;
    const next=col[i+1],room=next?b.x-next.x-.8:99;b.len+=clamp(Math.min(b.full,Math.max(b.full*.45,room))-b.len,-dt*1.2,dt*1.6);
    b.en=clamp(b.en+dt*((b.v>2?-1.1:b.v>.3?-.1:.35)+(b.st==='sienta'?.8:0)+(s.shows.some(q=>Math.abs(q.x-mid(b))<14)?.9:0)+(col.some(q=>q.kind==='batucada'&&Math.abs(mid(q)-mid(b))<16)?.16:0)),5,100);
    if(b.kind==='familias'){const w=!safe;if(w&&!b.aside)log(s,tr('Las familias se apartan a la acera hasta que baje la tensión.'),'goal');b.aside=w;}
    prev=b;
  });
}
function calentar(s,b){
  const a=lead(s),g=a?pandilla(a).map(i=>get(s,i)).filter(Boolean):[],k=5/(LEVELS[s.level].canto||40);
  for(const p of s.people)if(p.b===b.id&&p.role==='mani'){const d=Math.min(99,...g.map(q=>gap(p,q)));p.brio=Math.min(60,(p.brio||0)+k*(d<7?1:d<14?.5:.2));}
}
function chantStep(s,dt){
  const col=column(s),n=total(s);
  for(const b of col){b.ct-=dt;if(b.ct<=0){if(b.chant){b.chant='';b.ct=4+rnd(s)*7;}else if(!LEVELS[s.level].foco||autonomo(s,b.id)){const l=chantsOf(s,b);b.chant=l[Math.floor(rnd(s)*l.length)];b.ct=13+rnd(s)*12;}}}
  if(s.tick%30===0)col.forEach((b,i)=>{
    if(!b.chant||b.chant===ABUCHEO)return;const drum=col.slice(Math.max(0,i-2),i+3).some(q=>q.kind==='batucada'),loud=b.heard?4.5:1;
    for(const q of [col[i-1],col[i+1]])if(q&&q.chant!==ABUCHEO&&q.chant!==b.chant&&b.x-q.x<40&&!(q.heard&&!b.heard)&&rnd(s)<(COMMON.includes(b.chant)?.03:.02)*loud*(drum?2.4:1)*(.6+s.ambient*.008)){q.chant=b.chant;q.ct=Math.max(20,b.ct+3);q.heard=b.heard;}
    if(b.heard&&b.ct<4)b.heard=0;
  });
  if(s.tick%15===0)for(const b of col){if(b.chant&&b.heard)calentar(s,b);b.coro=b.chant?coro(s,b):0;}
  const m={};for(const b of col)if(b.chant&&b.chant!==ABUCHEO)m[b.chant]=(m[b.chant]||0)+b.n;
  let ch='',v=0;for(const k in m)if(m[k]>v){v=m[k];ch=k;}s.uni={ch,share:v/n,best:Math.max(s.uni.best,v/n)};
  if(col.length>1&&s.uni.share>=.75&&!s.deeds.unisono){deed(s,'unisono');bump(s,'local',8);bump(s,'media',8);}
}
const fearNow=(s,p,x,b)=>{
  switch(who(p.id).fear){
    case 'police':return x.cop(p.x,p.y,5)?1:0;case 'papers':return x.cop(p.x,p.y,4)?1:0;case 'crowd':return b&&b.len<b.full*.72?1:s.charge?1:0;
    case 'fire':return s.objects.some(o=>o.fire>0&&Math.abs(o.x-p.x)<14)||s.locales.some(l=>l.fuego>0&&Math.abs(l.x-p.x)<16)?2:0;case 'shout':return s.tension>48?1.1:0;
    case 'alone':return p.ord==='sola'&&!pandilla(p).some(i=>i!==p.id&&get(s,i)&&gap(get(s,i),p)<7)?1:0;
    case 'camera':{const v=s.live&&get(s,s.live);return v&&Math.abs(v.x-p.x)<7||s.photoT>0&&Math.abs(p.x-(lead(s)?.x??0))<6?1:0;}
    case 'noise':return b&&(b.noise>0||b.kind==='sindicato'&&p.sx<4)?1:0;case 'time':return s.time>200?.5:0;case 'charge':return s.charge?1.6:s.tension>64?.8:0;case 'tired':return p.energy<40?1:0;
  }return 0;
};
export const minValor=p=>clamp(p.valor*.6+p.energy*.25+(p.faced?22:0),20,100);
function fearStep(s,p,x,b,dt){
  if(p.fuera)return;
  if(p.doubt>0){if(hablando(s,p.id))return;p.doubt-=dt;if(p.doubt<=0)leave(s,p);return;}
  const f=fearNow(s,p,x,b)*(s.easy?.55:1)*(s.lema==='gente'?.8:1);p.fear=clamp(p.fear+dt*(f?f*2.7*(1-s.ambient*.004)*(p.faced?.4:1):-1.6),0,100);
  if(!LEVELS[s.level].calma&&p.fear>minValor(p)&&p.id!==s.ctrl&&!p.act&&!hablando(s,p.id)&&s.time-s.doubtAt>24&&s.time>25&&!s.final&&Math.abs(p.x-s.eye)<12)doubt(s,p);
}
export function doubt(s,p,t=45){p.doubt=t;p.doubtWhy=p.energy<12?'tired':who(p.id).fear;p.pose='';p.raised=false;p.ord='fila';s.doubtAt=s.time;say(s,p,who(p.id).fearText,7);log(s,tr('{name} duda. Acércate y escucha.',{name:p.name}),'bad');}
function peopleStep(s,input,dt){
  const a=lead(s),map=new Map(s.blocks.map(b=>[b.id,b])),byIdMap=new Map(s.people.map(p=>[p.id,p]));
  const cells=new Map();for(const c of s.cops){const k=Math.floor(c.x/3);cells.has(k)?cells.get(k).push(c):cells.set(k,[c]);}
  const x={cop:(px,py,r)=>{for(let k=Math.floor((px-r)/3);k<=Math.floor((px+r)/3);k++)for(const c of cells.get(k)||[])if(!c.calm&&Math.hypot(c.x-px,c.y-py)<r)return true;return false;}};
  const max=edge(s),lure=s.people.filter(p=>p.pose==='dance'&&p.stay),sitios=portaStep(s),rueda=ruedaStep(s,sitios),quieta=Math.hypot(input.x,input.y)<=.1,parado=!!s.charla&&!get(s,s.charla.id),trastos=estorbos(s),cab=!s.desalojo&&map.get('cabeza')?.on?map.get('cabeza'):null;let gone=false;
  const ir=(p,x,y,v)=>{const [tx,ty]=rodeo(p,x,y,cab);return walkTo(p,tx,ty,v,dt)&&tx===x;};
  for(let i=0;i<s.people.length;i++){
    const p=s.people[i],b=map.get(p.b);
    if(p.jump){p.jump+=dt;if(p.jump>.62)p.jump=0;}if(p.micro>0)p.micro=Math.max(0,p.micro-dt);
    if(p.role==='gone'&&p.sale){if(walkTo(p,p.sale[0],p.sale[1],3.6,dt)){p.tx=p.x+1;gone=true;}pace(p,dt);continue;}
    if(p.role==='gone'){p.x-=1.9*dt;p.y+=clamp(ACERA-p.y,-dt,dt);p.dir=-1;pace(p,dt);if(p.x<p.tx)gone=true;continue;}
    if(p.role==='arrested'){gone=true;continue;}
    if(p.role==='calle'){street(s,p,a,b,dt);pace(p,dt);continue;}
    if(p.hurt||p.held){pace(p,dt);continue;}
    if(p.huye>0&&p!==a){p.huye=Math.max(0,p.huye-dt);const d=p.huyeA||-1;p.x=Math.min(max,p.x+d*4.2*dt);p.y=clamp(p.y+(p.h%2?.5:-.5)*dt,Math.min(Y0,p.y),Y1);p.dir=d;contener(p,cab);pace(p,dt);continue;}
    if((i+s.tick)%6===0)fearStep(s,p,x,b,dt*6);
    if(p.role!=='mani')continue;
    if(p.act){actStep(s,p,dt);if(p===a||p.act){if(p===a&&p.ord==='fila'&&b&&b.v>.1)p.x+=b.v*dt*.6;contener(p,cab);pace(p,dt);continue;}}
    const tired=.75+p.energy*.0026;let e=0;
    if(p===a&&(Math.hypot(input.x,input.y)>.1)){
      const n=Math.hypot(input.x,input.y),run=input.run&&p.energy>6,sp=(run?5.2:3.1)*tired*(p.kid?.85:1)*(p.empuja?lastre(s,p):1);p.ord='sola';p.quieto=0;p.tx=null;if(p.pose==='dance')p.pose='';p.stay=false;
      p.x+=input.x/n*sp*dt;p.y+=input.y/n*sp*.62*dt;if(Math.abs(input.x)>.1)p.dir=input.x>0?1:-1;s.talk=null;if(run)e-=2;
    } else if(p.ord==='sola'){
      if(p.tx!==null){if(ir(p,p.tx,p.ty,(p.run?5:3.1)*tired*(p.empuja?lastre(s,p):1))||p.x>=max&&p.tx>max)p.tx=null;}
      else if(p!==a&&!p.stay)p.ord='fila';
      else if(p===a)acompana(s,p,b,dt);
    } else if(p.ord==='sigue'){
      const q=byIdMap.get(s.ctrl),k=pandilla(p).indexOf(p.id);if(q){const tx=q.x-(.75+Math.floor(k/2)*.7)*q.dir,ty=clamp(q.y+(k%2?.65:-.6),PIE,Y1),d=Math.hypot(tx-p.x,ty-p.y);if(d>.4)ir(p,tx,ty,Math.min(5.3,1.2+d*1.5));else p.dir=q.dir;}
    } else if(b&&!p.stay&&(!(quieta?hablando(s,p.id):s.talk?.id===p.id)&&!(p===a&&parado)||sitios?.includes(p.id))){
      let tx=b.x-p.sx*(b.len/b.full),ty=p.sy;
      if(b.aside){ty=PIE+p.sy*.2;tx+=(p.sy-3)*.35;}
      const sh=b.act&&s.shows.find(q=>q.b===b.id&&q.k!=='gigantes');
      if(sh){const dx=tx-sh.x,dy=(ty-sh.y)*1.25,d=Math.hypot(dx,dy)||.1;if(performs(p,sh)){const w=s.time*.5+p.h;tx=sh.x+Math.cos(w)*sh.r*.45;ty=sh.y+Math.sin(w)*sh.r*.35;}else if(d<sh.r){tx=sh.x+dx/d*(sh.r+p.h%5*.09);ty=clamp(sh.y+dy/d*sh.r/1.25,Y0,Y1);if(Math.abs(ty-sh.y)*1.25<sh.r*.6)tx=sh.x+Math.sign(dx||1)*sh.r;}}
      const enRueda=rueda?.get(p.id);if(enRueda)[tx,ty]=enRueda;
      const lado=sitios?sitios.indexOf(p.id):-1;if(lado>=0)[tx,ty]=puesto(b,lado);
      const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);
      if(lado>=0&&d<.3){p.x=tx;p.y=ty;p.dir=1;}else if(d>.12)ir(p,tx,ty,Math.min(5.4,b.v+.25+d*1.2));else if(b.v<.05&&d<.12)p.dir=sh?(sh.x>p.x?1:-1):enRueda&&p.id!==LEVELS[s.level].centro?(rueda.get(LEVELS[s.level].centro)[0]>p.x?1:-1):1;
      if(Math.abs(dx)<1.2&&b.v>.05)p.dir=1;
    }
    if(trastos.length&&!p.empuja&&!sitios?.includes(p.id))esquivar(p,trastos,dt);p.x=Math.min(p.x,max);p.y=clamp(p.y,p===a||b?.aside||p.y<Y0?PIE:Y0,Y1);contener(p,cab);pace(p,dt);
    if(p.pose==='dance'&&p!==a&&!p.stay&&p.v>1.9)p.pose='';
    if(p!==a&&!p.doubt&&(i+s.tick)%40===0){const son=haySon(s,p),pull=son&&[...s.people.filter(q=>q.pose==='music'),...lure].some(q=>q!==p&&gap(q,p)<4.5);if(p.pose===''&&pull&&!sitios?.includes(p.id)&&rnd(s)<.4){p.pose='dance';if(deMision(s,p)&&!s.deeds.bailar)deed(s,'bailar');}else if(p.pose==='dance'&&(!son||!pull&&!p.stay)&&rnd(s)<.3){p.pose='';p.stay=false;}}
    if(p===a&&p.pose==='dance'&&s.tick%30===0&&!haySon(s,p)){p.pose='';p.stay=false;log(s,tr('Se ha parado la música.'),'');}
    e+=p.v>2.4?-.7:p.v>.3?-.07:.3;if(p.pose==='dance')e+=2.6;if(b?.st==='sienta')e+=1;if(b?.kind==='batucada')e+=.1;p.energy=clamp(p.energy+e*dt,0,100);
  }
  if(gone)s.people=s.people.filter(p=>p.role!=='arrested'&&!(p.role==='gone'&&p.x<p.tx));
}
function ruedaStep(s,sitios){
  const c=LEVELS[s.level].centro,m=c&&get(s,c);if(!m||!able(m)||!enMeta(s)){s.rueda=null;return null;}
  const b=block(s,m.b),x=b.x-4.3,y=3.1,l=s.people.filter(p=>p.role==='mani'&&p.b===m.b&&p!==m&&able(p)&&!sitios?.includes(p.id));
  if(!s.rueda||s.rueda.length!==l.length||l.some(p=>!s.rueda.includes(p.id)))s.rueda=l.map(p=>({id:p.id,a:(Math.atan2((p.y-y)*1.5,p.x-x)+6.2832)%6.2832})).sort((p,q)=>p.a-q.a).map(p=>p.id);
  const n=s.rueda.length,en=new Map([[c,[x,y]]]);s.rueda.forEach((id,i)=>{const k=(i+.5)/n*4.45,w=k<.6?.75+k:1.2+k;en.set(id,[x+Math.cos(w)*3.3,y+Math.sin(w)*2.1]);});return en;
}
export const ESPERA=1.6;
function acompana(s,p,b,dt){
  p.quieto=(p.quieto||0)+dt;if(p.quieto<ESPERA||p.stay||s.talk||s.charla&&!get(s,s.charla.id)||p.pose==='music')return;
  const q=p.x<=b.x+4&&p.x>=b.x-b.len-4?b:s.blocks.find(q=>q.on&&p.x<=q.x&&p.x>=q.x-q.len)||b;if(q.v<.05)return;
  const atras=q.x-q.len-p.x,delante=p.x-q.x;if(delante>4)return;
  p.x+=(q.v+clamp(atras,0,1.5))*dt;p.dir=1;
}
export const performs=(p,q)=>p.id===q.by||has(p,q.k==='roda'?'capoeira':q.k==='teatro'?'teatro':'gigante');
const LEJOS=6;
function oir(s,p){
  const L=LEVELS[s.level];if(!L.oyentes||s.unidas>=L.oyentes||s.time<s.unidaT||(s.tick+p.h)%15)return;
  const q=s.blocks.find(q=>q.on&&(q.chant||q.noise>0)&&p.x<q.x+LEJOS&&p.x>q.x-q.len-LEJOS);if(!q)return;
  p.support=clamp(p.support+(q.chant?2+(q.coro||0)*.7:3),0,100);if(p.support<100)return;
  s.unidas++;s.unidaT=s.time+8;say(s,p,pick(s,REPLIES.join));join(s,p,' '+tr('Os ha oído.'));
}
function street(s,p,a,b,dt){
  if(hablando(s,p.id)){if(p.v<.3)p.dir=a.x>p.x?1:-1;return;}
  if((s.tick+p.h)%15===0){const q=s.blocks.find(q=>q.on&&p.x<q.x&&p.x>q.x-q.len);if(q&&s.stage>0){p.support=clamp(p.support+.5*((q.chant?.35:0)+(q.noise>0?.5:0)+s.local*.006+(s.shows.some(w=>Math.abs(w.x-p.x)<9)?2.2:0)),0,100);if(p.support>=100)join(s,p,' '+tr('Nadie se lo ha pedido.'));}}
  oir(s,p);if(p.role!=='calle')return;
  if(p.vaga&&!s.blocks.some(q=>q.on&&p.x<q.x+9&&p.x>q.x-q.len-9)){const [d,h]=LEVELS[s.level].peds;p.hx+=p.vaga*.9*dt;if(p.hx<d-14||p.hx>h+6)p.vaga*=-1;}
  if(Math.abs(p.x-p.hx)>(p.vaga?.05:.3))walkTo(p,p.hx,p.hy,1.1,dt);else if(p.v===0&&p.h%3)p.dir=a&&a.x>p.x?1:-1;
}
export function poseOf(s,p,b=block(s,p.b)){
  if(p.hurt)return 'ko';if(p.held)return p.held.sentada?'sit':'held';if(p.act)return poseAct(p.act.k);if(hablando(s,p.id)||(s.talk||s.charla)&&p.id===s.ctrl)return 'talk';if(p.doubt>0)return 'doubt';if(p.empuja)return 'push';
  if(p.micro>0)return 'speech';if(p.id===s.live)return 'record';if(s.infil&&!s.infil.found&&s.infil.id===p.id)return '';if(p.role!=='mani')return '';if(p.pose)return p.pose;
  if(b){
    const sh=s.shows.find(q=>q.b===b.id);if(sh&&performs(p,sh))return sh.k==='roda'?(p.h%2?'capoeira':'capoeira2'):sh.k==='teatro'?(p.h%2?'speech':'poem'):'';
    if(p.ord==='fila'&&b.st==='sienta'&&p.v<.3)return 'sit';
    if(b.kind==='batucada'&&holds(p,'tambor')&&b.st!=='sienta')return 'tambor';
    if(b.noise>0&&p.h%3)return holds(p,'cacerola')?'cacerola':'palmas';
    if(b.chant&&(b.chant===ABUCHEO||canta(s,p)))return 'chant';
  }return '';
}
function carsStep(s,dt){
  const R=RUTAS[s.level],i=s.route.indexOf('avenida');if(i<0&&!s.cars.length)return;const h=block(s,'cabeza').x;
  if(s.traffic>0){if(LEVELS[s.level].auto&&h>s.gate-1.5&&(s.traffic+=dt)>41){s.traffic=0;log(s,tr('La cabecera se planta en el cruce. Los coches frenan.'),'goal');return;}s.carT=(s.carT??1)-dt;if(s.carT<0&&s.cars.length<11){s.carT=1.7;const n=s.cars.length;s.cars.push({id:'coche'+n,who:DRIVERS[n],x:R[i+1].x-2,y:n%2?3.1:4.6,v:6,n,honk:0,slot:R[i].x+13+n*5.2});}for(const c of s.cars){c.x-=6*dt;if(c.x<R[i].x-6)c.x=R[i+1].x-2;c.v=6;}return;}
  if(i>=0)for(let n=s.cars.length;n<11;n++)s.cars.push({id:'coche'+n,who:DRIVERS[n],x:(R[i].x||56)+13+n*5.2,y:APARCA,v:0,n,honk:0,slot:(R[i].x||56)+13+n*5.2});
  for(const c of s.cars){const dx=c.slot-c.x,dy=APARCA-c.y;c.x+=clamp(dx,-4*dt,4*dt);c.y+=clamp(dy,-1.6*dt,1.6*dt);c.v=Math.abs(dx)>.1||Math.abs(dy)>.05?1:0;if(c.honk>0)c.honk=Math.max(.01,c.honk-dt);}
}
function streetStep(s,dt){
  for(const q of s.shows){q.t+=dt;for(const p of s.people)if(p.role==='mani'&&Math.abs(p.x-q.x)<q.r+4)p.energy=clamp(p.energy+dt*1.2,0,100);}s.shows=s.shows.filter(q=>q.t<q.dur&&block(s,q.b).act);
  for(const o of s.objects)if(o.fire>0){o.fire-=dt;if(o.fire<=0){o.fire=0;o.dead=true;}}
  for(const k of s.stones){k.t+=dt/.75;k.x=k.x0+(k.tx-k.x0)*k.t;k.y=k.y0+(k.ty-k.y0)*k.t;if(k.t>=1&&k.local!==undefined)romperLocal(s,k.by,s.locales[k.local]);else if(k.t>=1&&!aterriza(s,k)){const leve=k.k==='trasto';bump(s,'tension',(k.who?15:6)*(leve?.6:1));bump(s,'media',3);const p=get(s,k.by);if(p){suena(s,leve?'cristal':'impacto',k.x);if(k.who)log(s,leve?tr('La botella revienta contra un escudo.'):tr('La piedra golpea un escudo.'),'bad');witness(s,p,28,k.who?'piedra':'');}}}s.stones=s.stones.filter(k=>k.t<1);
  for(const n of s.npcs){if(n.tx!==undefined)walkTo(n,n.tx,n.ty,1.6,dt);pace(n,dt);if(!n.v)n.dir=-1;}
  mobiliarioStep(s,dt);barricadasStep(s,dt);localesStep(s,dt);redesStep(s,dt,enlist);
}
export function step(s,input={x:0,y:0,run:false},dt=DT){
  if(s.ended||s.ev)return;
  s.tick++;s.time+=dt;s.stageT+=dt;for(const k of ['hornT','phone','photoT','orderT','speechT','voiceT','beatT'])s[k]=Math.max(0,s[k]-dt);
  for(const b of s.speech)b.t-=dt;s.speech=s.speech.filter(b=>b.t>0);
  let a=lead(s);if(!a||a.hurt||a.held||a.role!=='mani'){passControl(s);a=lead(s);if(!a||s.ended)return;}
  sync(s);blocksStep(s,dt);chantStep(s,dt);cancionStep(s,dt);wavesStep(s,dt);charlaStep(s,Math.hypot(input.x,input.y)<=.1,dt);peopleStep(s,input,dt);
  if(s.talk){const t=talker(s,s.talk),q=lead(s);if(!t||gap(t,q)>4.2)s.talk=null;else {s.talk.t+=dt;if(s.talk.t>=s.talk.dur)finishTalk(s);}}
  const cells=new Map();if(s.charge)for(const p of s.people){const k=Math.floor(p.x/4);cells.has(k)?cells.get(k).push(p):cells.set(k,[p]);}
  if(s.mando)mandoStep(s,dt);else copsStep(s,dt,(x,r)=>{const l=[];for(let k=Math.floor((x-r)/4);k<=Math.floor((x+r)/4);k++)if(cells.has(k))l.push(...cells.get(k));return l;});
  efectosStep(s);cutStep(s,dt);infilStep(s,dt);desalojoStep(s,dt);autonomiaStep(s,dt);companerosStep(s,dt);carsStep(s,dt);comitivaStep(s,dt);streetStep(s,dt);routeStep(s);
  const col=column(s),n=total(s),frac=f=>col.reduce((v,b)=>v+(f(b)?b.n:0),0)/n,sing=frac(b=>b.chant||b.noise>0),sit=frac(b=>b.st==='sienta'),cop=col.some(b=>b.kind==='tapados');s.stats.peak=Math.max(s.stats.peak,n);
  bump(s,'ambient',dt*(sing*.55+s.shows.length*.5-.32-(s.tension>60?.3:0)));bump(s,'local',dt*(sing*.045+(s.lema==='barrio'?.03:0)));bump(s,'media',dt*((s.radio?.09*sing:0)+(s.live?.05:0)+s.shows.length*.06));
  bump(s,'tension',dt*((s.tension>12?-.17:0)-sit*1.6+(cop?.12:0)+(deviated(s)?.07:0)+(s.guard?-.06:0)));
  const rev=disturbio(s);if(rev&&!s.flags.disturbio)log(s,tr('Hay disturbios. Junto a un banco o un comercio, tú decides qué haces.'),'bad');if(rev)s.flags.disturbio=true;else if(s.tension<35)s.flags.disturbio=false;
  const cerca=(x,atras=46,ante=20)=>{let n=0,k=0;for(const b of col)if(b.x>x-atras&&b.x-b.len<x+ante){n+=b.n;if(b.st==='sienta')k+=b.n;}return n?k/n:0;};
  if(!s.mando&&!s.open&&cerca(LEVELS[s.level].cordon)>.3&&s.tension<60&&block(s,'cabeza').x>LEVELS[s.level].cordon-8){s.sitT+=dt;if(s.sitT>8)openLine(s,'sentada');}else s.sitT=Math.max(0,s.sitT-dt);
  if(s.charge){const c=s.charge;c.t+=dt;c.sat=(c.lado==='detras'?cerca(c.x,20,46):c.lado==='lados'?cerca(c.x,33,33):cerca(c.x))>.3?c.sat+dt:0;if(c.sat>5&&!c.scripted)stopCharge(s,tr('La sentada detiene la carga.'));else if(c.t>c.dur)stopCharge(s,tr('La carga termina.'));}
  if(!s.mando&&n<Math.min(12,s.stats.peak/2))end(s,'disuelta');stages(s,dt);prensaStep(s,dt);
}
function routeStep(s){
  const h=block(s,'cabeza').x,R=RUTAS[s.level],i=segAt(s.level,h);
  if(i!==s.seg&&s.route[i]){s.seg=i;s.segDeeds={};log(s,tr('La cabeza entra en: {name}.',{name:optOf(s,i).name}),'goal');}
  const n=R.findIndex((g,k)=>!s.route[k]);if(n>0&&h>=R[n].x-1.6&&!s.ev&&!s.talk)s.ev={k:'cruce',i:n};
  for(const d of defs(s))if(d.wait&&!block(s,d.id).on&&h>=d.wait&&(!d.only||s.route.includes(d.only)))enlist(s,d.id,tr('Os esperaban en la calle.'));
  for(const d of defs(s))if(d.trae&&!block(s,d.id).on&&(s.deeds[d.trae.k]||0)>=d.trae.n)enlist(s,d.id,d.trae.text);
  const o=optOf(s,s.seg);if(o.goal&&!s.prize[o.id]&&goalNow(s)[0]>=goalNow(s)[1]){
    s.prize[o.id]=true;log(s,tr('[Conseguido] {text}.',{text:o.goal.text}),'done');bump(s,'local',5);
    if(o.prize){log(s,PRIZES[o.prize],'join');if(o.prize==='portales')enlist(s,'portales');if(o.prize==='eco')bump(s,'media',14);if(o.prize==='solaria'){bump(s,'media',12);bump(s,'local',8);}if(o.prize==='cola')s.guard=true;}
  }
}
export const goalNow=s=>{const g=optOf(s,s.seg).goal;if(!g)return [0,1];if(g.join)return [block(s,g.join).on?1:0,1];return [Math.min(g.n,g.deeds.reduce((n,k)=>n+(s.segDeeds[k]||0),0)),g.n];};
export const save=s=>JSON.stringify(s);
export function load(txt){
  try{const s=JSON.parse(txt);if(s.version!==VERSION||!LEVELS[s.level])return null;montar(defs(s));if(s.ended||!STAGES[s.level][s.stage]||!Array.isArray(s.people)||!s.people.every(p=>who(p.id)&&Number.isFinite(p.x+p.y+p.energy+p.fear))||!get(s,s.ctrl))return null;adaptar(s);adaptarMando(s);return s;}catch{return null;}
}
export const chants=s=>chantsOf(s,block(s,lead(s).b));
