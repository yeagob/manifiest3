import {canvas,INK,CREAM,RED} from './paper.js';
import {idioma,tr} from './idioma.js';
export const DIRECCION='https://manifiest3.vercel.app',REPOSITORIO='https://github.com/yeagob/manifiest3',OPINION='';
export const enlaceJuego=()=>DIRECCION+'/'+idioma();
const CORTA=DIRECCION.replace('https://',''),JUEGO=tr('Manifiest: una mani de papel en la que cada persona tiene su historia.');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const ICONOS={
  compartir:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="linea" d="M6 12 18 5.5M6 12l12 6.5"/><circle cx="6" cy="12" r="3.4"/><circle cx="18" cy="5.5" r="3.4"/><circle cx="18" cy="18.5" r="3.4"/></svg>',
  github:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  bicho:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="linea" d="M8.5 6 6 3M15.5 6 18 3M7 11 2.5 8.5M7 14.5H2M7.5 18 3.5 21M17 11l4.5-2.5M17 14.5h5M16.5 18l4 3"/><path d="M8 8a4 4 0 0 1 8 0z"/><path d="M11.2 9.5H7.4C6.8 11 6.6 12.6 6.7 14.2c.2 3.6 1.9 6.3 4.5 6.8zM12.8 9.5h3.8c.6 1.5.8 3.1.7 4.7-.2 3.6-1.9 6.3-4.5 6.8z"/></svg>'
};
const enlace=(url,icono,nombre)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+nombre+'" title="'+nombre+'">'+ICONOS[icono]+'</a>';
export const botonCompartir=(accion,texto='',css='')=>'<button data-a="'+accion+'" class="compartir '+css+'"'+(texto?'':' aria-label="'+tr('Compartir')+'" title="'+tr('Compartir')+'"')+'>'+ICONOS.compartir+(texto?'<b>'+texto+'</b>':'')+'</button>';
export const formulario=(version='',url=OPINION)=>url.replace(/VERSION/,encodeURIComponent(version));
export const enlacesPortada=(opinion='')=>'<nav class="enlaces" aria-label="'+tr('Compartir y colaborar')+'">'+botonCompartir('enviar:juego')+enlace(REPOSITORIO,'github',tr('Código en GitHub'))+(opinion?enlace(opinion,'bicho',tr('Dar tu opinión')):'')+'</nav>';
export const conCompartir=(imagen,n)=>'<span class="con-compartir">'+imagen+botonCompartir('enviar:foto:'+n)+'</span>';
export const mensaje=texto=>texto+' '+enlaceJuego();
export function canales(titulo,texto){
  const m=encodeURIComponent(mensaje(texto)),t=encodeURIComponent(texto),u=encodeURIComponent(enlaceJuego());
  return [['WhatsApp','https://wa.me/?text='+m],['Telegram','https://t.me/share/url?url='+u+'&text='+t],['X','https://x.com/intent/post?text='+t+'&url='+u],['Facebook','https://www.facebook.com/sharer/sharer.php?u='+u],['Bluesky','https://bsky.app/intent/compose?text='+m],[tr('Correo'),'mailto:?subject='+encodeURIComponent(titulo)+'&body='+m]];
}
export function partir(texto,ancho,mide){
  const l=[];let a='';
  for(const w of String(texto).split(/\s+/).filter(Boolean)){const b=a?a+' '+w:w;if(a&&mide(b)>ancho){l.push(a);a=w;}else a=b;}
  return a?[...l,a]:l;
}
const cargar=url=>new Promise((si,no)=>{const i=new Image();i.onload=()=>si(i);i.onerror=()=>no(Error('imagen'));i.src=url;});
const SERIF='Georgia, "Times New Roman", serif',SANS='Arial, Helvetica, sans-serif';
function sello(c,y,W,h){
  c.fillStyle=INK;c.fillRect(0,y,W,h);c.textBaseline='middle';c.fillStyle=CREAM;c.textAlign='left';c.font='900 '+h*.5+'px '+SANS;c.fillText('MANIFIEST!',W*.04,y+h*.53);
  c.textAlign='right';c.font='700 '+h*.4+'px '+SANS;c.fillText(CORTA,W*.96,y+h*.53);c.textAlign='left';c.textBaseline='alphabetic';
}
export async function laminaFoto(url,pie=''){
  const i=await cargar(url),W=1080,h=Math.round(W*i.naturalHeight/i.naturalWidth),mide=canvas(1,1).getContext('2d');mide.font='700 32px '+SERIF;
  const l=partir(pie,W-86,t=>mide.measureText(t).width),alto=l.length?l.length*42+38:0,o=canvas(W,h+alto+76),c=o.getContext('2d');
  c.fillStyle=CREAM;c.fillRect(0,0,W,o.height);c.drawImage(i,0,0,W,h);c.fillStyle=INK;c.font=mide.font;l.forEach((t,n)=>c.fillText(t,43,h+50+n*42));sello(c,h+alto,W,76);return o;
}
export async function laminaPortada(d){
  const W=1080,M=60,A=W-2*M,i=d.foto?await cargar(d.foto):null,o=canvas(W,2400),c=o.getContext('2d');let y=0;
  const escribe=(texto,letra,alto,antes=0,x=M,ancho=A)=>{c.font=letra;y+=antes;for(const t of partir(texto,ancho,q=>c.measureText(q).width)){y+=alto;c.fillText(t,x,y);}};
  c.fillStyle=CREAM;c.fillRect(0,0,W,o.height);c.fillStyle=INK;
  c.textAlign='center';c.font='900 94px '+SERIF;c.fillText(tr('La Voz del Barrio'),W/2,124,A);c.textAlign='left';c.fillRect(M,152,A,5);c.fillRect(M,162,A,3);
  c.font='26px '+SERIF;c.fillText('San Telmo',M,200);c.textAlign='center';c.fillText(d.mision,W/2,200);c.textAlign='right';c.fillText(tr('Edición de mañana'),W-M,200);c.textAlign='left';c.fillRect(M,216,A,2);y=222;
  escribe(d.titular,'900 92px '+SERIF,92,14);
  if(d.entradilla){const a=y+30;c.fillStyle=INK;escribe(d.entradilla,'italic 700 34px '+SERIF,44,26,M+26,A-26);c.fillStyle=RED;c.fillRect(M,a,8,y-a+10);c.fillStyle=INK;}
  if(i){
    const h=Math.round(A*i.naturalHeight/i.naturalWidth);y+=36;c.save();c.beginPath();c.rect(M,y,A,h);c.clip();c.drawImage(i,M,y,A,h);
    c.globalCompositeOperation='saturation';c.globalAlpha=.7;c.fillStyle='#808080';c.fillRect(M,y,A,h);c.globalCompositeOperation='multiply';c.globalAlpha=.3;c.fillStyle='#e8cf9c';c.fillRect(M,y,A,h);c.restore();y+=h;
    escribe(d.pie,'italic 25px '+SERIF,33,8);
  }
  for(const t of d.cuerpo.slice(0,2))escribe(t,'31px '+SERIF,43,18);
  y+=44;const f=canvas(W,y+76),g=f.getContext('2d');g.drawImage(o,0,0);sello(g,y,W,76);return f;
}
const pasar=(lienzo,tipo)=>new Promise((si,no)=>lienzo.toBlob(b=>b?si(b):no(Error('imagen')),tipo,.9));
export function crearCompartir({sonar=()=>{}}={}){
  const e=document.createElement('div');e.id='compartir';e.hidden=true;e.innerHTML='<section class="papel" role="dialog" aria-modal="true" aria-label="'+tr('Compartir')+'"></section>';document.body.append(e);
  const caja=e.firstChild;let turno=0,datos=null,foco=null,vista='';
  const dedo=matchMedia('(pointer:coarse)').matches,puede=d=>{try{return !!navigator.share&&(!navigator.canShare||navigator.canShare(d));}catch{return false;}};
  const paquete=d=>{const f=d.jpg&&{files:[new File([d.jpg],d.nombre+'.jpg',{type:'image/jpeg'})],title:d.titulo,text:mensaje(d.texto)};return f?puede(f)?f:null:puede({title:d.titulo,text:d.texto,url:enlaceJuego()})?{title:d.titulo,text:d.texto,url:enlaceJuego()}:null;};
  function cierra(){if(e.hidden)return;turno++;e.hidden=true;caja.innerHTML='';datos=null;if(vista)URL.revokeObjectURL(vista);vista='';foco?.focus?.({preventScroll:true});foco=null;}
  const dice=t=>{const p=caja.querySelector('[role=status]');if(p)p.textContent=t;};
  function panel(d){
    const b=(k,t)=>'<button data-c="'+k+'"><b>'+t+'</b></button>',conCopia=!!(navigator.clipboard?.write&&window.ClipboardItem);datos=d;if(vista)URL.revokeObjectURL(vista);vista=d.jpg?URL.createObjectURL(d.jpg):'';
    caja.innerHTML='<h2>'+tr('Compartir')+'</h2>'+(vista?'<img src="'+vista+'" alt="'+esc(d.texto)+'">':'<p>'+esc(d.texto)+'</p>')+'<div class="opciones">'+(paquete(d)?b('sistema',dedo?tr('Elegir aplicación'):tr('Aplicaciones de este equipo')):'')+(d.jpg?(conCopia?b('copiar',tr('Copiar imagen')):'')+b('guardar',tr('Guardar imagen')):'')+b('enlace',tr('Copiar enlace'))+'</div><p>'+(d.jpg?tr('Estas páginas reciben el texto y el enlace. Para añadir la imagen, cópiala o guárdala antes.'):tr('O directamente en:'))+'</p><div class="opciones canales">'+canales(d.titulo,d.texto).map(([n,u])=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+n+'</a>').join('')+'</div><p role="status"></p><button data-c="cerrar" class="cerrar">'+tr('Cerrar')+'</button>';
    if(e.hidden){foco=document.activeElement;e.hidden=false;sonar('paper');}caja.scrollTop=0;caja.querySelector('button').focus({preventScroll:true});
  }
  async function sistema(d){
    const p=paquete(d);if(!p)return false;
    try{await navigator.share(p);return true;}catch(x){return ['AbortError','InvalidStateError'].includes(x.name);}
  }
  async function compartir({titulo='Manifiest',texto=JUEGO,nombre='manifiest',imagen=null}={}){
    const n=++turno,d={titulo,texto,nombre,jpg:null,lienzo:null};
    if(imagen)try{d.lienzo=await imagen();d.jpg=await pasar(d.lienzo,'image/jpeg');}catch{d.lienzo=d.jpg=null;}
    if(n!==turno)return;if(dedo&&await sistema(d))return;if(n===turno)panel(d);
  }
  async function copiar(){try{await navigator.clipboard.write([new ClipboardItem({'image/png':pasar(datos.lienzo,'image/png')})]);dice(tr('Imagen copiada. Ya puedes pegarla.'));}catch{dice(tr('El navegador no deja copiar la imagen. Prueba con «Guardar imagen».'));}}
  async function copiarEnlace(){
    try{await navigator.clipboard.writeText(enlaceJuego());dice(tr('Enlace copiado.'));}catch{const t=document.createElement('textarea');t.value=enlaceJuego();caja.append(t);t.select();let si=false;try{si=document.execCommand('copy');}catch{}t.remove();dice(si?tr('Enlace copiado.'):tr('Cópialo de aquí: {enlace}',{enlace:enlaceJuego()}));}
  }
  function guardar(){const a=document.createElement('a');a.href=vista;a.download=datos.nombre+'.jpg';document.body.append(a);a.click();a.remove();dice(tr('Imagen guardada en las descargas.'));}
  const manda={cerrar:cierra,copiar,guardar,enlace:copiarEnlace,async sistema(){const d=datos;if(await sistema(d)){if(d===datos)cierra();}else dice(tr('No se ha podido abrir. Prueba con otra opción.'));}};
  let fuera=false;e.addEventListener('pointerdown',q=>{fuera=q.target===e;});
  e.addEventListener('click',q=>{q.stopPropagation();const b=q.target.closest('[data-c]');if(b)manda[b.dataset.c]();else if(fuera&&q.target===e)cierra();fuera=false;});
  addEventListener('keydown',q=>{
    if(e.hidden)return;q.stopImmediatePropagation();if(q.code==='Escape'){q.preventDefault();cierra();return;}if(q.code!=='Tab')return;
    const l=[...caja.querySelectorAll('button,a')],a=l.indexOf(document.activeElement);if(q.shiftKey?a<1:a<0||a===l.length-1){q.preventDefault();l.at(q.shiftKey?-1:0).focus();}
  },true);
  return {compartir,cierra,get abierto(){return !e.hidden;}};
}
