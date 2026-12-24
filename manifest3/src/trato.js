import {who} from './gente.js';
import {LEVELS} from './levels.js';
import {gap,get,block,grupo} from './nucleo.js';
import {tr} from './idioma.js';
const sospechoso=(s,p)=>!!s.infil&&!s.infil.found&&p.b===LEVELS[s.level].infiltrado;
const enMani=p=>p.role==='mani';
export const MOTIVOS_TRATO=tr([
  {id:'enfado',dura:true,si:(s,yo,p)=>(s.enfados?.[p.id]??0)>s.time,frases:['Contigo no tengo nada que hablar.','Me has señalado delante de mi gente.','Déjame en paz un rato.']},
  {id:'fichado',si:(s,yo,p)=>yo.fichado&&['police','papers','charge'].includes(who(p.id).fear)&&!sospechoso(s,p),frases:['Te han visto los agentes. Aléjate un poco.','A ti te están mirando. No me metas en eso.']},
  {id:'prisa',si:(s,yo,p)=>enMani(p)&&((block(s,p.b)?.run??0)>0||p.v>2.6),frases:['¡Luego, que nos quedamos atrás!','Ahora no puedo parar.']},
  {id:'acompanado',si:(s,yo,p)=>{if(!enMani(p)||sospechoso(s,p)||(Math.floor(s.time/20)+p.h)%7)return false;const m=who(p.id).mate,q=m&&get(s,m);return !!q&&gap(p,q)<2.2;},frases:['Espera, que me está contando una cosa.','Un momento, estamos hablando.']}
]);
export function trato(s,yo,p){
  const si={ok:true,motivo:'',frase:''};
  if(!yo||p===yo||p.doubt>0||p.hurt||p.held||grupo(yo).includes(p.id))return si;
  const m=MOTIVOS_TRATO.find(m=>(m.dura||!LEVELS[s.level].calma)&&m.si(s,yo,p));
  return m?{ok:false,motivo:m.id,frase:m.frases[(p.h||0)%m.frases.length]}:si;
}
export const esDuradero=id=>!!MOTIVOS_TRATO.find(m=>m.id===id)?.dura;
