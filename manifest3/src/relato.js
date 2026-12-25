import {able,holds,bump,log,get,suena} from './nucleo.js';
import {tr} from './idioma.js';
export const ALCANCE=14;
export const FRENA=8;
const RECIENTE=12;
const GRAVES=tr({piedra:'una piedra contra los escudos',fuego:'un fuego en la calle',cristal:'un escaparate roto',empujon:'un empujón al cordón'});
export const graba=(s,p)=>able(p)&&!p.kid&&(holds(p,'camara')||p.id===s.live||p.pose==='record'||p.act?.k==='foto'||s.photos.some(f=>f.ojo===p.id&&!f.auto&&s.time-f.t<RECIENTE));
export const camaraEn=(s,x,r=FRENA)=>s.people.find(p=>Math.abs(p.x-x)<r&&graba(s,p))||null;
export function registrar(s,quien,x,hecho){
  const c=camaraEn(s,x,ALCANCE);if(quien==='mani'&&!c||s.relato?.primero)return false;
  s.relato={primero:quien,hecho,por:c?.id||'',t:Math.round(s.time)};if(c)suena(s,'foto',c.x);
  if(quien==='policia'){bump(s,'local',8);bump(s,'media',10);log(s,hecho==='disparo'?tr('Lo graban: la policía ha disparado primero. La prensa se pone de vuestro lado.'):c?tr('{name} lo está grabando: la policía ha cargado primero. La prensa se pone de vuestro lado.',{name:c.name}):tr('Lo graban desde los balcones: la policía ha cargado primero. La prensa se pone de vuestro lado.'),'goal');}
  else {bump(s,'local',-7);bump(s,'media',6);log(s,tr('{name} ha grabado {x} antes de que nadie cargara. La prensa se pone del lado de la policía.',{name:c.name,x:GRAVES[hecho]}),'bad');}
  return true;
}
export function entradilla(s){
  const r=s.relato;if(!r?.primero)return '';const c=r.por&&get(s,r.por),firma=c?tr('La cámara de {name}',{name:c.name}):'';
  return r.primero==='policia'&&r.hecho==='disparo'?tr('Los vídeos lo prueban: la policía disparó primero.'):r.primero==='policia'?(firma?tr('{firma} lo prueba: la policía cargó primero.',{firma}):tr('Los vídeos de los balcones lo prueban: la policía cargó primero.')):tr('{x} lo grabó: antes de cualquier carga hubo {x2}.',{x:firma||tr('Una cámara'),x2:GRAVES[r.hecho]});
}
