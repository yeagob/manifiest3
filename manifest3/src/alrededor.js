import {lead,get,gap,grupo,able,mine,block,nameOf,A_VOCES} from './nucleo.js';
import {near} from './sim.js';
import {who} from './gente.js';
export const TOPE=14;
const URGE=['rescue','help','calm'];
const VERBO={rescue:'Rodear',help:'Ayudar',calm:'Escuchar',dario:'Pedir panfletos'};
const cerca=(a,p)=>p!==a&&gap(a,p)<A_VOCES;
const presente=p=>p.role==='mani'||p.role==='calle';
export const hayGente=s=>{const a=lead(s);return !!a&&!a.held&&!a.hurt&&(s.people.some(p=>presente(p)&&cerca(a,p))||s.npcs.some(p=>cerca(a,p)&&near(s,p.id))||s.cars.some(c=>cerca(a,c)&&near(s,c.id)));};
const conversa=p=>p.role==='calle'||able(p)||p.doubt>0;
const porque=p=>presente(p)&&!able(p)?'Acércate un poco más.':'Acabáis de hablar. Espera un poco.';
export function alrededor(s){
  const a=lead(s);if(!a||a.held||a.hurt)return [];
  const suyas=grupo(a),l=[];
  const mete=(p,cara,sitio)=>{
    if(!cerca(a,p))return;const n=near(s,p.id),persona=presente(p);if(!n&&!persona)return;
    const mio=persona&&p.role==='mani'&&suyas.includes(p.id),habla=!!n||persona&&conversa(p);
    l.push({id:p.id,cara,nombre:who(cara)?.name||p.name,sitio,p:persona?p:null,mio,d:gap(a,p),ang:Math.atan2(p.y-a.y,p.x-a.x),k:n?.k||'',urge:!!n&&URGE.includes(n.k),
      verbo:habla&&!a.act?VERBO[n?.k]||'Hablar':'',motivo:a.act?'Termina antes lo que estás haciendo.':habla?'':porque(p),
      llevar:mio&&able(p)&&mine(s,p),dni:mio&&mine(s,p)});
  };
  for(const p of s.people)if(presente(p))mete(p,p.id,suyas.includes(p.id)?'Viene contigo':p.role==='calle'?'Mira desde la acera':nameOf(block(s,p.b)));
  for(const p of s.npcs)mete(p,p.id,p.id==='ferrer'?'Policía':'');
  for(const c of s.cars)if(c.who)mete(c,c.who,'Al volante');
  return l.sort((p,q)=>q.urge-p.urge||q.mio-p.mio||!!q.verbo-!!p.verbo||p.d-q.d).slice(0,TOPE);
}
