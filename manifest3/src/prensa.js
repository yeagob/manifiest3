import {FACHADA} from './seccion.js';
import {get,lead,block,able,holds,has,log,bump,deed,clamp} from './nucleo.js';
import {who} from './gente.js';
import {tr} from './idioma.js';
const A=(id,puntos,pie,titular,efecto,ver)=>({id,puntos,pie,titular,efecto,ver});
const Y={y:FACHADA+.4};
const media=l=>l.length?{x:l.reduce((n,q)=>n+q.x,0)/l.length,y:l.reduce((n,q)=>n+(q.y??Y.y),0)/l.length}:null;
const varios=(l,n)=>l.length>=n?media(l):null;
const local=(barrio,f)=>q=>varios(q.locales.filter(l=>(l.tipo==='comercio')===barrio&&f(l)),1);
const corro=k=>q=>varios(q.corros.filter(c=>c.k===k),1);
export const ASUNTOS=tr([
  A('carga',40,'La carga, vista desde dentro','Así fue la carga',{media:14,ambient:-4},q=>q.s.charge&&q.cops.length>3?media(q.cops):null),
  A('detencion',38,'Un momento que nadie podrá negar','Lo vio todo el barrio',{media:12,local:3},q=>varios(q.gente.filter(p=>p.held),1)),
  A('flor',37,'Un agente se queda con la flor','La flor que cruzó el cordón',{media:9,local:7},q=>varios(q.cops.filter(c=>c.calm),1)),
  A('incendio-barrio',36,'Arde una tienda del barrio','Ha ardido lo nuestro',{media:14,local:-22,ambient:-6},local(true,l=>l.fuego>0)),
  A('incendio',36,'Una gran marca, en llamas','Arde la avenida',{media:16,local:-8},local(false,l=>l.fuego>0)),
  A('ayuda',34,'Nadie se queda en el suelo','Nadie se queda en el suelo',{local:10,media:4},q=>varios(q.gente.filter(p=>p.hurt),1)),
  A('teatro',34,'El teatro toma la calle','El alcalde de cartón',{local:8,media:6},corro('teatro')),
  A('roda',34,'Una roda en mitad de la mani','El barrio se mueve',{local:8,media:6},corro('roda')),
  A('gigantes',34,'Los gigantes bailan','Gigantes en la calle',{local:9,media:5},corro('gigantes')),
  A('fuego',32,'Arde un contenedor','Arde San Telmo',{media:16,local:-12},q=>varios(q.objetos.filter(o=>o.fire>0),1)),
  A('escaparate-barrio',30,'El cristal roto de una tienda del barrio','Ese cristal era nuestro',{media:6,local:-12},local(true,l=>l.roto)),
  A('escaparate',30,'El escaparate roto de una gran marca','Cristales en la avenida',{media:9,local:1},local(false,l=>l.roto)),
  A('barricada',28,'La cola se protege','La calle, cortada',{media:8,local:-3},q=>varios(q.objetos.filter(o=>o.bar&&!o.fire),1)),
  A('cordon',26,'Frente a frente','Frente a frente',{media:9},q=>varios(q.cops.filter(c=>['linea','corte','fila'].includes(c.mode)),6)),
  A('mural',26,'Un mural nuevo en el barrio','Las paredes hablan',{local:9,media:3},q=>varios(q.muros.filter(w=>w.art>=0),1)),
  A('sentada',25,'Toda la calle, sentada','Aquí nos quedamos',{local:6,media:5},q=>varios(q.gente.filter(p=>block(q.s,p.b)?.st==='sienta'),6)),
  A('pitada',24,'La avenida pita con la mani','Hasta los coches',{local:9,media:4},q=>varios(q.coches.filter(c=>c.honk>.1),1)),
  A('baile',24,'Quien se atreve a bailar','La mani que bailó',{local:10,media:3},q=>varios(q.gente.filter(p=>p.pose==='dance'),3)),
  A('cabecera',22,'La cabecera avanza','Que pase la pancarta',{media:6,local:4},q=>{const b=block(q.s,'cabeza'),m=b&&{x:b.x-1,y:3};return m&&b.on&&q.ve(m)?m:null;}),
  A('pared',18,'El barrio escribe en sus paredes','Escrito en la pared',{local:5,media:2},q=>varios(q.marcas,1)),
  A('multitud',16,'La calle, llena','No cabía nadie más',{media:7,local:3},q=>q.n>=18?q.centro:null),
  A('calle',8,'Gente de San Telmo en la calle','San Telmo sale a la calle',{local:4,media:2},q=>q.centro)
]);
export const asunto=id=>ASUNTOS.find(a=>a.id===id)||ASUNTOS[ASUNTOS.length-1];
export const CARRETE=8;
export const ALCANCE=16;
export const CAMPO={camara:[.5,1.3],movil:[.75,1.3]};
const vuelta=n=>Math.atan2(Math.sin(n),Math.cos(n));
const rumbo=(o,q)=>Math.atan2((q.y??Y.y)-o.y,q.x-o.x);
export function encuadre(s,o){
  const ve=q=>{const d=Math.hypot(q.x-o.x,(q.y??Y.y)-o.y);return d>1.25&&d<ALCANCE&&Math.abs(vuelta(rumbo(o,q)-o.ang))<o.campo/2;},en=l=>l.filter(ve);
  const q={s,ve,gente:en(s.people.filter(p=>p.role==='mani'&&p.id!==o.id)),cops:en(s.cops),corros:en(s.shows),objetos:en(s.objects),muros:en(s.walls),marcas:en(s.marks.filter(m=>m.k!=='tiza')),coches:en(s.cars),locales:en((s.locales||[]).map(l=>({...l,x:l.x+l.w/2}))),centro:{x:o.x+Math.cos(o.ang)*6,y:o.y+Math.sin(o.ang)*6}};q.n=q.gente.length;
  const vistos=[];for(const t of ASUNTOS){const m=t.ver(q);if(m)vistos.push({t,m});}
  const [m]=vistos,centro=1-clamp(Math.abs(vuelta(rumbo(o,m.m)-o.ang))/(o.campo/2),0,1);
  return {id:m.t.id,pie:m.t.pie,n:q.n,centro,puntos:Math.round(m.t.puntos+Math.min(22,q.n*.45)+centro*12+Math.min(9,(vistos.length-2)*3)),
    nombres:q.gente.filter(p=>!who(p.id).extra).sort((u,v)=>Math.hypot(u.x-m.m.x,u.y-m.m.y)-Math.hypot(v.x-m.m.x,v.y-m.m.y)).slice(0,3).map(p=>p.id)};
}
export const ojo=(p,ang,campo=1.1)=>({id:p.id,x:p.x,y:p.y,ang,campo});
export function mejorAngulo(s,p,campo=1.1){
  let m=0,v=-1;for(let i=0;i<16;i++){const g=vuelta(i*Math.PI/8),n=encuadre(s,ojo(p,g,campo)).puntos;if(n>v){v=n;m=g;}}return m;
}
export const conCamara=p=>holds(p,'camara');
export const puedeFoto=p=>!p.kid&&(conCamara(p)||holds(p,'movil'));
const clase=f=>f.auto?'auto':f.ia?'ia':'mia';
const TOPE={mia:CARRETE,auto:3,ia:5};
function revelar(s,p,ang,campo,o={}){
  const e=encuadre(s,ojo(p,ang,campo)),f={n:++s.shot,k:e.id,cap:e.pie,score:Math.max(1,e.puntos-(o.auto?16:conCamara(p)&&!o.selfie?0:8)),t:Math.round(s.time),tick:s.tick,ojo:p.id,ang,campo,selfie:!!o.selfie,gente:e.n,nombres:e.nombres,by:o.auto?'':p.id,auto:!!o.auto,ia:!!o.ia};
  if(!s.rollo)s.rollo=s.level+'-'+s.seed;s.photos.push(f);s.flash=f.n;
  const g=clase(f),l=s.photos.filter(q=>clase(q)===g&&q!==f);
  if(l.length>=TOPE[g]){const peor=l.concat(g==='mia'?f:[]).reduce((u,v)=>v.score<u.score?v:u);s.photos=s.photos.filter(q=>q!==peor);}
  return f;
}
export function disparar(s,p,ang=mejorAngulo(s,p),campo=1.1,selfie=false){
  const antes=s.photos.find(f=>f.tick===s.tick&&f.by===p.id&&!f.ia);if(antes)s.photos=s.photos.filter(f=>f!==antes);
  const f=revelar(s,p,ang,campo,{selfie});s.photoT=3;if(antes)return f;
  bump(s,'media',(conCamara(p)?1:.3)+f.score*(conCamara(p)?.06:.02));deed(s,'foto');log(s,tr('Foto de {name}: «{cap}».',{name:p.name,cap:f.cap}),'join');return f;
}
export function foto(s,ang,campo=1.1,selfie=0){
  const p=lead(s);if(!p||!able(p)||!puedeFoto(p)||s.ended||s.ev||p.act||!Number.isFinite(ang)||!Number.isFinite(campo))return false;
  if(s.photoT>0&&!s.photos.some(f=>f.tick===s.tick&&f.by===p.id))return false;
  const [a,b]=CAMPO[conCamara(p)?'camara':'movil'];disparar(s,p,vuelta(ang),clamp(campo,a,b),!!selfie&&holds(p,'movil'));return true;
}
export function fotoDe(s,p,selfie=false){
  if(!able(p)||!puedeFoto(p)||s.ended)return null;const f=revelar(s,p,mejorAngulo(s,p),1.1,{ia:true,selfie});bump(s,'media',.2+f.score*.01);return f;
}
const MOMENTOS=[['carga',s=>!!s.charge],['corro',s=>s.shows.length>0],['voz',s=>s.uni.share>=.75],['abierto',s=>s.open&&!!s.flags.opened],['suelo',s=>s.sitT>3],['cordon',s=>s.mando?.espera>6],['dispersa',s=>s.mando?.disuelve?.t>10],['plaza',s=>block(s,'cabeza').v>.2&&s.stage>0]];
export function prensaStep(s,dt){
  s.autoFoto=Math.max(0,(s.autoFoto||0)-dt);if(s.autoFoto>0||s.tick%15)return;
  const p=lead(s);if(!p)return;const hechos=s.momentos||(s.momentos=[]);
  const m=MOMENTOS.find(([k,f])=>!hechos.includes(k)&&f(s));if(!m)return;
  const c=s.shows.find(q=>Math.abs(q.x-p.x)<9)||p,lejos=q=>Math.abs(Math.hypot(q.x-c.x,q.y-c.y)-4),o=s.people.filter(q=>able(q)&&puedeFoto(q)&&q!==p).sort((u,v)=>lejos(u)-lejos(v))[0]||p;hechos.push(m[0]);s.autoFoto=12;revelar(s,o,mejorAngulo(s,o),1.1,{auto:true});
}
export function elegirPortada(s,n){
  const f=s.photos.find(q=>q.n===n);if(!f||!s.ended||s.portada)return false;s.portada=n;
  for(const [k,v] of Object.entries(asunto(f.k).efecto))bump(s,k,v);return true;
}
export const fotoDePortada=s=>s.photos.find(q=>q.n===s.portada)||null;
export const firma=f=>f.by?who(f.by).name:tr('Una vecina, con el móvil');
export const ACC_PRENSA=tr([
  {id:'foto',name:'Hacer una foto',hint:'El tiempo se para. Gira y elige qué se recuerda.',who:(s,p)=>puedeFoto(p),can:s=>s.photoT>0?tr('Pasando el carrete'):'',pose:'record',dur:.5,done(s,p){disparar(s,p);}},
  {id:'directo',name:'Emitir en directo',on:'Cortar el directo',hint:'Quien lo ve en casa puede acabar viniendo.',who:(s,p)=>has(p,'directo'),live:s=>!!s.live,pose:'record',dur:.6,
    done(s,p){s.live=s.live?null:p.id;if(s.live){deed(s,'directo');log(s,tr('{name} está en directo. Llévala adonde pasen cosas.',{name:p.name}),'join');}}}
]);
export const calor=s=>{const p=s.live&&get(s,s.live);if(!p)return '';const a=p.x-9,b=p.x+9,en=q=>q.x>a&&q.x<b;return s.charge?'carga':s.shows.some(en)?'corro':s.people.some(q=>q.held&&en(q))?'detencion':s.people.filter(q=>q.pose==='dance'&&en(q)).length>3?'baile':'';};
export function directoStep(s,dt){
  const p=s.live&&get(s,s.live);if(s.live&&(!p||!able(p)))s.live=null;
  if(s.live)s.viewers+=dt*(calor(s)?170:26+s.media*.5);
  const b=block(s,'seguidores');return s.viewers>1500&&!!b&&!b.on;
}
