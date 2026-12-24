import {block,get,lead,lemaOf} from './nucleo.js';
import {tr} from './idioma.js';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
export const enCabeza=s=>{const a=lead(s),b=block(s,'cabeza');return !!a&&!!b&&a.b==='cabeza'&&Math.abs(a.x-(b.x-2))<14;};
export const ALCANCE_PALO=.53;
const puede=p=>!!p&&p.role!=='gone'&&p.role!=='arrested';
export function portadores(s){
  const b=block(s,'cabeza');if(!b||!b.on)return null;
  if(s.porta!==undefined){const [lejos,cerca]=(s.porta||[]).map(id=>get(s,id));return puede(lejos)&&puede(cerca)&&lejos!==cerca?{lejos,cerca}:null;}
  let lejos=null,cerca=null;for(const p of s.people){if(p.b!==b.id||p.sx>=.5||p.ord!=='fila'||p.hurt||p.held||p.role!=='mani')continue;if(!lejos||p.sy<lejos.sy)lejos=p;if(!cerca||p.sy>cerca.sy)cerca=p;}
  return lejos&&lejos!==cerca?{lejos,cerca}:null;
}
export const telaEn=(q,u)=>({x:q.lejos.x+(q.cerca.x-q.lejos.x)*u+ALCANCE_PALO,y:q.lejos.y+(q.cerca.y-q.lejos.y)*u});
export function sobrePancarta(s,w){
  const q=portadores(s);if(!q||w.y<=.5)return false;const alto=q.cerca.y-q.lejos.y,u=alto?Math.max(0,Math.min(1,(w.y-q.lejos.y)/alto)):0;return Math.abs(w.x-telaEn(q,u).x)<.9;
}
export const pancartaHtml=texto=>{
  const l=String(texto).split(' ');let i=0;
  return '<div class="tela" style="--n:'+Math.max(12,texto.length)+'" role="img" aria-label="'+esc(texto)+'">'+l.map(p=>'<span class="palabra">'+[...p].map(q=>'<b class="l'+(i++*7%5)+'">'+esc(q)+'</b>').join('')+'</span>').join('')+'</div>';
};
export const lemaActual=s=>s.lemaTexto||lemaOf(s).text;
