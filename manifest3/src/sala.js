import {COLORES,FRASES,apuntarMani,borrarPerfil,cargarPerfil,guardarPerfil,nuevaCara,publico,revisarApodo,validar} from './perfil.js';
import {textoDe} from './objetivos.js';
import {region,tr} from './idioma.js';
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const PLAZOS=tr([[24,'1 día'],[72,'3 días'],[168,'7 días']]),CADA=30000,APUNTADAS='manifest3:apuntadas';
const OSCURO=['#e3b75c','#c8672a','#c7698a'];
const CIERRES=tr({oye:'La mani llegó y se la oyó.',aguanta:'La mani aguantó hasta el final. La respuesta tendrá que esperar.',negro:'La mani acabó antes de que se la escuchara.'});
const MEDIDAS=tr([['ambient','Ambiente','a'],['local','Conciencia local','b'],['media','Repercusión','c'],['tension','Tensión','d']]);
const lista=v=>Array.isArray(v)?v:[];
const num=v=>Math.max(0,Math.round(Number(v)||0));
const varios=(n,uno,mas)=>n+' '+(n===1?uno:mas);
const nombres=l=>l.length<2?l.join(''):tr('{a} y {b}',{a:l.slice(0,-1).join(', '),b:l.at(-1)});
const instante=v=>{const n=typeof v==='number'?v:/^\d+$/.test(v||'')?Number(v):Date.parse(v);return n<1e12?n*1000:n;};
const abierta=c=>c.fase==='abierta';
const miEquipo=c=>lista(c.equipos).find(e=>e.de&&e.de===c.yo);
const persona=(c,id)=>lista(c.gente).find(g=>g.id===id)||{id,apodo:tr('Alguien que ya no está'),cara:'',color:''};
const codigoLimpio=t=>(String(t).match(/#mani=([a-z0-9]+)/i)?.[1]||String(t)).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);
function hace(v){
  const m=Math.floor((Date.now()-instante(v))/60000);
  return !Number.isFinite(m)?'':m<1?tr('ahora mismo'):m<60?tr('hace {n} min',{n:m}):m<1440?tr('hace {n} h',{n:Math.floor(m/60)}):m<2880?tr('hace 1 día'):tr('hace {n} días',{n:Math.floor(m/1440)});
}
function queda(v){
  const m=Math.ceil((instante(v)-Date.now())/60000);
  if(!Number.isFinite(m))return '';
  if(m<=0)return tr('El plazo ha terminado');
  if(m<60)return m===1?tr('Queda 1 minuto'):tr('Quedan {n} minutos',{n:m});
  const h=Math.floor(m/60),d=Math.floor(h/24);
  const r=h%24;return !d?h===1?tr('Queda 1 hora'):tr('Quedan {n} horas',{n:h}):d===1?r?tr('Queda 1 día y {h} h',{h:r}):tr('Queda 1 día'):r?tr('Quedan {n} días y {h} h',{n:d,h:r}):tr('Quedan {n} días',{n:d});
}
function fecha(v){
  const t=instante(v);
  return Number.isFinite(t)?new Intl.DateTimeFormat(region(),{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(t):'';
}
function toca(c){
  if(c.fase==='caducada')return [tr('Caducada'),''];
  if(!abierta(c))return [tr('Terminada'),'fin'];
  const mio=miEquipo(c),faltan=lista(c.equipos).filter(e=>!e.jugado).length;
  return !mio?[tr('Elige grupo'),'ya']:!mio.jugado?[tr('Te toca'),'ya']:[tr('Esperando a {n}',{n:faltan}),'espera'];
}
function cara(q,css=''){
  const color=COLORES.some(c=>c.hex===q.color)?q.color:'#5c5048',ini=String(q.apodo||'').split(/\s+/).map(t=>[...t].find(l=>/[\p{L}\p{N}]/u.test(l))||'').join('');
  return '<span class="cp-cara '+css+'" data-cara="'+esc(q.cara)+'" style="--c:'+color+';--l:'+(OSCURO.includes(color)?'#25201f':'#fff8e4')+'" aria-hidden="true">'+esc([...ini].slice(0,2).join('').toUpperCase()||'·')+'</span>';
}
const boton=(a,texto,css='',o={})=>'<button type="button" data-cp="'+esc(a)+'" class="cp-b '+css+'"'+(o.no?' aria-disabled="true"':'')+(o.mas||'')+'>'+texto+'</button>';
export function portadaComun(convocatoria,jornada=0){
  const l=lista(convocatoria?.cierres),i=(jornada||l.length)-1,c=l[i];
  if(!c)return '';
  const filas=lista(c.equipos).map(e=>{
    const q=e.jugado&&persona(convocatoria,e.de);
    return '<li class="'+(e.jugado?'':'solo')+'">'+(q?cara(q):'<span class="cp-cara hueco" aria-hidden="true">·</span>')+'<div><h4>'+esc(e.name)+'</h4><p class="quien">'+(q?tr('Con {name}',{name:esc(q.apodo)}):tr('Fue por su cuenta'))+'</p>'+(e.jugado&&e.destacado?'<p>'+esc(e.destacado)+'</p>':'')+'</div>'+(e.jugado?'<b class="puntos">'+num(e.score)+'<small>'+tr('puntos')+'</small></b>':'')+'</li>';
  }).join('');
  const hechos=lista(c.hechos).filter(h=>num(h.n));
  return '<article class="cp-portada"><header><p class="cabecera">'+tr('La Voz del Barrio')+'</p><p class="linea"><span>'+esc(convocatoria.name)+(c.name&&c.name!==convocatoria.name?': '+esc(c.name):'')+'</span><span>'+(num(convocatoria.jornadas)>1?tr('Jornada {n} de {m}',{n:i+1,m:num(convocatoria.jornadas)}):tr('Edición de mañana'))+'</span></p></header><h2 class="titular">'+esc(c.titular)+'</h2><p class="entradilla">'+(Object.hasOwn(CIERRES,c.kind)?CIERRES[c.kind]:'')+'</p><div class="datos"><p class="gentio">'+tr('{n} personas en la calle',{n:'<b>'+num(c.personas).toLocaleString(region(),{useGrouping:'always'})+'</b>'})+'</p><div class="stats">'+MEDIDAS.map(([k,n,css])=>{const v=Math.min(100,num(c.med?.[k]));return '<span>'+n+' '+v+'</span><i class="meter '+css+'"><i style="width:'+v+'%"></i></i>';}).join('')+'</div></div>'+(hechos.length?'<h3>'+tr('Lo que quedó en la calle')+'</h3><ul class="hechos">'+hechos.map(h=>'<li>'+esc(h.name)+(num(h.n)>1?' <b>×'+num(h.n)+'</b>':'')+'</li>').join('')+'</ul>':'')+'<h3>'+tr('Quién llevó cada grupo')+'</h3><ul class="grupos">'+filas+'</ul></article>';
}
export function abrirCompania({compania,almacen,manis=[],retrato,jugar,cerrar,raiz=document.body,codigo=''}){
  const caras=new Map();
  let p=cargarPerfil(almacen),caja=null,reloj=0,foco=null,vista='',vez=0,serie=0,ocupado='',confirma='',mensaje='',fallo='',copiado=false,frases=false;
  let mias=null,conv=null,destino='',jornada=0,plazo=72,elegida='',publicada=null,subido='',refrescando=false,regreso=false,pintado={};
  const $=q=>caja.querySelector(q);
  const dice=t=>{const z=$('.cp-voz');z.textContent='';setTimeout(()=>{if(caja)z.textContent=t;},60);};
  function vestir(el){
    if(!retrato)return;
    for(const q of el.querySelectorAll('[data-cara]')){
      const id=q.dataset.cara;if(!id)continue;
      if(!caras.has(id)){let u='';try{u=retrato(id,180,204)?.toDataURL('image/png')||'';}catch{u='';}caras.set(id,u);}
      if(caras.get(id)){q.style.backgroundImage='url('+caras.get(id)+')';q.classList.add('foto');}
    }
  }
  function zona(k,html){
    const el=$('[data-z="'+k+'"]');
    if(!el||pintado[k]===html)return;
    pintado[k]=html;
    const a=document.activeElement,dentro=el.contains(a)&&a!==el,marca=dentro&&a.dataset.cp,cuerpo=$('.cp-cuerpo'),alto=cuerpo.scrollTop;
    el.innerHTML=html;el.hidden=!html;vestir(el);cuerpo.scrollTop=alto;
    if(dentro){const n=marca&&[...el.querySelectorAll('[data-cp]')].find(b=>b.dataset.cp===marca);(n||$('.cp-titulo')).focus({preventScroll:true});}
  }
  const espera=(a,texto)=>ocupado===a?tr('Un momento…'):texto;
  const no=()=>({no:!!ocupado});
  const vacio=(titulo,texto,b='')=>'<div class="cp-vacio"><h3>'+titulo+'</h3><p>'+texto+'</p>'+b+'</div>';
  const cargando=()=>fallo?vacio(tr('No se ha podido cargar'),esc(fallo),boton('reintentar',espera('reintentar',tr('Reintentar')),'',no())):'<p class="cp-cargando">'+tr('Cargando…')+'</p>';
  const elegibles=()=>publicada?[publicada,...manis]:manis;
  const VISTAS={
    perfil:{titulo:()=>tr('Mi perfil'),cuerpo:()=>'<div class="cp-dos"><div class="cp-carne"><div data-z="vista"></div>'+boton('cara',tr('Cambiar la cara'))+'</div><form data-f="perfil" novalidate><div class="cp-campo"><label for="cp-apodo">'+tr('Apodo')+'</label><input id="cp-apodo" type="text" maxlength="18" autocomplete="off" autocapitalize="words" spellcheck="false" value="'+esc(p.apodo)+'" aria-describedby="cp-apodo-ayuda cp-apodo-mal"><p id="cp-apodo-ayuda" class="nota">'+tr('De 2 a 18 caracteres. No uses tu nombre real: lo verá quien marche contigo.')+'</p><p id="cp-apodo-mal" class="mal" role="alert"></p></div><fieldset class="cp-campo"><legend>'+tr('Color')+'</legend><div class="cp-colores">'+COLORES.map(c=>'<label style="--c:'+c.hex+'"><input type="radio" name="cp-color" value="'+c.hex+'"'+(c.hex===p.color?' checked':'')+'><span>'+c.nombre+'</span></label>').join('')+'</div></fieldset><div class="cp-campo"><label for="cp-lema">'+tr('Lema')+'</label><input id="cp-lema" type="text" maxlength="60" autocomplete="off" value="'+esc(p.lema)+'" aria-describedby="cp-lema-ayuda"><p id="cp-lema-ayuda" class="nota">'+tr('Una frase corta, si quieres. Hasta 60 caracteres.')+'</p></div><button type="submit" class="cp-oculto" tabindex="-1" aria-hidden="true">'+tr('Guardar')+'</button></form></div><div data-z="vivido"></div><div data-z="borrar"></div>',
      pie:()=>boton('listo',destino||!mias?tr('Continuar'):tr('Listo'),'rojo')},
    inicio:{titulo:()=>tr('Jugar en compañía'),cuerpo:()=>'<div data-z="pendiente"></div><section><h3>'+tr('Mis convocatorias')+'</h3><div data-z="mias"></div></section><div class="cp-dos iguales"><form class="cp-hoja" data-f="codigo" novalidate><h3><label for="cp-codigo">'+tr('Entrar con un código')+'</label></h3><p>'+tr('Te lo pasa quien ha convocado.')+'</p><div class="cp-junto"><input id="cp-codigo" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" placeholder="'+tr('Código')+'"><span data-z="entrar"></span></div></form><section class="cp-hoja"><h3>'+tr('Convocar una mani')+'</h3><p>'+tr('Eliges la mani y el plazo. Cada cual juega su grupo cuando puede.')+'</p>'+boton('ir:convocar',tr('Convocar'),'oro')+'</section></div>',
      pie:()=>''},
    convocar:{titulo:()=>tr('Convocar una mani'),cuerpo:()=>'<form data-f="convocar"><fieldset class="cp-campo"><legend>'+tr('¿Qué mani?')+'</legend>'+(elegibles().length?'<div class="cp-manis">'+elegibles().map((m,i)=>'<label><input type="radio" name="cp-mani" value="'+i+'"'+(String(i)===elegida?' checked':'')+'><span><b>'+esc(m.name)+'</b>'+(m.text?'<small>'+esc(m.text)+'</small>':'')+(m.autor?'<small>'+tr('Publicada por {name}',{name:esc(m.autor)})+'</small>':'')+(m.doc?.pasos?.length?'<em>'+varios(m.doc.pasos.length,tr('jornada'),tr('jornadas'))+'</em>':m.doc?.equipos?.length?'<em>'+varios(m.doc.equipos.length,tr('grupo'),tr('grupos'))+'</em>':'')+'</span></label>').join('')+'</div>':'<p>'+tr('No hay ninguna mani preparada para varias personas.')+'</p>')+'</fieldset><fieldset class="cp-campo"><legend>'+tr('¿Cuánto tiempo hay para jugar?')+'</legend><div class="cp-plazos">'+PLAZOS.map(([h,t])=>'<label><input type="radio" name="cp-plazo" value="'+h+'"'+(h===plazo?' checked':'')+'><span>'+t+'</span></label>').join('')+'</div><p class="nota">'+tr('Al acabar el plazo se cierra la jornada con lo que se haya jugado.')+'</p></fieldset></form>',
      pie:()=>boton('convocar',espera('convocar',tr('Convocar y recibir el código')),'rojo',{no:!!ocupado||!elegida})},
    mani:{titulo:()=>conv?esc(conv.name):tr('Convocatoria'),cuerpo:()=>'<div data-z="pendiente"></div><div data-z="conv"></div>',pie:pieMani},
    portada:{titulo:()=>tr('Portada'),cuerpo:()=>'<div data-z="portada"></div>',pie:()=>conv&&boton('ir:mani',abierta(conv)?tr('Ir a la jornada {n}',{n:num(conv.jornada)}):tr('Ver la convocatoria'),abierta(conv)?'rojo':'')}
  };
  function pieMani(){
    if(!conv)return '';
    const mio=miEquipo(conv);
    if(!abierta(conv))return lista(conv.cierres).length?boton('portada:0',tr('Ver la portada'),'rojo'):'<p>'+(conv.fase==='caducada'?tr('El plazo venció sin que jugara nadie.'):tr('La convocatoria ha terminado.'))+'</p>';
    if(!mio)return '<p>'+(lista(conv.equipos).some(e=>!e.de)?tr('Coge un grupo libre para poder jugar.'):tr('Todos los grupos tienen ya quien los lleve.'))+'</p>';
    if(!mio.jugado&&sinEnviar())return '<p>'+tr('Ya has jugado con {grupo}. Falta enviar el resultado.',{grupo:esc(mio.name)})+'</p>';
    if(mio.jugado)return '<p>'+tr('Ya has jugado con {grupo}. Falta {quien}.',{grupo:esc(mio.name),quien:nombres(lista(conv.equipos).filter(e=>!e.jugado).map(e=>esc(e.name)))})+'</p>';
    return boton('jugar',espera('jugar',tr('Jugar mi parte')),'rojo grande',no());
  }
  function equipoHtml(e,mio){
    const q=e.de&&persona(conv,e.de),yo=e.de&&e.de===conv.yo,bloques=lista(e.bloques).filter(b=>String(b).toLowerCase()!==String(e.name).toLowerCase().replace(/^(el|la|los|las|the) /,'')),quiere=lista(e.objetivos).map(o=>typeof o==='string'?o:textoDe(o));
    const sello=e.jugado?'<span class="sello hecho">'+tr('Ha jugado')+'</span>':yo&&sinEnviar()?'<span class="sello">'+tr('Sin enviar')+'</span>':e.de?'<span class="sello">'+tr('Por jugar')+'</span>':'<span class="sello libre">'+tr('Libre')+'</span>';
    return '<li class="cp-equipo'+(yo?' mio':'')+(e.de?'':' libre')+'" style="--c:'+(q&&COLORES.some(c=>c.hex===q.color)?q.color:'#25201f55')+'"><div class="arriba"><h4>'+esc(e.name)+'</h4>'+sello+'</div>'+(bloques.length?'<p class="nota">'+bloques.map(esc).join(' · ')+'</p>':'')+((!e.de||yo)&&!e.jugado&&quiere.length?'<ul class="quiere">'+quiere.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul>':'')+
      '<div class="abajo">'+(q?cara(q)+'<b>'+esc(q.apodo)+(yo?' <small>'+tr('(tú)')+'</small>':'')+'</b>':'<i>'+tr('Aún no lo lleva nadie')+'</i>')+
      (abierta(conv)&&!e.de&&!mio?.jugado&&!sinEnviar()?boton('sentarse:'+e.id,espera('sentarse:'+e.id,mio?tr('Cambiar a este'):tr('Coger este grupo')),mio?'':'oro',{...no(),mas:' aria-label="'+(mio?tr('Cambiar a {name}',{name:esc(e.name)}):tr('Coger {name}',{name:esc(e.name)}))+'"'}):'')+
      (abierta(conv)&&yo&&!e.jugado&&!sinEnviar()?boton('levantarse',espera('levantarse',tr('Soltar')),'',{...no(),mas:' aria-label="'+tr('Soltar {name}',{name:esc(e.name)})+'"'}):'')+'</div></li>';
  }
  function tablonHtml(){
    const vistos=new Set(),l=lista(conv.tablon).filter(m=>!p.silenciados.includes(m.de)&&FRASES.some(f=>f.id===m.frase)).slice().sort((a,b)=>instante(b.fecha)-instante(a.fecha));
    const mudos=lista(conv.gente).filter(g=>p.silenciados.includes(g.id));
    return '<h3>'+tr('Tablón')+'</h3>'+(abierta(conv)&&(miEquipo(conv)||conv.convoca===conv.yo)?'<button type="button" data-cp="frases" class="cp-b oro" aria-expanded="'+frases+'">'+tr('Dejar una frase')+'</button>'+(frases?'<div class="cp-frases">'+FRASES.map(f=>boton('frase:'+f.id,f.texto,'',no())).join('')+'</div>':''):'')+(l.length?'<ul class="cp-tablon">'+l.map(m=>{const q=persona(conv,m.de),yo=m.de===conv.yo,callar=m.de&&!yo&&!vistos.has(m.de);vistos.add(m.de);return '<li>'+cara(q)+'<div><p class="dicho">'+FRASES.find(f=>f.id===m.frase).texto+'</p><p class="nota">'+(yo?tr('Tú'):esc(q.apodo))+', '+hace(m.fecha)+'</p></div>'+(callar?boton('silenciar:'+m.de,tr('Silenciar'),'enlace',{mas:' aria-label="'+tr('Silenciar a {apodo}',{apodo:esc(q.apodo)})+'"'}):'')+'</li>';}).join('')+'</ul>':'<p class="nota">'+(conv.parcial?tr('Cargando…'):tr('Todavía no hay ninguna frase.'))+'</p>')+(mudos.length?'<ul class="cp-mudos">'+mudos.map(g=>'<li><span>'+tr('No ves las frases de {apodo}.',{apodo:esc(g.apodo)})+'</span>'+boton('silenciar:'+g.id,tr('Volver a verlas'),'enlace')+'</li>').join('')+'</ul>':'');
  }
  function cierreHtml(){
    if(!abierta(conv)||conv.convoca!==conv.yo)return '';
    if(confirma!=='cerrar')return '<h3>'+tr('Cerrar la jornada')+'</h3><p>'+tr('Se cierra sola cuando juegan todos los grupos o al acabar el plazo.')+'</p>'+(lista(conv.equipos).some(e=>e.jugado)?boton('pedir:cerrar',tr('Cerrarla ahora'),'',no()):'<p class="nota">'+tr('Podrás cerrarla antes cuando alguien haya jugado.')+'</p>');
    const faltan=lista(conv.equipos).filter(e=>!e.jugado),con=faltan.filter(e=>e.de).map(e=>esc(e.name)+' ('+esc(e.de===conv.yo?tr('tú'):persona(conv,e.de).apodo)+')'),sin=faltan.filter(e=>!e.de).map(e=>esc(e.name));
    return '<div class="cp-seguro" role="group" aria-label="'+tr('Confirmar el cierre')+'"><h3>'+tr('¿Cerrar ya la jornada?')+'</h3>'+(con.length?'<p>'+(con.length===1?tr('Aún no ha jugado {quien}.',{quien:con[0]}):tr('Aún no han jugado {quien}.',{quien:nombres(con)}))+' '+tr('Quien no haya jugado ya no podrá entregar.')+'</p>':'')+(sin.length?'<p>'+(sin.length===1?tr('Nadie lleva {grupo}.',{grupo:sin[0]}):tr('Nadie lleva estos grupos: {grupos}.',{grupos:nombres(sin)}))+'</p>':'')+(faltan.length?'<p>'+tr('Los grupos sin jugar contarán como si hubieran ido por su cuenta: ni suman ni restan.')+'</p>':'')+'<p><b>'+tr('No se puede deshacer.')+'</b></p><div class="choices row">'+boton('pedir:',tr('Dejarla abierta'),'alt')+boton('cerrar',espera('cerrar',tr('Cerrar la jornada')),'rojo',no())+'</div></div>';
  }
  function convHtml(){
    if(!conv)return cargando();
    const mio=miEquipo(conv),n=lista(conv.cierres).length,otras=lista(conv.gente).filter(g=>!lista(conv.equipos).some(e=>e.de===g.id)&&g.id!==conv.yo);
    return '<div class="cp-ficha"><div class="cp-clave"><p class="nota">'+tr('Código para entrar')+'</p><p class="recortes"><span class="cp-solo">'+esc(conv.codigo)+'</span><span aria-hidden="true">'+[...String(conv.codigo)].map((l,i)=>'<b class="r'+i%5+'">'+esc(l)+'</b>').join('')+'</span></p></div><div class="choices row">'+boton('copiar',copiado?tr('Copiado'):tr('Copiar'),'alt')+(navigator.share?boton('compartir',tr('Compartir'),'alt'):'')+'</div><div class="cp-plazo">'+(abierta(conv)?'<b>'+queda(conv.vence)+'</b><span>'+tr('Hasta el {fecha}',{fecha:fecha(conv.vence)})+'</span>':'<b>'+(conv.fase==='caducada'?tr('Caducada'):tr('Terminada'))+'</b>')+(num(conv.jornadas)>1?'<span>'+tr('Jornada {n} de {m}',{n:num(conv.jornada),m:num(conv.jornadas)})+'</span>':'')+'</div></div>'+(n&&abierta(conv)?'<div class="cp-aviso oro"><p>'+tr('La jornada {n} ya tiene portada.',{n})+'</p>'+boton('portada:0',tr('Verla'))+'</div>':'')+'<div class="cp-dos ancho"><section><h3>'+tr('Grupos')+'</h3><ul class="cp-equipos">'+lista(conv.equipos).map(e=>equipoHtml(e,mio)).join('')+'</ul>'+(otras.length&&abierta(conv)?'<p class="nota">'+(otras.length===1?tr('También está {quien}, aún sin grupo.',{quien:esc(otras[0].apodo)}):tr('También están {quien}, aún sin grupo.',{quien:nombres(otras.map(g=>esc(g.apodo)))}))+'</p>':'')+'</section><div><section class="cp-hoja">'+tablonHtml()+'</section>'+(cierreHtml()?'<section class="cp-cierre">'+cierreHtml()+'</section>':'')+'</div></div>';
  }
  function pendienteHtml(){
    const l=pendientes().filter(q=>vista!=='mani'||!conv||!q.codigo||q.codigo===conv.codigo);
    return l.length?'<div class="cp-aviso oro"><p><b>'+(l.length>1?tr('Hay entregas pendientes en {n} manis.',{n:l.length}):tr('Hay una entrega pendiente.'))+'</b> '+tr('Lo que jugaste está guardado en este dispositivo y se enviará cuando haya conexión.')+'</p>'+boton('entregar',espera('entregar',tr('Enviar ahora')),'',no())+'</div>':'';
  }
  const sinEnviar=()=>pendientes().some(q=>q.codigo===conv.codigo&&q.jornada===conv.jornada);
  function pendientes(){try{const l=compania.pendientes?.();return lista(l);}catch{return [];}}
  function miasHtml(){
    if(!mias)return cargando();
    if(!mias.length)return vacio(tr('Todavía no estás en ninguna'),tr('Entra con un código o convoca una mani y comparte el tuyo.'));
    const orden={ya:0,espera:1,fin:2,'':3};
    return '<ul class="cp-mias">'+mias.map(c=>[c,toca(c)]).sort((a,b)=>orden[a[1][1]]-orden[b[1][1]]).map(([c,[t,k]])=>'<li><button type="button" data-cp="ver:'+esc(c.codigo)+'" class="'+k+'"><span><b>'+esc(c.name)+'</b><small>'+[num(c.jornadas)>1&&tr('Jornada {n} de {m}',{n:num(c.jornada),m:num(c.jornadas)}),miEquipo(c)&&tr('Llevas {grupo}',{grupo:esc(miEquipo(c).name)}),abierta(c)&&queda(c.vence)].filter(Boolean).join(' · ')+'</small></span><span class="sello '+k+'">'+t+'</span></button></li>').join('')+'</ul>';
  }
  function vividoHtml(){
    const r=p.recorrido;
    return '<div class="cp-dos iguales"><section><h3>'+tr('Recorrido')+'</h3><ul class="cp-cuentas"><li><b>'+r.manis+'</b> '+(r.manis===1?tr('mani terminada'):tr('manis terminadas'))+'</li><li><b>'+r.puestos.length+'</b> '+(r.puestos.length===1?tr('grupo llevado'):tr('grupos llevados'))+'</li><li><b>'+r.hechos.length+'</b> '+(r.hechos.length===1?tr('hecho descubierto'):tr('hechos descubiertos'))+'</li></ul>'+(r.puestos.length?'<ul class="cp-fichas">'+r.puestos.slice(0,12).map(q=>'<li>'+esc(q.name)+(q.veces>1?' ×'+q.veces:'')+'</li>').join('')+'</ul>':'')+'</section><section><h3>'+tr('Compañía')+'</h3>'+(p.compania.length?'<ul class="cp-gente">'+p.compania.map(q=>'<li>'+cara(q)+'<span><b>'+esc(q.apodo)+'</b><small>'+varios(q.veces,tr('mani'),tr('manis'))+'</small></span></li>').join('')+'</ul>':'<p class="nota">'+tr('Aquí quedará con quién has marchado.')+'</p>')+'</section></div>';
  }
  function borrarHtml(){
    if(!p.apodo)return '';
    return confirma==='borrar'?'<section class="cp-cierre"><div class="cp-seguro" role="group" aria-label="'+tr('Confirmar el borrado')+'"><h3>'+tr('¿Borrar tu perfil?')+'</h3><p>'+tr('Se pierden el apodo, el recorrido, la compañía y el acceso a tus convocatorias. Lo que ya hayas jugado se queda, sin tu nombre.')+'</p><p><b>'+tr('No se puede deshacer.')+'</b></p><div class="choices row">'+boton('pedir:',tr('Conservarlo'),'alt')+boton('borrar',espera('borrar',tr('Borrar mi perfil')),'rojo',no())+'</div></div></section>':'<section class="cp-cierre"><p class="nota">'+tr('El perfil vive en este navegador. Si borras sus datos, se pierde.')+'</p>'+boton('pedir:borrar',tr('Borrar mi perfil'),'',no())+'</section>';
  }
  function pinta(){
    if(!caja||!vista)return;
    const v=VISTAS[vista],t=$('.cp-titulo');
    if(t.innerHTML!==v.titulo())t.innerHTML=v.titulo();
    zona('volver',boton('volver',vista==='inicio'||vista==='perfil'&&!mias?tr('Menú'):tr('Volver'),'atras'));
    zona('yo',vista==='inicio'?'<button type="button" data-cp="ir:perfil" class="cp-b yo">'+cara(p)+'<span>'+esc(p.apodo)+'<span class="cp-solo">, '+tr('abrir mi perfil')+'</span></span></button>':'');
    zona('mensaje',mensaje?'<p>'+esc(mensaje)+'</p>'+boton('callar',tr('Cerrar aviso'),'enlace'):'');
    zona('sin',fallo&&(vista==='inicio'&&mias||(vista==='mani'||vista==='portada')&&conv)?'<p>'+(navigator.onLine===false?tr('Sin conexión.'):esc(fallo))+' '+tr('Se ve lo último que llegó.')+'</p>'+boton('reintentar',espera('reintentar',tr('Reintentar')),'enlace',no()):'');
    if(vista==='perfil'){
      zona('vista',cara(p,'grande')+'<p class="nombre">'+(esc(p.apodo)||tr('Tu apodo'))+'</p>'+(p.lema?'<p class="lema">'+tr('«{x}»',{x:esc(p.lema)})+'</p>':''));
      zona('vivido',vividoHtml());zona('borrar',borrarHtml());
    }
    if(vista==='inicio'){zona('pendiente',pendienteHtml());zona('mias',miasHtml());zona('entrar','<button type="submit" data-cp="entrar" class="cp-b oro"'+(ocupado?' aria-disabled="true"':'')+'>'+espera('entrar',tr('Entrar'))+'</button>');}
    if(vista==='mani'){zona('pendiente',pendienteHtml());zona('conv',convHtml());}
    if(vista==='portada'){const n=lista(conv?.cierres).length;zona('portada',conv?(n>1?'<div class="choices row">'+Array.from({length:n},(_,i)=>'<button type="button" data-cp="portada:'+(i+1)+'" class="cp-b alt" aria-pressed="'+((jornada||n)===i+1)+'">'+tr('Jornada {n}',{n:i+1})+'</button>').join('')+'</div>':'')+portadaComun(conv,jornada):cargando());}
    zona('pie',v.pie()||'');
  }
  function ir(v){
    vez++;vista=v;confirma='';frases=false;copiado=false;pintado={};if(v!=='perfil')mensaje='';
    $('.cp-panel').dataset.vista=v;const c=$('.cp-cuerpo');c.innerHTML=VISTAS[v].cuerpo();c.scrollTop=0;
    pinta();$('.cp-titulo').focus({preventScroll:true});
  }
  function apuntar(l){
    let hechas=[];try{hechas=lista(JSON.parse((almacen??localStorage).getItem(APUNTADAS)));}catch{hechas=[];}
    let q=p,cambia=false;
    for(const c of l)lista(c.cierres).forEach((r,i)=>{
      const k=c.codigo+':'+(num(r.jornada)||i+1);if(hechas.includes(k))return;
      const e=lista(r.equipos).find(g=>g.jugado&&g.de===c.yo);if(!e)return;
      hechas.push(k);cambia=true;q=apuntarMani(q,{puesto:{id:e.equipo,name:e.name},hechos:lista(r.hechos).filter(h=>num(h.n)).map(h=>h.id)});
    });
    if(!cambia)return;
    try{(almacen??localStorage).setItem(APUNTADAS,JSON.stringify(hechas.slice(-400)));}catch{return;}
    poner(q);
  }
  function poner(q){p=validar(q);guardarPerfil(p,almacen);}
  async function subir(){
    const {manis:m,...d}=publico(p),t=JSON.stringify(d);
    if(t===subido)return;
    await compania.perfil(d);subido=t;
  }
  const sacar=r=>r?.convocatoria??r;
  function llega(c){
    if(!c?.codigo)return;
    conv=c;fallo='';apuntar([c]);
    if(mias){const i=mias.findIndex(q=>q.codigo===c.codigo);mias=i<0?[c,...mias]:mias.map((q,j)=>j===i?c:q);}
  }
  function llegaYo(r){
    mias=lista(r?.convocatorias);fallo='';
    if(Array.isArray(r?.compania))poner({...p,compania:r.compania});
    apuntar(mias);
  }
  async function traer(){
    const s=serie,v=vista,c=destino;
    await subir();
    const r=v==='inicio'?await compania.yo():sacar(await compania.ver({codigo:c}));
    if(!caja||s!==serie||v!==vista||c!==destino)return;
    if(v==='inicio')return llegaYo(r);
    const antes=conv?.codigo===r?.codigo?lista(conv.cierres).length:0,nueva=regreso&&lista(r?.cierres).length>antes;
    regreso=false;llega(r);if(nueva&&v==='mani'){jornada=0;ir('portada');}
  }
  async function enviar(){
    const r=await compania.reintentar(),mal=lista(r?.rechazadas);
    if(mal.length)mensaje=mal[0].texto||tr('El resultado no se ha podido entregar.');
    return mal.length+lista(r?.enviadas).length;
  }
  const quieta=()=>vista==='inicio'?!!mias&&!mias.some(abierta):!!conv&&!conv.parcial&&!abierta(conv);
  async function refrescar(solo=false){
    if(solo&&!fallo&&!pendientes().length&&quieta())return;
    if(!caja||refrescando||ocupado||document.hidden||!['inicio','mani','portada'].includes(vista))return;
    refrescando=true;const v=vez;
    try{await traer();if(pendientes().length&&await enviar())await traer();}catch(e){if(v===vez)fallo=e?.texto||tr('No hay conexión con el servidor.');}
    refrescando=false;pinta();
    if(caja&&v!==vez)refrescar();
  }
  async function hacer(k,fn){
    if(ocupado)return;
    ocupado=k;mensaje='';serie++;const v=vez;pinta();
    let mal='';
    try{await fn(()=>caja&&v===vez);}catch(e){mal=e?.texto||tr('No se ha podido hacer. Prueba otra vez.');}
    ocupado='';serie++;if(!caja)return;
    if(mal&&v===vez)mensaje=mal;
    pinta();
  }
  function verMani(c,fin=false){
    destino=c;if(conv?.codigo!==c)conv=mias?.find(q=>q.codigo===c)||null;if(conv)conv={...conv,parcial:!lista(conv.tablon).length};
    fallo='';jornada=0;ir(fin&&lista(conv?.cierres).length?'portada':'mani');refrescar();
  }
  function abrirPublicada(c){
    return hacer('entrar',async aqui=>{await subir();const {doc,autor}=await compania.abrir({codigo:c});if(!aqui())return;publicada={name:doc.nivel?.name??doc.name,text:doc.nivel?.text??doc.text,doc,autor,mani:{codigo:c}};elegida='0';ir('convocar');});
  }
  async function seguir(){
    if(destino.length===7){const c=destino;destino='';ir('inicio');await abrirPublicada(c);if(vista==='inicio')refrescar();return;}
    if(destino){const c=destino;destino='';verMani(c);}else{ir('inicio');refrescar();}
  }
  async function copiar(){
    const t=String(conv.codigo);let bien=false;
    try{await navigator.clipboard.writeText(t);bien=true;}catch{
      const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0;font-size:16px';caja.append(a);const f=document.activeElement;a.select();try{bien=document.execCommand('copy');}catch{bien=false;}a.remove();f?.focus({preventScroll:true});
    }
    if(!caja)return;
    if(!bien){mensaje=tr('No se ha podido copiar. El código es {codigo}.',{codigo:t});return pinta();}
    copiado=true;dice(tr('Código copiado'));pinta();setTimeout(()=>{copiado=false;pinta();},2500);
  }
  async function compartir(){
    const url=/^https?:$/.test(location.protocol)?location.href.split('#')[0]+'#mani='+conv.codigo:undefined;
    try{await navigator.share({title:'Manifiest',text:tr('Únete a «{name}» en Manifiest con el código {codigo}.',{name:conv.name,codigo:conv.codigo}),url});}catch(e){if(e?.name!=='AbortError'){mensaje=tr('No se ha podido compartir. Copia el código.');pinta();}}
  }
  function pedir(k){
    const antes=confirma;confirma=k;pinta();
    const b=[...caja.querySelectorAll('[data-cp]')].find(q=>q.dataset.cp===(k?'pedir:':'pedir:'+antes));b?.focus({preventScroll:true});b?.closest('.cp-cierre')?.scrollIntoView({block:'nearest'});
  }
  function atras(){
    if(confirma)return pedir('');
    if(frases){frases=false;pinta();[...caja.querySelectorAll('[data-cp]')].find(b=>b.dataset.cp==='frases')?.focus();return;}
    if(vista==='inicio'||vista==='perfil'&&!mias)return salir();
    destino='';fallo='';ir('inicio');refrescar();
  }
  const ACCIONES={
    volver:atras,callar(){mensaje='';pinta();},
    reintentar:()=>hacer('reintentar',async()=>{fallo='';try{await traer();}catch(e){fallo=e?.texto||tr('No hay conexión con el servidor.');}}),
    ir(v){if(v==='convocar'&&publicada){publicada=null;elegida='';}ir(v);if(v==='mani'||v==='inicio')refrescar();},
    ver(c){verMani(c,mias?.some(q=>q.codigo===c&&!abierta(q)));},
    cara(){poner({...p,cara:nuevaCara(p.cara)});pinta();},
    listo(){
      const campo=$('#cp-apodo'),mal=revisarApodo(campo.value);
      if(mal){$('#cp-apodo-mal').textContent=mal;campo.setAttribute('aria-invalid','true');campo.focus();return;}
      seguir();
    },
    entrar(){
      const campo=$('#cp-codigo'),c=codigoLimpio(campo.value);
      if(c.length<5){mensaje=tr('El código tiene cinco letras.');pinta();campo.focus();return;}
      if(c.length===7)return abrirPublicada(c);
      return hacer('entrar',async aqui=>{await subir();const r=sacar(await compania.ver({codigo:c}));if(aqui()){llega(r);destino=r.codigo;jornada=0;ir('mani');}});
    },
    convocar(){
      const m=elegibles()[elegida];if(!m||elegida==='')return;
      return hacer('convocar',async aqui=>{await subir();const r=sacar(await compania.convocar({mani:m.mani??{id:m.id},plazo}));if(aqui()){llega(r);destino=r.codigo;ir('mani');dice(tr('Convocada. El código es {codigo}',{codigo:[...r.codigo].join(' ')}));}});
    },
    sentarse:id=>hacer('sentarse:'+id,async()=>{await subir();if(miEquipo(conv))llega(sacar(await compania.levantarse({codigo:conv.codigo})));llega(sacar(await compania.sentarse({codigo:conv.codigo,equipo:id})));}),
    levantarse:()=>hacer('levantarse',async()=>{llega(sacar(await compania.levantarse({codigo:conv.codigo})));}),
    frases(){frases=!frases;pinta();},
    frase:id=>hacer('frase:'+id,async()=>{await subir();llega(sacar(await compania.frase({codigo:conv.codigo,frase:id})));frases=false;dice(tr('Frase en el tablón'));}),
    silenciar(id){const ya=p.silenciados.includes(id);poner({...p,silenciados:ya?p.silenciados.filter(q=>q!==id):[id,...p.silenciados]});dice(ya?tr('Vuelves a ver sus frases'):tr('Ya no verás sus frases'));pinta();},
    copiar,compartir,pedir,
    cerrar:()=>hacer('cerrar',async aqui=>{const r=sacar(await compania.cerrar({codigo:conv.codigo}));confirma='';llega(r);if(aqui()&&lista(r.cierres).length){jornada=0;ir('portada');}}),
    portada(n){jornada=num(n);if(vista==='portada')pinta();else ir('portada');},
    entregar:()=>hacer('entregar',async()=>{if(await enviar())await traer();else if(pendientes().length)mensaje=tr('Sigue sin haber conexión. El resultado está a salvo en este dispositivo.');}),
    jugar:()=>hacer('jugar',async aqui=>{const c=conv.codigo,r=await compania.jugar({codigo:c});if(aqui()){desmontar();jugar({...r,codigo:c});}}),
    borrar:()=>hacer('borrar',async()=>{try{await compania.borrarme();}catch(e){if(e?.error!=='sin-perfil')throw e;}borrarPerfil(almacen);try{(almacen??localStorage).removeItem(APUNTADAS);}catch{serie++;}p=cargarPerfil(almacen);mias=null;conv=null;destino='';subido='';ir('perfil');mensaje=tr('Tu perfil se ha borrado.');})
  };
  function escribe(e){
    const t=e.target;
    if(t.id==='cp-apodo'){const mal=revisarApodo(t.value);if(!mal){poner({...p,apodo:t.value});$('#cp-apodo-mal').textContent='';t.removeAttribute('aria-invalid');pinta();}}
    if(t.id==='cp-lema'){poner({...p,lema:t.value});pinta();}
    if(t.name==='cp-color'){poner({...p,color:t.value});pinta();}
    if(t.name==='cp-mani'){elegida=t.value;pinta();}
    if(t.name==='cp-plazo')plazo=Number(t.value);
    if(t.id==='cp-codigo'&&!e.isComposing){const c=codigoLimpio(t.value);if(c!==t.value)t.value=c;}
  }
  function pulsa(e){
    e.stopPropagation();const b=e.target.closest('[data-cp]');
    if(!b||b.getAttribute('aria-disabled')==='true'||b.type==='submit')return;
    const [a,...d]=b.dataset.cp.split(':');ACCIONES[a](d.join(':'));
  }
  function envia(e){
    e.preventDefault();const f=e.target.dataset.f;if(ocupado)return;
    if(f==='codigo')ACCIONES.entrar();if(f==='perfil')ACCIONES.listo();if(f==='convocar'&&elegida!=='')ACCIONES.convocar();
  }
  function tecla(e){
    e.stopPropagation();
    if(e.key==='Escape'){e.preventDefault();if(!ocupado)atras();return;}
    if(e.key!=='Tab')return;
    const l=[...caja.querySelectorAll('button,input,[href]')].filter(q=>q.tabIndex>=0&&q.getClientRects().length),a=document.activeElement;
    if(!l.length)return;
    if(!caja.contains(a)||e.shiftKey&&(a===l[0]||a===$('.cp-titulo'))||!e.shiftKey&&a===l.at(-1)){e.preventDefault();(e.shiftKey?l.at(-1):l[0]).focus();}
  }
  const vuelve=()=>{if(!document.hidden)refrescar(true);};
  function montar(){
    if(caja)return;
    foco=document.activeElement;caja=document.createElement('div');caja.className='cp';
    caja.innerHTML='<div class="cp-panel papel" role="dialog" aria-modal="true" aria-labelledby="cp-titulo"><header><span data-z="volver"></span><h2 class="cp-titulo" id="cp-titulo" tabindex="-1"></h2><span data-z="yo"></span></header><div class="cp-mensaje" data-z="mensaje" role="alert"></div><div class="cp-sin" data-z="sin" role="status"></div><div class="cp-cuerpo"></div><footer data-z="pie"></footer></div><p class="cp-solo cp-voz" aria-live="polite"></p>';
    raiz.append(caja);
    caja.addEventListener('click',pulsa);caja.addEventListener('input',escribe);caja.addEventListener('submit',envia);
    for(const t of ['pointerdown','mousedown','touchstart','wheel','contextmenu'])caja.addEventListener(t,e=>e.stopPropagation(),{passive:true});
    document.addEventListener('keydown',tecla,true);document.addEventListener('visibilitychange',vuelve);addEventListener('online',vuelve);
    reloj=setInterval(()=>refrescar(true),CADA);
  }
  function desmontar(){
    if(!caja)return;
    clearInterval(reloj);document.removeEventListener('keydown',tecla,true);document.removeEventListener('visibilitychange',vuelve);removeEventListener('online',vuelve);
    caja.remove();caja=null;vez++;serie++;ocupado='';refrescando=false;if(foco?.isConnected)foco.focus({preventScroll:true});
  }
  function salir(){desmontar();cerrar?.();}
  function volver(c){
    montar();p=cargarPerfil(almacen);destino=codigoLimpio(c||'');regreso=!!conv&&conv.codigo===destino;
    if(!p.apodo)return ir('perfil');
    seguir();
  }
  volver(codigo);
  return {cerrar:desmontar,volver};
}
