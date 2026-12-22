import {FEARS} from './cast.js';
import {who} from './gente.js';
import {OBJETOS,compartible} from './objetos.js';
import {documentoHtml,puedeAbrir} from './documento.js';
import {sinLeer} from './redes.js';
import {get,lead,block,able,isActivist,mine,nameOf,queda,grupo} from './nucleo.js';
import {ficha as inventario} from './inventario.js';
import {pistasDe,nombreDni,oculto} from './infiltrado.js';
import {trato} from './trato.js';
import {estadosDe,iconosDe} from './estados.js';
import {retrato,icono as pintarIcono} from './figura.js';
export const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
export const boton=(a,t,small='',css='',dis=false)=>'<button data-a="'+a+'" class="'+css+'"'+(dis?' disabled':'')+'><b>'+t+'</b>'+(small?'<small>'+small+'</small>':'')+'</button>';
const FONDO=['#c9b98d','#c59a72','#a9b3a4','#c4a05a','#b3a0a0'],caras=new Map(),dibujos=new Map();
export function cara(id){
  if(caras.has(id)){const u=caras.get(id);caras.delete(id);caras.set(id,u);return u;}
  const u=retrato(id,180,204,id==='ferrer'?'policia':'',{fondo:FONDO[id.length%5]}).toDataURL('image/png');
  caras.set(id,u);if(caras.size>120)caras.delete(caras.keys().next().value);return u;
}
const icono=k=>{if(!dibujos.has(k))dibujos.set(k,'<img class="icono" alt="" src="'+pintarIcono(k,96).toDataURL('image/png')+'">');return dibujos.get(k);};
export const foto=(id,n='')=>'<img src="'+cara(id)+'" alt="'+esc(n)+'">';
const barra=(n,v,css)=>'<span>'+n+'</span><i class="meter '+css+'"><i style="width:'+Math.round(v)+'%"></i></i>';
export function estado(s,p){
  if(p.role==='gone')return 'Se ha ido a casa';if(p.role==='arrested')return 'En comisaría';if(p.role==='calle')return 'Mira desde la acera';
  return estadosDe(s,p,1)[0]?.name||'En pie';
}
const objeto=(p,k,on)=>'<button data-a="obj:'+p.id+'|'+k+'" class="objeto'+(on?' on':'')+'">'+icono(k)+'<span>'+OBJETOS[k].name+'</span>'+(OBJETOS[k].uses>1?'<i class="queda">'+queda(p,k)+'</i>':'')+'</button>';
export const conocida=(s,p)=>{const a=lead(s);return !!a&&(p.id===a.id||p.known>0&&!oculto(s,p.id)||pistasDe(s,p).length>0||grupo(a).includes(p.id));};
export const entrada=(s,p)=>puedeAbrir(s,p)?'dni:'+p.id:conocida(s,p)?'ficha:'+p.id:'';
const abre=(p,k)=>k==='movil'?'movil:redes':k==='dni'?'dni:'+p.id:'obj:'+p.id+'|'+k;
export function mini(s){
  const p=lead(s),c=who(p.id),b=block(s,p.b),g=grupo(p).filter(i=>i!==p.id).map(i=>get(s,i)).filter(q=>q&&q.role==='mani');
  return '<button class="yo" data-a="'+entrada(s,p)+'" aria-label="Ver quién es '+c.name+'">'+foto(p.id)+'<span class="quien"><b>'+c.name+'</b><small>'+(b?nameOf(b):'')+'</small><em>'+iconosDe(s,p)+'<span>'+estado(s,p)+'</span></em></span></button>'+
    '<div class="stats">'+barra('Energía',p.energy,'a')+barra('Miedo',p.fear,'d')+'</div>'+
    '<div class="lleva" aria-label="Lo que lleva">'+p.items.map(k=>'<button data-a="'+abre(p,k)+'" title="'+OBJETOS[k].name+'" aria-label="'+OBJETOS[k].name+'">'+icono(k)+(OBJETOS[k].uses>1?'<i class="queda">'+queda(p,k)+'</i>':'')+(k==='movil'&&sinLeer(s)>0?'<i class="queda nuevo">'+Math.min(99,sinLeer(s))+'</i>':'')+'</button>').join('')+'</div>'+
    (g.length?'<div class="gente"><small>Viene con</small>'+g.slice(0,5).map(q=>'<button data-a="tocar:'+q.id+'" title="'+q.name+'" aria-label="'+q.name+'" class="'+(q.doubt>0?'duda':'')+'">'+foto(q.id)+'</button>').join('')+'</div>':'<div class="gente sola"><small>Ha venido por su cuenta</small></div>');
}
function detalle(s,p,k){
  const O=OBJETOS[k],yo=p.id===lead(s)?.id,o=inventario(s,p).find(q=>q.id===k);let t='<div class="detalle"><div class="grande">'+icono(k)+'</div><div><b>'+O.name+'</b><p>'+O.text+'</p>';
  if(k==='dni')t+='<div class="choices row">'+boton('dni:'+p.id,'Ver el DNI')+'</div>';
  if(k==='movil'&&yo)t+='<div class="choices row">'+boton('movil:redes','Abrir el móvil')+'</div>';
  if(yo&&able(p)&&compartible(k))t+='<p class="paso">Para dárselo a alguien, arrástralo desde la calle hasta esa persona.</p>';
  else t+='<p class="locked">'+o.motivo+'.</p>';
  if(yo&&able(p)&&compartible(k))t+='<div class="choices row">'+boton('soltar:'+k,'Dejar en el suelo','','alt')+'</div>';
  return t+'</div></div>';
}
export function ficha(s,id,k=''){
  const p=get(s,id),c=who(id),b=block(s,p.b),g=grupo(p).filter(i=>i!==id),sabe=p.known>0||p.faced||p.doubt>0,dentro=p.role==='mani',item=k&&p.items.includes(k)?k:'';
  return '<div class="who">'+foto(id,c.name)+'<div><h2>'+c.name+', '+c.age+'</h2><p class="linea">'+c.job+(c.salary?' · '+c.salary+' € al mes':'')+'</p><p class="linea">'+(b?'<b>'+nameOf(b)+'</b> · ':'')+estado(s,p)+(isActivist(p)?' · activista':'')+(p.fichado?' · tiene ficha policial':'')+'</p>'+
    (dentro?'<div class="stats">'+barra('Energía',p.energy,'a')+barra('Valor',p.valor,'c')+barra('Activismo',p.activism,'b')+barra('Miedo',p.fear,'d')+'</div>':'')+'</div></div>'+
    (dentro?'<h3>Lleva encima</h3>'+(p.items.length?'<div class="inventario">'+p.items.map(q=>objeto(p,q,q===item)).join('')+'</div>':'<p>Nada que se vea.</p>')+(item?detalle(s,p,item):''):'')+
    (pistasDe(s,p).length?'<h3>En lo que te has fijado</h3>'+pistasDe(s,p).map(q=>'<p class="frag">'+q.texto+'</p>').join(''):'')+
    '<h3>Viene con</h3>'+(g.length?'<div class="dar">'+g.map(i=>{const q=get(s,i);return '<button data-a="ficha:'+i+'"'+(q?'':' disabled')+'>'+foto(i,who(i).name)+'<span>'+who(i).name+'</span></button>';}).join('')+'</div>':'<p>Ha venido por su cuenta.</p>')+
    '<h3>Por qué lucha</h3><p>'+(!sabe?'<span class="locked">Habla para descubrirlo.</span>':c.why)+'</p>'+
    '<h3>Qué teme</h3><p>'+(sabe?'<b>'+FEARS[c.fear].name+'.</b> «'+c.fearText+'»'+(p.faced?' Hoy lo ha mirado de frente.':''):'<span class="locked">Aún no te lo ha contado.</span>')+'</p>'+
    '<h3>Su historia</h3>'+c.story.map((t,i)=>i<p.known?'<p class="frag">'+t+'</p>':'<p class="frag locked">Un recorte que aún no has leído.</p>').join('')+
    '<div class="choices row pie">'+(id!==lead(s)?.id&&dentro&&able(p)&&mine(s,p)?boton('llevar:'+id,'Manejar a '+c.name):'')+boton('close','Volver a la calle','','alt')+'</div>';
}
export function dniHtml(s,id){
  const c=who(id),p=get(s,id);
  return documentoHtml(id,{foto:cara(id),nombre:p?nombreDni(s,p):''})+'<div class="choices row">'+(p?boton('ficha:'+id,id===lead(s)?.id?'Ver su ficha':'Ver la ficha de '+c.name):'')+boton('close','Volver a la calle','','alt')+'</div>';
}
export function etiqueta(s,p){
  const c=who(p.id),yo=p.id===lead(s)?.id,ver=entrada(s,p),t=yo?null:trato(s,lead(s),p),mia=p.role==='mani'&&mine(s,p);
  return '<b>'+c.name+'</b>'+iconosDe(s,p)+'<small>'+estado(s,p)+(p.role==='mani'&&!mia?' · va por su cuenta':'')+(ver?'':'<br>No lleva el DNI. Habla y sabrás quién es')+(t&&!t.ok?'<br><q>'+esc(t.frase)+'</q>':'')+'</small><div>'+(yo?'':(mia&&able(p)?'<button data-a="llevar:'+p.id+'">Manejar a '+c.name+'</button>':'')+(t&&!t.ok?'':'<button data-a="ir:'+p.id+'">'+(p.hurt?'Ayudar':p.doubt>0?'Escuchar':p.held?'Rodear':'Hablar')+'</button>'))+(ver?'<button data-a="'+ver+'">'+(ver.startsWith('dni')?'DNI':'Ficha')+'</button>':'')+'</div>';
}
