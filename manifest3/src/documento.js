import {who} from './gente.js';
import {dni} from './objetos.js';
import {tr,region} from './idioma.js';
const esc=t=>String(t).replace(/[&<>"']/g,q=>'&#'+q.charCodeAt(0)+';');
const fecha=t=>{const [d,m,a]=t.split(' · ');return new Date(Date.UTC(a,m-1,d)).toLocaleDateString(region(),{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});};
export const puedeAbrir=(s,p)=>{const q=p&&s.people.find(q=>q.id===p.id);return !!q&&q.items.includes('dni');};
export function datos(id){
  const c=who(id);if(!c)return null;const d=dni(id,c);
  return {id,nombre:c.name,numero:d.num,nacimiento:fecha(d.nace),domicilio:d.dir,oficio:c.job,caduca:fecha(d.cad)};
}
const SILUETA='<svg class="dni-foto dni-silueta" viewBox="0 0 90 112" role="img" aria-label="'+tr('Sin fotografía')+'"><path d="M45 17c15 0 21 11 20 25-1 15-9 25-20 25S26 57 25 42c-1-14 5-25 20-25Z"/><path d="M5 112c1-26 14-38 40-38s39 12 40 38Z"/></svg>';
const rotulo=t=>'<div class="dni-rotulo" role="img" aria-label="'+t+'">'+[...t].map((q,i)=>q===' '?'<i class="dni-hueco"></i>':'<b class="dni-letra dni-l'+i%5+'" aria-hidden="true">'+q+'</b>').join('')+'</div>';
const campo=(k,v,c='')=>'<div class="dni-campo'+c+'"><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>';
export function documentoHtml(id,{foto='',nombre=''}={}){
  const d=datos(id);if(!d)return '';if(nombre)d.nombre=nombre;const n='dni-gira-'+esc(id),f=/^(data:image\/|blob:)/.test(foto)?'<img class="dni-foto" src="'+esc(foto)+'" alt="'+tr('Fotografía de {nombre}',{nombre:esc(d.nombre)})+'">':SILUETA;
  return '<section class="dni-doc" aria-label="'+tr('DNI de {nombre}',{nombre:esc(d.nombre)})+'"><input class="dni-gira" type="checkbox" id="'+n+'" aria-label="'+tr('Ver el dorso del DNI')+'"><div class="dni-carta"><div class="dni-vuelta"><div class="dni-cara dni-anverso"><header class="dni-cabeza">'+rotulo(tr('SAN TELMO'))+'<div class="dni-lema">'+tr('Documento de identidad')+'</div></header><div class="dni-cuerpo"><div class="dni-marco">'+f+'</div><dl class="dni-campos">'+campo(tr('Nombre'),d.nombre,' dni-nombre')+campo(tr('Nacimiento'),d.nacimiento)+campo(tr('Número'),d.numero,' dni-numero')+campo(tr('Caduca'),d.caduca)+'</dl></div></div><div class="dni-cara dni-reverso"><div class="dni-prensa" aria-hidden="true"></div><dl class="dni-campos">'+campo(tr('Domicilio'),d.domicilio)+campo(tr('Oficio'),d.oficio)+campo(tr('Número'),d.numero,' dni-numero')+'</dl><div class="dni-pie"><div class="dni-firma"><span>'+esc(d.nombre)+'</span><small>'+tr('Firma')+'</small></div><div class="dni-sello" aria-hidden="true">'+tr('Vive<br>aquí')+'</div></div></div></div><label class="dni-toque" for="'+n+'" aria-hidden="true"></label></div><label class="dni-boton" for="'+n+'" aria-hidden="true"><span class="dni-ida">'+tr('Ver el dorso')+'</span><span class="dni-regreso">'+tr('Ver el anverso')+'</span></label></section>';
}
