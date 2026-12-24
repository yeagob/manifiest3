import {FEARS} from './cast.js';
import {who} from './gente.js';
import {OBJETOS,compartible} from './objetos.js';
import {documentoHtml,puedeAbrir} from './documento.js';
import {sinLeer} from './redes.js';
import {get,lead,block,able,isActivist,mine,nameOf,queda,grupo,animo} from './nucleo.js';
import {ficha as inventario} from './inventario.js';
import {pistasDe,nombreDni} from './infiltrado.js';
import {trato} from './trato.js';
import {puedeUsar} from './usos.js';
import {estadosDe,iconosDe} from './estados.js';
import {retrato,icono as pintarIcono} from './figura.js';
import {tr} from './idioma.js';
export const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
export const boton=(a,t,small='',css='',dis=false)=>'<button data-a="'+a+'" class="'+css+'"'+(dis?' disabled':'')+'><b>'+t+'</b>'+(small?'<small>'+small+'</small>':'')+'</button>';
const FONDO=['#c9b98d','#c59a72','#a9b3a4','#c4a05a','#b3a0a0'],caras=new Map(),dibujos=new Map();
export function cara(id,gesto=''){
  const k=id+' '+gesto;if(caras.has(k)){const u=caras.get(k);caras.delete(k);caras.set(k,u);return u;}
  const u=retrato(id,180,204,id==='ferrer'?'policia':'',{fondo:FONDO[id.length%5],gesto}).toDataURL('image/png');
  caras.set(k,u);if(caras.size>120)caras.delete(caras.keys().next().value);return u;
}
export const icono=k=>{if(!dibujos.has(k))dibujos.set(k,'<img class="icono" alt="" src="'+pintarIcono(k,96).toDataURL('image/png')+'">');return dibujos.get(k);};
export const foto=(id,n='')=>'<img src="'+cara(id)+'" alt="'+esc(n)+'">';
const barra=(n,v,css)=>'<span>'+n+'</span><i class="meter '+css+'"><i style="width:'+Math.round(v)+'%"></i></i>';
const medidas=p=>'<div class="stats cuatro">'+[[tr('Energía'),p.energy,'a'],[tr('Miedo'),p.fear,'d'],[tr('Activismo'),animo(p),'b'],[tr('Valor'),p.valor,'c']].map(q=>'<div>'+barra(...q)+'</div>').join('')+'</div>';
export function estado(s,p){
  if(p.role==='gone')return tr('Se ha ido a casa');if(p.role==='arrested')return tr('En comisaría');if(p.role==='calle')return tr('Mira desde la acera');
  return estadosDe(s,p,1)[0]?.name||tr('En pie');
}
const objeto=(p,k,on)=>'<button data-a="obj:'+p.id+'|'+k+'" class="objeto'+(on?' on':'')+'">'+icono(k)+'<span>'+OBJETOS[k].name+'</span>'+(OBJETOS[k].uses>1?'<i class="queda">'+queda(p,k)+'</i>':'')+'</button>';
export const tuya=(s,p)=>!!p&&(p.id===lead(s)?.id||p.role==='mani'&&mine(s,p));
const abre=(p,k)=>k==='movil'?'movil:redes':k==='dni'?'ficha:'+p.id:'usar:'+p.id+'|'+k;
export const llevaHtml=(s,p,usando='')=>p.items.map(k=>'<button data-a="'+abre(p,k)+'"'+(k===usando?' class="usando"':'')+' title="'+OBJETOS[k].name+'" aria-label="'+OBJETOS[k].name+'">'+icono(k)+(OBJETOS[k].uses>1?'<i class="queda">'+queda(p,k)+'</i>':'')+(k==='movil'&&sinLeer(s)>0?'<i class="queda nuevo">'+Math.min(99,sinLeer(s))+'</i>':'')+'</button>').join('');
export function mini(s,usando=''){
  const p=lead(s),c=who(p.id),b=block(s,p.b),g=grupo(p).filter(i=>i!==p.id).map(i=>get(s,i)).filter(q=>q&&q.role==='mani');
  return '<button class="yo" data-a="ficha:'+p.id+'" aria-label="'+tr('Ver el DNI de {name}',{name:c.name})+'">'+foto(p.id)+'<span class="quien"><i>'+tr('Manejas a')+'</i><b>'+c.name+'</b><small>'+(b?nameOf(b):'')+'</small><em>'+iconosDe(s,p)+'<span>'+estado(s,p)+'</span></em></span></button>'+
    medidas(p)+
    '<div class="lleva" aria-label="'+tr('Lo que lleva')+'">'+llevaHtml(s,p,usando)+'</div>'+
    (g.length?'<div class="gente"><small>'+tr('Viene con')+'</small>'+g.slice(0,5).map(q=>'<button data-a="llevar:'+q.id+'" title="'+tr('Manejar a {name}',{name:q.name})+'" aria-label="'+tr('Manejar a {name}',{name:q.name})+'" class="'+(q.doubt>0?'duda':'')+'">'+foto(q.id)+'</button>').join('')+'</div>':'<div class="gente sola"><small>'+tr('Ha venido por su cuenta')+'</small></div>');
}
function detalle(s,p,k){
  const O=OBJETOS[k],yo=p.id===lead(s)?.id,o=inventario(s,p).find(q=>q.id===k);let t='<div class="detalle"><div class="grande">'+icono(k)+'</div><div><b>'+O.name+'</b><p>'+O.text+'</p>';
  if(k==='movil'&&yo)t+='<div class="choices row">'+boton('movil:redes',tr('Abrir el móvil'))+'</div>';
  if(yo&&able(p)&&compartible(k))t+='<p class="paso">'+tr('Para dárselo a alguien, arrástralo desde la calle hasta esa persona.')+'</p>';
  else t+='<p class="locked">'+o.motivo+'.</p>';
  const usa=yo&&able(p)&&puedeUsar(s,k,p),suelta=yo&&able(p)&&compartible(k);if(usa||suelta)t+='<div class="choices row">'+(usa?boton('usar:'+p.id+'|'+k,tr('Usar')):'')+(suelta?boton('soltar:'+k,tr('Dejar en el suelo'),'','alt'):'')+'</div>';
  return t+'</div></div>';
}
export function ficha(s,id,k=''){
  const p=get(s,id),c=who(id),b=block(s,p.b),g=grupo(p).filter(i=>i!==id),sabe=p.known>0||p.faced||p.doubt>0,dentro=p.role==='mani',item=k&&p.items.includes(k)?k:'';
  const cabeza=puedeAbrir(s,p)?documentoHtml(id,{foto:cara(id),nombre:nombreDni(s,p)}):'<div class="who">'+foto(id,c.name)+'<div><h2>'+c.name+', '+c.age+'</h2><p class="linea">'+c.job+'</p><p class="linea">'+tr('No lleva el DNI encima.')+'</p></div></div>';
  return cabeza+'<div class="ahora"><p class="linea">'+(b?'<b>'+nameOf(b)+'</b> · ':'')+estado(s,p)+(c.salary?' · '+tr('{salary} € al mes',{salary:c.salary}):'')+(isActivist(p)?' · '+tr('activista'):'')+(p.fichado?' · '+tr('tiene ficha policial'):'')+'</p>'+(dentro?'<div class="stats">'+barra(tr('Energía'),p.energy,'a')+barra(tr('Valor'),p.valor,'c')+barra(tr('Activismo'),animo(p),'b')+barra(tr('Miedo'),p.fear,'d')+'</div>':'')+'</div>'+(dentro?'<h3>'+tr('Lleva encima')+'</h3>'+(p.items.length?'<div class="inventario">'+p.items.map(q=>objeto(p,q,q===item)).join('')+'</div>':'<p>'+tr('Nada que se vea.')+'</p>')+(item?detalle(s,p,item):''):'')+(pistasDe(s,p).length?'<h3>'+tr('En lo que te has fijado')+'</h3>'+pistasDe(s,p).map(q=>'<p class="frag">'+q.texto+'</p>').join(''):'')+'<h3>'+tr('Viene con')+'</h3>'+(g.length?'<div class="dar">'+g.map(i=>{const q=get(s,i);return '<button data-a="ficha:'+i+'"'+(tuya(s,q)?'':' disabled')+'>'+foto(i,who(i).name)+'<span>'+who(i).name+'</span></button>';}).join('')+'</div>':'<p>'+tr('Ha venido por su cuenta.')+'</p>')+'<h3>'+tr('Por qué lucha')+'</h3><p>'+(!sabe?'<span class="locked">'+tr('Habla para descubrirlo.')+'</span>':c.why)+'</p><h3>'+tr('Qué teme')+'</h3><p>'+(sabe?'<b>'+FEARS[c.fear].name+'.</b> «'+c.fearText+'»'+(p.faced?' '+tr('Hoy lo ha mirado de frente.'):''):'<span class="locked">'+tr('Aún no te lo ha contado.')+'</span>')+'</p><h3>'+tr('Su historia')+'</h3>'+c.story.map((t,i)=>i<p.known?'<p class="frag">'+t+'</p>':'<p class="frag locked">'+tr('Un recorte que aún no has leído.')+'</p>').join('')+'<div class="choices row pie">'+(id!==lead(s)?.id&&dentro&&able(p)&&mine(s,p)?boton('llevar:'+id,tr('Manejar a {name}',{name:c.name}),tr('Pasas a ser esta persona')):'')+boton('close',tr('Volver a la calle'),'','alt')+'</div>';
}
const verbo=p=>p.hurt?tr('Ayudar'):p.doubt>0?tr('Escuchar'):p.held?tr('Rodear'):tr('Interactuar');
const lista=l=>l.length>1?tr('{varios} y {ultimo}',{varios:l.slice(0,-1).join(', '),ultimo:l.at(-1)}):l[0];
function detalles(s,p,mia){
  const c=who(p.id),b=block(s,p.b),g=grupo(p).filter(i=>i!==p.id&&get(s,i)).map(i=>esc(who(i).name)),hace=estadosDe(s,p).map(e=>e.name),dentro=p.role==='mani',sabe=p.known>0||p.faced||p.doubt>0;
  const l=[dentro&&b?[tr('Va en'),mia?tr('{bloque}, en tu grupo',{bloque:esc(nameOf(b))}):tr('{bloque}, por su cuenta',{bloque:esc(nameOf(b))})]:null,g.length?[tr('Viene con'),lista(g)]:[tr('Viene'),tr('sin compañía')],hace.length?[tr('Ahora'),hace.join(' · ')]:null,...(sabe?[[tr('Lucha por'),c.why],[tr('Teme'),FEARS[c.fear].name]]:[[tr('Motivos'),tr('Habla para descubrirlos')]])];
  return '<div class="detalles"><dl>'+l.filter(Boolean).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>'+
    (mia?'<div class="mando">'+(able(p)?'<button class="ser" data-a="llevar:'+p.id+'">'+tr('Manejar a {name}',{name:esc(c.name)})+'</button>':'')+'<button data-a="ficha:'+p.id+'">'+tr('DNI')+'</button></div>':'')+'</div>';
}
export function persona(s,p,viendo=false){
  const c=who(p.id),yo=p.id===lead(s)?.id,mia=tuya(s,p),t=yo?null:trato(s,lead(s),p),calla=t&&!t.ok,b=block(s,p.b);
  return '<button class="cierra" data-a="tocar:'+p.id+'" aria-label="'+tr('Cerrar')+'">×</button><div class="yo">'+foto(p.id)+'<span class="quien"><b>'+esc(c.name)+'</b><small>'+(yo?tr('Es quien manejas'):p.role==='mani'&&b?esc(nameOf(b)):'')+'</small><em>'+iconosDe(s,p)+'<span>'+estado(s,p)+'</span></em></span></div>'+
    (p.role==='mani'?medidas(p):'')+(calla?'<q>'+esc(t.frase)+'</q>':'')+(viendo&&!yo?detalles(s,p,mia):'')+
    '<div class="mando">'+(yo?'<button data-a="ficha:'+p.id+'">'+tr('DNI')+'</button>'+(able(p)?'<button data-a="hablar">'+tr('Primera persona')+'</button>':''):'<button data-a="detalles" class="'+(viendo?'on':'')+'" aria-expanded="'+viendo+'">'+tr('Ver')+'</button>'+(calla?'':'<button class="main" data-a="ir:'+p.id+'">'+verbo(p)+'<kbd>E</kbd></button>'))+'</div>';
}
