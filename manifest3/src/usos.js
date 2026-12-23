import {lead,gap,puedeAtacar} from './nucleo.js';
import {LEVELS} from './levels.js';
import {permitida} from './fijadas.js';
import {destinos} from './cosas.js';
export const RADIO=30;
const FUEGO={ids:['fuego','incendio'],en:['objeto','local'],que:'Elige qué quemar'},LANZA={ids:['piedra','escaparate'],en:['agente','local'],que:'Elige contra qué tirarla'};
export const USOS={
  cacerola:{ids:['cacerola']},bocina:{ids:['bocina']},tiza:{ids:['tiza']},tambor:{ids:['tambor']},musica:{ids:['musica']},ovni:{ids:['ovni']},poema:{ids:['poema']},botiquin:{ids:['botiquin']},pancarta:{ids:['alzar']},bandera:{ids:['alzar']},camara:{ids:['foto']},
  megafono:{ids:['cantar'],pedir:true},panfleto:{ids:['panfletos'],acera:true},
  mechero:FUEGO,liquido:FUEGO,piedra:LANZA,trasto:LANZA,palo:{ids:['escaparate'],en:['local'],que:'Elige qué cristal romper'},flor:{ids:['flor'],en:['agente'],que:'Elige a quién dársela'},
  cartel:{ids:['cartel'],en:['objeto','local','muro','fachada'],que:'Elige dónde pegar el cartel'},spray:{ids:['mural','pintada'],en:['objeto','local','muro','fachada','calzada'],que:'Elige dónde pintar'}
};
export const puedeUsar=(s,k,p=lead(s))=>!!p&&!!USOS[k]?.ids.some(id=>permitida(s,p,id));
export const dianas=(s,k)=>{const u=USOS[k],p=lead(s);return u?.en&&p?destinos(s,u.ids.filter(id=>permitida(s,p,id)),u.en,RADIO):[];};
export const enLaAcera=(s,p=lead(s))=>s.people.filter(q=>q.role==='calle').sort((a,b)=>gap(a,p)-gap(b,p))[0]||null;
export function sinDianas(s,k,p=lead(s)){
  const u=USOS[k];if(u.ids.some(id=>['fuego','escaparate'].includes(id))){
    if(LEVELS[s.level].calma)return 'Hoy la mani es tranquila. Aquí no hace falta.';if(!puedeAtacar(s,p))return p.name+' no se atreve. Prueba con otra persona de tu grupo.';
  }
  if(k==='liquido'&&!p.items.includes('mechero'))return 'Hace falta también un mechero.';
  return k==='flor'?'No hay ningún agente cerca.':'No hay nada cerca donde usarlo.';
}
