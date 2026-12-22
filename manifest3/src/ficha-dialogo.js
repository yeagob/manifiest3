import {foto,esc,boton} from './ficha.js';
import {who} from './gente.js';
import {NPC} from './cast.js';
export function bocadillo({quien,dice='',acota='',yo='',nombre='',oficio=null}){
  const c=NPC[quien]||who(quien)||{};
  return '<div class="habla">'+foto(quien)+'<div class="texto"><p class="nombre"><b>'+esc(nombre||c.name||'')+'</b> '+esc(oficio??c.job??'')+'</p>'+(yo?'<p class="tuyo"><b>Tú</b> '+esc(yo)+'</p>':'')+(acota?'<p class="acota">'+esc(acota)+'</p>':'')+(dice?'<p class="dice">'+esc(dice)+'</p>':'')+'</div></div>';
}
export const dialogoHtml=v=>'<button class="dejar" data-a="dejar" aria-label="Dejar la conversación">×</button>'+bocadillo(v)+'<div class="choices respuestas" aria-label="Qué respondes">'+v.opciones.map((t,i)=>boton('ans:'+i,esc(t))).join('')+'</div>';
