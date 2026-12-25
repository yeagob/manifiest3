import {tr} from './idioma.js';
import {clamp} from './nucleo.js';
import {who} from './gente.js';
import {AGENTES} from './agentes.js';
export const MARGEN=2;
export const GRADOS=tr({1:'Leve',2:'Necesita cura',3:'Grave'});
const GOLPE=tr({porra:'Porrazo',escudo:'Golpe de escudo',pelota:'Pelota de goma',gas:'Gas lacrimógeno',piedra:'Pedrada',trasto:'Golpe de un objeto lanzado',empujon:'Empujón',caida:'Golpe al caer',fuego:'Quemadura'});
const ZONA=tr({cabeza:'en la cabeza',ojo:'en un ojo',torso:'en el torso',brazo:'en un brazo',pierna:'en una pierna',pulmones:'en los pulmones'});
export const queLePaso=h=>{const golpe=GOLPE[h.con]||tr('Golpe');return ZONA[h.zona]?tr('{golpe} {zona}',{golpe,zona:ZONA[h.zona]}):golpe;};
export const nombreHerido=h=>(h.bando==='policia'?AGENTES[h.id]?.name:who(h.id)?.name)||(h.bando==='policia'?tr('Agente'):tr('Una persona'));
export function heridos(s){
  const l=new Map();
  for(const q of s.impactos||[]){
    const k=q.a.bando+' '+q.a.id,h=l.get(k);
    if(!h){l.set(k,{bando:q.a.bando,id:q.a.id,con:q.con,zona:q.zona,grave:q.grave,orden:q.orden,por:q.por,t:q.t,graba:q.graba||'',veces:1});continue;}
    h.veces++;h.graba||=q.graba||'';if(q.grave>h.grave)Object.assign(h,{con:q.con,zona:q.zona,grave:q.grave,orden:q.orden,por:q.por,t:q.t});
  }
  const todos=[...l.values()].sort((a,b)=>b.grave-a.grave||a.t-b.t),de=b=>todos.filter(h=>h.bando===b);
  return {policia:de('policia'),mani:de('mani'),calle:de('calle'),total:todos.length};
}
export const caidos=l=>l.filter(h=>h.grave>1).length;
export const graves=l=>l.filter(h=>h.grave>2).length;
export const margen=real=>Math.max(MARGEN,Math.round(real*.1));
export function firmar(s,n){
  const m=s.mando;if(!s.ended||m.parte||!Number.isFinite(n))return false;
  const l=heridos(s).policia,real=l.length,declara=clamp(Math.round(n),0,Math.max(real,s.cops.length)),d=declara-real;
  const graba=d<0?l.find(h=>h.graba)?.graba||'':'';
  m.parte={declara,real,miente:d>0?'infla':d<0?'calla':'',graba,desmentido:Math.abs(d)>margen(real)||!!graba};return true;
}
const comunica=n=>n===1?tr('La policía comunica un agente herido.'):n?tr('La policía comunica {n} agentes heridos.',{n}):tr('La policía no comunica ningún agente herido.');
const atiende=n=>n===1?tr('Emergencias solo ha atendido a un agente.'):n?tr('Emergencias ha atendido a {n} agentes.',{n}):tr('Emergencias no ha atendido a ningún agente.');
export function versionOficial(s){
  const p=s.mando?.parte;if(!p)return '';
  if(!p.desmentido)return comunica(p.declara)+(p.miente==='infla'?' '+tr('Emergencias no da cifras.'):'');
  const g=p.graba&&who(p.graba)?.name;return comunica(p.declara)+' '+(g?tr('Un vídeo de {name} enseña a un agente en el suelo.',{name:g})+' ':'')+atiende(p.real);
}
export function lineasDeHeridos(s){
  const {mani,calle}=heridos(s),l=[...mani,...calle],n=l.length,g=graves(l),ojos=l.filter(h=>h.con==='pelota'&&h.zona==='ojo').length;
  return [n===1?tr('Una persona resultó herida en la calle.'):n?tr('{n} personas resultaron heridas en la calle.',{n}):'',
    g===1?tr('Una sigue en el hospital.'):g?tr('{n} siguen en el hospital.',{n:g}):'',
    ojos===1?tr('Una puede perder un ojo por una pelota de goma.'):ojos?tr('{n} pueden perder un ojo por las pelotas de goma.',{n:ojos}):''].filter(Boolean);
}
export function loFirmado(s){
  const p=s.mando?.parte;if(!p)return '';
  if(!p.miente)return tr('Firmaste la cifra real de agentes heridos.');
  return tr('Agentes heridos que firmaste: {n}. Los que había: {real}.',{n:p.declara,real:p.real})+' '+(p.desmentido?tr('La prensa lo ha contado.'):tr('Nadie lo ha comprobado.'));
}
