import {who} from './gente.js';
import {LEVELS} from './levels.js';
import {gap,get,block,grupo,has,deMision} from './nucleo.js';
const sospechoso=(s,p)=>!!s.infil&&!s.infil.found&&p.b===LEVELS[s.level].infiltrado;
const enMani=p=>p.role==='mani';
const guia=(s,p)=>grupo(p).map(i=>get(s,i)).find(q=>q&&who(q.id).lid);
export const MOTIVOS_TRATO=[
  {id:'enfado',dura:true,si:(s,yo,p)=>(s.enfados?.[p.id]??0)>s.time,frases:['Contigo no tengo nada que hablar.','Me has señalado delante de mi gente.','Déjame en paz un rato.']},
  {id:'cerrado',dura:true,si:(s,yo,p)=>who(p.id).cerrado&&!sospechoso(s,p),frases:['Ahora no, perdona.','Prefiero ir a mi aire.','No te conozco de nada.','Hoy no tengo ganas de hablar.']},
  {id:'fichado',si:(s,yo,p)=>yo.fichado&&['police','papers','charge'].includes(who(p.id).fear)&&!sospechoso(s,p),frases:['Te han visto los agentes. Aléjate un poco.','A ti te están mirando. No me metas en eso.']},
  {id:'confianza',si:(s,yo,p)=>enMani(p)&&has(p,'tapado')&&!has(yo,'tapado')&&yo.activism<55,frases:['No te he visto nunca por aquí.','Aquí no se habla con cualquiera.']},
  {id:'aparte',si:(s,yo,p)=>enMani(p)&&!deMision(s,p)&&!!who(p.id).extra&&!who(p.id).lid&&grupo(p).length>1,frases:['Nosotras nos organizamos solas.','Vamos a lo nuestro, gracias.'],
    frase:(s,p)=>{const g=guia(s,p);return g?'Habla con '+g.name+', que hoy nos lleva.':'';}},
  {id:'prisa',si:(s,yo,p)=>enMani(p)&&((block(s,p.b)?.run??0)>0||p.v>2.6),frases:['¡Luego, que nos quedamos atrás!','Ahora no puedo parar.']},
  {id:'acompanado',si:(s,yo,p)=>{if(!enMani(p)||sospechoso(s,p)||(Math.floor(s.time/20)+p.h)%7)return false;const m=who(p.id).mate,q=m&&get(s,m);return !!q&&gap(p,q)<2.2;},frases:['Espera, que me está contando una cosa.','Un momento, estamos hablando.']}
];
export function trato(s,yo,p){
  const si={ok:true,motivo:'',frase:''};
  if(!yo||p===yo||p.doubt>0||p.hurt||p.held||grupo(yo).includes(p.id))return si;
  const m=MOTIVOS_TRATO.find(m=>(m.dura||!LEVELS[s.level].calma)&&m.si(s,yo,p));
  return m?{ok:false,motivo:m.id,frase:m.frase?.(s,p)||m.frases[(p.h||0)%m.frases.length]}:si;
}
export const esDuradero=id=>!!MOTIVOS_TRATO.find(m=>m.id===id)?.dura;
