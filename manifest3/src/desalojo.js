import {ACERA,JUNTO} from './seccion.js';
import {LEVELS} from './levels.js';
import {clamp,get,lead,block,able,mine,log,say,pick,rnd,bump,deed,gap} from './nucleo.js';
import {startCharge,chase} from './policia.js';
import {duda} from './misiones.js';
import {end} from './etapas.js';
import {tr} from './idioma.js';
export const AVISO=26;
export const CARGAS=4;
const DURA=16,RESPIRO=15,FRENTE=77,AGENTES=10,GOLPE=4.7,TREGUA={roto:24,fuego:34},ALA=12,PEGADA=5,MAX_MIEDO=5;
export const nuevoDesalojo=()=>({fase:'aviso',t:AVISO,puerta:100,oleada:0,hechas:0,banco:0,roto:false,fuego:false,llegan:false,salvadas:[]});
export const puertaX=s=>LEVELS[s.level].start-6.5;
export const banco=s=>s.locales.find(l=>l.tipo==='banco');
const conMiedo=s=>s.people.filter(p=>p.role==='mani'&&p.doubt>0);
export function fuerza(s){
  const x=puertaX(s);let n=0;
  for(const p of s.people)if(p.role==='mani'&&able(p)&&!p.fuera&&Math.abs(p.x-x)<ALA)n+=(.22+(Math.abs(p.x-x)<PEGADA&&mine(s,p)?p.id===s.ctrl?4:2.4:0))*(block(s,p.b)?.st==='sienta'?1.3:1);
  return n*(s.uni.share>.5?1.15:1);
}
function asustar(s,n){
  const x=puertaX(s),l=s.people.filter(p=>p.role==='mani'&&able(p)&&!p.kid&&!p.fuera&&!p.act&&!mine(s,p)&&!s.porta?.includes(p.id)&&Math.abs(p.x-x)<ALA+3).sort((a,b)=>b.fear-b.valor-a.fear+a.valor).slice(0,12);
  for(let i=0;i<n&&l.length&&conMiedo(s).length<MAX_MIEDO;i++)duda(s,l.splice(Math.floor(rnd(s)*l.length),1)[0],45);
}
function llegar(s,d){
  d.llegan=true;const l=s.cops.filter(c=>c.base==='reserva'),x=Math.min(...l.map(c=>c.hx));for(const c of l)c.hx+=FRENTE-x;
  log(s,tr('Los furgones doblan la esquina. Vienen a cerrar la imprenta.'),'bad');
}
function distraer(s,d,t,texto){
  const l=banco(s);if(d.banco<=0)s.cops.filter(c=>c.base==='reserva'&&c.mode!=='persigue').sort((a,b)=>Math.abs(a.x-l.x)-Math.abs(b.x-l.x)).slice(0,6).forEach((c,i)=>{c.casa=[c.hx,c.hy];c.hx=l.x+i*l.w/5;c.hy=ACERA+i%2*.7;if(c.mode==='carga')c.mode=c.base;});
  d.banco=Math.max(d.banco,t);log(s,texto,'goal');
}
function recoger(s){for(const c of s.cops)if(c.casa){[c.hx,c.hy]=c.casa;c.casa=null;}}
function cargar(s,d){
  d.fase='carga';d.oleada++;startCharge(s,DURA,false,{lado:'delante',n:d.banco>0?AGENTES/2:AGENTES,hasta:puertaX(s)+2});asustar(s,2);
}
function llevarse(s,l,n,texto){
  let k=0;for(const c of s.cops)if(c.base==='reserva')c.cool=0;
  for(const p of l){if(k===n)break;if(!p.held&&chase(s,p))k++;}if(k)log(s,texto,'bad');
}
function acabarCarga(s,d){
  d.hechas=d.oleada;
  if(d.hechas<CARGAS){d.fase='respiro';d.t=RESPIRO;return;}
  d.fase='retirada';d.t=5;recoger(s);for(const c of s.cops)if(c.base==='reserva')c.hx+=46;log(s,tr('Los furgones dan la vuelta. La imprenta sigue abierta.'),'goal');
}
function salvar(s,d,p){
  p.fuera=false;p.role='gone';p.ord='fila';p.pose='';p.tx=p.x-22;s.out[p.id]='salvo';d.salvadas.push(p.id);const b=block(s,p.b);if(b)b.n--;
  bump(s,'ambient',4);bump(s,'local',3);deed(s,'sacar');log(s,tr('{name} está fuera de peligro.',{name:p.name}),'join');
}
export function desalojoStep(s,dt){
  const d=s.desalojo;if(!d||s.ended)return;d.t-=dt;
  if(!d.llegan&&d.t<AVISO-4)llegar(s,d);
  if(d.llegan)for(const v of s.vans){const x=(d.fase==='retirada'?120:FRENTE+7)+(+v.id.slice(1))*6;v.x+=clamp(x-v.x,-5*dt,5*dt);}
  for(const p of s.people){
    if(p.role!=='mani')continue;if(p.doubt>0)p.doubt=Math.max(30,p.doubt);if(!p.fuera)continue;
    if(p.hurt||p.held)p.fuera=false;else if(p.x<LEVELS[s.level].salida+1.5)salvar(s,d,p);else p.ord='sigue';
  }
  const l=banco(s);
  if(l.roto&&!d.roto){d.roto=true;distraer(s,d,TREGUA.roto,tr('Media fila se va a proteger el banco. La puerta respira.'));}
  if(l.fuego>0&&!d.fuego){d.fuego=true;distraer(s,d,TREGUA.fuego,tr('Con el banco ardiendo, la policía deja la puerta casi sola.'));}
  if(d.banco>0&&(d.banco-=dt)<=0){d.banco=0;recoger(s);if(d.fase!=='retirada')log(s,tr('La policía deja el banco y vuelve a por la imprenta.'),'bad');}
  if(d.fase==='aviso'){
    s.tension=Math.max(s.tension,32+(1-d.t/AVISO)*28);if(d.t<AVISO-12&&!d.primera){d.primera=true;asustar(s,1);}
    if(d.t<=0)cargar(s,d);return;
  }
  s.tension=clamp(s.tension,54,86);
  if(d.fase==='retirada'||d.fase==='cae'){if(d.fase==='cae'&&d.t<=0)end(s,'cerrada');return;}
  if(d.fase==='respiro'){if(d.t<=0)cargar(s,d);return;}
  d.puerta=Math.max(0,d.puerta-dt*GOLPE*(s.charge?.fase==='avanza'?s.cops.filter(c=>c.mode==='carga').length:0)/(1+fuerza(s)));
  if(d.puerta<=0){d.fase='cae';d.t=9;if(s.charge)s.charge.t=99;s.cops.filter(c=>c.base==='reserva').slice(0,8).forEach((c,i)=>{c.mode=c.base;c.casa=null;c.hx=puertaX(s)-2+i*.6;c.hy=JUNTO+i%2*.6;});llevarse(s,s.people.filter(p=>p.role==='mani'&&able(p)&&!p.kid).sort((a,b)=>Math.abs(a.x-puertaX(s))-Math.abs(b.x-puertaX(s))),3,tr('La puerta cede. La policía entra en la imprenta.'));return;}
  if(!s.charge)acabarCarga(s,d);
}
const asustada=(s,p)=>s.people.filter(q=>q!==p&&q.role==='mani'&&q.doubt>0&&gap(q,p)<3).sort((a,b)=>gap(a,p)-gap(b,p))[0];
export const ACC_DESALOJO=tr([
  {id:'sacar',name:'Sacar de aquí',nombre:(s,p)=>tr('Sacar de aquí a {name}',{name:asustada(s,p).name}),hint:'Te seguirá hasta la salida, al final de la calle.',who:(s,p)=>!!s.desalojo&&!p.kid&&!!asustada(s,p),can:s=>s.people.filter(q=>q.fuera).length>3?tr('Ya llevas a cuatro personas'):'',pose:'talk',dur:.6,
    done(s,p){const q=asustada(s,p);if(!q)return;q.doubt=0;q.fear=0;q.fuera=true;q.stay=false;q.ord='sigue';say(s,q,pick(s,[tr('No me sueltes.'),tr('Voy contigo.'),tr('Sácame de aquí, por favor.')]),3);log(s,tr('{name} te sigue. Llévale a la salida, a la izquierda de la calle.',{name:q.name}),'goal');}}
]);
export function frentes(s){
  const d=s.desalojo,l=banco(s),miedo=conMiedo(s).length;
  return [[tr('Puerta'),tr('{n} %',{n:Math.ceil(d.puerta)}),d.puerta<35?'mal':''],[tr('Banco'),l.fuego>0?tr('arde'):l.quemado?tr('quemado'):l.roto?tr('roto'):tr('intacto'),d.banco>0?'bien':''],[tr('Miedo'),miedo,miedo>2?'mal':''],[tr('A salvo'),d.salvadas.length,d.salvadas.length?'bien':'']];
}
export function recuento(s){
  const m=s.people.filter(p=>p.role==='mani'),sin=m.filter(p=>p.hurt).length,de=s.stats.peak,detenidas=s.stats.arrested.length+m.filter(p=>p.held&&!p.hurt).length;
  return {de,vuelven:Math.max(0,de-sin-detenidas),salvadas:s.desalojo.salvadas.length,sin,detenidas};
}
export function cronica(s){
  const d=s.desalojo,r=recuento(s),si=s.ended.kind==='resiste',faltan=r.sin+r.detenidas,arde=d.fuego;
  const titular=si?(arde?tr('Resiste la imprenta, arde el banco'):faltan>6?tr('La imprenta resiste. ¿A qué precio?'):tr('La imprenta resiste')):arde?tr('Arde el banco y cierran la imprenta'):faltan>6?tr('Cierran la imprenta a golpes'):tr('Cierran la imprenta, no el barrio');
  return {titular,texto:[
    si?tr('La policía cargó cuatro veces contra la puerta de la imprenta y se marchó sin precintarla. Dentro, alguien puso las máquinas en marcha. Por la tarde hubo taller, como siempre.'):tr('La policía entró en la imprenta en la {vez} carga y puso el precinto. El Banco Ladrillo ya tiene las llaves. En la acera quedaron las sillas del último concierto.',{vez:[tr('primera'),tr('segunda'),tr('tercera'),tr('cuarta')][d.oleada-1]}),
    arde?tr('El Banco Ladrillo, que se queda con el local, ardió durante el desalojo. Esa foto ha dado la vuelta al país.'):d.roto?tr('El Banco Ladrillo, que se queda con el local, amaneció sin escaparate.'):tr('Nadie tocó el Banco Ladrillo, que es quien se queda con el local.'),
    [tr('De {de} personas, {n} durmieron en casa.',{de:r.de,n:r.vuelven}),r.salvadas>1?tr('De ellas, {n} salieron antes, del brazo de alguien.',{n:r.salvadas}):r.salvadas?tr('Una de ellas salió antes, del brazo de alguien.'):'',r.sin>1?tr('Otras {n} quedaron en el suelo sin que nadie llegara a tiempo.',{n:r.sin}):r.sin?tr('Una quedó en el suelo sin que nadie llegara a tiempo.'):'',r.detenidas>1?tr('Otras {n} pasaron la noche en comisaría.',{n:r.detenidas}):r.detenidas?tr('Una pasó la noche en comisaría.'):''].filter(Boolean).join(' ')
  ],cifras:[[r.vuelven,tr('vuelven a casa')],[r.salvadas,tr('salieron acompañadas')]]};
}
