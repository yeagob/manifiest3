import {who} from './gente.js';
import {registrar,conversaciones,agotada} from './dialogo.js';
import {IMPRENTA} from './charlas-imprenta.js';
import {CABEZA} from './charlas-cabeza.js';
import {BARRIO} from './charlas-barrio.js';
import {TRABAJO} from './charlas-trabajo.js';
import {CALLE} from './charlas-calle.js';
import {COMUNES} from './charlas-comunes.js';
import {ACERA} from './charlas-acera.js';
import {MIEDOS} from './charlas-miedos.js';
import {tr} from './idioma.js';
registrar([...IMPRENTA,...CABEZA,...BARRIO,...TRABAJO,...CALLE,...COMUNES,...ACERA]);
export function deLaAcera(p){
  const l=ACERA.filter(q=>q.para===who(p.id).motive),i=p.h%l.length;
  return [l[i],...l].find(q=>!agotada(q,p.dicho||[]))||null;
}
export function conversacionDe(p){
  const c=who(p.id),dicho=p.dicho||[];
  if(c.extra){const l=COMUNES.filter(q=>q.para===(c.kid?'peques':c.motive));return l[p.h%l.length];}
  return conversaciones().find(q=>q.de===p.id&&!q.aparte&&!agotada(q,dicho))||null;
}
export function datosDe(id){
  const c=who(id);if(!c)return {};const m=c.mate&&who(c.mate);
  return {nombre:c.name,pista:c.hint||'',miedo:MIEDOS[c.fear]||'',con:m?m.name:tr('mi gente')};
}
