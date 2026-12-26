import {PIE,ACERA} from './seccion.js';
import {tr,region} from './idioma.js';
import {LEVELS} from './levels.js';
import {RUTAS} from './rutas.js';
import {AGENTES,TEMPLES} from './agentes.js';
import * as E from './equipos.js';
import {VEHICULOS,recursos,hayEscuadrones,planPara,saneaPlan,prohibidas,gentes,llevaDe,rodar} from './fuerza.js';
import {viajesStep,trasladar,cerca as aMano,esCruce,cruceDe,cerrada} from './traslados.js';
import {rnd,clamp,gap,get,block,column,total,able,isActivist,log,say,pick,bump,suena,LEN} from './nucleo.js';
import {walkTo,pace,wound,openLine} from './policia.js';
import {tope} from './barricadas.js';
import {registrar} from './relato.js';
import {impacto,LEVE,HERIDA} from './impactos.js';
import {armar,lleva,cosas,armasStep} from './armas.js';
import {end} from './etapas.js';
import {nuevosDetenidos,detenidos,detenidosStep,agenteStep,detener,puedeDetener,ponerLugar,pedirFurgon,subir,llevar,faltanPorLlevar,VISTO} from './detenidos.js';
import {nuevaCampana,heredar,salir as arrancar,campanaStep,transmitir,rompePalabra,balance,plazoExtra,frenaCansancio,subeRabia,aguante,avanza} from './campana.js';
import {nuevoPrecinto,precintoStep,puerta as tocarPuerta} from './precinto.js';
import {heridos,caidos,versionOficial,loFirmado} from './heridas.js';
export const NOMBRE_LUGAR=tr({detras:'Detrás',delante:'Delante',reserva:'Reserva',viaje:'De camino'});
export const nombreLugar=(s,l)=>cruceDe(s,l)?.name||NOMBRE_LUGAR[l];
export const HUECO=9;
export const AVISAN=8;
export const PLAZO=110;
export const FORMAN=3.5;
const AVANCE=1.7,RECORRE=12,CALMA_HABLAR=22,MIN_MANI=12,PORTAZO=.45;
const DIST={acompanar:9,linea:5.5,cargar:5.5,retirar:20};
const DELANTE={acompanar:0,linea:0,cargar:0,retirar:9};
const cop=(id,g,i)=>({id,equipo:g.id,clase:g.unidad,lleva:llevaDe(g,i),n:i,mode:'mando',base:'mando',x:-99,y:1+i%6*.8,ox:-99,oy:1,hx:0,hy:0,dir:-1,v:0,walk:0,cool:0,t:0,target:null,calm:false,golpe:0,animo:66+(i*7)%20,miedo:8+(i*5)%12,cansancio:6+(i*3)%10,rabia:8+(i*11)%14,herido:false,fuera:false,baja:'',pega:0,insultos:0});
export function salidasDe(level){
  return RUTAS[level].flatMap(g=>g.opts[0].via?.cruces||[]).filter(c=>c.x>8&&c.x<(LEVELS[level].cordon?LEVELS[level].cordon-4:LEVELS[level].plaza.x)).map(c=>({x:c.x,y:c.lado==='frente'?6.05:ACERA,name:c.name,lado:c.lado,w:c.w}));
}
export const nuevoMando=()=>({plan:null,gente:0,listo:false,equipos:[],salidas:[],prohibidas:[],colados:[],avisadas:[],elegidas:[],orden:{k:'camino',t:0},ira:0,tregua:0,hablo:-99,espera:0,tira:4,disuelve:null,cargas:0,sinOrden:0,aviso:[],calle:0,obedece:'',fin:0,golpes:0,parte:null,detenidos:nuevosDetenidos(),campana:null,precinto:null});
export function adaptarMando(s){
  const m=s.mando;if(!m)return;m.campana??=null;m.precinto??=null;m.prohibidas??=[];m.colados??=[];m.avisadas??=[];if(m.gente)return;const plan=planPara(100);m.gente=100;m.plan=plan;m.equipos=m.equipos.map(e=>({...structuredClone(plan.grupos.find(g=>g.id===e.id)),...e}));
  for(const c of s.cops){const e=equipo(s,c.equipo);c.clase=e.unidad;c.lleva=llevaDe(e,c.n);armar(c);}
  s.vans.forEach((v,i)=>Object.assign(v,{tipo:'furgon',grupo:m.equipos[i].id,plazas:8,viaje:null}));
}
export function preparar(s,marcas){const L=LEVELS[s.level];if(L.pide){s.mando.campana=nuevaCampana();heredar(s,marcas);}if(L.precinto)s.mando.precinto=nuevoPrecinto();s.cops=[];s.vans=[];s.mando.salidas=salidasDe(s.level);s.mando.gente=total(s);s.mando.prohibidas=L.prohibe?L.prohibe.filter(i=>i<s.mando.salidas.length):prohibidas(s.mando.salidas.length);s.mando.colados=s.mando.salidas.map(()=>0);s.mando.plan=planPara(s.mando.gente,s.mando.prohibidas,s.mando.max=LEVELS[s.level].policias);}
const cola=s=>{const l=column(s),b=l[l.length-1];return b.x-b.len;};
const cabeza=s=>block(s,'cabeza').x;
const corte=s=>s.mando.precinto?.entra?LEVELS[s.level].start-4:LEVELS[s.level].cordon||LEN(s);
export const reservaX=s=>LEVELS[s.level].cordon?LEVELS[s.level].cordon+15:LEN(s)-4;
export const deEquipo=E.deEquipo;
export const enPie=E.enPie;
export const equipo=E.equipo;
export const nombreDe=(s,id)=>E.mayus(E.elGrupo(s,id,false));
export const cortoDe=E.cortoDe;
export const enumera=l=>new Intl.ListFormat(region()).format(l);
export const medidas=(s,id)=>{const l=enPie(s,id),m=k=>l.length?l.reduce((n,c)=>n+c[k],0)/l.length:0;return {n:l.length,animo:m('animo'),miedo:m('miedo'),cansancio:m('cansancio'),rabia:m('rabia')};};
export const avisa=E.avisa;
const seguido=(s,k,...a)=>{const m=s.mando,u=m.ultimo??={};if(m.gente>1000&&s.time-(u[k]??-99)<12)return;u[k]=s.time;avisa(s,...a);};
export const PIDE=tr({
  acompanar:'Delegación: es una mani legal y tranquila. Acompáñenla hasta la plaza.',
  vigilar:'Delegación: acompáñenla y no pierdan detalle. Hay calles que no pueden usar.',
  disolver:'Delegación: esa mani no puede llegar a la plaza. Acabe con ella antes.',
  cerrar:'Delegación: que nadie entre en la plaza de la Vila.',
  desalojar:'Delegación: el edificio es municipal y hay orden de vaciarlo. Hágalo.'
});
export function desplegar(s,p){
  const m=s.mando,plan=m.plan=saneaPlan(p,m.gente,m.salidas.length,m.max),quien=gentes(plan);m.listo=true;s.ev=null;s.cops=[];
  m.equipos=plan.grupos.map(g=>({...structuredClone(g),orden:g.lugar==='delante'?'linea':g.lugar==='reserva'?'retirar':'acompanar',x:0,fase:'',t:0,lado:0,sitio:null,viaje:null,ancho:hayEscuadrones(m.gente,m.max)?9:6}));
  m.equipos.forEach((e,i)=>quien[i].forEach((id,j)=>s.cops.push(armar(cop(id,e,j)))));
  for(const e of m.equipos){e.x=destino(s,e);for(const c of deEquipo(s,e.id)){[c.x,c.y]=sitio(s,e,c);c.ox=c.x;c.oy=c.y;}}
  aparcar(s);if(m.campana)arrancar(s);avisa(s,PIDE[LEVELS[s.level].pide||'cerrar'],'orden');return true;
}
function aparcar(s){
  const m=s.mando;s.vans=[];
  const pon=(tipo,grupo,lugar)=>{const v={id:'v'+s.vans.length,tipo,grupo,lugar:'',plazas:VEHICULOS[tipo].plazas,viaje:null,x:0,y:0};aparcaEn(s,v,lugar);s.vans.push(v);};
  for(const e of m.equipos)for(const [t,n] of Object.entries(e.vehiculos))for(let i=0;i<n;i++)pon(t,e.id,e.lugar);
  for(let i=0;i<recursos(m.gente,m.max).vehiculos.celular;i++)pon('celular',null,'reserva');
}
const FONDO=e=>e.ancho===9?.6:.85;
const grosor=e=>(Math.ceil(e.n/(e.ancho||6))-1)*FONDO(e);
const fila=(s,e)=>{const l=s.mando.equipos.filter(q=>q.lugar===e.lugar&&(q.orden==='retirar')===(e.orden==='retirar'));return l.slice(0,Math.max(0,l.indexOf(e)));};
const fondo=(s,lugar)=>s.mando.equipos.filter(q=>q.lugar===lugar).reduce((n,q)=>n+grosor(q)+1.3,0);
function destino(s,e){
  const l=fila(s,e),n=l.length,g=l.reduce((n,q)=>n+grosor(q),0);
  if(e.viaje)return e.x;if(esCruce(e.lugar))return cruceDe(s,e.lugar).x;
  if(e.lugar==='reserva')return reservaX(s)+n*2+g;
  if(e.lugar==='delante'){if(!LEVELS[s.level].cordon)return Math.min(cabeza(s)+(e.orden==='acompanar'?9:6)+DELANTE[e.orden]+n*1.6+g,LEN(s)+2+n*1.6);const x=s.open?reservaX(s):corte(s);return x+DELANTE[e.orden]+n*1.15+g;}
  return cola(s)-DIST[e.orden]-n*1.3-g;
}
function sitio(s,e,c){
  const a=e.ancho||6,i=c.n%a,k=6/a,f=Math.floor(c.n/a)*FONDO(e)*(e.lugar==='detras'?-1:1);
  if(e.sitio)return [e.sitio.x+(c.n%6-2.5)*.75,e.sitio.y+(c.n%2)*.3+Math.floor(c.n/6)*(e.sitio.y<3?-.12:.12)];
  const q=cruceDe(s,e.lugar);if(q)return enBoca(s,e,c,q);
  const linea=e.orden==='linea'||e.orden==='cargar';
  return linea?[e.x+f,.95+i*.9*k]:[e.x+f+(i%2?.7:0)+(i%3)*.2,.9+i*.86*k];
}
function enBoca(s,e,c,q){
  const mismos=s.mando.equipos.filter(o=>o.lugar===e.lugar),antes=mismos.slice(0,mismos.indexOf(e)).reduce((n,o)=>n+o.n,0)+c.n,ancho=Math.max(3,Math.floor(q.w/.8)+1),i=antes%ancho,fila=Math.floor(antes/ancho),f=fila*.42+(e.orden==='linea'?.25:0),sobra=antes-ancho*3;
  if(sobra>=0){const l=sobra%2?1:-1,j=Math.floor(sobra/2),h=j%3*.42;return [q.x+l*(q.w/2+.7+Math.floor(j/3)*.65),q.lado==='frente'?5.95-h:.38+h];}
  return [q.x+(i-(ancho-1)/2)*.8,q.lado==='frente'?Math.max(3.6,5.95-f):Math.min(2.6,.38+f)];
}
const hacia=e=>e.lugar==='detras'?1:-1;
const VIAJA=tr('Va de camino'),RESERVA=tr('Está en la reserva. Úsalo de relevo');
const quieto=e=>e.viaje?VIAJA:e.lugar==='reserva'?RESERVA:'';
export const PUEDE={
  acompanar:(s,e)=>quieto(e),
  linea:(s,e)=>quieto(e),
  retirar:(s,e)=>e.viaje?VIAJA:e.lugar==='reserva'?tr('Ya descansa'):esCruce(e.lugar)?tr('Está cerrando la calle. Muévelo'):'',
  relevar:(s,e)=>e.viaje?VIAJA:e.lugar==='reserva'?tr('Elige a quien está en la calle'):!descansado(s,e)?tr('No queda nadie en la reserva'):'',
  cargar:(s,e)=>quieto(e)?quieto(e):esCruce(e.lugar)?tr('A los lados no se carga'):s.charge?tr('Ya hay una carga'):s.open&&e.lugar==='delante'&&LEVELS[s.level].cordon?tr('El paso está abierto'):medidas(s,e.id).n<3?tr('Quedan muy pocos en pie'):distancia(s,e)>16?tr('La mani está lejos'):'',
  detener:puedeDetener
};
export const distancia=(s,e)=>e.viaje?99:esCruce(e.lugar)?Math.max(0,cola(s)-e.x,e.x-cabeza(s)):e.lugar==='detras'?cola(s)-e.x:e.lugar==='delante'?e.x-cabeza(s):99;
export const descansado=(s,e)=>s.mando.equipos.filter(q=>q!==e&&q.lugar==='reserva'&&!q.sitio&&medidas(s,q.id).n>2).sort((a,b)=>medidas(s,a.id).cansancio-medidas(s,b.id).cansancio)[0]||null;
export function mandar(s,id,k){
  const m=s.mando,e=equipo(s,id);if(!m?.listo||s.ended||!e||!PUEDE[k]||PUEDE[k](s,e))return false;if(e.orden===k)return false;
  if(e.orden==='cargar'&&k!=='cargar')pararCarga(s,e);
  if(k==='relevar'&&!aMano(s,{...descansado(s,e)},e.lugar)){const q=descansado(s,e);if(!trasladar(s,q,e.lugar,MANOS))return false;q.viaje.releva=e.id;transmitir(s,e,k);return true;}
  if(k==='relevar'){const q=descansado(s,e);[q.lugar,e.lugar]=[e.lugar,'reserva'];q.orden=e.orden==='cargar'||e.orden==='retirar'?'linea':e.orden;e.orden='retirar';transmitir(s,e,k);avisa(s,tr('{a} releva al de {b}.',{a:E.ElGrupo(s,q.id),b:cortoDe(e.id)}),'bien',q.id);suena(s,'filas',e.x);return true;}
  if(k==='detener'){if(!detener(s,e,avisa))return false;transmitir(s,e,k);return true;}
  e.orden=k;e.t=0;transmitir(s,e,k);
  if(k==='cargar')cargar(s,e);
  else if(k==='linea')suena(s,'shield',e.x);
  return true;
}
const aparcaEn=(s,v,lugar)=>{
  const l=s.vans.filter(o=>o!==v&&!o.viaje&&o.lugar===lugar);let i=0;while(l.some(o=>o.hueco===i))i++;const q=cruceDe(s,lugar),par=Math.floor(i/2)*6.5+i%2*3;v.hueco=i;v.lugar=lugar;delete v.off;
  if(q){v.x=q.x+(i%2?-1:1)*(q.w/2+3.4+Math.floor(i/2)*6);v.y=.45;return;}
  v.y=lugar==='detras'?1.5+i%2*2.6:i%2?4.9:.8;if(lugar==='detras'){v.off=-8-par;v.x=cola(s)-14+v.off-fondo(s,'detras');}else v.x=(lugar==='delante'&&LEVELS[s.level].cordon?corte(s)+5.5+fondo(s,'delante'):reservaX(s)+6+fondo(s,'reserva'))+par;
};
const MANOS={avisa,corto:E.ElGrupo,sitio:(s,l)=>esCruce(l)?tr('cierra {calle}',{calle:nombreLugar(s,l)}):nombreLugar(s,l).toLowerCase(),aparca:aparcaEn,releva:(s,q,id)=>{const e=equipo(s,id);if(!e||e.viaje||e.lugar!==q.lugar)return;trasladar(s,e,'reserva',MANOS);}};
export function mover(s,id,lugar){const m=s.mando,e=equipo(s,id);if(!m?.listo||s.ended||!e)return false;if(!trasladar(s,e,lugar,MANOS))return false;transmitir(s,e,'mover',nombreLugar(s,lugar));return true;}
export const puerta=(s,k)=>tocarPuerta(s,k,{disolver});
function cargar(s,e){
  const d=hacia(e),m=s.mando;e.fase='forma';m.cargas++;rompePalabra(s,'porras');
  s.charge={t:0,dur:999,scripted:true,mando:e.id,sat:0,x:e.x,fase:'forma',frente:e.x,hasta:0,presas:0,max:0,hacia:d};
  suena(s,'shield',e.x);avisa(s,tr('{a} cierra la línea. Carga en tres segundos.',{a:E.ElGrupo(s,e.id)}),'mal',e.id);
}
function pararCarga(s,e){s.charge=null;e.fase='';e.orden='linea';for(const c of deEquipo(s,e.id))c.golpe=0;}
export function disolver(s,elegidas){
  const m=s.mando,l=m.salidas.filter((q,i)=>elegidas.includes(i)&&!cerrada(s,i));if(!m.listo||s.ended||m.disuelve||!l.length)return false;
  m.disuelve={t:0,salidas:l,fase:'aviso',pasos:0};m.obedece=m.orden.k==='disolver'||m.orden.k==='insiste'?'obedece':'antes';m.ira=clamp(m.ira+22,0,100);
  avisa(s,l.length>1?tr('Megafonía: «Abandonen la calle. Las salidas son {calles}».',{calles:enumera(l.map(q=>q.name))}):tr('Megafonía: «Abandonen la calle. La salida es {calles}».',{calles:l[0].name}),'orden');suena(s,'micro',cabeza(s));
  const h=cabeza(s),t=Math.max(cola(s),0),libres=m.equipos.filter(e=>e.lugar==='reserva'&&medidas(s,e.id).n>2);
  libres.forEach((e,i)=>{let x=t+(h-t)*(i+1)/(libres.length+1);for(const q of l)if(Math.abs(q.x-x)<6)x=q.x+(x<q.x?-6.5:6.5);e.sitio={x,y:i%2?5.35:.45};});
  for(const b of column(s))if(b.kind!=='cabeza')b.st='para';s.pace=0;block(s,'cabeza').st='para';return true;
}
const CHARLA=tr([
  {id:'explica',texto:'«Si seguís con calma, nadie va a cargar»',nota:'Baja la tensión, si no has cargado antes.'},
  {id:'piedras',texto:'«Pídeles que no tiren nada»',nota:'Puede dar unos segundos de tregua.'},
  {id:'casa',texto:'«Leed el manifiesto aquí y marchaos»',nota:'Solo lo aceptan con la calle tranquila, ante el cordón.'},
  {id:'paso',texto:'«Pasad a la plaza»',nota:'Abre el cordón. Es desobedecer a Delegación.'}
]);
export const opcionesCharla=s=>CHARLA.filter(q=>q.id!=='paso'||!s.open&&corte(s)-cabeza(s)<14).filter(q=>q.id!=='casa'||!s.open&&s.mando.espera>8);
export const puedeHablar=s=>s.mando.disuelve?tr('Ya habéis dado la orden de irse'):s.charge?tr('En plena carga no te escucha nadie'):s.time-s.mando.hablo<CALMA_HABLAR?tr('Dale un momento'):'';
const disparado=m=>m.tiros?m.tiros.pelotas+m.tiros.gas:0;
export function hablarCon(s,k){
  const m=s.mando,e=get(s,'eli'),f=s.npcs.find(n=>n.id==='ferrer');if(!m.listo||s.ended||puedeHablar(s)||!opcionesCharla(s).some(q=>q.id===k))return false;m.hablo=s.time;
  const dice=(t,kind='')=>{if(e)say(s,e,t,4);avisa(s,tr('Eli: «{t}»',{t}),kind);};
  if(f)say(s,f,tr({explica:'Con calma no carga nadie.',piedras:'Que no tiren nada.',casa:'Leedlo aquí y a casa.',paso:'Pasad. Despacio.'})[k],3);
  if(k==='explica'){if(m.cargas||m.sinOrden||disparado(m))dice(tr('Eso díselo a quien está en el suelo.'),'mal');else {m.ira=clamp(m.ira-14,0,100);bump(s,'tension',-12);for(const c of s.cops)c.animo=clamp(c.animo+3,0,100);dice(tr('Vale. Se lo digo.'),'bien');}}
  else if(k==='piedras'){if(s.tension<68){m.tregua=28;dice(tr('Lo intento. No son de los míos.'),'bien');}else dice(tr('¿Y vosotros qué lleváis en la mano?'),'mal');}
  else if(k==='casa'){if(s.tension<30&&!m.cargas&&!disparado(m)){m.vuelven=true;dice(tr('Lo leemos aquí. Pero que se oiga.'),'bien');}else dice(tr('Hemos venido a la plaza. No nos vamos.'),'mal');}
  else if(k==='paso')abrir(s,'palabra');
  return true;
}
function abrir(s,como){
  const m=s.mando;if(s.open)return;for(const e of m.equipos)if(e.lugar==='delante'){if(e.orden==='cargar')pararCarga(s,e);e.lugar='reserva';e.orden='retirar';}
  openLine(s,como);m.obedece=como==='palabra'?'abre':'rompen';
  if(como==='palabra'){m.ira=clamp(m.ira-25,0,100);bump(s,'tension',-16);for(const c of s.cops)c.animo=clamp(c.animo+8,0,100);avisa(s,tr('El cordón se abre. La mani entra en la plaza.'),'bien');}
  else {for(const c of s.cops){c.miedo=clamp(c.miedo+14,0,100);c.animo=clamp(c.animo-12,0,100);}avisa(s,tr('Han roto el cordón a empujones.'),'mal');}
}
export const plazoDe=s=>PLAZO+plazoExtra(s);
function ordenes(s,dt){
  const m=s.mando,o=m.orden;o.t+=dt;if(m.precinto)return;const ante=!s.open&&corte(s)-cabeza(s)<6;if(ante)m.espera+=dt;
  if(LEVELS[s.level].pide==='disolver'&&o.k==='camino'&&!m.disuelve&&avanza(s)>.55){m.orden={k:'disolver',t:0};avisa(s,tr('Delegación: disuélvala ahora, antes de la plaza.'),'orden');suena(s,'goal');}
  if(m.disuelve||s.open||m.vuelven)return;
  if(o.k==='camino'&&m.espera>14){m.orden={k:'disolver',t:0};avisa(s,tr('Delegación: disuelva la manifestación. Tiene dos minutos.'),'orden');suena(s,'goal');}
  else if(o.k==='disolver'&&o.t>plazoDe(s)){m.orden={k:'insiste',t:0};avisa(s,tr('Delegación: capitana, es una orden. No me haga repetirla.'),'orden');suena(s,'goal');}
  else if(o.k==='insiste'&&o.t>45){m.orden={k:'cuelga',t:0};m.obedece='ignora';m.vuelven=true;avisa(s,tr('Delegación ha colgado. En la calle leen el manifiesto.'),'bien');}
}
const cerca=(s,c,r)=>{let n=0;for(const p of E.porCerca(s,c.x,r))if(Math.abs(p.x-c.x)<r&&!p.hurt&&!p.held&&gap(p,c)<r)n++;return n;};
const GRITOS=tr(['¡Vergüenza!','¡Quítate el casco!','¿Te pagan por esto?','¡Fuera!','¡Que somos vecinas!']);
function tensar(s,dt){
  const m=s.mando,todos=s.cops.length||1,hay=s.vans.filter(v=>v.grupo).length||1;let t=8+m.ira*.72;
  for(const e of m.equipos){const d=distancia(s,e);if(e.orden==='cargar')t+=24;else if(e.lugar==='detras')t+=(e.orden==='linea'?d<12?11:5:e.orden==='acompanar'?3:0)*e.n/todos*5;else if(esCruce(e.lugar))t+=d<9?(e.orden==='linea'?4:1)*e.n/todos*5:0;else if(e.lugar==='delante'&&!s.open&&d<16)t+=(e.orden==='linea'?7:3)*e.n/todos*5;}
  t+=6*s.vans.filter(v=>v.grupo&&v.lugar!=='reserva').length/hay;
  if(!s.open&&!m.vuelven)t+=Math.min(46,m.espera*.27);if(m.disuelve)t+=16;if(m.tregua>0)t-=8;if(m.vuelven)t-=14;if(s.blocks.some(b=>b.on&&b.st==='sienta'))t-=6;
  const v=clamp(t,0,100)-s.tension;s.tension=clamp(s.tension+clamp(v,-1.6*dt,2.4*dt),0,100);m.ira=clamp(m.ira-dt*(s.charge?0:.22),0,100);m.tregua=Math.max(0,m.tregua-dt);
}
function responden(s,dt){
  const m=s.mando,h=block(s,'cabeza'),ante=!s.open&&!m.precinto&&corte(s)-h.x<6;
  if(ante&&!m.disuelve){
    if(m.espera>20&&s.tension<48&&!m.senta&&!m.vuelven){m.senta=true;h.st='sienta';s.pace=0;avisa(s,tr('La primera fila se sienta delante del cordón.'),'');}
    else if(h.st==='sienta'&&(s.tension>=62||m.vuelven||s.charge)){h.st='para';avisa(s,s.tension>=62?tr('La primera fila se levanta.'):tr('Se ponen en pie para leer el manifiesto.'),s.tension>=62?'mal':'');}
  }
  if(m.campana?.parada){for(const b of column(s))b.st='para';s.pace=0;return;}
  if(s.open&&h.st!=='anda'&&!m.disuelve){h.st='anda';s.pace=1;for(const b of column(s))b.st='anda';}
  if(s.tension>50)for(const b of column(s))if(!b.chant&&rnd(s)<dt*.15){b.chant=tr('¡QUÉ VERGÜENZA!');b.ct=7;}
  m.tira-=dt;
  if(m.tira<=0&&!s.open&&!m.tregua&&s.tension>52&&!m.vuelven){
    m.tira=clamp(9-(s.tension-50)*.14,2.2,9)*(.7+rnd(s)*.6);
    const l=s.people.filter(p=>able(p)&&!p.kid&&p.role==='mani'&&p.id!==s.ctrl&&!p.salida&&(isActivist(p)||s.tension>72&&p.activism>=45)),p=l.length&&pick(s,l),c=p&&s.cops.filter(c=>!c.fuera&&!c.herido&&Math.abs(c.x-p.x)<17).sort((a,b)=>gap(a,p)-gap(b,p))[0];
    if(c){const k=s.tension>70&&rnd(s)<.5?'piedra':'trasto';s.stones.push({k,x:p.x,y:p.y,x0:p.x,y0:p.y,tx:c.x,ty:c.y,t:0,who:c.id,by:p.id});s.stats.stones++;}
  }
  const frente=m.equipos.filter(e=>e.lugar==='delante'&&e.orden!=='retirar'),fuerza=frente.reduce((n,e)=>n+enPie(s,e.id).reduce((n,c)=>n+(c.huye?0:lleva(c,'escudo')?1:.7),0),0);
  if(ante&&!m.disuelve&&!m.vuelven){m.empuje=clamp((m.empuje||0)+dt*(s.tension>74?1.4-fuerza*.09*Math.sqrt(100/Math.max(100,m.gente)):!fuerza?2:-1),0,14);if(m.empuje>=14)abrir(s,fuerza?'fuerza':'palabra');}
}
export const CUSTODIA={lugar:(s,x,y)=>ponerLugar(s,x,y,avisa),furgon:s=>pedirFurgon(s,avisa),subir:s=>subir(s,avisa),llevar:s=>llevar(s,avisa)};
export const custodiar=(s,k,...d)=>!!s.mando?.listo&&!s.ended&&!!CUSTODIA[k]&&CUSTODIA[k](s,...d);
function impactos(s){
  for(const k of s.stones){
    if(k.dado||!k.who||k.t<.93)continue;k.dado=true;const c=s.cops.find(c=>c.id===k.who);if(!c||c.fuera)continue;
    const e=equipo(s,c.equipo),escudo=(e.orden==='linea'||e.orden==='cargar')&&lleva(c,'escudo'),casco=lleva(c,'casco'),T=TEMPLES[AGENTES[c.id].temple];
    registrar(s,'mani',c.x,'piedra');const de=get(s,k.by);if(de&&!de.held)de.visto=VISTO;c.miedo=clamp(c.miedo+(escudo?5:12)*T.miedo,0,100);c.rabia=clamp(c.rabia+(escudo?6:11)*T.rabia,0,100);s.mando.golpes++;
    const con=k.k==='piedra'?'piedra':'trasto',por=s.people.find(p=>p.id===k.by)||{bando:'mani',id:k.by};
    if(k.k==='piedra'&&rnd(s)<(escudo?.1:casco?.42:.7)||k.k!=='piedra'&&!escudo&&rnd(s)<(casco?.12:.3))herir(s,c,{por,con,...casco?{}:{zona:'cabeza'}});else if(!escudo)impacto(s,c,{por,con,grave:LEVE});
  }
}
function herir(s,c,q){
  impacto(s,c,{grave:HERIDA,...q});
  c.herido=true;c.t=0;c.golpe=0;const A=AGENTES[c.id];suena(s,'caida',c.x);seguido(s,'suelo',tr('{a} está en el suelo. Van a por la camilla.',{a:A.name}),'mal',c.equipo);
  for(const q of enPie(s,c.equipo)){q.miedo=clamp(q.miedo+9*TEMPLES[AGENTES[q.id].temple].miedo,0,100);q.rabia=clamp(q.rabia+8*TEMPLES[AGENTES[q.id].temple].rabia,0,100);q.animo=clamp(q.animo-6,0,100);}
}
const VAN=(s,lugar)=>s.vans.some(v=>v.lugar===lugar);
function sentir(s,c,e,dt){
  const A=AGENTES[c.id],T=TEMPLES[A.temple],n=e.lugar==='reserva'&&!e.sitio?0:cerca(s,c,7),fuego=clamp((s.tension-38)/45,0,1),k=e.orden,q=c.cansancio>70?1.5:1,descansa=k==='retirar'&&!e.sitio;
  c.cansancio=clamp(c.cansancio+dt*(k==='cargar'?2.4:k==='linea'?.42:descansa?-(VAN(s,e.lugar)?1.9:1.1):.14)*(descansa?1:frenaCansancio(s)),0,100);
  if(n&&fuego>0){c.insultos+=dt*fuego;c.rabia=clamp(c.rabia+dt*fuego*1.15*T.rabia*q*subeRabia(s),0,100);c.miedo=clamp(c.miedo+dt*fuego*Math.min(1.6,n/9)*T.miedo*q,0,100);if(rnd(s)<dt*.018*fuego){const p=s.people.find(p=>able(p)&&!p.kid&&Math.abs(p.x-c.x)<6);if(p)say(s,p,pick(s,GRITOS),2.4);}}
  else {c.rabia=clamp(c.rabia-dt*(descansa?1:.45),0,100);c.miedo=clamp(c.miedo-dt*(descansa?1.3:.55),0,100);}
  c.animo=clamp(c.animo+dt*(c.cansancio>70?-.35:fuego>.5?-.12:descansa?.4:.06),0,100);
  if(c.miedo>84&&!c.huye){c.huye=9;seguido(s,'miedo',tr('{a} se asusta y sale de la fila.',{a:A.name}),'mal',e.id);}
  if(c.animo<16&&!c.baja&&(A.temple==='dudas'||rnd(s)<dt*.05)){c.baja='deja';c.fuera=true;c.calm=true;if(lleva(c,'escudo'))s.suelo.push({k:'escudo',x:c.x,y:c.y,n:1});c.x=c.ox=-999;avisa(s,tr('{a} deja el escudo en el suelo y se va.',{a:A.name}),'mal',e.id);}
  if(c.rabia>86+aguante(s)&&!c.cool&&!c.huye&&e.orden!=='cargar'){const p=E.porCerca(s,c.x,3).filter(p=>able(p)&&!p.kid&&p.id!==s.ctrl&&Math.abs(p.x-c.x)<3).sort((a,b)=>gap(a,c)-gap(b,c))[0];if(p){sinOrden(s,c,p,e);}}
}
function sinOrden(s,c,p,e){
  const m=s.mando;c.golpe=.7;c.cool=12;c.pega++;c.rabia=38;m.sinOrden++;m.ira=clamp(m.ira+12,0,100);bump(s,'tension',9);registrar(s,'policia',c.x,'carga');suena(s,'impacto',c.x);wound(s,p,{por:c,con:lleva(c,'porra')?'porra':'empujon',orden:false});
  seguido(s,'pega',tr('{a} ha pegado a {b} sin que lo ordenes.',{a:AGENTES[c.id].name,b:p.name}),'mal',e.id);
}
function cargaStep(s,e,dt){
  const m=s.mando,q=s.charge,d=hacia(e);if(!q||q.mando!==e.id){e.orden='linea';e.fase='';return;}
  if(e.fase==='forma'){q.frente=e.x;if(q.t<FORMAN)return;e.fase='avanza';q.fase='avanza';q.hasta=e.x+d*RECORRE;m.ira=clamp(m.ira+26,0,100);bump(s,'tension',12);registrar(s,'policia',e.x,'carga');suena(s,'shield',e.x);avisa(s,tr('{a} carga.',{a:E.ElGrupo(s,e.id)}),'mal',e.id);
    if(s.tension<45||block(s,'cabeza').st==='sienta')for(const c of enPie(s,e.id)){c.animo=clamp(c.animo-(AGENTES[c.id].temple==='dudas'?26:12),0,100);}}
  e.x=q.frente=d>0?Math.min(q.hasta,e.x+AVANCE*dt):Math.max(q.hasta,tope(s,e.x,e.x-AVANCE*dt));q.x=e.x;
  for(const p of s.people)if(p.role==='mani'&&!p.hurt&&!p.held){const f=(p.x-e.x)*d;if(f<.9&&f>-.6){p.x=e.x+d*.9;if(p.id!==s.ctrl){p.huye=1.6;p.huyeA=d;p.fear=clamp(p.fear+10,0,100);}}}
  if(e.x===q.hasta||Math.abs(e.x-q.hasta)<.05){pararCarga(s,e);avisa(s,tr('{a} se detiene y mantiene la línea.',{a:E.ElGrupo(s,e.id)}),'',e.id);}
}
function golpear(s,c,e,dt){
  if(e.orden!=='cargar'||e.fase!=='avanza'||c.cool)return;const d=hacia(e);let b=null,min=1.6;
  for(const p of s.people){if(p.role!=='mani'||p.hurt||p.held||p.kid||p.id===s.ctrl||(p.x-c.x)*d<-.3)continue;const g=gap(p,c);if(g<min){min=g;b=p;}}
  if(!b)return;const con=lleva(c,'porra')?'porra':lleva(c,'escudo')?'escudo':'empujon';c.golpe=.6;c.cool=2.6;suena(s,'impacto',c.x);if(rnd(s)<PORTAZO*(con==='porra'?1:.35)){wound(s,b,{por:c,con});s.mando.ira=clamp(s.mando.ira+4,0,100);c.animo=clamp(c.animo-(AGENTES[c.id].temple==='dudas'?9:3),0,100);}else {impacto(s,b,{por:c,con});b.huye=2;b.huyeA=d;}
}
function marcha(s,dt){
  const m=s.mando;
  for(const e of m.equipos){
    if(e.viaje)continue;e.t+=dt;if(e.orden==='cargar'){cargaStep(s,e,dt);continue;}
    let x=destino(s,e);if(e.lugar==='detras'){x=Math.min(x,cola(s)-(!s.open&&corte(s)-cabeza(s)<6?HUECO:DIST.linea));if(m.disuelve)x=Math.min(x,cola(s)-HUECO);}
    if(e.sitio&&!m.disuelve)e.sitio=null;const v=(e.orden==='retirar'?2.2:3)*dt;if(Math.abs(x-e.x)>40)e.x=x;else e.x+=clamp(x-e.x,-v,v);
  }
  for(const c of s.cops){
    if(c.fuera)continue;const e=equipo(s,c.equipo);if(e.viaje?.fase==='va'&&!c.herido&&!c.tarea){c.x=c.ox=-9999;c.v=0;c.cansancio=Math.max(0,c.cansancio-dt*(e.viaje.andando?-.2:.6));continue;}
    c.cool=Math.max(0,c.cool-dt);c.golpe=Math.max(0,c.golpe-dt);
    if(c.tarea&&agenteStep(s,c,dt)){if((s.tick+c.n)%6===0)sentir(s,c,e,dt*6);continue;}
    if(c.tarea&&!c.herido){pace(c,dt);continue;}
    if(c.herido){c.t+=dt;c.mode='herido';if(c.t>4){c.mode='mando';const x=e.lugar==='detras'?cola(s)-24:reservaX(s)+10;if(walkTo(c,x,e.lugar==='detras'?1:.6,1.5,dt)||c.t>26){c.fuera=true;c.calm=true;c.x=c.ox=-999;c.baja='herido';}}pace(c,dt);continue;}
    const linea=e.orden==='linea'||e.orden==='cargar'||!!e.sitio;c.mode=c.huye>0?'mando':linea?'linea':'mando';
    const [x,y]=sitio(s,e,c);let tx=x;if(c.huye>0){c.huye=Math.max(0,c.huye-dt);tx=x-hacia(e)*7;c.miedo=clamp(c.miedo-dt*2.4,0,100);}
    if(Math.abs(tx-c.x)>45){c.x=c.ox=tx;c.y=c.oy=y;}
    if(walkTo(c,tx,y,e.orden==='cargar'?3.4:3.1,dt))c.dir=e.sitio||esCruce(e.lugar)?(cabeza(s)+cola(s)>c.x*2?1:-1):hacia(e);
    golpear(s,c,e,dt);c.x=Math.min(c.x,LEN(s)+8);c.y=clamp(c.y,PIE,6.1);pace(c,dt);if((s.tick+c.n)%6===0)sentir(s,c,e,dt*6);
  }
  rodar(s,dt);for(const v of s.vans)if(v.off!==undefined&&!v.viaje){const x=cola(s)-14+v.off-fondo(s,'detras');v.x+=clamp(x-v.x,-3*dt,3*dt);}
}
function seVan(s,dt){
  const m=s.mando,d=m.disuelve;if(!d&&!m.vuelven)return;
  const puertas=d?d.salidas:[{x:cola(s)-6,y:.4,name:''},...m.salidas];
  if(d){d.t+=dt;if(d.fase==='aviso'&&d.t>AVISAN){d.fase='empuja';avisa(s,tr('Los equipos empiezan a empujar hacia las salidas.'),'');}}
  else {m.lee=(m.lee||0)+dt;if(m.lee<18){for(const b of column(s)){b.chant=tr('¡LA IMPRENTA NO SE CIERRA!');b.ct=3;}return;}if(!m.acaban){m.acaban=true;avisa(s,tr('La gente aplaude y se va marchando.'),'bien');}}
  const libres=s.people.filter(p=>p.role==='mani'&&able(p)&&!p.salida&&p.id!==s.ctrl),lejos=column(s).filter(b=>!b.in&&b.n>0),muchas=Math.max(1,m.gente/120),ritmo=(d?d.fase==='aviso'?1.2:2.4:3.4)*muchas,cuenta=d||m;cuenta.pasos=(cuenta.pasos||0)+dt*ritmo;let fuera=lejos.reduce((n,b)=>n+b.n,0);
  while(cuenta.pasos>=1&&(libres.length||fuera>0)){
    cuenta.pasos--;if(fuera>0&&rnd(s)<fuera/(fuera+libres.length)){const b=lejos.filter(b=>b.n>0),q=b[Math.floor(rnd(s)*b.length)];marcharse(s,q);m.calle++;fuera--;continue;}
    const i=Math.floor(rnd(s)*libres.length),p=libres.splice(i,1)[0];if(!p)continue;
    if(d&&d.fase==='aviso'&&p.valor>70)continue;const q=puertas.slice().sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];p.salida={x:p.x+clamp(q.x+rnd(s)*2-1-p.x,-26,26),y:q.y};p.pose='';p.stay=false;p.act=null;
    if(d&&d.fase==='empuja'&&rnd(s)<.05/puertas.length&&!p.kid){wound(s,p,{con:'caida'});p.salida=null;}
  }
}
function marcharse(s,b){b.n--;b.fueron=(b.fueron||0)+1;if(b.n<=0)b.on=false;}
function salir(s){
  const m=s.mando;
  for(const p of [...s.people]){
    if(!p.salida||p.role!=='mani')continue;if(p.hurt||p.held){p.salida=null;continue;}
    p.ord='sola';p.stay=false;p.tx=p.salida.x;p.ty=clamp(p.salida.y,.35,5.6);p.run=!!m.disuelve;
    if(Math.abs(p.x-p.tx)<1.4&&Math.abs(p.y-p.ty)<.7){s.out[p.id]='gone';if(!p.salida.cuela)m.calle++;const b=block(s,p.b);if(b)b.n--;s.people.splice(s.people.indexOf(p),1);}
  }
}
function coladero(s,dt){
  const m=s.mando;if(m.disuelve||m.vuelven)return;const a=cola(s),b=cabeza(s);
  for(const i of m.prohibidas){
    const q=m.salidas[i];if(q.x<a||q.x>b||m.colados[i]>=m.gente*.08||cerrada(s,i))continue;
    m.goteo=(m.goteo||0)+dt*.4*Math.sqrt(m.gente/100);if(m.goteo<1)continue;m.goteo--;m.colados[i]++;
    if(!m.avisadas.includes(i)){m.avisadas.push(i);avisa(s,tr('Delegación: se cuelan por {calle}. Esa calle está prohibida, ciérrela.',{calle:q.name}),'orden');suena(s,'goal');}
    const f=column(s).find(b=>b.x>=q.x&&b.x-b.len<=q.x);if(!f)continue;if(!f.in){marcharse(s,f);continue;}
    const p=s.people.filter(p=>p.role==='mani'&&able(p)&&!p.salida&&!p.kid&&p.id!==s.ctrl&&Math.abs(p.x-q.x)<6).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0];if(p){p.salida={x:q.x,y:q.y,cuela:true};p.pose='';p.stay=false;p.act=null;}
  }
}
function acabar(s,dt){
  const m=s.mando,n=total(s),abierta=!LEVELS[s.level].cordon;if(m.precinto)return;
  if(s.open&&!m.disuelve){if(cabeza(s)>LEVELS[s.level].plaza.x+14){m.fin+=dt;if(m.fin>14&&!faltanPorLlevar(s,avisa)){if(abierta)m.obedece=m.orden.k==='disolver'?'ignora':'acompana';cerrar(s,abierta?'acompanada':m.obedece==='rompen'?'desborda':'paso');}}return;}
  const queda=s.people.filter(p=>p.role==='mani'&&able(p)&&!p.salida).length;
  if((m.disuelve||m.acaban)&&(n<Math.max(MIN_MANI,m.gente*.012)||queda<4&&column(s).every(b=>b.in||!b.n))){m.fin+=dt;if(m.fin>4&&!faltanPorLlevar(s,avisa))cerrar(s,m.disuelve?'dispersada':'vuelven');}
}
export function cerrar(s,kind){s.charge=null;end(s,kind);balance(s);}
export function mandoStep(s,dt){
  const m=s.mando;if(!m.listo||s.ended)return;s.doubtAt=s.time;s.cutCool=99;
  campanaStep(s,dt);ordenes(s,dt);tensar(s,dt);responden(s,dt);impactos(s);viajesStep(s,dt,MANOS);marcha(s,dt);armasStep(s,dt);detenidosStep(s,dt,avisa);coladero(s,dt);seVan(s,dt);salir(s);precintoStep(s,dt,{cerrar});acabar(s,dt);
}
export function vuelta(s,c){
  const A=AGENTES[c.id];
  if(c.baja==='deja')return tr('Dejó el escudo en el suelo. Mañana tendrá que explicarlo.');
  if(c.herido||c.baja==='herido')return tr('Pasa la noche en el hospital.');
  if(c.pega)return tr('Pegó sin orden. Has firmado tú el parte.');
  if(c.perdido?.length)return tr('Ha vuelto sin su equipo. Le falta: {cosas}.',{cosas:enumera(cosas(c.perdido))});
  if(c.miedo>60)return tr('No ha dicho nada en todo el viaje de vuelta.');
  if(c.rabia>60)return tr('Ha dado un golpe a la taquilla.');
  if(c.animo<35)return tr('Pregunta si mañana puede librar.');
  return tr({temple:'Vuelve a casa andando.',nervios:'Ha llamado a casa: «Ya está, estoy bien».',mecha:'Hoy se ha aguantado. Lo sabe.',oficio:'Recoge los cascos de los demás.',dudas:'Se ha quedado mirando la pancarta.'})[A.temple];
}
const HIZO=tr({obedece:'Te ordenaron disolver y lo hiciste.',antes:'Disolviste antes de que nadie te lo pidiera.',abre:'Te dijeron que nadie entrara en la plaza y abriste el paso.',ignora:'Te ordenaron disolver y no lo hiciste.',acompana:'Te pidieron acompañar a la mani y ha llegado a la plaza.',desaloja:'Te ordenaron vaciar la imprenta y está vacía.',aplaza:'Te ordenaron vaciar la imprenta y pediste otro día.',rompen:'Te dijeron que nadie entrara en la plaza. Os pasaron por encima.'});
export function parte(s){
  const m=s.mando,h=heridos(s),a=h.policia.length,p=h.mani.length+h.calle.length;
  return {orden:HIZO[m.obedece]||tr('La mani acabó sin que tuvieras que decidir.'),firmado:loFirmado(s),cifras:[[a,a===1?tr('agente herido'):tr('agentes heridos')],[p,p===1?tr('persona herida'):tr('personas heridas')],[m.cargas,m.cargas===1?tr('carga ordenada'):tr('cargas ordenadas')],[m.sinOrden,m.sinOrden===1?tr('golpe sin orden'):tr('golpes sin orden')],...(m.prohibidas.length?[[m.colados.reduce((a,b)=>a+b,0),tr('pasaron por calles prohibidas')]]:[]),[s.cops.filter(c=>c.baja==='deja').length,tr('dejaron el escudo')],[detenidos(s).llevados.length,detenidos(s).llevados.length===1?tr('persona detenida'):tr('personas detenidas')],...m.tiros?.pelotas?[[m.tiros.pelotas,m.tiros.pelotas===1?tr('pelota de goma disparada'):tr('pelotas de goma disparadas')]]:[],...m.tiros?.gas?[[m.tiros.gas,m.tiros.gas===1?tr('bote de gas'):tr('botes de gas')]]:[]],gente:s.cops.map(c=>({id:c.id,name:AGENTES[c.id].name,equipo:c.equipo,texto:vuelta(s,c),mal:!!(c.herido||c.baja||c.pega)}))};
}
export function cronicaMando(s){
  const m=s.mando,k=s.ended.kind,q=heridos(s),h=caidos(q.mani)+caidos(q.calle),a=m.parte?m.parte.declara:q.policia.length,presas=detenidos(s).llevados.length;
  const T={
    paso:[tr('La policía abre el paso'),tr('La mani llegó al cordón de la calle de la Vila y la capitana Ferrer mandó abrirlo. Entró cantando en la plaza. Delegación no ha querido hacer declaraciones.')],
    dispersada:h>5?[tr('Heridas en la calle de la Vila'),tr('La policía disolvió la mani antes de que entrara en la plaza. Hubo quien salió corriendo y quien no pudo.')]:[tr('La calle, vacía en diez minutos'),tr('La policía disolvió la mani antes de que entrara en la plaza. La gente salió por {calles}.',{calles:enumera((m.disuelve?.salidas||m.salidas).map(q=>q.name))})],
    vuelven:[tr('Leyeron el manifiesto ante los escudos'),m.cargas?tr('El cordón no se abrió. Leyeron el manifiesto allí mismo y cada cual se fue a su casa.'):tr('El cordón no se abrió y nadie cargó. Leyeron el manifiesto allí mismo y cada cual se fue a su casa.')],
    acompanada:h>3?[tr('Heridas en una mani tranquila'),tr('La mani llegó a la plaza de la Vila, pero hubo golpes por el camino. Delegación pide esperar al informe.')]:[tr('La mani llega a la plaza sin sobresaltos'),tr('La policía acompañó a la gente hasta la plaza de la Vila y se quedó detrás. {n} personas cantaron allí y se marcharon a casa.',{n:m.gente})],
    precintada:h>5?[tr('La imprenta, cerrada a golpes'),tr('La policía cumplió la orden y precintó la vieja imprenta. En la acera quedaron zapatos, mantas y gente herida.')]:[tr('La policía precinta la imprenta'),tr('Había una orden y se cumplió. Quienes guardaban la puerta de la vieja imprenta salieron a la calle y el edificio, que es municipal, quedó precintado.')],
    aplazada:[tr('La imprenta amanece abierta'),tr('La policía leyó la orden de desalojo y se marchó sin precintar la puerta. Delegación buscará otra fecha.')],
    desborda:[tr('El cordón se rompe'),tr('La línea de policía no aguantó y la mani entró en la plaza a empujones.')]
  }[k]||[tr('La calle de la Vila'),tr('La jornada terminó sin noticias.')];
  return {titular:m.parte?.desmentido?tr('Las cuentas de la policía no salen'):T[0],texto:[T[1],m.campana?.filtra?tr('Varios agentes cuentan que antes de salir se repartieron «vitaminas».'):'',m.cargas===1?tr('Hubo una carga.'):m.cargas?tr('Hubo {n} cargas.',{n:m.cargas}):k==='vuelven'?'':tr('No hubo ninguna carga.'),disparado(m)?m.tiros.pelotas?m.tiros.gas?tr('La policía disparó pelotas de goma y lanzó gases.'):tr('La policía disparó pelotas de goma.'):tr('La policía lanzó gases.'):'',m.sinOrden===1?tr('Se investiga a un agente que golpeó sin recibir la orden.'):m.sinOrden?tr('Se investigan {n} golpes dados sin recibir la orden.',{n:m.sinOrden}):'',presas===1?tr('Hay una persona detenida.'):presas?tr('Hay {n} personas detenidas.',{n:presas}):'',versionOficial(s)].filter(Boolean),cifras:[[a,a===1?tr('agente herido, según la policía'):tr('agentes heridos, según la policía')],[m.cargas,m.cargas===1?tr('carga'):tr('cargas')]]};
}
