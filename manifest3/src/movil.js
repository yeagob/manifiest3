import {LEVELS} from './levels.js';
import {lead,get} from './nucleo.js';
import {RED,AQUI,esNoticia,redes,cuenta,publica,quedan,llevaMovil,siguen,frases,sinLeer} from './redes.js';
import {firma} from './prensa.js';
import {conCompartir} from './compartir.js';
import {region,tr} from './idioma.js';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const num=n=>Math.round(n).toLocaleString(region());
const hace=(s,t)=>{const d=Math.max(0,Math.round(s.time-t));return d<8?'ahora':d<60?d+' s':tr('{d} min',{d:Math.floor(d/60)});};
const boton=(a,t,small='',css='',no=false)=>'<button data-a="'+a+'" class="'+css+'"'+(no?' disabled':'')+'><b>'+t+'</b>'+(small?'<small>'+small+'</small>':'')+'</button>';
function post(s,q,img,cara){
  const c=cuenta(q.by),f=q.foto&&img(s,q.foto);
  return '<article class="pr-post"><i class="pr-avatar" style="background-color:'+c.color+(c.id&&cara?';background-image:url('+cara(c.id)+')':'')+'">'+(c.id&&cara?'':esc(c.name[0]))+'</i><div><header><b>'+esc(c.name)+'</b> <span>'+esc(c.user)+' · '+hace(s,q.t)+'</span></header><p>'+esc(q.text)+'</p>'+(f?conCompartir('<img src="'+f+'" alt="'+esc(q.text)+'">',q.foto):'')+(esNoticia(q)?'':'<footer>'+tr('{num} me gusta',{num:num(q.likes)})+'</footer>')+'</div></article>';
}
const lista=(s,l,img,cara,nada)=>l.length?l.slice(0,12).map(q=>post(s,q,img,cara)).join(''):'<p class="pr-nota">'+nada+'</p>';
function muro(s,img,cara){
  const r=redes(s),p=lead(s),v=quedan(s),vive=s.live&&get(s,s.live),fotos=s.photos.filter(f=>!r.publicadas.includes(f.n)&&img(s,f.n)).sort((a,b)=>b.score-a.score).slice(0,4);
  let h='<div class="pr-perfil"><b>'+esc(cuenta(p.id).user)+'</b><span>'+tr('Te siguen {num}',{num:num(siguen(s,p.id))})+'</span></div>';
  if(vive)h+='<div class="pr-vivo"><header><b>'+tr('{name}, en directo',{name:esc(vive.name)})+'</b><span>'+tr('{num} lo ven',{num:num(s.viewers)})+'</span></header>'+r.coment.map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>';
  if(v!==null&&s.viewers>0)h+='<div class="pr-vienen"><span>'+tr('Gente a punto de bajar a la calle')+'</span><i class="meter"><i style="width:'+Math.round(v*100)+'%"></i></i></div>';
  if(publica(p))h+='<div class="choices">'+boton('accion:directo',s.live?tr('Cortar el directo'):tr('Emitir en directo'),s.live?'':tr('Donde pasan cosas, mira mucha más gente.'))+'</div>';
  h+='<div class="pr-hacer">'+boton('movil:subir:0:0',tr('Escribir'))+(p.kid?'':boton('accion:foto',tr('Hacer una foto'),'','',s.photoT>0))+'</div>';
  if(fotos.length)h+='<h3>'+tr('Subir una foto')+'</h3><div class="pr-tira">'+fotos.map(f=>'<button data-a="movil:subir:'+f.n+':0"><img src="'+img(s,f.n)+'" alt="'+esc(f.cap)+'"><small>'+esc(f.cap)+'</small></button>').join('')+'</div>';
  return h+'<h3>'+esc(RED.lema)+'</h3>'+lista(s,r.posts.filter(q=>!esNoticia(q)),img,cara,tr('Aquí nadie ha dicho nada todavía.'));
}
const noticias=(s,img,cara)=>lista(s,redes(s).posts.filter(esNoticia),img,cara,tr('Todavía no hay noticias de la marcha.'));
function subir(s,n,i,img){
  const r=redes(s),p=lead(s),f=n&&s.photos.find(q=>q.n===n),l=frases(s,p,f||null),t=l[i]?i:0,ya=n&&r.publicadas.includes(n),espera=r.pubT>0?r.pubT:l[t]===AQUI?r.convT:0;
  return (f?conCompartir('<img class="pr-grande" src="'+img(s,n)+'" alt="'+esc(f.cap)+'">',n):'')+'<h3>'+tr('¿Qué escribes?')+'</h3><div class="pr-frases">'+l.map((q,j)=>'<button data-a="movil:subir:'+n+':'+j+'" class="'+(j===t?'on':'')+'" aria-pressed="'+(j===t)+'">'+esc(q)+(q===AQUI?'<small>'+tr('Anima a quien está cerca. También lo lee la policía.')+'</small>':'')+'</button>').join('')+'</div>'+(espera>0?'<p class="pr-nota">'+tr('Podrás compartirlo dentro de {espera} s.',{espera:Math.ceil(espera)})+'</p>':'')+'<div class="pr-publicar"><button data-a="compartir:'+n+':'+t+'"'+(ya||espera>0?' disabled':'')+'><b>'+tr('Publicar en {name}',{name:RED.name})+'</b>'+(ya?'<small>'+tr('Ya está subida')+'</small>':'')+'</button></div>';
}
function llamadas(s){
  const l=LEVELS[s.level].calls,p=lead(s);
  return (s.phone>0?'<p class="pr-nota">'+tr('La red va cargada. Podrás llamar en {phone} s.',{phone:Math.ceil(s.phone)})+'</p>':'')+(l.length?'<div class="choices">'+l.map(c=>{const hecho=s.called.includes(c.id),lejos=c.seg>s.seg;return boton('llamar:'+c.id,esc(c.title),hecho?tr('Hecho'):lejos?tr('Más adelante en la ruta'):esc(c.from+'. '+c.text),'',hecho||lejos||s.phone>0);}).join('')+'</div>':'<p class="pr-nota">'+tr('Hoy no hace falta que {name} llame a nadie.',{name:esc(p.name)})+'</p>');
}
export const pestanaDe=(s,tab)=>{const [a]=String(tab||'').split(':');return ['red','noticias','llamadas','subir'].includes(a)?a:!sinLeer(s,'red')&&sinLeer(s,'noticias')?'noticias':'red';};
export function movil(s,tab,img,cara){
  if(!llevaMovil(s))return '<p class="pr-nota">'+tr('{name} no lleva móvil.',{name:esc(lead(s).name)})+'</p><div class="choices">'+boton('close',tr('Volver'))+'</div>';
  const p=lead(s),[a,n,i]=String(tab||'').split(':'),t=pestanaDe(s,a);
  const pes=(k,name,color)=>'<button data-a="movil:'+k+'" class="'+(k===t?'on':'')+'" style="--red-c:'+color+'">'+name+(k!==t&&k!=='llamadas'&&sinLeer(s,k)?'<i>'+sinLeer(s,k)+'</i>':'')+'</button>';
  return '<div class="pr-barra"><b>'+tr('Móvil de {name}',{name:esc(p.name)})+'</b><button data-a="close" aria-label="'+tr('Cerrar el móvil')+'">'+tr('Cerrar')+'</button></div><nav class="pr-tabs">'+pes('red',RED.name,'#2f6f6a')+pes('noticias',tr('Noticias'),'#b7392f')+pes('llamadas',tr('Llamar'),'#4a403c')+'</nav><div class="pr-pantalla">'+(t==='llamadas'?llamadas(s):t==='subir'?subir(s,+n||0,+i||0,img):t==='noticias'?noticias(s,img,cara):muro(s,img,cara))+'</div>';
}
export const pieDeFoto=f=>tr('{cap}. Foto: {firma}.',{cap:f.cap,firma:firma(f)});
