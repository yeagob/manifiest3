import {block,lead,lemaOf} from './nucleo.js';
import {lonaX} from './lona.js';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
export const enCabeza=s=>{const a=lead(s),b=block(s,'cabeza');return !!a&&!!b&&a.b==='cabeza'&&Math.abs(a.x-(b.x-2))<14;};
export const sobrePancarta=(s,w)=>{const b=block(s,'cabeza');return !!b&&b.on&&w.y>.5&&Math.abs(w.x-lonaX(b,w.y))<.6;};
export const pancartaHtml=texto=>{
  const l=String(texto).split(' ');let i=0;
  return '<div class="tela" style="--n:'+Math.max(12,texto.length)+'" role="img" aria-label="'+esc(texto)+'">'+l.map(p=>'<span class="palabra">'+[...p].map(q=>'<b class="l'+(i++*7%5)+'">'+esc(q)+'</b>').join('')+'</span>').join('')+'</div>';
};
export const lemaActual=s=>s.lemaTexto||lemaOf(s).text;
