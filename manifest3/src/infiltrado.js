import {who} from './gente.js';
import {OBJETOS} from './objetos.js';
import {lead,get,gap,block,rnd,pick,clamp,log,say,bump,deed,grupo} from './nucleo.js';
import {trato,esDuradero} from './trato.js';
import {registrar} from './relato.js';
import {tr} from './idioma.js';
export const PRUEBAS=3;
const AVISO=38,ENFADO=60;
const propio=p=>p.items.filter(k=>OBJETOS[k]?.kind==='reparto');
export const PISTAS=tr([
  {id:'botas',tipo:'aspecto',comun:false,texto:'Lleva las botas recién estrenadas. Iguales que las de la fila azul.'},
  {id:'ropa',tipo:'aspecto',comun:true,texto:'Toda la ropa es nueva. Aún se le marca el doblez de la tienda.'},
  {id:'etiqueta',tipo:'aspecto',comun:true,texto:'Se ha tapado la cara, pero no se ha acordado de quitar la etiqueta de la capucha.'},
  {id:'tarde',tipo:'conducta',comun:true,texto:'Mueve los labios tarde. No se sabe la consigna.'},
  {id:'oreja',tipo:'conducta',comun:false,texto:'Se toca la oreja cada vez que pasa un furgón.'},
  {id:'cuenta',tipo:'conducta',comun:false,texto:'Mira a la gente de una en una y mueve los dedos. Está contando.'},
  {id:'solo',tipo:'conducta',comun:true,vale:p=>grupo(p).length===1,texto:'Nadie le saluda. Nadie sabe con quién ha venido.'},
  {id:'dni',tipo:'inventario',comun:false,texto:'Se le ve el DNI en el bolsillo. El nombre no es el que ha dicho.',prepara:p=>{p.items=['dni','movil'];}},
  {id:'vacia',tipo:'inventario',comun:true,texto:'Lleva la mochila vacía. Nada para pintar, nada para pegar, ni agua.',vale:p=>!propio(p).length,prepara:p=>{p.items=['movil'];}},
  {id:'nombres',tipo:'conversacion',comun:true,dice:'¿Y tú cómo te llamas? ¿Y tus amigos?',texto:'Pregunta por los nombres antes de decir el suyo.'},
  {id:'despues',tipo:'conversacion',comun:false,dice:'¿Dónde quedáis después? ¿Quién guarda el material?',texto:'Quiere saber dónde se guarda el material.'},
  {id:'organiza',tipo:'conversacion',comun:true,dice:'¿Quién organiza esto? ¿Tú le conoces?',texto:'Pregunta quién organiza el bloque.'}
]);
export const TIPOS=['aspecto','conducta','inventario','conversacion'];
const NORMAL=tr(['Lleva la suela gastada y un pin de otra mani.','Canta con los ojos cerrados. Se la sabe entera.','Comparte el agua con quien tiene al lado.','Mira todo el rato si su gente sigue ahí.','Tiene pintura seca en las uñas.']);
const pista=id=>PISTAS.find(q=>q.id===id);
const esa=(s,p)=>!!s.infil&&s.infil.id===p.id;
const ALIAS=tr({f:['Mercedes','Sonia','Patricia','Beatriz'],m:['Fernando','Óscar','Alberto','Rodrigo']});
export const nombreDni=(s,p)=>esa(s,p)&&s.infil.rasgos.includes('dni')?s.infil.alias:who(p.id).name;
export const oculto=(s,id)=>!!s.infil&&!s.infil.found&&s.infil.id===id;
export function rasgos(s,p){
  if(!s.infil)return [];
  if(esa(s,p))return s.infil.rasgos;
  const n=[0,0,1,0,1,2][p.h%6],l=PISTAS.filter(q=>q.comun&&(!q.vale||q.vale(p))),out=[];
  for(let i=0;i<l.length&&out.length<n;i++){const q=l[(p.h+i*3)%l.length];if(!out.some(o=>pista(o).tipo===q.tipo))out.push(q.id);}
  return out;
}
const vistas=(s,p)=>s.infil?.vistas[p.id]||[];
export const pistasDe=(s,p)=>vistas(s,p).map(id=>{const q=pista(id);return {id,tipo:q.tipo,texto:q.texto};});
export const sospecha=(s,p)=>{const n=vistas(s,p).length;return {n,hacen:PRUEBAS,seguro:n>=PRUEBAS};};
function anotar(s,p,id){
  const l=s.infil.vistas[p.id]||(s.infil.vistas[p.id]=[]);if(l.includes(id))return false;
  l.push(id);if(esa(s,p))s.infil.seen++;return true;
}
export function infiltrar(s,b){
  const a=lead(s),l=s.people.filter(p=>p.b===b&&p!==a&&who(p.id).extra&&!who(p.id).lid&&!grupo(a).includes(p.id));if(!l.length)return;
  const lejos=l.filter(p=>gap(p,a)>2.5),q=pick(s,lejos.length?lejos:l);
  s.infil={id:q.id,found:false,seen:0,t:20,rasgos:TIPOS.map(t=>pick(s,PISTAS.filter(k=>k.tipo===t&&(k.prepara||!k.vale||k.vale(q)))).id),vistas:{},mirada:null,rumor:-99,plan:null,plant:55,quemado:false,fallos:0,alias:pick(s,ALIAS[who(q.id).fem?'f':'m'].filter(n=>n!==who(q.id).name))};
  for(const id of s.infil.rasgos)pista(id).prepara?.(q);
  q.known=0;
}
function calmarEnfados(s){
  for(const id in s.enfados||{})if(s.enfados[id]<=s.time){delete s.enfados[id];const p=get(s,id);if(p)p.no=false;}
}
function provocar(s,p,dt){
  const f=s.infil,a=lead(s),near=a&&a!==p&&gap(a,p)<3.5;
  if(f.plan!==null){
    f.plan-=dt;
    if(near){f.plan=null;f.plant=50;say(s,p,tr('Era broma. No he dicho nada.'));log(s,tr('{name} se calla en cuanto te acercas.',{name:p.name}),'');return;}
    if(f.plan>0)return;
    f.plan=null;f.plant=70;const o=s.objects.filter(o=>o.k==='contenedor'&&!o.dead&&!o.fire&&!o.bar&&Math.abs(o.x-p.x)<9).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
    if(o&&!f.quemado){f.quemado=true;o.fire=30;s.excusa=s.time;registrar(s,'mani',o.x,'fuego');bump(s,'tension',12);bump(s,'local',-6);log(s,tr('Arde un contenedor. Nadie del bloque sabe quién ha sido.'),'bad');}
    else {bump(s,'tension',6);log(s,tr('Alguien del bloque insulta a los agentes y se esconde detrás de los demás.'),'bad');}
    return;
  }
  f.plant-=dt;if(f.plant>0||near||p.v>1.5)return;
  f.plan=7;say(s,p,tr('¿A qué esperamos? Vamos a quemar algo.'),5);log(s,tr('Alguien del bloque anima a quemar cosas. Acércate y se le pasará.'),'bad');
}
export function infilStep(s,dt){
  calmarEnfados(s);
  const f=s.infil;if(!f||f.found)return;const p=get(s,f.id);
  f.t-=dt;if(f.t<=0){
    f.t=AVISO;bump(s,'tension',7);log(s,tr('Alguien está avisando a la policía desde dentro.'),'bad');
    const a=lead(s),id=f.rasgos.find(i=>pista(i).tipo==='conducta');if(p&&a&&a!==p&&gap(a,p)<5&&anotar(s,p,id))log(s,tr('Lo has visto de cerca. {name}: {texto}',{name:p.name,texto:pista(id).texto}),'goal');
  }
  if(!p||p.role!=='mani')return;
  p.fear=0;
  if(p.held&&p.held.t>3){const c=s.cops.find(c=>c.id===p.held.by);p.held=null;if(c){c.mode=c.base;c.target=null;c.cool=14;}log(s,tr('Paran a {name} y le sueltan sin pedirle nada.',{name:p.name}),'bad');return;}
  if(!p.hurt&&!p.held)provocar(s,p,dt);
}
export function esquiva(s,a,p){
  const t=trato(s,a,p);if(t.ok)return false;
  if(esDuradero(t.motivo))p.no=true;
  say(s,p,t.frase,2.8);return true;
}
function apartarse(s,p){
  const b=block(s,p.b),d=rnd(s)<.5?-1:1;p.ord='sola';p.stay=false;p.tx=clamp(p.x+d*(3+rnd(s)*2),b.x-b.len,b.x);p.ty=1+rnd(s)*4.2;
}
function rumor(s,p){
  const f=s.infil,q=get(s,f.id),a=lead(s);if(!q||s.time-f.rumor<12)return;f.rumor=s.time;
  log(s,gap(q,a)<3?tr('{name} te cuenta que alguien va preguntando cosas raras. Está muy cerca.',{name:p.name}):q.x>a.x?tr('{name} te cuenta que alguien va preguntando cosas raras. Va más adelante.',{name:p.name}):tr('{name} te cuenta que alguien va preguntando cosas raras. Va más atrás.',{name:p.name}),'');
}
function fijarse(s,p){
  const f=s.infil,ya=f.mirada?.id===p.id&&f.mirada.t===s.time;let text=tr('Si sigues mirando se va a dar cuenta. Vuelve en un momento.');
  if(!ya){
    f.mirada={id:p.id,t:s.time};const id=rasgos(s,p).find(i=>pista(i).tipo!=='conversacion'&&!vistas(s,p).includes(i));
    if(id)anotar(s,p,id);text=id?pista(id).texto:NORMAL[p.h%NORMAL.length];
  }
  s.charla={k:'pista',id:p.id,text,lleva:s.ctrl};
}
function preguntar(s,p){
  const id=rasgos(s,p).find(i=>pista(i).tipo==='conversacion');p.talkAt=s.time-9;
  if(id){anotar(s,p,id);say(s,p,pista(id).dice,5);}
  if(esa(s,p)){if(vistas(s,p).length<PRUEBAS)apartarse(s,p);return false;}
  rumor(s,p);return !id;
}
function senalar(s,p){
  const f=s.infil;
  if(esa(s,p)&&sospecha(s,p).seguro){
    f.found=true;f.plan=null;deed(s,'infiltrado');p.role='gone';p.pose='';p.act=null;p.held=null;p.tx=p.x-30;s.out[p.id]='gone';block(s,p.b).n--;
    say(s,p,tr('Os estáis equivocando...'),4);bump(s,'tension',-14);bump(s,'ambient',10);log(s,tr('{name} se quita la capucha y se marcha hacia los furgones.',{name:p.name}),'goal');return;
  }
  f.fallos++;(s.enfados||(s.enfados={}))[p.id]=s.time+ENFADO;p.no=true;if(!esa(s,p))p.fear=clamp(p.fear+20,0,100);
  bump(s,'ambient',-9);if(f.fallos>1)bump(s,'tension',4);
  say(s,p,tr('¿Yo? Llevo diez años en esto.'),4);log(s,tr('Señalas a {name} sin pruebas suficientes y el bloque no te sigue. Hacen falta {PRUEBAS} pistas de la misma persona.',{name:p.name,PRUEBAS}),'bad');
}
export function charlar(s,e,i,p){
  if(i!==0&&i!==1&&i!==2)return false;
  s.charla=null;if(!p)return false;
  if(i===0)return preguntar(s,p);
  if(i===1)fijarse(s,p);else senalar(s,p);
  return false;
}
