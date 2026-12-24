import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
import {RUTAS,optOf} from './rutas.js';
import {LEN,block,column,total} from './nucleo.js';
export const LINEA=60;
export const CALMA=48;
export const CARGA=88;
const REINCIDE=150,CERCA=16,FRENTE=40,MARGEN=4,LIBRE=3;
export const calles=s=>RUTAS[s.level].flatMap((g,i)=>optOf(s,i).via?.cruces||[]).map(c=>({x:c.x,w:c.w,name:c.name,lado:c.lado}));
export function analizar(s){
  const L=LEVELS[s.level],col=column(s),u=col[col.length-1],cabeza=block(s,'cabeza').x,cola=u.x-u.len,cerrado=!!L.cordon&&!s.open&&cabeza>L.cordon-FRENTE;
  const laterales=calles(s).filter(c=>c.x>cola&&c.x<cabeza+CERCA&&(!cerrado||c.x<L.cordon-LIBRE)).map(c=>({por:'lateral',...c}));
  return {cola,cabeza,cerrado,plantada:cerrado&&cabeza>L.cordon-CERCA,gente:total(s),tension:s.tension,reincide:s.time-s.ultima<REINCIDE,
    salidas:[{por:'detras',x:cola-MARGEN},...laterales,...cerrado?[]:[{por:'delante',x:Math.min(LEN(s),cabeza+MARGEN)}]]};
}
export const entradas=l=>l.salidas.filter(q=>q.por==='lateral'&&q.x>l.cola+MARGEN&&q.x<l.cabeza-MARGEN);
export function encierra(l,{k,lado,x}){
  const hay=por=>l.salidas.some(q=>q.por===por);
  if(lado==='lados'){
    if(k!=='disolver')return tr('A los lados solo se entra para disolver.');
    if(!entradas(l).some(q=>q.x===x))return tr('No hay una calle lateral por la que entrar.');
    return hay('delante')||l.salidas.some(q=>q.por==='lateral'&&q.x>x+LIBRE)?'':tr('La gente de delante no tendría por dónde salir.');
  }
  if(lado==='detras'&&k!=='escoltar'&&!hay('delante'))return tr('Con la calle cortada delante, empujar desde atrás encierra a la gente.');
  return hay('detras')?'':tr('La gente no tendría por dónde salir.');
}
export function opciones(s,l=analizar(s)){
  return [{k:'escoltar',lado:'detras'},{k:'linea',lado:'detras'},{k:'cargar',lado:'detras'},{k:'cargar',lado:'delante'},...entradas(l).map(q=>({k:'disolver',lado:'lados',x:q.x,calle:q.name}))].map(o=>({...o,pega:encierra(l,o)}));
}
export const cercana=(l,x)=>l.filter(o=>o.k==='disolver'&&!o.pega).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]||null;
export function decidir(s,l=analizar(s)){
  const o=opciones(s,l),vale=(k,lado)=>o.find(q=>q.k===k&&q.lado===lado&&!q.pega);
  if(l.tension>=CARGA)return l.reincide&&cercana(o,s.eye)||vale('cargar','detras')||vale('cargar','delante');
  if(s.fila?l.tension>=CALMA:l.tension>=LINEA)return vale('linea','detras')||vale('escoltar','detras');
  return vale('escoltar','detras');
}
export const escape=(l,x,dir)=>l.salidas.filter(q=>(q.x-x)*dir>LIBRE).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]||null;
