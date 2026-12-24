import {tr,region} from './idioma.js';
import {CLASES,lista,pieza,borrar} from './album.js';
import {boton,esc} from './ficha.js';
const VACIO=tr({portada:'La primera portada aún está por imprimir. Llega al final de una mani y elige la foto.',compartida:'Aquí se quedan las fotos que compartes desde el móvil.',dron:'Durante una mani, abre el menú y elige «Dron». Las fotos que hagas se quedan aquí, solo para ti.'});
const CLAVES=Object.keys(CLASES),dia=t=>new Date(t).toLocaleDateString(region(),{day:'numeric',month:'long',year:'numeric'});
export function crearVitrina({abrir,antiguas=()=>[],viendo=()=>true}){
  let urls=[],pestana='portada',turno=0;const limpia=()=>{for(const u of urls)URL.revokeObjectURL(u);urls=[];},url=b=>{if(!b)return '';const u=URL.createObjectURL(b);urls.push(u);return u;};
  const cifras=q=>q.puntos?tr('{puntos} puntos · {gente} personas en pie',{puntos:q.puntos,gente:q.gente}):'';
  const ficha=q=>'<button data-a="album:ver:'+esc(q.id)+'" class="al-'+q.clase+'">'+(q.foto?'<img src="'+url(q.foto)+'" alt="'+esc(q.titulo)+'" loading="lazy">':'')+'<b>'+esc(q.titulo)+'</b><small>'+esc(dia(q.fecha))+'</small></button>';
  const pestanas=()=>'<nav class="al-tabs">'+CLAVES.map(k=>'<button data-a="archive:'+k+'" class="'+(k===pestana?'on':'')+'" aria-pressed="'+(k===pestana)+'">'+CLASES[k]+'</button>').join('')+'</nav>';
  async function abre(cual=''){
    if(CLASES[cual])pestana=cual;const n=++turno,l=await lista(pestana);if(n!==turno)return;limpia();const viejas=pestana==='portada'?antiguas():[];
    abrir('<h2>'+tr('Biblioteca')+'</h2>'+pestanas()+(l.length?'<div class="al-hoja">'+l.map(ficha).join('')+'</div>':viejas.length?'':'<p class="al-vacio">'+VACIO[pestana]+'</p>')+(viejas.length?'<h3>'+tr('Mejores marcas')+'</h3><div class="al-viejas">'+viejas.map(q=>'<p><b>'+esc(q.title)+'</b> '+tr('{puntos} puntos · {gente} personas en pie',{puntos:q.score,gente:q.people})+' · '+esc(q.date)+'</p>').join('')+'</div>':'')+'<div class="choices">'+boton('back',tr('Volver'))+'</div>','archive','wide');
  }
  async function ver(id,seguro=false){
    const n=++turno,q=await pieza(id);if(n!==turno)return;if(!q){abre();return;}limpia();pestana=q.clase;const u=url(q.foto);
    abrir((q.html?q.html.replaceAll('{{foto}}',u):'<figure class="al-grande"><img src="'+u+'" alt="'+esc(q.titulo)+'"><figcaption><b>'+esc(q.titulo)+'</b>'+[q.pie,dia(q.fecha)].filter(Boolean).map(t=>'<span>'+esc(t)+'</span>').join('')+'</figcaption></figure>')+(q.html&&cifras(q)?'<p class="al-cifras">'+esc(dia(q.fecha))+'</p>':'')+
      '<div class="choices row">'+(seguro?boton('album:borra:'+esc(id),tr('Sí, borrarla'))+boton('album:ver:'+esc(id),tr('No, conservarla'),'','alt'):boton('archive:'+q.clase,tr('Volver a la biblioteca'))+boton('album:duda:'+esc(id),tr('Borrar'),'','alt'))+'</div>','archive',q.html?'wide':'al-visor');
  }
  async function manda(a){const [k,...r]=a.split(':'),id=r.join(':');if(k==='ver')ver(id);else if(k==='duda')ver(id,true);else if(k==='borra'){await borrar(id);abre();}}
  return {abre,manda,limpia};
}
