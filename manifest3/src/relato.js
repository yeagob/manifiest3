import {able,holds,bump,log,get,suena} from './nucleo.js';
export const ALCANCE=14;
export const FRENA=8;
const RECIENTE=12;
const GRAVES={piedra:'una piedra contra los escudos',fuego:'un fuego en la calle',cristal:'un escaparate roto',empujon:'un empujón al cordón'};
export const graba=(s,p)=>able(p)&&!p.kid&&(holds(p,'camara')||p.id===s.live||p.pose==='record'||p.act?.k==='foto'||s.photos.some(f=>f.ojo===p.id&&!f.auto&&s.time-f.t<RECIENTE));
export const camaraEn=(s,x,r=FRENA)=>s.people.find(p=>Math.abs(p.x-x)<r&&graba(s,p))||null;
export function registrar(s,quien,x,hecho){
  const c=camaraEn(s,x,ALCANCE);if(quien==='mani'&&!c||s.relato?.primero)return false;
  s.relato={primero:quien,hecho,por:c?.id||'',t:Math.round(s.time)};if(c)suena(s,'foto',c.x);
  if(quien==='policia'){bump(s,'local',8);bump(s,'media',10);log(s,(c?c.name+' lo está grabando':'Lo graban desde los balcones')+': la policía ha cargado primero. La prensa se pone de vuestro lado.','goal');}
  else {bump(s,'local',-7);bump(s,'media',6);log(s,c.name+' ha grabado '+GRAVES[hecho]+' antes de que nadie cargara. La prensa se pone del lado de la policía.','bad');}
  return true;
}
export function entradilla(s){
  const r=s.relato;if(!r?.primero)return '';const c=r.por&&get(s,r.por),firma=c?'La cámara de '+c.name:'';
  return r.primero==='policia'?(firma?firma+' lo prueba':'Los vídeos de los balcones lo prueban')+': la policía cargó primero.':(firma||'Una cámara')+' lo grabó: antes de cualquier carga hubo '+GRAVES[r.hecho]+'.';
}
