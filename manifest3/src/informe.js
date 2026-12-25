import {tr} from './idioma.js';
import {who} from './gente.js';
import {boton,esc,foto} from './ficha.js';
import {retrato} from './figura.js';
import {GRADOS,heridos,queLePaso,nombreHerido} from './heridas.js';
const LARGO=24,caras=new Map();
const agente=id=>{if(!caras.has(id))caras.set(id,'<img src="'+retrato(id,120,136,'policia',{fondo:'#a9b3b8',descubierta:true}).toDataURL('image/png')+'" alt="">');return caras.get(id);};
const cara=h=>h.bando==='policia'?agente(h.id):who(h.id)?foto(h.id):'';
const detalle=h=>[h.veces>1?tr('Le dieron {n} veces.',{n:h.veces}):'',h.por?.bando==='policia'&&h.orden===false?tr('Nadie lo ordenó.'):'',h.graba&&who(h.graba)?tr('Lo grabó {name}.',{name:who(h.graba).name}):''].filter(Boolean).join(' ');
const fila=h=>'<div class="grado'+h.grave+'">'+cara(h)+'<span><b>'+esc(nombreHerido(h))+'</b>'+esc(queLePaso(h))+'. <em>'+GRADOS[h.grave]+'</em>'+(detalle(h)?'<small>'+esc(detalle(h))+'</small>':'')+'</span></div>';
const grupo=(t,l,nadie)=>'<section><h3>'+t+' <b>'+l.length+'</b></h3>'+(l.length?'<p class="in-grados">'+[3,2,1].map(g=>[g,l.filter(h=>h.grave===g).length]).filter(q=>q[1]).map(([g,n])=>'<span class="grado'+g+'">'+n+' · '+GRADOS[g]+'</span>').join('')+'</p>'+l.slice(0,LARGO).map(fila).join(''):'<p>'+nadie+'</p>')+(l.length>LARGO?'<p>'+tr('Y {n} más.',{n:l.length-LARGO})+'</p>':'')+'</section>';
function listas(s){
  const h=heridos(s);
  return '<div class="informe">'+grupo(tr('Policías'),h.policia,tr('Ningún agente herido.'))+grupo(tr('Manifestantes'),h.mani,tr('Nadie de la mani está herido.'))+(h.calle.length?grupo(tr('Gente que pasaba'),h.calle,''):'')+'</div>';
}
export const hayHeridos=s=>heridos(s).total>0;
export const informeHtml=s=>'<h2>'+tr('Informe de heridos')+'</h2>'+listas(s)+'<div class="choices row pie">'+boton('diario',tr('Volver al periódico'))+'</div>';
export function cifraHtml(s,n){
  const real=heridos(s).policia.length,max=Math.max(real,s.cops.length),d=n-real;
  const mas=(q,t)=>'<button data-a="heridos:'+q+'" aria-label="'+(q>0?tr('Declarar {n} más',{n:q}):tr('Declarar {n} menos',{n:-q}))+'"'+((q>0?n>=max:n<=0)?' disabled':'')+'>'+t+'</button>';
  return mas(-10,'−10')+mas(-1,'−')+'<output><b>'+n+'</b></output>'+mas(1,'+')+mas(10,'+10')+'<p class="'+(d?'miente':'')+'">'+(d>0?tr('Mientes: son {n} más de los que hay.',{n:d}):d<0?tr('Mientes: callas {n}.',{n:-d}):tr('Es la verdad.'))+'</p>';
}
export const parteDeHeridos=(s,n)=>'<h2>'+tr('El parte de heridos')+'</h2><p>'+tr('Delegación y la prensa esperan una cifra: cuántos de tus agentes están heridos. La firmas tú.')+'</p>'+listas(s)+'<h3>'+tr('Agentes heridos que vas a declarar')+'</h3><div class="in-cifra" role="group">'+cifraHtml(s,n)+'</div><div class="choices row pie">'+boton('firma',tr('Firmar el parte'))+'</div>';
