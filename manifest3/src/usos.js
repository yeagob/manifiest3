import {lead,gap,puedeAtacar} from './nucleo.js';
import {LEVELS} from './levels.js';
import {destinos} from './cosas.js';
import {tr} from './idioma.js';
export const RADIO=30;
const FUEGO={ids:['fuego','incendio'],en:['objeto','local'],que:tr('Elige qué quemar')},LANZA={ids:['piedra','escaparate'],en:['agente','local'],que:tr('Elige contra qué tirarla')};
export const USOS=tr({
  cacerola:{ids:['cacerola']},bocina:{ids:['bocina']},tiza:{ids:['tiza']},tambor:{ids:['tambor']},musica:{ids:['musica']},ovni:{ids:['ovni']},poema:{ids:['poema']},botiquin:{ids:['botiquin']},pancarta:{ids:['alzar']},bandera:{ids:['alzar']},camara:{ids:['foto']},
  megafono:{ids:['cantar'],pedir:true},panfleto:{ids:['panfletos'],acera:true},
  mechero:FUEGO,liquido:FUEGO,piedra:LANZA,trasto:LANZA,palo:{ids:['escaparate'],en:['local'],que:'Elige qué cristal romper'},flor:{ids:['flor'],en:['agente'],que:'Elige a quién dársela'},
  cartel:{ids:['cartel'],en:['objeto','local','muro','fachada'],que:'Elige dónde pegar el cartel'},spray:{ids:['mural','pintada'],en:['objeto','local','muro','fachada','calzada'],que:'Elige dónde pintar'}
});
export const puedeUsar=(s,k,p=lead(s))=>!!p&&!!USOS[k];
export const dianas=(s,k)=>{const u=USOS[k],p=lead(s);return u?.en&&p?destinos(s,u.ids,u.en,RADIO):[];};
export const enLaAcera=(s,p=lead(s))=>s.people.filter(q=>q.role==='calle').sort((a,b)=>gap(a,p)-gap(b,p))[0]||null;
export function sinDianas(s,k,p=lead(s)){
  const u=USOS[k];if(u.ids.some(id=>['fuego','escaparate'].includes(id))){
    if(LEVELS[s.level].calma)return tr('Hoy la mani es tranquila. Aquí no hace falta.');if(!puedeAtacar(s,p))return tr('{name} no se atreve. Prueba con otra persona de tu grupo.',{name:p.name});
  }
  if(k==='liquido'&&!p.items.includes('mechero'))return tr('Hace falta también un mechero.');
  return k==='flor'?tr('No hay ningún agente cerca.'):tr('No hay nada cerca donde usarlo.');
}
