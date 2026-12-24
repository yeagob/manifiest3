import {foto,cara,esc} from './ficha.js';
import {who} from './gente.js';
import {NPC} from './cast.js';
import {tr} from './idioma.js';
export function bocadillo({quien,dice='',acota='',yo='',nombre='',oficio=null,gesto=''}){
  const c=NPC[quien]||who(quien)||{};
  return '<div class="habla"><img src="'+cara(quien,gesto)+'" alt=""><div class="texto"><p class="nombre"><b>'+esc(nombre||c.name||'')+'</b> '+esc(oficio??c.job??'')+'</p>'+(yo?'<p class="tuyo"><b>'+tr('Tú')+'</b> '+esc(yo)+'</p>':'')+(acota?'<p class="acota">'+esc(acota)+'</p>':'')+(dice?'<p class="dice">'+esc(dice)+'</p>':'')+'</div></div>';
}
export function charlaHtml(v,yo){
  return '<button class="dejar" data-a="dejar" aria-label="'+tr('Dejar la conversación')+'">×</button>'+bocadillo(v)+(v.nota?'<p class="nota">'+v.nota+'</p>':'')+'<div class="contesta">'+foto(yo)+'<div class="respuestas" aria-label="'+tr('Qué respondes')+'">'+v.ops.map(([t,mas='',no=false],i)=>'<button data-a="ans:'+i+'"'+(no?' disabled':'')+'><kbd>'+(i+1)+'</kbd><span>'+esc(t)+(mas?'<small>'+esc(mas)+'</small>':'')+'</span></button>').join('')+'</div></div>';
}
