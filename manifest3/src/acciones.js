
import {alPie} from './seccion.js';
import {who} from './gente.js';
import {LEVELS,GRAFFITI} from './levels.js';
import {rnd,clamp,gap,block,mid,holds,has,able,isActivist,log,say,bump,deed,nearTruck,crowdNear,gastar,haySon,disturbio,voice,atHead,suena,enMeta,puedeAtacar,enFachada,elegido} from './nucleo.js';
import {ACC_PRENSA} from './prensa.js';
import {ACC_OBJETOS} from './inventario.js';
import {ACC_MOBILIARIO,ARDE,arrojadizo} from './mobiliario.js';
import {witness,openLine} from './policia.js';
import {ACC_DESALOJO} from './desalojo.js';
import {canto,chantsOf} from './gritos.js';
import {lanzada,PARED} from './lanzamiento.js';
import {localEn,nombreLocal,pintarLocal,romperLocal,quemarLocal} from './locales.js';
import {tr} from './idioma.js';
const face=(s,p)=>alPie(p);
export const wallAt=(s,p)=>s.walls.find(w=>Math.abs(w.x-p.x)<w.w/2+.4);
const aLaMano=(s,p)=>s.ctrl===p.id&&!p.kid&&!['o','g'].includes(p.en?.[0])&&wallAt(s,p)?.art<0;
const delMuro=(s,p)=>face(s,p)&&aLaMano(s,p);
const usa=(s,p,k)=>{if(holds(p,k))gastar(s,p,k);};
const free=(s,p,r=1.1)=>!s.marks.some(m=>enFachada(m)&&Math.abs(m.x-p.x)<r);
const lejos=(o,p)=>Math.hypot(o.x-p.x,(o.y-p.y)*.8);
const junto=(s,p,r,f)=>s.objects.filter(o=>f(o)&&!o.dead&&!o.fire&&lejos(o,p)<r).sort((a,b)=>(b===elegido(s,p))-(a===elegido(s,p))||lejos(a,p)-lejos(b,p))[0];
export const fuel=(s,p,r=2.6)=>junto(s,p,r,o=>!!ARDE[o.k]);
const SOPORTES=['contenedor','obra'],CABEN=2;
const pegadas=(s,o)=>{const i=s.objects.indexOf(o);return s.marks.filter(m=>m.o===i).length;};
function soporte(s,p,k){
  const pared=face(s,p),r=k==='cartel'?.7:1.1,quiere=p.en?.[0]||'',o=junto(s,p,2.4,o=>SOPORTES.includes(o.k)&&pegadas(s,o)<CABEN&&(quiere!=='o'||o===elegido(s,p)));
  const mueble=o&&{o:s.objects.indexOf(o),x:o.x,y:o.y},suelo=k==='pintada'&&!s.marks.some(m=>m.k==='suelo'&&gap(m,p)<1.6)&&{k:'suelo',x:p.x+p.dir*.5,y:p.y};
  if(quiere==='o')return mueble||{no:tr('Ahí ya no cabe nada')};if(quiere==='g')return suelo||{no:tr('Busca un trozo limpio')};
  if(pared&&free(s,p,r))return {x:p.x};if(mueble&&!quiere)return mueble;
  if(pared)return {no:k==='cartel'?tr('Aquí ya hay uno'):tr('Aquí ya no cabe nada')};if(quiere)return {no:tr('Acércate a la fachada')};
  return suelo||{no:k==='cartel'?tr('Acércate a una pared, un contenedor o una valla'):tr('Busca un trozo limpio')};
}
const street=(s,p,r)=>s.people.filter(q=>q.role==='calle'&&gap(q,p)<r);
const mates=(s,p,r,f)=>s.people.filter(q=>q.id!==p.id&&able(q)&&gap(q,p)<r&&f(q));
const mark=(s,m)=>{s.marks.push(m);if(s.marks.length>160)s.marks.shift();};
function show(s,p,k,dur,r){
  const b=block(s,p.b),x=clamp(p.x,b.x-b.len+r,b.x-r);
  s.shows.push({k,b:b.id,by:p.id,x:b.len>r*2?x:mid(b),y:3.4,r,t:0,dur});b.st='corro';b.act={k,t:0,dur};
}
const quiet=(s,p)=>{const b=block(s,p.b);return b&&b.on&&b.act?tr('Ya hay un corro abierto'):Math.abs(p.x-mid(b))>b.len/2+5?tr('Vuelve con tu bloque'):'';};
export const ACCIONES=tr([
  {id:'parar',name:'Parar el tráfico',hint:'Plántate delante de los coches.',who:(s,p)=>!p.kid&&s.traffic>0&&block(s,'cabeza').x>s.gate-9,can:(s,p)=>p.x<s.gate-9?tr('Acércate al cruce'):'',pose:'alto',dur:2.2,
    done(s,p){s.traffic=0;deed(s,'trafico');bump(s,'local',4);log(s,tr('{name} se planta en el cruce. Los coches frenan.',{name:p.name}),'goal');}},
  ...ACC_PRENSA,
  ...ACC_DESALOJO,
  ...ACC_MOBILIARIO,
  {id:'micro',name:'Subir al micro',on:'Bajar del micro',hint:'Lo próximo que grites lo oirá toda la mani.',who:(s,p)=>has(p,'camion')||block(s,p.b)?.kind==='sindicato'&&nearTruck(s,p),live:(s,p)=>p.micro>0,can:(s,p)=>nearTruck(s,p)?'':tr('Vuelve al camión'),pose:'speech',dur:.4,
    done(s,p){p.micro=p.micro>0?0:18;if(p.micro){deed(s,'micro');log(s,tr('{name} coge el micro del camión. Ahora, grita.',{name:p.name}),'join');}}},
  {id:'clase',name:'Dar una clase',hint:'La gente se sienta a escuchar. Baja la tensión.',who:(s,p)=>!p.kid&&(has(p,'docente')||block(s,p.b)?.kind==='maestros'),can:quiet,pose:'poem',dur:.8,
    done(s,p){show(s,p,'clase',14,2.4);deed(s,'clase');bump(s,'tension',-7);bump(s,'local',4);say(s,p,tr('«Hoy toca fracciones: una maestra entre veintinueve.»'),4);log(s,tr('{name} da clase en mitad de la calle.',{name:p.name}),'join');}},
  {id:'teatro',name:'Abrir un teatro',hint:'Un corro en mitad de la calle. El bloque se detiene.',who:(s,p)=>has(p,'teatro'),can:quiet,pose:'poem',dur:.8,
    done(s,p){show(s,p,'teatro',16,2.5);deed(s,'teatro');say(s,p,tr('«¡Pasen y vean! ¡Hoy, el alcalde de cartón!»'),4);log(s,tr('El bloque de artistas abre corro para el teatro.'),'join');}},
  {id:'roda',name:'Abrir una roda',hint:'Capoeira en la calle. Sube la energía de quien mira.',who:(s,p)=>has(p,'capoeira'),can:quiet,pose:'dance',dur:.6,
    done(s,p){show(s,p,'roda',16,2.1);deed(s,'roda');log(s,tr('Palmas, berimbau y una roda en mitad de la calle.'),'join');}},
  {id:'gigantes',name:'Bailar el gigante',hint:'Se ve desde las ventanas de la calle de al lado.',who:(s,p)=>has(p,'gigante'),can:quiet,pose:'',dur:.4,
    done(s,p){show(s,p,'gigantes',12,1.2);deed(s,'gigantes');log(s,tr('Los gigantes giran. Se abren ventanas.'),'join');}},
  {id:'filas',name:'Cerrar filas',hint:'Avisa a los bloques de atrás para que cierren el hueco.',who:(s,p)=>has(p,'orden'),can:s=>s.orderT>0?tr('Acabas de avisar'):'',pose:'alto',dur:1,
    done(s,p){s.orderT=12;deed(s,'filas');if(s.cut)s.cut.hold-=14;for(const b of s.blocks)if(b.on&&b.kind!=='cabeza'){b.run=Math.max(b.run,5);b.hueco=false;if(b.st==='para')b.st='anda';}log(s,tr('Los petos avisan de bloque en bloque. La mani cierra filas.'),'join');}},
  {id:'barricada',name:'Levantar una barricada',hint:'Tres personas y un contenedor. Corta el paso a los furgones.',who:(s,p)=>has(p,'tapado'),can:(s,p)=>!s.objects.some(o=>o.k==='contenedor'&&!o.dead&&!o.fire&&!o.bar&&Math.hypot(o.x-p.x,(o.y-p.y)*.8)<3)?tr('Busca un contenedor'):mates(s,p,6,q=>has(q,'tapado')).length<2?tr('Hacen falta tres del bloque tapado: tráete a tu gente'):'',pose:'strike',dur:2.4,
    done(s,p){const o=s.objects.filter(o=>o.k==='contenedor'&&!o.dead&&!o.bar).sort((a,b)=>gap(a,p)-gap(b,p))[0];o.bar=1;s.objects.push({id:s.objects.length,k:'escombros',x:o.x-1.2,y:2.4,life:100,fire:0,bar:1},{id:s.objects.length+1,k:'contenedor',x:o.x-.2,y:4.2,life:100,fire:0,bar:1});s.guard=true;deed(s,'barricada');bump(s,'tension',9);log(s,tr('Una barricada cubre la cola. Los furgones no podrán seguiros.'),'goal');witness(s,p,14);}},
  {id:'escaparate',name:'Romper el escaparate',nombre:(s,p)=>tr('Romper {nombreLocal}',{nombreLocal:nombreLocal(localEn(s,p))}),hint:'Tú decides contra quién. El barrio se fija en eso.',who:(s,p)=>puedeAtacar(s,p)&&(disturbio(s)||holds(p,'piedra')||holds(p,'pancarta')||holds(p,'bandera')||holds(p,'palo'))&&!!localEn(s,p)&&!localEn(s,p).roto,pose:'throw',dur:.7,
    done(s,p){const l=localEn(s,p);if(!l||l.roto)return;if(holds(p,'piedra')){gastar(s,p,'piedra');s.stats.stones++;s.stones.push({x:p.x,y:p.y,x0:p.x,y0:p.y,tx:l.x+l.w/2,ty:PARED,t:0,by:p.id,local:l.id});}else {if(holds(p,'palo'))gastar(s,p,'palo');romperLocal(s,p.id,l);}}},
  {id:'incendio',name:'Quemar el local',nombre:(s,p)=>tr('Quemar {nombreLocal}',{nombreLocal:nombreLocal(localEn(s,p))}),hint:'Hay casas encima. No tiene vuelta atrás.',who:(s,p)=>puedeAtacar(s,p)&&holds(p,'mechero')&&!!localEn(s,p)?.roto&&!localEn(s,p).fuego&&!localEn(s,p).quemado,can:(s,p)=>holds(p,'liquido')?'':tr('Hace falta líquido inflamable'),pose:'paint',dur:1.6,
    done(s,p){const l=localEn(s,p);if(!l?.roto||l.fuego||l.quemado)return;gastar(s,p,'liquido');quemarLocal(s,p,l);}},
  {id:'fuego',name:'Quemar',hint:'Se ve desde muy lejos y el barrio no lo perdona fácil.',who:(s,p)=>puedeAtacar(s,p)&&holds(p,'mechero'),can:(s,p)=>fuel(s,p)?'':tr('Busca algo que arda'),pose:'paint',dur:1.4,
    done(s,p){const o=fuel(s,p),liq=holds(p,'liquido');if(!o)return;const A=ARDE[o.k];o.fire=liq?A.dura*2:A.dura;if(liq){gastar(s,p,'liquido');bump(s,'tension',6);}const bar=o.bar;s.stats.burned++;deed(s,'fuego');for(const q of ['tension','media','local'])bump(s,q,A[q]);log(s,bar?tr('Arde la barricada. Mientras queme, no hay quien la aparte.'):tr('Arde {name}.',{name:A.name}),'bad');witness(s,p,16,'fuego');}},
  {id:'piedra',name:'Tirar la piedra',nombre:(s,p)=>arrojadizo(p)==='trasto'?tr('Tirar una botella'):tr('Tirar la piedra'),hint:'No tiene vuelta atrás.',who:(s,p)=>!p.kid&&!!arrojadizo(p),pose:'throw',dur:.5,
    done(s,p){const w=lanzada(s,p);if(w){gastar(s,p,w.k);s.stats.stones++;s.stones.push(w);return;}const c=p.en?.[0]==='c'&&s.cops.find(c=>'c'+c.id===p.en)||s.cops.filter(c=>Math.abs(c.x-p.x)<15).sort((a,b)=>gap(a,p)-gap(b,p))[0],k=arrojadizo(p);if(!k)return;gastar(s,p,k);s.stats.stones++;s.stones.push({k,x:p.x,y:p.y,x0:p.x,y0:p.y,tx:c?c.x:p.x+9,ty:c?c.y:p.y,t:0,who:c?.id,by:p.id});}},
  {id:'mural',name:'Pintar el muro',hint:'Un mural entero. Se queda para siempre.',who:(s,p)=>holds(p,'spray')&&!!wallAt(s,p)&&wallAt(s,p).art<0||aLaMano(s,p),can:(s,p)=>face(s,p)?'':tr('Acércate a la fachada'),pose:'paint',dur:3,
    done(s,p){usa(s,p,'spray');const w=wallAt(s,p);w.art=s.stats.walls++%GRAFFITI.length;deed(s,'mural');bump(s,'local',10);bump(s,'tension',3);log(s,tr('{name} termina el mural: «{lines}».',{name:p.name,lines:GRAFFITI[w.art].lines.join(' ').toLowerCase()}),'join');witness(s,p,10);}},
  {id:'pintada',name:'Hacer una pintada',hint:'Rápida: en una pared, un contenedor o el suelo.',who:(s,p)=>holds(p,'spray')||delMuro(s,p),can:(s,p)=>soporte(s,p,'pintada').no||'',pose:'paint',dur:1.4,
    done(s,p){const w=soporte(s,p,'pintada');if(w.no)return;usa(s,p,'spray');mark(s,{k:'pintada',...w,n:Math.floor(rnd(s)*6)});deed(s,'pintada');const l=w.y===undefined&&localEn(s,p);if(l)pintarLocal(s,p,l);else {bump(s,'local',2);bump(s,'tension',2);}witness(s,p,9);}},
  {id:'cartel',name:'Pegar un cartel',hint:'En una pared, un contenedor o una valla.',who:(s,p)=>holds(p,'cartel')||delMuro(s,p),can:(s,p)=>soporte(s,p,'cartel').no||'',pose:'paint',dur:1.1,
    done(s,p){const w=soporte(s,p,'cartel');if(w.no)return;usa(s,p,'cartel');mark(s,{k:'cartel',...w,n:Math.floor(rnd(s)*4)});deed(s,'cartel');bump(s,'local',2.2);}},
  {id:'tiza',name:'Pintar con tiza',hint:'En el suelo, donde pisará toda la mani.',who:(s,p)=>holds(p,'tiza'),can:(s,p)=>s.marks.some(m=>m.k==='tiza'&&gap(m,p)<1.2)?tr('Busca un trozo limpio'):'',pose:'suelo',dur:1.8,
    done(s,p){gastar(s,p,'tiza');mark(s,{k:'tiza',x:p.x+p.dir*.5,y:p.y,n:Math.floor(rnd(s)*4)});deed(s,'tiza');bump(s,'ambient',3);bump(s,'tension',-2);}},
  {id:'panfletos',name:'Repartir panfletos',hint:'A quien mira desde la acera.',who:(s,p)=>holds(p,'panfleto'),pose:'talk',dur:.7,
    done(s,p){gastar(s,p,'panfleto');const l=street(s,p,4.4);l.forEach(q=>{q.support=clamp(q.support+34,0,100);});s.leaflets.push({x:p.x+p.dir*.7,y:p.y});if(s.leaflets.length>40)s.leaflets.shift();if(l.length){deed(s,'panfletos');bump(s,'local',2);log(s,l.length>1?tr('{n} personas leen el panfleto.',{n:l.length}):tr('Una persona lee el panfleto.'),'');}else log(s,tr('Acércate a la acera: ahí está quien mira.'),'');}},
  ...ACC_OBJETOS,
  {id:'cacerola',name:'Dar a la cacerola',hint:'Contagia a todo el bloque.',who:(s,p)=>holds(p,'cacerola'),pose:'cacerola',dur:1.6,
    done(s,p){const b=block(s,p.b);if(b)b.noise=14;deed(s,'ruido');bump(s,'local',2);bump(s,'ambient',2);}},
  {id:'tambor',name:'Cambiar el ritmo',hint:'La batucada entera te sigue.',who:(s,p)=>holds(p,'tambor'),can:s=>s.beatT>0?tr('Deja que suene un poco'):'',pose:'tambor',dur:.5,
    done(s,p){s.beat=(s.beat+1)%4;s.beatT=6;deed(s,'tambor');const b=block(s,p.b);for(const q of s.blocks)if(q.on&&Math.abs(mid(q)-mid(b))<22)q.en=clamp(q.en+12,0,100);bump(s,'ambient',4);log(s,tr('Cambia el ritmo: {x}.',{x:[tr('samba de calle'),tr('marcha lenta'),tr('redoble'),tr('a contratiempo')][s.beat]}),'');}},
  {id:'discurso',name:'Dar un discurso',hint:'Sube el activismo y baja el miedo de quien escucha.',who:(s,p)=>holds(p,'megafono'),can:s=>s.speechT>0?tr('Coge aire'):'',pose:'speech',dur:3.2,start:(s,p)=>say(s,p,who(p.id).why,3.2),
    done(s,p){s.speechT=14;let n=0;for(const q of s.people)if(q.role==='mani'&&q!==p&&gap(q,p)<12){q.activism=clamp(q.activism+5,0,100);q.fear=Math.max(0,q.fear-18);n++;}deed(s,'discurso');bump(s,'ambient',4);log(s,tr('{n} personas escuchan el discurso.',{n}),'');}},
  {id:'poema',name:'Leer un poema',hint:'La calle baja la voz.',who:(s,p)=>holds(p,'poema'),can:s=>s.speechT>0?tr('Espera al silencio'):'',pose:'poem',dur:3.4,start:(s,p)=>say(s,p,tr('«Lo que se imprime de noche amanece en la calle.»'),3.4),
    done(s){s.speechT=14;bump(s,'tension',-13);bump(s,'local',4);deed(s,'poema');log(s,tr('Un acto poético. La tensión baja.'),'join');}},
  {id:'ovni',name:'Hacer volar el OVNI',hint:'Nadie sabe muy bien por qué funciona.',who:(s,p)=>holds(p,'ovni'),pose:'ufo',dur:2.4,
    done(s){s.flags.ufo=true;bump(s,'ambient',5);bump(s,'media',2);deed(s,'ovni');log(s,tr('Un OVNI de cartón sobrevuela la mani.'),'join');}},
  {id:'musica',name:'Poner música',on:'Quitar la música',hint:'Quien tenga cerca se animará a bailar.',who:(s,p)=>holds(p,'musica'),live:(s,p)=>p.pose==='music',pose:'music',dur:.2,
    done(s,p){p.pose=p.pose==='music'?'':'music';if(p.pose)deed(s,'musica');}},
  {id:'flor',name:'Dar la flor a un agente',hint:'Alguien tiene que atreverse.',who:(s,p)=>holds(p,'flor')&&s.cops.some(c=>gap(c,p)<4),pose:'talk',dur:.9,
    done(s,p){const c=s.cops.filter(c=>gap(c,p)<5).sort((a,b)=>gap(a,p)-gap(b,p))[0];if(!c)return;c.calm=true;if(c.mode==='persigue'){c.mode=c.base;c.target=null;}gastar(s,p,'flor');bump(s,'tension',-20);bump(s,'media',5);p.valor=clamp(p.valor+10,0,100);deed(s,'flor');log(s,tr('{name} le da una flor a un agente. Se la queda.',{name:p.name}),'join');}},
  {id:'empujar',name:'Empujar el cordón',hint:'Hacen falta seis activistas a tu lado.',who:(s,p)=>!p.kid&&isActivist(p)&&!s.open&&LEVELS[s.level].cordon>0&&p.x>LEVELS[s.level].cordon-4,pose:'strike',dur:.6,
    done(s,p){bump(s,'tension',14);if(mates(s,p,7,isActivist).length>=5){openLine(s,'fuerza');bump(s,'tension',14);bump(s,'media',9);}else {log(s,tr('Hacen falta seis activistas juntos para romper el cordón.'),'bad');witness(s,p,18,'empujon');}}},
  {id:'alzar',name:'Alzar la pancarta',on:'Bajar la pancarta',hint:'Que se lea desde los balcones.',who:(s,p)=>holds(p,'pancarta')||holds(p,'bandera'),live:(s,p)=>p.raised,dur:.1,
    done(s,p){p.raised=!p.raised;if(p.raised)bump(s,'local',.6);}},
  {id:'bailar',name:'Atreverse a bailar',on:'Dejar de bailar',hint:'Recuperas energía y se contagia.',who:(s,p)=>p.pose==='dance'||haySon(s,p),live:(s,p)=>p.pose==='dance',dur:.1,
    done(s,p){p.pose=p.pose==='dance'?'':'dance';if(p.pose){deed(s,'bailar');p.valor=clamp(p.valor+1,0,100);p.stay=true;}}},
  {id:'cantar',name:'Cantar',hint:'Quien tengas cerca se une a tu consigna.',who:()=>true,can:s=>s.voiceT>0?tr('Coge aire'):s.cancion?tr('Deja que acabe este'):'',pose:'chant',dur:.5,
    start(s,p){const b=block(s,p.b),l=chantsOf(s,b),ch=!enMeta(s)&&l.includes(b.chant)?b.chant:canto(s,b)||l[0];s.voiceT=2;say(s,p,ch,2.4);s.waves.push({k:'consigna',ch,x:p.x,y:p.y,r:0,max:voice(s,p),n:0,head:atHead(s,p),done:[]});},done(s,p){p.energy=Math.max(4,p.energy-1);}}
]);
const AQUI=['sacar','arrastrar','rebuscar','parar','barricada','escaparate','incendio','fuego','mural','flor','empujar','botiquin','panfletos','micro'];
export const accion=id=>ACCIONES.find(a=>a.id===id);
export function actionsOf(s,p,max=3){
  const l=[];for(const a of ACCIONES){if(!a.who(s,p))continue;const live=a.live?.(s,p),why=live?'':a.can?.(s,p)||'';l.push({id:a.id,name:live&&a.on?a.on:a.nombre?.(s,p)||a.name,hint:why||a.hint,dis:!!why,live:!!live});}
  const canta=l.pop(),peso=a=>(a.dis?2:0)+(AQUI.includes(a.id)?0:1);return [canta,...l.sort((a,b)=>peso(a)-peso(b)).slice(0,max)];
}
export function act(s,id,p,en=''){
  const a=accion(id);if(!a||s.ev||s.ended||!able(p)||p.act||s.talk)return false;p.en=en;if(!a.who(s,p)){p.en='';return false;}
  const why=!a.live?.(s,p)&&a.can?.(s,p);if(why){p.en='';log(s,why+'.','');return false;}
  if(p.pose==='dance'&&id!=='bailar')p.pose='';
  if(!a.live?.(s,p))suena(s,id,p.x);
  a.start?.(s,p);p.act={k:id,t:0,dur:a.dur};return true;
}
export function actStep(s,p,dt){
  const a=p.act,d=accion(a.k);a.t+=dt;if(a.t<a.dur)return;p.act=null;d.done(s,p);p.en='';
}
export const poseAct=k=>accion(k)?.pose||'';

