import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
import {rnd,suena,LEN} from './nucleo.js';
import {VEHICULOS,PIE,plazasDe} from './fuerza.js';
import {RITMO,trayecto,puntoDe,calleEn,colaX,cabezaX} from './viajes.js';
const MONTAR=4,BAJAR=3,CERCA=40;
export const ORDEN_AL_LLEGAR={delante:'linea',detras:'acompanar',reserva:'retirar',cruce:'acompanar'};
export const esCruce=l=>typeof l==='string'&&l.startsWith('cruce:');
export const cruceDe=(s,l)=>esCruce(l)?s.mando.salidas[+l.slice(6)]:null;
export const tipoLugar=l=>esCruce(l)?'cruce':l;
export const lugaresDe=s=>['delante','detras','reserva',...s.mando.salidas.map((_,i)=>'cruce:'+i)];
export const hacenFalta=q=>Math.max(2,Math.ceil(q.w/3));
export const enCruce=(s,i)=>s.cops.filter(c=>!c.fuera&&!c.herido&&!c.huye&&s.mando.equipos.some(e=>e.id===c.equipo&&e.lugar==='cruce:'+i)).length;
export const cerrada=(s,i)=>enCruce(s,i)>=hacenFalta(s.mando.salidas[i]);
export const cerradas=s=>new Set(s.mando.equipos.map(e=>e.viaje?.a||e.lugar).filter(esCruce).map(l=>+l.slice(6)));
export function xDe(s,lugar){
  const L=LEVELS[s.level],C=L.cordon||LEN(s)-21,q=cruceDe(s,lugar);return q?q.x:lugar==='detras'?colaX(s)-9:lugar==='delante'?L.cordon?C+2:Math.min(cabezaX(s)+9,LEN(s)+2):C+17;
}
const cuantos=(s,e)=>s.cops.filter(c=>c.equipo===e.id&&!c.fuera&&!c.herido).length;
export const cerca=(s,e,lugar)=>{const x=xDe(s,lugar),a=colaX(s),b=cabezaX(s);return Math.abs(x-e.x)<CERCA&&(Math.min(x,e.x)>b-1||Math.max(x,e.x)<a+1);};
export function estimar(s,e,lugar){
  const n=cuantos(s,e),plazas=plazasDe(e),tipos=Object.keys(e.vehiculos).filter(t=>e.vehiculos[t]),t=trayecto(s,e.x,xDe(s,lugar)),tandas=plazas?Math.ceil(n/plazas):0;
  const pie=t.metros/(PIE*RITMO),coche=plazas?t.metros/(Math.min(...tipos.map(k=>VEHICULOS[k].velocidad))*RITMO)*(2*tandas-1)+MONTAR+BAJAR:Infinity,andando=cerca(s,e,lugar)||pie<=coche;
  return {...t,n,plazas,tandas,andando,segundos:Math.max(3,Math.round(andando?cerca(s,e,lugar)?Math.abs(xDe(s,lugar)-e.x)/3:pie:coche)),cerca:cerca(s,e,lugar)};
}
export function noPuedeIr(s,e,lugar){
  const m=s.mando;
  if(e.viaje)return tr('Va de camino');if(e.lugar===lugar)return tr('Ya está ahí');if(e.orden==='cargar')return tr('Está en plena carga');if(e.sitio)return tr('Está empujando');
  if(cuantos(s,e)<2)return tr('Quedan muy pocos en pie');if(s.open&&lugar==='delante')return tr('El paso está abierto');
  if(esCruce(lugar)){if(!cruceDe(s,lugar))return tr('No hay calle');if(m.disuelve)return tr('La gente está saliendo');const c=cerradas(s);c.delete(+(e.lugar.slice(6)||-1));c.add(+lugar.slice(6));if(c.size>=m.salidas.length)return tr('Tiene que quedar una calle libre');}
  return '';
}
const vansDe=(s,e)=>s.vans.filter(v=>v.grupo===e.id);
export function llegar(s,e,lugar,aparca){
  const q=e.viaje;e.viaje=null;e.lugar=lugar;e.orden=ORDEN_AL_LLEGAR[tipoLugar(lugar)];e.t=0;if(q||esCruce(lugar))e.x=xDe(s,lugar);
  if(q)for(const c of s.cops)if(c.equipo===e.id&&!c.fuera&&!c.herido&&!c.tarea){c.x=c.ox=e.x+(lugar==='detras'?-4:4);c.y=c.oy=.8+c.n%6*.8;}
  for(const v of vansDe(s,e)){v.viaje=null;delete v.luces;aparca(s,v,lugar);}
}
export function trasladar(s,e,lugar,{avisa,aparca,corto}){
  if(noPuedeIr(s,e,lugar))return false;const p=estimar(s,e,lugar);
  if(p.cerca){llegar(s,e,lugar,aparca);return true;}
  const espera=p.andando?0:MONTAR,m=rnd(s),riesgo=.3+s.tension*.004;
  e.viaje={a:lugar,de:e.lugar,fase:espera?'sube':'va',espera,queda:p.segundos-espera,total:p.segundos-espera,metros:p.metros,andando:p.andando,linea:p.linea,calles:p.calles,hecho:0,tarde:0,motivo:'',percance:m<riesgo?{en:.25+rnd(s)*.35,k:p.andando?'gente':rnd(s)<.5?'trafico':s.tension>40&&rnd(s)<.6?'corte':'obras'}:null};
  e.lugar='viaje';e.orden='acompanar';if(!p.andando)for(const v of vansDe(s,e)){v.viaje={grupo:true};v.luces=true;}
  suena(s,'filas',e.x);avisa(s,p.andando?tr('{a} sale andando. Tarda {n} s.',{a:corto(s,e.id),n:p.segundos}):tr('{a} sube a los vehículos. Tarda {n} s.',{a:corto(s,e.id),n:p.segundos}),'',e.id);return true;
}
export const avance=q=>q.fase==='sube'?0:1-Math.max(0,q.queda)/q.total;
export const dondeVa=e=>puntoDe(e.viaje.linea,(e.viaje.desde||0)+(1-(e.viaje.desde||0))*avance(e.viaje));
function percance(s,e,{avisa,corto}){
  const q=e.viaje,k=q.percance.k,c=calleEn(q.calles,q.percance.en+.08),calle=c?.name||tr('una calle'),a=corto(s,e.id);let mas=0,texto='';q.percance=null;
  if((k==='corte'||k==='obras')&&c){
    const x=xDe(s,q.a),antes=q.queda,desde=dondeVa(e),t=trayecto(s,e.x,x,{cortes:[c.i],desde});q.linea=t.linea;q.calles=t.calles;q.queda=q.total=Math.max(antes*.8,t.metros/(q.metros/Math.max(1,q.total)))+4;mas=q.queda-antes;
    texto=k==='corte'?tr('Han cruzado contenedores en {calle}. {a} da la vuelta: {n} s más.',{calle,a,n:Math.max(1,Math.round(mas))}):tr('{calle} está en obras. {a} da la vuelta: {n} s más.',{calle,a,n:Math.max(1,Math.round(mas))});q.motivo=k;
  }else {mas=Math.max(4,q.total*(k==='gente'?.3:.4));q.queda+=mas;q.desde=avance({...q,queda:q.queda-mas});q.total=q.queda;texto=k==='gente'?tr('Hay gente cruzando por {calle}. {a} llega {n} s más tarde.',{calle,a,n:Math.round(mas)}):tr('Atasco en {calle}. {a} llega {n} s más tarde.',{calle,a,n:Math.round(mas)});q.motivo=k;}
  q.tarde+=mas;avisa(s,texto,'mal',e.id);
}
export function viajesStep(s,dt,h){
  for(const e of s.mando.equipos){
    const q=e.viaje;if(!q)continue;
    if(q.fase==='sube'){q.espera-=dt;if(q.espera<=0){q.fase='va';for(const v of vansDe(s,e))v.x=-9999;}continue;}
    if(q.a==='delante'&&s.open)q.a='reserva';
    q.queda-=dt;if(q.percance&&avance(q)>q.percance.en)percance(s,e,h);
    if(q.queda>0)continue;const de=q.a,r=q.releva;llegar(s,e,de,h.aparca);suena(s,'filas',e.x);h.avisa(s,tr('{a} ha llegado: {sitio}.',{a:h.corto(s,e.id),sitio:h.sitio(s,de)}),'bien',e.id);
    if(r)h.releva(s,e,r);
  }
}
