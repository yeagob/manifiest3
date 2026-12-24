import {byId} from './cast.js';
import {KINDS,LEMAS} from './gente.js';
import {THEMES} from './levels.js';
import {PRIZES} from './rutas.js';
import {OBJETOS,compartible} from './objetos.js';
import {TIPOS,HACER,nuevoObjetivo,textoDe} from './objetivos.js';
import {LIMITES,LUGARES,TIPOS_OBJETO,REPARTO,nuevoId,personas,bloqueDe,nombreBloque,idBloque,sanear,ajustar,revisar,nuevaMani,multitud,nuevaCampana,revisarCampana,trazar,rutaDe,textoCantico} from './formato.js';
import {NIVELES,TOPE} from './gentio.js';
import {guardar as guardarVoz,leer as leerVoz,podar} from './grabaciones.js';
import {crearTablero,columna,COLOR_OBJETO} from './tablero.js';
import {crearPrevia} from './previa.js';
import {planoSvg} from './plano.js';
import {listaCiudades,CREDITO,CREDITO_URL} from './ciudades.js';
import {TOPES,vestir} from './trazado.js';
import {colorDe} from './mapa.js';
import {retrato,icono} from './figura.js';
import {manis,campanas,avance,aCodigo,deTexto} from './biblioteca.js';
import {region,tr} from './idioma.js';
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const miles=n=>Number(n).toLocaleString(region(),{useGrouping:'always'});
const b=(a,t,css='',dis=false)=>'<button type="button" data-e="'+a+'" class="'+css+'"'+(dis?' disabled':'')+'>'+t+'</button>';
const campo=(n,h,ayuda='')=>'<div class="campo"><span class="n">'+n+'</span>'+h+(ayuda?'<small>'+ayuda+'</small>':'')+'</div>';
const texto=(k,v,max,sitio='',filas=0)=>filas?'<textarea data-c="'+k+'" maxlength="'+max+'" rows="'+filas+'" placeholder="'+esc(sitio)+'">'+esc(v)+'</textarea>':'<input type="text" data-c="'+k+'" maxlength="'+max+'" value="'+esc(v)+'" placeholder="'+esc(sitio)+'" autocomplete="off">';
const rango=(k,v,min,max,paso=1,un='',nombre='')=>'<div class="rango"><button type="button" data-p="-1" aria-label="'+tr('Menos')+'">−</button><input type="range" data-c="'+k+'" min="'+min+'" max="'+max+'" step="'+paso+'" value="'+v+'" aria-label="'+esc(nombre||k)+'" data-un="'+un+'"><button type="button" data-p="1" aria-label="'+tr('Más')+'">+</button><output>'+miles(v)+un+'</output></div>';
const elige=(k,v,l)=>'<select data-c="'+k+'">'+l.map(([i,n])=>'<option value="'+esc(i)+'"'+(String(i)===String(v)?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select>';
const si=(k,v,t,ayuda='')=>'<label class="si"><input type="checkbox" data-c="'+k+'"'+(v?' checked':'')+'><span><b>'+t+'</b>'+(ayuda?'<small>'+ayuda+'</small>':'')+'</span></label>';
const ficha=(a,t,on)=>b(a,esc(t),'ficha'+(on?' on':''));
const ICONO={
  mirar:'<path d="M6 3l12 9-6 1 4 7-3 1-3-7-4 4z"/>',ruta:'<path d="M5 19c0-7 14-5 14-12" fill="none" stroke-width="2.4"/><circle cx="5" cy="19" r="2.6"/><circle cx="19" cy="6" r="2.6"/>',desvio:'<path d="M4 18h16" fill="none" stroke-width="2.4"/><path d="M5 17c1-12 13-12 14 0" fill="none" stroke-width="2.4" stroke-dasharray="3.4 2.6"/>',
  contenedor:'<path d="M3 8h18l-2 11H5z"/><path d="M3 5h18v2H3z"/>',escombros:'<path d="M2 20l5-8 4 4 4-8 7 12z"/>',puesto:'<path d="M3 4h18l1 6H2z"/><path d="M4 12v8M20 12v8M4 15h16" fill="none" stroke-width="2"/>',obra:'<path d="M2 6h20v4H2zM2 12h20v3H2z"/><path d="M5 4v16M19 4v16" fill="none" stroke-width="2"/>',pales:'<path d="M2 5h20v3H2zM2 11h20v3H2zM2 17h20v3H2z"/><path d="M5 8v3M12 8v3M19 8v3M5 14v3M12 14v3M19 14v3" fill="none" stroke-width="2.4"/>',papelera:'<path d="M5 7h14l-2 14H7zM4 3h16v3H4z"/>',cantico:'<rect x="8.5" y="2" width="7" height="12" rx="3.5"/><path d="M5 11c0 9 14 9 14 0M12 18v4M8 22h8" fill="none" stroke-width="2"/>',muro:'<path d="M2 5h9v4H2zM13 5h9v4h-9zM2 11h5v4H2zM9 11h8v4H9zM19 11h3v4h-3zM2 17h9v4H2zM13 17h9v4h-9z"/>'
};
const HERRAMIENTAS=tr([['mirar','Mirar'],['ruta','Ruta'],['desvio','Desvío'],['contenedor','Contenedor'],['escombros','Escombros'],['puesto','Puesto'],['obra','Valla'],['pales','Palés'],['papelera','Papelera'],['muro','Muro']]);
const ENLACE='<a href="'+CREDITO_URL+'" target="_blank" rel="noopener">'+CREDITO+'</a>';
const AMBIENTES=tr({manana:'Mercado y vecindario',escuelas:'Escuelas',avenida:'Avenida',callejon:'Callejones',cristal:'Oficinas',solar:'Solar',noche:'De noche'});
const dibujo=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+ICONO[k]+'</svg>';
const cara=(id,tipo='')=>'<img class="cara" data-cara="'+id+'|'+tipo+'" alt="">';
const objeto=k=>'<img class="cosa" data-cosa="'+k+'" alt="">';
const metros=n=>n>=1000?tr('{n} km',{n:(n/1000).toLocaleString(region(),{minimumFractionDigits:1,maximumFractionDigits:1})}):Math.round(n/10)*10+' m';
const muchos=(n,uno,varios)=>miles(n)+' '+(n===1?uno:varios);
const poner=(o,ruta,v)=>{const l=ruta.split('.'),k=l.pop();const t=l.reduce((q,i)=>q[i],o);if(v===undefined)delete t[k];else t[k]=v;};
const FALLA_MICRO=tr({
  NotAllowedError:'El navegador no deja usar el micrófono. Dale permiso y vuelve a pulsar «Grabar».',SecurityError:'El navegador no deja usar el micrófono en esta página.',NotFoundError:'No se encuentra ningún micrófono.',NotReadableError:'Otro programa está usando el micrófono.',
  SinPermisoDeSitio:'El navegador solo da el micrófono en una página segura. Abre el juego desde su archivo o desde una dirección https.'
});
export function abrirEditor({sonido=null,jugar,cerrar,publicar=null,describir=null,puedeDescribir=null,escena=null,lienzo=null,raiz=document.body,inicio=null}={}){
  const el=document.createElement('div');el.id='editor';raiz.append(el);
  let vista='biblioteca',lugar='manis',doc=null,camp=null,sitio='inicio',tool='mirar',nota='',modal='',pasado=[],guardado=true,t0=0,gesto=false,ver='mapa',tablero=null,previa=null,armada=false,equipoVisto='',pidiendo=false,cerrado=false,describe=false,toma=null,suenan='';
  const $=q=>el.querySelector(q);
  const guardar=()=>{guardado=camp&&vista==='campana'?campanas.guardar(camp):doc?manis.guardar(doc):true;};
  const foto=()=>{if(gesto)return;pasado.push(JSON.stringify(vista==='campana'?camp:doc));if(pasado.length>40)pasado.shift();};
  const cambiar=(f,todo=true)=>{foto();f(vista==='campana'?camp:doc);if(vista==='mani')ajustar(doc);guardar();todo?pintar():refrescar();};
  const avisar=t=>{nota=t;clearTimeout(t0);t0=setTimeout(()=>{nota='';$('.nota')?.remove();},4200);$('.nota')?.remove();el.insertAdjacentHTML('beforeend','<div class="nota" role="status">'+esc(t)+'</div>');};
  const tomas=new Map(),grabada=id=>{if(!id)return null;if(!tomas.has(id)){tomas.set(id,undefined);leerVoz(id).then(g=>{tomas.set(id,g);if(!cerrado&&vista==='mani'&&/^cantico/.test(sitio)&&!escribiendo())pintar();});}return tomas.get(id);};
  const escribiendo=()=>/INPUT|TEXTAREA/.test(document.activeElement?.tagName)&&el.contains(document.activeElement);
  const canticos=()=>doc?.nivel.canticos||[];
  function callar(){sonido?.calla();suenan='';if(!toma)return;clearInterval(toma.reloj);toma.micro?.cancela();toma=null;}
  const vocesVivas=()=>[...manis.lista(),...campanas.lista().flatMap(c=>(c.pasos||[]).map(p=>p.mani))].flatMap(d=>d?.nivel?.canticos||[]).map(q=>q.voz).filter(Boolean);
  const medidor=()=>{if(!toma||toma.fase!=='graba')return;const seg=(performance.now()-toma.desde)/1000,m=$('.medidor');if(m){m.firstElementChild.style.transform='scaleX('+toma.micro.nivel().toFixed(2)+')';$('.cuenta').textContent=tr('{n} de {m} segundos',{n:Math.min(TOPE,Math.floor(seg)),m:TOPE});}if(seg>=TOPE)HACE.paraVoz();};
  const avisos=()=>vista==='campana'?revisarCampana(camp):revisar(doc);
  const dueno=id=>doc.equipos.find(e=>e.foco.includes(id));
  const puedeJugar=()=>!avisos().some(a=>a.grave);
  const partes=()=>{const [k,...r]=sitio.split(':');return [k,r.join(':')];};
  const fotos=new Map(),pide=[];let trabajo=0;
  function pinta(clave){
    const [q,a,t]=clave.split('|');try{return (q==='cara'?retrato(a,120,136,t):icono(a,72)).toDataURL();}catch{return '';}
  }
  function imagen(clave){if(fotos.has(clave))return fotos.get(clave);if(!pide.includes(clave))pide.push(clave);if(!trabajo)trabajo=setTimeout(turno,30);return '';}
  function turno(){
    trabajo=0;if(cerrado)return;if(previa&&!previa.lista&&previa.estado&&performance.now()<espera){trabajo=setTimeout(turno,120);return;}
    const t=performance.now();while(pide.length&&performance.now()-t<14){const q=pide.shift();fotos.set(q,pinta(q));}
    rellenar();if(pide.length)trabajo=setTimeout(turno,16);else if(vista==='mani'&&tablero)tablero.poner(doc,{});
  }
  let espera=0;
  const claveFoto=i=>i.dataset.cara?'cara|'+i.dataset.cara:'cosa|'+i.dataset.cosa;
  const rellenar=()=>{for(const i of el.querySelectorAll('img[data-cara]:not([src]),img[data-cosa]:not([src])')){const u=imagen(claveFoto(i));if(u)i.src=u;}};
  function lanzar(d,equipo,ctx=null){
    const l=revisar(d).filter(a=>a.grave&&(!a.equipo||a.equipo===equipo));if(l.length){avisar(l[0].text);return;}
    if(!jugar){avisar(tr('El juego no está conectado en esta página.'));return;}irse();jugar(d,equipo,ctx);
  }
  function lanzarCampana(c){const l=revisarCampana(c).filter(a=>a.grave);if(l.length){avisar(l[0].text);return;}const a=avance.ver(c.id),i=a.paso<c.pasos.length?a.paso:0,p=c.pasos[i];lanzar(p.mani,p.equipo,{campana:c.id,paso:i,antes:p.antes,carry:i&&c.arrastra?a.carry:null});}
  const cab=(t,sub,der)=>'<header><button type="button" data-e="salir" aria-label="'+tr('Volver')+'">‹</button><div><h1>'+esc(t)+'</h1><p>'+sub+'</p></div>'+der+'</header>';
  function campana(){
    const l=avisos(),lib=manis.lista();
    return cab(camp.name,estado(),b('deshacer',tr('Deshacer'),'',!pasado.length)+b('jugarCampana',tr('Jugar'),'rojo'))+'<main>'+campo(tr('Nombre'),texto('name',camp.name,40))+campo(tr('De qué va'),texto('text',camp.text,200,'',2))+si('arrastra',camp.arrastra,tr('Lo que pasa en una mani se nota en la siguiente'),tr('Se conservan el ánimo del barrio, la repercusión y lo que ha vivido cada persona con nombre.'))+'<h2>'+tr('Manis, en orden')+'</h2>'+camp.pasos.map((p,i)=>{const otra=lib.find(d=>d.id===p.mani.id),vieja=otra&&JSON.stringify(sanear(otra))!==JSON.stringify(sanear(p.mani));return '<section class="caja abierta"><div class="tira" style="--c:#b7392f"><b>'+(i+1)+'. '+esc(p.mani.nivel.name)+'</b>'+b('subePaso:'+i,'↑','ic',!i)+b('bajaPaso:'+i,'↓','ic',i===camp.pasos.length-1)+b('quitaPaso:'+i,'✕','ic')+'</div><div class="dentro">'+campo(tr('Grupo que se lleva'),elige('pasos.'+i+'.equipo',p.equipo,p.mani.equipos.map(e=>[e.id,e.name])))+campo(tr('Qué se cuenta antes'),texto('pasos.'+i+'.antes',p.antes,280,tr('La historia entre una mani y la siguiente'),3))+l.filter(a=>a.paso===i).map(a=>'<p class="mal">'+esc(a.text)+'</p>').join('')+(vieja?'<p class="guia">'+tr('Has cambiado esta mani en tu biblioteca.')+'</p>'+b('renueva:'+i,tr('Usar la versión nueva'),'oro'):'')+'</div></section>';}).join('')+campo(tr('Añadir una mani'),lib.length?'<div class="fichas">'+lib.map(d=>b('paso:'+d.id,esc(d.nivel.name),'ficha',camp.pasos.length>=LIMITES.pasos)).join('')+'</div>':'<p class="guia">'+tr('Todavía no has creado ninguna.')+'</p>',tr('La campaña guarda su propia copia, para que se pueda compartir entera.'))+'</main>';
  }
  const estado=()=>{const g=avisos().filter(a=>a.grave).length;return (vista==='mani'?muchos(personas(doc),tr('persona'),tr('personas'))+' · ':'')+(g?'<span class="mal">'+(g>1?tr('{n} cosas por arreglar',{n:g}):tr('1 cosa por arreglar'))+'</span>':tr('Lista para jugar'))+(guardado?'':' · <span class="mal">'+tr('No se ha podido guardar')+'</span>');};
  const tarjeta=(d,esC)=>'<article>'+(esC?'':'<button type="button" class="foto" data-e="editar:'+d.id+'" aria-label="'+tr('Editar {name}',{name:esc(d.nivel.name)})+'">'+miniatura(d)+'</button>')+'<div class="datos"><h3>'+esc(esC?d.name:d.nivel.name)+'</h3><p>'+(esC?muchos(d.pasos.length,tr('mani'),tr('manis')):muchos(personas(d),tr('persona'),tr('personas'))+' · '+muchos(d.equipos.length,tr('grupo'),tr('grupos')))+'</p><div class="fila">'+b('editar:'+d.id,tr('Editar'),'oro')+b('jugar:'+d.id,tr('Jugar'))+b('compartir:'+d.id,tr('Compartir'))+b('copiar:'+d.id,tr('Duplicar'))+b('borrar:'+d.id,tr('Borrar'))+'</div></div></article>';
  const miniatura=d=>d.mapa?planoSvg(vestir(d.ruta,d.mapa),{ciudad:d.mapa.ciudad,W:300,H:170,letras:false}):'<span class="sinruta">'+tr('Sin mapa todavía')+'</span>';
  const bases=new Map();
  const portadaCiudad=c=>{if(!bases.has(c.id)){const d=nuevaMani('barrio',c.id);bases.set(c.id,miniatura(d));}return '<div class="ciudad"><div class="foto">'+bases.get(c.id)+'<b>'+esc(c.nombre)+'</b></div><div class="fila">'+b('nueva:barrio:'+c.id,tr('Mani de barrio'),'rojo')+b('nueva:varios:'+c.id,tr('Con tres grupos'),'rojo')+'</div></div>';};
  function biblioteca(){
    const C=lugar==='campanas',l=(C?campanas:manis).lista();
    return cab(tr('Crear'),tr('Manis y campañas a tu medida'),'')+'<nav class="dos">'+b('lugar:manis',tr('Manis'),C?'':'on')+b('lugar:campanas',tr('Campañas'),C?'on':'')+'</nav><main class="ancho">'+
      (C?'<div class="fila nuevo">'+b('nuevaCampana',tr('Nueva campaña'),'rojo')+b('importar',tr('Importar'))+'</div>':'<h2>'+tr('Empieza una mani en una ciudad')+'</h2><div class="ciudades">'+listaCiudades().map(portadaCiudad).join('')+'</div><p class="guia">'+tr('Cada una empieza con una ruta por calles reales, gente y policía. Todo se puede cambiar.')+' '+tr('Los mapas son de {credito}.',{credito:ENLACE})+'</p><div class="fila nuevo">'+b('importar',tr('Importar una mani'))+'</div>')+
      (l.length?(C?'':'<h2>'+tr('Tus manis')+'</h2>')+l.map(d=>tarjeta(d,C)).join(''):C?'<p class="vacio">'+tr('Una campaña es una lista de manis que se juegan en orden, cada una con su grupo. Crea antes alguna mani.')+'</p>':'')+'</main>';
  }
  const real=()=>doc.mapa?vestir(doc.ruta,doc.mapa):null;
  const largoReal=()=>{const R=real();return R?R.reduce((a,g)=>a+(g.opts[0].via?.real||0),0):0;};
  const enCalle=()=>{const x=previa?.mira??0,g=doc.ruta.find(q=>x<q.to)||doc.ruta.at(-1);return g.opts[0].name;};
  const PISTA={
    ruta:()=>tablero.puntos<2?tr('Toca en el mapa la salida y la llegada. La ruta sigue sola las calles.'):tr('Toca para alargar la ruta. Arrastra un número para moverlo.'),
    desvio:()=>tr('Toca donde el desvío sale de la ruta, por dónde pasa y donde vuelve a ella.'),
    objeto:()=>tr('Toca la ruta donde quieras ponerlo. Después se puede arrastrar.')
  };
  const pista=()=>tool==='mirar'?'':'<span>'+(PISTA[tool]||PISTA.objeto)()+'</span>'+(tool==='desvio'?b('guardaDesvio',tr('Guardar'),'oro',tablero.nuevos<2):'')+(tool==='ruta'?b('quitaPunto',tr('Quitar punto'),'',!tablero.puntos):'')+b('tool:mirar',tool==='desvio'?tr('Cancelar'):tr('Hecho'));
  const titulo=(t,sub='',vuelve='inicio')=>'<div class="titulo">'+b('ver:'+vuelve,'‹','ic')+'<div><h2>'+esc(t)+'</h2>'+(sub?'<p>'+sub+'</p>':'')+'</div></div>';
  const entrada=(a,t,sub,img)=>'<button type="button" class="entrada" data-e="ver:'+a+'"><span class="caras">'+img+'</span><span><b>'+t+'</b><small>'+sub+'</small></span><i aria-hidden="true">›</i></button>';
  const lista=l=>l.length?'<ul class="avisos">'+l.map(a=>'<li class="'+(a.grave?'mal':'')+'"><span>'+esc(a.text)+'</span>'+b('ir:'+a.donde+':'+(a.equipo||''),tr('Ir'))+'</li>').join('')+'</ul>':'';
  const visibles=()=>doc.nivel.blocks.filter(q=>!q.relleno&&q.id!=='portales');
  const PANEL={
    inicio(){
      const v=doc.nivel,R=doc.ruta,vis=visibles(),p=v.police,l=avisos(),polis=p.front+p.tail+p.reserve+(v.cordon?40:0),O=Object.entries(TIPOS_OBJETO).map(([k])=>[k,v.objects.filter(o=>o.k===k).length]).filter(q=>q[1]),des=R.reduce((a,g)=>a+g.opts.length-1,0);
      return '<p class="guia">'+tr('Toca lo que quieras cambiar, aquí, en el mapa o en la calle.')+'</p>'+lista(l)+entrada('ruta',tr('Ruta'),doc.mapa?tr('De {a} a {b}.',{a:esc(R[0].opts[0].name),b:esc(R.at(-1).opts[0].name)})+' '+metros(largoReal())+(des?', '+muchos(des,tr('desvío'),tr('desvíos')):''):tr('Márcala en el mapa de una ciudad'),'<span class="signo" style="--c:#6a625c">'+dibujo('ruta')+'</span>')+entrada('gente',tr('Gente'),tr('{gente} en {bloques}',{gente:muchos(personas(doc),tr('persona'),tr('personas')),bloques:muchos(v.blocks.filter(q=>q.id!=='portales').length,tr('bloque'),tr('bloques'))}),vis.slice(0,3).map(q=>cara(q.named?.[0]||'x-'+q.kind,q.kind)).join(''))+entrada('grupos',tr('Grupos que se llevan'),doc.equipos.map(e=>esc(e.name)).join(', ')||tr('Todavía ninguno'),doc.equipos.slice(0,3).map(e=>e.lead?cara(e.lead,''):'').join(''))+entrada('policia',tr('Policía'),polis?muchos(polis,tr('agente'),tr('agentes'))+(p.vans.length?', '+muchos(p.vans.length,tr('furgón'),tr('furgones')):'')+(v.cordon?', '+tr('un cordón'):''):tr('No hay'),cara('a1','policia')+cara('b7','policia'))+entrada('calle',tr('Calle'),[...O.map(([k,n])=>n+' '+({contenedor:n===1?tr('contenedor'):tr('contenedores'),escombros:n===1?tr('montón de escombros'):tr('montones de escombros'),puesto:n===1?tr('puesto'):tr('puestos'),obra:n===1?tr('valla de obra'):tr('vallas de obra'),pales:n===1?tr('pila de palés'):tr('pilas de palés'),papelera:n===1?tr('papelera'):tr('papeleras')})[k]),...(v.walls.length?[muchos(v.walls.length,tr('muro'),tr('muros'))]:[])].join(', ')||tr('Sin nada puesto'),'<span class="signo" style="--c:#4f6a4a">'+dibujo('contenedor')+'</span>')+(sonido?entrada('canticos',tr('Cánticos'),canticos().map(q=>tr('«{x}»',{x:esc(q.text)})).join(', ')||tr('Graba uno con tu voz'),'<span class="signo" style="--c:#b7392f">'+dibujo('cantico')+'</span>'):'')+entrada('mani',tr('Nombre y pancarta'),esc(v.name),'<span class="lema-mini">'+esc(LEMAS.find(q=>q.id===v.lema).text)+'</span>');
    },
    mani(){
      const v=doc.nivel;
      return titulo(tr('Nombre y pancarta'))+campo(tr('Nombre'),texto('nivel.name',v.name,40))+campo(tr('De qué va'),texto('nivel.text',v.text,140,tr('Una frase que se lee antes de empezar'),2))+
        campo(tr('Lema de la pancarta'),'<div class="lemas">'+LEMAS.map(q=>'<button type="button" data-e="lema:'+q.id+'" class="lema'+(q.id===v.lema?' on':'')+'"><b>'+q.text+'</b><small>'+q.note+'</small></button>').join('')+'</div>');
    },
    canticos(){
      return titulo(tr('Cánticos'),tr('Graba tu voz y la mani entera la canta.'))+canticos().map((q,i)=>entrada('cantico:'+i,tr('«{x}»',{x:esc(q.text)}),q.voz?tr('Grabado'):tr('Sin grabar'),'<span class="signo" style="--c:#b7392f">'+dibujo('cantico')+'</span>')).join('')+
        (canticos().length<LIMITES.canticos?b('cantico',tr('Añadir un cántico'),'oro'):'');
    },
    cantico(n){
      const i=+n,q=canticos()[i];if(!q||!sonido)return PANEL.canticos();const g=grabada(q.voz),f=toma?.i===i?toma.fase:'';
      const voz=f==='pide'?'<p class="guia">'+tr('El navegador te pregunta si puede usar el micrófono. Di que sí.')+'</p>'+b('dejaVoz',tr('Cancelar')):
        f==='graba'?'<div class="medidor" aria-hidden="true"><i></i></div><p class="cuenta" role="status">'+tr('{n} de {m} segundos',{n:0,m:TOPE})+'</p><div class="fila">'+b('paraVoz',tr('Terminar'),'rojo')+b('dejaVoz',tr('Cancelar'))+'</div>':
        f==='hace'?'<p class="guia" role="status">'+tr('Escuchando lo que has grabado…')+'</p>':
        (g?'':'<p class="guia">'+tr('Canta o grita la consigna una vez, como si estuvieras en la calle.')+(q.voz&&g===null?' '+tr('La grabación de este cántico no está en este dispositivo. Mientras no lo grabes, suena con voces sintetizadas.'):'')+'</p>')+b('grabaVoz:'+i,g?tr('Grabar otra vez'):tr('Grabar'),g?'oro':'rojo');
      return titulo(tr('Cántico'),'','canticos')+campo(tr('Qué se canta'),texto('@cantico.'+i,q.text,38),tr('Es lo que se lee sobre la mani mientras se canta.'))+campo(tr('Tu voz'),voz)+(g&&!f?campo(tr('Cuánta gente canta'),'<div class="fila niveles">'+Object.entries(NIVELES).map(([k,w])=>'<button type="button" data-e="ensaya:'+i+':'+k+'" class="'+(suenan===k?'on':'')+'" aria-pressed="'+(suenan===k)+'">'+w.name+'</button>').join('')+'</div>',tr('Toca uno para oírlo y otra vez para pararlo. En la mani suena el que toque según cuánta gente lo cante.')):'')+'<p class="guia">'+tr('La grabación se queda en este dispositivo. Si compartes la mani, viaja la letra, pero no tu voz.')+'</p>'+b('quitaCantico:'+i,tr('Quitar cántico'),'peligro');
    },
    ruta(){
      const R=doc.ruta,M=doc.mapa,V=real(),trafico=R.some(g=>g.opts.some(o=>o.id==='avenida')),des=tablero.desvios;
      const arriba=titulo(tr('Ruta'),M?tr('{largo} por {ciudad}',{largo:metros(largoReal()),ciudad:esc(listaCiudades().find(c=>c.id===M.ciudad).nombre)}):'')+(M?'':'<p class="guia">'+tr('Esta mani tiene una ruta sin mapa. Toca en el mapa la salida y la llegada para llevarla a una ciudad.')+'</p>')+
        '<div class="fila nuevo">'+b('tool:ruta',M?tr('Cambiar la ruta en el mapa'):tr('Marcar la ruta'),'rojo')+(M?b('tool:desvio',tr('Marcar un desvío'),'oro',des>=TOPES.desvios)+b('proponer',tr('Proponer desvíos'))+(des?b('sinDesvios',tr('Quitar los desvíos')):'')+b('vaciar',tr('Empezar la ruta de cero')):'')+'</div>'+
        (M?campo(tr('Cuánto dura la calle en el juego'),rango('@largoReal',M.largo,...TOPES.largo,10,' m',tr('Largo de la ruta')),tr('Las calles se acortan para que la mani no se haga eterna.')):'');
      if(M)return arriba+(describir&&describe?descripcion():'')+'<h2>'+tr('Por dónde pasa')+'</h2>'+R.map((g,i)=>'<button type="button" class="entrada paso" data-e="ver:tramo:'+i+'" style="--c:'+THEMES[g.opts[0].theme].walls[0]+'"><span class="num">'+(i+1)+'</span><span><b>'+esc(g.opts[0].name)+'</b><small>'+metros(V[i].opts[0].via?.real||0)+' · '+(AMBIENTES[g.opts[0].theme]||tr('Plaza'))+(g.opts.length>1?' · '+tr('o por {calles}',{calles:g.opts.slice(1).map(o=>esc(o.name)).join(tr(' o '))}):'')+'</small></span><i aria-hidden="true">›</i></button>').join('');
      return arriba+R.map((g,i)=>'<section class="caja abierta" id="ed-tramo'+i+'"><div class="dentro">'+tramo(g,i,trafico)+'</div></section>'+(i===R.length-2&&R.length<LIMITES.tramos?'<div class="fila">'+b('tramo',tr('Añadir un tramo antes de la llegada'),'oro')+'</div>':'')).join('');
    },
    tramo(n){
      const i=+n,g=doc.ruta[i];if(!g)return PANEL.ruta();return titulo(g.opts[0].name,i?i===doc.ruta.length-1?tr('La llegada'):tr('Tramo {n}',{n:i+1}):tr('La salida'),'ruta')+tramo(g,i,true)+'<div class="fila">'+b('ver:tramo:'+(i-1),'‹ Anterior','',!i)+b('ver:tramo:'+(i+1),tr('Siguiente ›'),'',i===doc.ruta.length-1)+'</div>';
    },
    gente(){
      const v=doc.nivel,fondo=v.blocks.filter(q=>q.relleno).reduce((n,q)=>n+q.n,0),base=personas(doc)-fondo;
      return titulo(tr('Gente'),muchos(personas(doc),tr('persona'),tr('personas')))+campo(tr('Añadir un bloque'),'<div class="tipos">'+Object.keys(KINDS).filter(k=>k!=='cabeza'&&(!['cola','seguidores'].includes(k)||!bloqueDe(doc,k))).map(k=>'<button type="button" data-e="bloque:'+k+'" style="--c:'+colorDe(k)+'">'+cara('x-'+k,k)+'<b>'+KINDS[k].name+'</b></button>').join('')+'</div>',tr('Entra delante de la cola. Luego se mueve, se agranda y se elige quién va.'))+
        campo(tr('Multitud de fondo'),rango('@fondo',fondo,0,Math.max(0,11000-base),100,' '+tr('personas'),tr('Multitud de fondo')),tr('Bloques de otros barrios que llenan la mani hasta la cola. Van por su cuenta.'));
    },
    bloque(id){
      const v=doc.nivel,q=bloqueDe(doc,id);if(!q)return PANEL.gente();const i=v.blocks.indexOf(q),movil=!['cabeza','cola'].includes(q.kind),e=dueno(q.id),usados=new Set(v.blocks.flatMap(w=>w.named||[]));
      if(q.relleno)return titulo(nombreBloque(q),muchos(q.n,tr('persona'),tr('personas')),'gente')+'<p class="guia">'+tr('Es parte de la multitud de fondo y va por su cuenta. Su cantidad se cambia en «Gente».')+'</p>'+b('ver:gente',tr('Ir a «Gente»'),'oro');
      return '<div class="retrato" style="--c:'+colorDe(q.kind)+'">'+[q.named?.[0]||'x-'+q.kind,q.named?.[1]||'y-'+q.kind,q.named?.[2]||'z-'+q.kind].map(p=>cara(p,q.kind)).join('')+'</div>'+titulo(nombreBloque(q),KINDS[q.kind].about)+
        campo(tr('Personas'),rango('nivel.blocks.'+i+'.n',q.n,...LIMITES.bloque,1,'',tr('Personas')))+
        (movil?'<div class="fila nuevo">'+b('baja:'+i,tr('‹ Hacia la cola'),'',i>=v.blocks.length-1||v.blocks[i+1].kind==='cola')+b('sube:'+i,tr('Hacia la cabeza ›'),'',v.blocks[i-1]?.kind==='cabeza')+'</div>':'')+
        campo(tr('Quién lo lleva'),elige('@dueno.'+i,e?.id||'',[['',tr('Va por su cuenta')],...doc.equipos.map(w=>[w.id,w.name])]),e?b('ver:grupo:'+e.id,tr('Ver sus objetivos'),'enlace'):'')+
        campo(tr('Gente con nombre'),'<div class="elenco">'+REPARTO.filter(p=>q.named?.includes(p)||!usados.has(p)).map(p=>'<button type="button" data-e="persona:'+i+':'+p+'" class="'+(q.named?.includes(p)?'on':'')+'" aria-pressed="'+!!q.named?.includes(p)+'">'+cara(p,'')+'<b>'+esc(byId[p].name)+'</b></button>').join('')+'</div>',tr('Quien empiece llevando el grupo tiene que ser una de estas personas.'))+
        campo(tr('Qué llevan'),'<div class="elenco cosas">'+Object.values(OBJETOS).filter(o=>compartible(o.id)).map(o=>'<button type="button" data-e="kit:'+i+':'+o.id+'" class="'+(q.kit?.includes(o.id)?'on':'')+'" aria-pressed="'+!!q.kit?.includes(o.id)+'">'+objeto(o.id)+'<b>'+esc(o.name)+'</b></button>').join('')+'</div>',q.kit?tr('Se reparte entre el bloque.')+' '+b('kitNo:'+i,tr('Volver a lo habitual'),'enlace'):tr('Sin elegir nada, llevan lo habitual de su tipo.'))+
        (movil&&!q.off?campo(tr('Cuándo llega'),si('@espera.'+i,!!q.wait,tr('Se suma por el camino'),tr('Espera en un punto de la ruta, que se puede arrastrar en el mapa.'))+(q.wait?rango('nivel.blocks.'+i+'.wait',q.wait,v.start+4,doc.ruta.at(-1).x-6,1,' m',tr('Dónde espera')):'')):'')+
        campo(tr('Nombre del bloque'),texto('nivel.blocks.'+i+'.name',q.name||'',40,KINDS[q.kind].name))+(q.kind!=='cabeza'?b('quitaBloque:'+i,tr('Quitar bloque'),'peligro'):'');
    },
    calle(){
      const v=doc.nivel;
      return titulo(tr('Calle'))+campo(tr('Poner en la calle'),'<div class="tipos">'+HERRAMIENTAS.slice(3).map(([k,n])=>'<button type="button" data-e="tool:'+k+'" class="'+(tool===k?'on':'')+'" style="--c:'+COLOR_OBJETO[k]+'"><span class="signo" style="--c:'+COLOR_OBJETO[k]+'">'+dibujo(k)+'</span><b>'+n+'</b></button>').join('')+'</div>',doc.mapa?tr('Elige uno y toca la ruta en el mapa.'):tr('Elige uno y se pone en mitad de la ruta.'))+
        [...v.objects.map((o,i)=>['objeto:'+i,o,o.k,TIPOS_OBJETO[o.k]]),...v.walls.map((o,i)=>['muro:'+i,o,'muro',tr('Muro')])].sort((a,b)=>a[1].x-b[1].x).map(([k,o,t,n])=>'<button type="button" class="entrada" data-e="ver:'+k+'"><span class="signo" style="--c:'+COLOR_OBJETO[t]+'">'+dibujo(t)+'</span><span><b>'+n+'</b><small>'+tr('A {n} metros de la salida',{n:o.x})+'</small></span><i aria-hidden="true">›</i></button>').join('')+
        campo(tr('Gente mirando desde la acera'),rango('nivel.peds.2',v.peds[2],0,LIMITES.acera,1,' '+tr('grupos'),tr('Gente en la acera')));
    },
    objeto:i=>cosa('objects',i),muro:i=>cosa('walls',i),
    policia(){
      const v=doc.nivel,p=v.police;
      return titulo(tr('Policía'))+campo(tr('Detrás de la cola'),rango('nivel.police.tail',p.tail,0,LIMITES.policia,1,' '+tr('agentes'),tr('Detrás')))+campo(tr('Delante de la cabeza'),rango('nivel.police.front',p.front,0,LIMITES.avanzadilla,1,' '+tr('agentes'),tr('Delante')))+campo(tr('Furgones que siguen a la mani'),rango('@furgones',p.vans.length,0,LIMITES.furgones,1,'',tr('Furgones')))+campo(tr('En reserva, al final de la calle'),rango('nivel.police.reserve',p.reserve,0,LIMITES.policia,1,' '+tr('agentes'),tr('Reserva')))+
        si('@cordon',!!v.cordon,tr('Cordón antes de la plaza'),tr('Cuarenta agentes cierran el paso. Se abre hablando, con una sentada o a empujones.'))+si('@infiltrado',!!v.infiltrado,tr('Hay una persona infiltrada'),tr('Va en el bloque de quien empieza y avisa a la policía hasta que se la descubre.'))+campo(tr('Tensión al empezar'),rango('nivel.tension',v.tension,0,80,1,'',tr('Tensión')));
    },
    grupos(){
      return titulo(tr('Grupos que se llevan'),tr('Cada grupo es lo que lleva una persona. A solas se elige uno; en compañía, uno por jugador.'))+doc.equipos.map(e=>{
        const con=doc.nivel.blocks.filter(q=>e.foco.includes(q.id)),mal=avisos().some(a=>a.grave&&a.equipo===e.id);
        return '<button type="button" class="entrada" data-e="ver:grupo:'+e.id+'"><span class="caras">'+(e.lead?cara(e.lead,''):'')+'</span><span><b>'+esc(e.name)+'</b><small>'+(con.map(q=>esc(nombreBloque(q))).join(', ')||tr('Sin bloques'))+' · '+muchos(e.objetivos.length,tr('objetivo'),tr('objetivos'))+(mal?' · <span class="mal">'+tr('Por arreglar')+'</span>':'')+'</small></span><i aria-hidden="true">›</i></button>';
      }).join('')+(doc.equipos.length<LIMITES.equipos?b('grupo',tr('Añadir un grupo'),'oro'):'');
    },
    grupo(id){
      const i=doc.equipos.findIndex(q=>q.id===id),e=doc.equipos[i];if(!e)return PANEL.grupos();const con=doc.nivel.blocks.filter(q=>e.foco.includes(q.id)),gente=con.flatMap(q=>q.off||q.wait?[]:q.named||[]);
      return titulo(e.name,'','grupos')+lista(avisos().filter(a=>a.equipo===id).map(a=>({...a,donde:a.donde==='grupos'?'':a.donde}))).replace(/<button[^>]*data-e="ir::[^>]*>[^<]*<\/button>/g,'')+'<div class="fila nuevo">'+b('probar:'+id,tr('Probar con este grupo'),'rojo')+'</div>'+campo(tr('Bloques que lleva'),'<div class="elenco">'+doc.nivel.blocks.filter(q=>!q.relleno&&(!dueno(q.id)||dueno(q.id)===e)).map(q=>'<button type="button" data-e="foco:'+i+':'+q.id+'" class="'+(e.foco.includes(q.id)?'on':'')+'" aria-pressed="'+e.foco.includes(q.id)+'">'+cara(q.named?.[0]||'x-'+q.kind,q.kind)+'<b>'+esc(nombreBloque(q))+'</b></button>').join('')+'</div>')+campo(tr('Quién empieza'),gente.length?'<div class="elenco">'+gente.map(p=>'<button type="button" data-e="empieza:'+i+':'+p+'" class="'+(e.lead===p?'on':'')+'" aria-pressed="'+(e.lead===p)+'">'+cara(p,'')+'<b>'+esc(byId[p].name)+'</b></button>').join('')+'</div>':'<p class="guia">'+tr('Añade gente con nombre a sus bloques.')+'</p>')+'<div class="campo"><span class="n">'+tr('Objetivos, en orden')+'</span>'+e.objetivos.map((o,k)=>'<div class="obj"><div class="cab"><b>'+(k+1)+'</b>'+elige('@tipo.'+i+'.'+k,o.t,Object.entries(TIPOS).map(([t,q])=>[t,q.name]))+b('subeObj:'+i+':'+k,'↑','ic',!k)+b('bajaObj:'+i+':'+k,'↓','ic',k===e.objetivos.length-1)+b('quitaObj:'+i+':'+k,'✕','ic')+'</div>'+
          Object.entries(TIPOS[o.t].campos).map(([c,q])=>q.de?elige('equipos.'+i+'.objetivos.'+k+'.'+c,o[c],Object.entries(HACER).map(([h,w])=>[h,w.text])):q.opciones?elige('equipos.'+i+'.objetivos.'+k+'.'+c,o[c],Object.entries(q.opciones)):'<small>'+q.name+'</small>'+rango('equipos.'+i+'.objetivos.'+k+'.'+c,o[c],q.min,q.max,1,'',q.name)).join('')+
          texto('equipos.'+i+'.objetivos.'+k+'.text',o.text||'',90,textoDe({...o,text:''}))+texto('equipos.'+i+'.objetivos.'+k+'.guide',o.guide||'',160,tr('Pista (opcional)'))+'</div>').join('')+(e.objetivos.length<LIMITES.objetivos?b('objetivo:'+i,tr('Añadir objetivo'),'oro'):'')+'</div>'+campo(tr('Nombre del grupo'),texto('equipos.'+i+'.name',e.name,40))+(doc.equipos.length>1?b('quitaGrupo:'+i,tr('Quitar grupo'),'peligro'):'');
    }
  };
  function cosa(l,n){
    const o=doc.nivel[l][+n];if(!o)return PANEL.calle();const m=l==='walls',k=m?'muro':o.k;
    return titulo(m?tr('Muro para pintar'):TIPOS_OBJETO[o.k],'','calle')+campo(tr('Dónde está'),rango('nivel.'+l+'.'+n+'.x',o.x,4,doc.ruta.at(-1).x-4,1,' m',tr('Dónde está')),doc.mapa?tr('También se puede arrastrar en el mapa.'):'')+'<div class="fila">'+b((m?'quitaMuro:':'quitaObjeto:')+n,tr('Quitar'),'peligro')+b('tool:'+k,tr('Poner otro'),'oro')+'</div>';
  }
  function tramo(g,i,trafico){
    const R=doc.ruta,M=doc.mapa,fin=i===R.length-1;
    return (M?'':'<div class="tira" style="--c:'+THEMES[g.opts[0].theme].walls[0]+'"><b>'+(i===0?tr('Salida'):fin?tr('Llegada'):tr('Tramo {n}',{n:i+1}))+'</b>'+(!i||fin||R.length<3?'':b('quitaTramo:'+i,tr('Quitar'),'ic'))+'</div>'+campo(tr('Largo'),rango('@largo.'+i,g.to-g.x,fin?46:LIMITES.largo[0],LIMITES.largo[1],2,' m',tr('Largo'))))+
      (g.opts.length>1?campo(tr('Qué se pregunta en el cruce'),texto('ruta.'+i+'.ask',g.ask,120)):'')+
      g.opts.map((o,k)=>'<fieldset><legend>'+(g.opts.length>1?k?tr('Alternativa {n}',{n:k}):tr('Ruta acordada'):tr('Lugar'))+'</legend>'+campo(tr('Nombre'),texto('ruta.'+i+'.opts.'+k+'.name',o.name,40))+
        (fin?'':campo(tr('Ambiente'),'<div class="fichas">'+Object.entries(AMBIENTES).map(([t,n])=>'<button type="button" data-e="tema:'+i+':'+k+':'+t+'" class="ficha'+(o.theme===t?' on':'')+'"><i style="background:linear-gradient(90deg,'+THEMES[t].sky+' 50%,'+THEMES[t].walls[0]+' 50%)"></i>'+n+'</button>').join('')+'</div>')+
        (!M&&(o.id==='avenida'||!trafico)?si('@trafico.'+i+'.'+k,o.id==='avenida',tr('Con tráfico'),tr('Coches parados que pueden pitar con la mani.')):''))+
        (g.opts.length>1?campo(tr('Qué se cuenta al elegir'),texto('ruta.'+i+'.opts.'+k+'.text',o.text,140,'',2))+(k?si('ruta.'+i+'.opts.'+k+'.ok',o.ok,tr('También está acordada'),tr('Si no lo está, la tensión sube poco a poco.')):''):'')+
        (fin?'':campo(tr('Objetivo secundario'),elige('@meta.'+i+'.'+k,o.goal?.deeds[0]||'',[['',tr('Ninguno')],...Object.entries(HACER).map(([q,h])=>[q,h.text])])+(o.goal?rango('ruta.'+i+'.opts.'+k+'.goal.n',o.goal.n,1,20,1,' '+(o.goal.n===1?tr('vez'):tr('veces')),tr('Veces'))+elige('@premio.'+i+'.'+k,o.prize||'',[['',tr('Sin premio')],...Object.entries(PRIZES)]):'')))+
        (k&&!M?b('quitaOpcion:'+i+':'+k,tr('Quitar alternativa'),'peligro'):'')+'</fieldset>').join('')+(!M&&i&&!fin&&g.opts.length<LIMITES.alternativas?b('opcion:'+i,tr('Añadir una alternativa'),'oro'):'');
  }
  function descripcion(){
    const t=doc.mapa?.sitio;return campo(tr('Cómo es el sitio'),(t?.resumen?'<p class="guia">'+esc(t.resumen)+'</p>':'')+b('describir',pidiendo?tr('Mirando las calles…'):t?tr('Volver a describirlo'):tr('Describir el sitio'),'oro',pidiendo),tr('Una IA mira las calles de la ruta y propone edificios, colores, tiendas y ambiente parecidos a los de verdad. Tarda alrededor de un minuto.'));
  }
  const boton=([k,n])=>'<button type="button" data-e="tool:'+k+'" class="'+(tool===k?'on':'')+'" aria-pressed="'+(tool===k)+'">'+dibujo(k)+'<span>'+n+'</span></button>';
  function fila(){
    const v=doc.nivel,sel=sitio,l=v.blocks.filter(q=>q.id!=='portales'),fondo=l.filter(q=>q.relleno),chip=q=>{const e=dueno(q.id);return '<button type="button" data-e="ver:bloque:'+q.id+'" class="chip'+(sel==='bloque:'+q.id?' on':'')+(q.wait||q.off?' luego':'')+'" style="--c:'+colorDe(q.kind)+'">'+cara(q.named?.[0]||'x-'+q.kind,q.kind)+'<span><b>'+esc(nombreBloque(q))+'</b><small>'+q.n+(q.off?' · '+tr('con el directo'):q.wait?' · '+tr('por el camino'):e?' · '+esc(e.name):'')+'</small></span></button>';};
    const h=[];let puesto=false;for(const q of [...l].reverse()){if(q.relleno){if(!puesto){puesto=true;h.push('<button type="button" class="chip" data-e="ver:gente" style="--c:#8b8378"><span><b>'+tr('Multitud de fondo')+'</b><small>'+tr('{n} en {m} bloques',{n:miles(fondo.reduce((n,w)=>n+w.n,0)),m:fondo.length})+'</small></span></button>');}}else h.push(chip(q));}
    return '<button type="button" class="chip mas" data-e="ver:gente"><b>+</b><span><b>'+tr('Añadir gente')+'</b></span></button>'+h.join('');
  }
  function armar(){
    el.innerHTML='<header></header><div class="mesa"><section class="escenario"><div class="zona-mapa"><div id="ed-mapa"></div><div class="herramientas" role="toolbar" aria-label="'+tr('Herramientas del mapa')+'"></div><div class="mandos"></div></div><div class="pista" role="status"></div><div class="zona-calle"><div id="ed-calle"></div><div class="rotulo"></div><div class="saltos">'+b('salta:cola',tr('Cola'))+b('salta:cabeza',tr('Cabeza'))+b('salta:final',tr('Llegada'))+'</div></div><div class="cambio">'+b('mostrar:mapa',tr('Mapa'))+b('mostrar:calle',tr('Calle'))+'</div><div class="fila-mani" aria-label="'+tr('La mani, de la cola a la cabeza')+'"></div></section><main></main></div><div class="capa-alta"></div>';
    tablero=crearTablero($('#ed-mapa'),{avisar,alTocar(t,x){
      if(t==='poner')return ponerCosa(x);if(t==='puntos')return pintar();if(t==='fila')return irA('gente');if(!t)return irA('inicio');if(x!==null)previa.mirar(x);irA(t,false);
    },alMapa(m){if(!m)return pintar();cambiar(()=>{if(!trazar(doc,m))avisar(tr('Con esos puntos no sale una ruta.'));});},alMover(q,x,fin){
      const [k,i]=q.split(':'),l=k==='bloque'?doc.nivel.blocks:k==='muro'?doc.nivel.walls:doc.nivel.objects,m=doc.ruta.at(-1).x;foto();gesto=true;if(k==='bloque')l[i].wait=Math.max(doc.nivel.start+4,Math.min(m-6,x));else l[i].x=Math.max(4,Math.min(m-4,x));previa.mirar(x);
      if(fin){gesto=false;irA(k==='bloque'?'bloque:'+l[i].id:q,false);guardar();refrescar();}else refrescar();
    }});
    previa=crearPrevia($('#ed-calle'),{escena,lienzo,alMirar(x){tablero.mirar(x);rotular();},alTocar(t){irA(t==='mani'||bloqueDe(doc,t.slice(7))?t:'gente',false);}});espera=performance.now()+9000;
    armada=true;previa.mirar(doc.nivel.start-8);
  }
  function desarmar(){tablero?.quitar();previa?.quitar();tablero=previa=null;armada=false;}
  const rotular=()=>{const t=$('.rotulo');if(t)t.innerHTML='<small>'+tr('Así se ve')+'</small> '+esc(enCalle());};
  function refrescar(){
    if(vista==='biblioteca')return;const c=$('header');if(vista==='campana'){c.querySelector('h1').textContent=camp.name;c.querySelector('p').innerHTML=estado();$('[data-e=deshacer]').disabled=!pasado.length;return;}
    const f=document.activeElement?.closest?.('#editor header,.fila-mani,.herramientas,.mandos')?document.activeElement.dataset.e:'';
    c.outerHTML=cab(doc.nivel.name,estado(),b('deshacer',tr('Deshacer'),'',!pasado.length)+b('probar',tr('Probar'),'rojo'));
    const [k,id]=partes();if(k==='grupo')equipoVisto=id;const mesa=$('.mesa');mesa.dataset.ver=ver;for(const q of ['mapa','calle'])$('[data-e="mostrar:'+q+'"]').classList.toggle('on',ver===q);
    tablero.poner(doc,{sel:sitio,tool,mira:previa.mira,caras:(p,t)=>imagen('cara|'+p+'|'+t)});previa.poner(doc,equipoVisto);rotular();
    $('.herramientas').innerHTML=HERRAMIENTAS.map(boton).join('');$('.mandos').innerHTML='<select data-c="@ciudad" aria-label="'+tr('Ciudad')+'">'+listaCiudades().map(q=>'<option value="'+q.id+'"'+(q.id===tablero.ciudad?' selected':'')+'>'+esc(q.nombre)+'</option>').join('')+'</select>'+b('mapa:mas','+','ic')+b('mapa:menos','−','ic')+b('mapa:encuadrar','⤢','ic');
    $('.mandos [data-e="mapa:mas"]').ariaLabel=tr('Acercar');$('.mandos [data-e="mapa:menos"]').ariaLabel=tr('Alejar');$('.mandos [data-e="mapa:encuadrar"]').ariaLabel=tr('Ver toda la ruta');const p=$('.pista');p.innerHTML=pista();p.hidden=tool==='mirar';
    const z=$('.fila-mani'),x=z.scrollLeft,primera=!z.children.length;z.innerHTML=fila();z.scrollLeft=primera?1e6:x;rellenar();if(f)$('[data-e="'+f+'"]')?.focus({preventScroll:true});
  }
  function encima(){return (modal?'<div class="velo"><div class="hoja" role="dialog" aria-modal="true">'+modal+'</div></div>':'')+(nota?'<div class="nota" role="status">'+esc(nota)+'</div>':'');}
  function pintar(){
    el.className=vista;
    if(vista!=='mani'){const m=$('main'),y=m?m.scrollTop:0,igual=el.dataset.vista===vista+lugar;el.innerHTML=(vista==='biblioteca'?biblioteca():campana())+encima();el.dataset.vista=vista+lugar;if(igual)$('main').scrollTop=y;return;}
    el.dataset.vista='mani';if(!armada)armar();$('.nota')?.remove();const [k,id]=partes(),m=$('main'),y=m.scrollTop,igual=m.dataset.sitio===sitio,foco=m.contains(document.activeElement)&&(document.activeElement.dataset.e||document.activeElement.dataset.c);refrescar();
    m.innerHTML=PANEL[k](id);m.dataset.sitio=sitio;m.scrollTop=igual?y:0;if(igual&&foco)m.querySelector('[data-e="'+foco+'"],[data-c="'+foco+'"]')?.focus({preventScroll:true});rellenar();$('.capa-alta').innerHTML=encima();
  }
  function irA(s,mueve=true){
    if(s!==sitio)callar();
    if(['objeto','muro'].includes(s.split(':')[0])||!/^(ruta|calle)/.test(s))tool='mirar';sitio=s;const [k,id]=partes();
    if(mueve&&previa){if(k==='bloque')previa.bloque(doc,id);else if(k==='tramo'&&doc.ruta[+id])previa.mirar(doc.ruta[+id].x+8);else if(k==='objeto'||k==='muro'){const o=doc.nivel[k==='muro'?'walls':'objects'][+id];if(o)previa.mirar(o.x);}else if(k==='grupo'){const e=doc.equipos.find(q=>q.id===id),q=e&&doc.nivel.blocks.find(w=>e.foco.includes(w.id)&&w.named?.includes(e.lead));if(q)previa.bloque(doc,q.id);}else if(k==='mani')previa.mirar(doc.nivel.start-3);}
    pintar();const c=$('.fila-mani .on');if(c){const z=$('.fila-mani');z.scrollLeft=c.offsetLeft-z.clientWidth/2+c.offsetWidth/2;}
  }
  function ponerCosa(x){
    x=Math.round(x);const m=tool==='muro',l=m?doc.nivel.walls:doc.nivel.objects;if(x<4||x>doc.ruta.at(-1).x-4)return avisar(tr('Ahí no cabe. Tiene que quedar entre la salida y la plaza.'));if(l.length>=(m?LIMITES.muros:LIMITES.objetos))return avisar(tr('No caben más.'));previa.mirar(x);cambiar(()=>{l.push(m?{x,w:6}:{k:tool,x,y:.6});});
  }
  const abrir=(v,d)=>{callar();if(v==='biblioteca'){tomas.clear();podar(vocesVivas());}desarmar();vista=v;pasado=[];sitio='inicio';tool='mirar';modal='';ver='mapa';equipoVisto='';if(v==='mani'){doc=d;if(!d.mapa){sitio='ruta';}}else if(v==='campana')camp=d;pintar();$('main').scrollTop=0;};
  function irse(){callar();cerrado=true;podar(vocesVivas());clearTimeout(trabajo);desarmar();document.removeEventListener('keydown',tecla,true);el.remove();}
  const mover=(l,i,d)=>{[l[i],l[i+d]]=[l[i+d],l[i]];};
  const caja=()=>lugar==='campanas'?campanas:manis,nombre=d=>d.nivel?d.nivel.name:d.name;
  const HACE={
    atras(){if(modal){modal='';pintar();}else if(vista==='biblioteca'){irse();cerrar?.();}else if(vista==='mani'&&tool!=='mirar'){tool='mirar';pintar();}else if(vista==='mani'&&sitio!=='inicio')irA('inicio');else HACE.salir();},
    salir(){if(modal||vista==='biblioteca')return HACE.atras();doc=null;camp=null;abrir('biblioteca');},
    lugar(k){lugar=k;pintar();},nueva(k,c){const d=nuevaMani(k,c);manis.guardar(d);abrir('mani',d);},nuevaCampana(){const c=nuevaCampana();campanas.guardar(c);abrir('campana',c);},
    editar(id){lugar==='campanas'?abrir('campana',campanas.abrir(id)):abrir('mani',manis.abrir(id));},
    jugar(id){if(lugar==='campanas')return lanzarCampana(campanas.abrir(id));elegir(manis.abrir(id));},
    copiar(id){const d=caja().abrir(id);if(d.nivel){d.id=d.nivel.id=nuevoId('c');d.nivel.name=tr('{name} (copia)',{name:d.nivel.name}).slice(0,40);}else{d.id=nuevoId('k');d.name=tr('{name} (copia)',{name:d.name}).slice(0,40);}caja().guardar(d);pintar();},
    borrar(id){const d=caja().abrir(id);modal='<h2>'+tr('¿Borrar «{name}»?',{name:esc(nombre(d))})+'</h2><p>'+tr('Se borra de este dispositivo y no se puede recuperar.')+'</p><div class="fila">'+b('borrarSi:'+id,tr('Borrar'),'peligro')+b('cierra',tr('Conservarla'),'oro')+'</div>';pintar();},
    borrarSi(id){caja().borrar(id);podar(vocesVivas());modal='';pintar();},cierra(){modal='';pintar();},mostrar(q){ver=q;refrescar();},mapa(q){tablero[q]();},salta(q){const c=columna(doc.nivel);previa.mirar(q==='final'?doc.nivel.plaza.x:q==='cola'?c.at(-1).x0+4:doc.nivel.start-4);tablero.mirar(previa.mira);rotular();},
    async compartir(id){const d=caja().abrir(id);modal='<h2>'+tr('Compartir «{name}»',{name:esc(nombre(d))})+'</h2><p>'+tr('Quien reciba el archivo o el código lo abre con «Importar».')+((d.pasos?.map(p=>p.mani)||[d]).some(q=>q.nivel.canticos?.some(w=>w.voz))?' '+tr('Tus grabaciones no se comparten: allí los cánticos suenan con voces sintetizadas.'):'')+'</p><textarea readonly rows="4" id="ed-codigo">'+tr('Preparando el código…')+'</textarea><div class="fila">'+b('copiaCodigo',tr('Copiar'),'oro')+b('archivo:'+id,tr('Guardar archivo'))+(publicar?b('publicar:'+id,tr('Publicar')):'')+b('cierra',tr('Cerrar'))+'</div>';pintar();const t=await aCodigo(d);if($('#ed-codigo'))$('#ed-codigo').value=t;},
    async copiaCodigo(){const t=$('#ed-codigo');try{await navigator.clipboard.writeText(t.value);avisar(tr('Copiado.'));}catch{t.focus();t.select();avisar(tr('Selecciona el texto y cópialo.'));}},
    archivo(id){const d=caja().abrir(id),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download=nombre(d).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.mani.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);},
    async publicar(id){try{const r=await publicar(caja().abrir(id)),t=$('#ed-codigo');if(t)t.value=r.enlace||r.codigo;avisar(tr('Publicada. Ya puedes copiar y enviar el enlace.'));}catch(e){avisar(e.texto||tr('No se ha podido publicar.'));}},
    importar(){modal='<h2>'+tr('Importar')+'</h2><p>'+tr('Pega el código o elige el archivo.')+'</p><textarea rows="4" id="ed-codigo" placeholder="'+tr('MANI1…')+'"></textarea><div class="fila">'+b('importa',tr('Importar el código'),'oro')+'<label class="boton">'+tr('Elegir archivo')+'<input type="file" accept=".json,application/json,text/plain" hidden></label>'+b('cierra',tr('Cancelar'))+'</div>';pintar();$('#ed-codigo').focus();},
    importa(){traer($('#ed-codigo').value);},
    ver(...l){irA(l.join(':'));},
    ir(k,id){irA(k==='grupos'&&id?'grupo:'+id:k==='bloques'?'gente':k==='ruta'&&id?'tramo:'+id:k);},
    deshacer(){const t=pasado.pop();if(!t)return;callar();if(vista==='campana')camp=JSON.parse(t);else{doc=JSON.parse(t);tablero.soltar();}guardar();pintar();},
    probar(id){const e=doc.equipos.find(q=>q.id===id);if(e)return lanzar(doc,e.id);if(!puedeJugar()){irA('inicio');avisar(tr('Quedan cosas por arreglar.'));return;}elegir(doc);},
    probarSi(id,e){lanzar(manis.abrir(id),e);},jugarCampana(){lanzarCampana(camp);},
    cantico(){const usa=new Set(canticos().map(q=>q.text));let t=tr('AQUÍ ESTAMOS'),n=2;while(usa.has(t))t=tr('AQUÍ ESTAMOS')+' '+n++;const i=canticos().length;cambiar(()=>{(doc.nivel.canticos??=[]).push({text:t});},false);irA('cantico:'+i);},
    quitaCantico(i){callar();cambiar(()=>{doc.nivel.canticos.splice(i,1);if(!doc.nivel.canticos.length)delete doc.nivel.canticos;},false);irA('canticos');},
    async grabaVoz(i){
      if(toma)return;callar();const t=toma={i:+i,fase:'pide',micro:null};pintar();
      try{const m=await sonido.graba();if(toma!==t){m.cancela();return;}t.micro=m;t.fase='graba';t.desde=performance.now();t.reloj=setInterval(medidor,60);pintar();}
      catch(e){if(toma!==t)return;toma=null;pintar();avisar(FALLA_MICRO[e.name]||tr('No se ha podido empezar a grabar.'));}
    },
    dejaVoz(){callar();pintar();},
    async paraVoz(){
      const t=toma;if(t?.fase!=='graba')return;t.fase='hace';clearInterval(t.reloj);pintar();let g=null;try{g=await t.micro.acaba();}catch{}
      if(toma!==t)return;toma=null;if(!g){pintar();return avisar(tr('No se te ha oído bien. Acércate al micrófono y prueba otra vez.'));}
      const id=nuevoId('v'),cabe=await guardarVoz(id,g);tomas.set(id,g);if(cerrado||vista!=='mani'||!canticos()[t.i])return;cambiar(()=>{doc.nivel.canticos[t.i].voz=id;});if(!cabe)avisar(tr('El navegador no deja guardar la grabación. Durará hasta que cierres el juego.'));
    },
    async ensaya(i,k){
      if(suenan===k){callar();pintar();return;}const q=canticos()[i],g=q&&tomas.get(q.voz);if(!g)return;suenan=k;pintar();if(!await sonido.ensaya({...g,voz:q.voz},k)&&suenan===k){suenan='';pintar();}
    },
    lema(k){cambiar(()=>{doc.nivel.lema=k;});},
    async describir(){if(pidiendo||!doc.mapa)return;const id=doc.id,m=JSON.stringify(doc.mapa);pidiendo=true;pintar();try{const t=await describir(structuredClone(doc.mapa));pidiendo=false;if(cerrado||doc?.id!==id)return;if(JSON.stringify(doc.mapa)!==m){pintar();return avisar(tr('La ruta ha cambiado. Pide otra vez la descripción.'));}cambiar(()=>trazar(doc,{...doc.mapa,sitio:t}));}catch(e){pidiendo=false;if(!cerrado&&doc?.id===id){pintar();avisar(e.message||tr('No se ha podido describir el sitio.'));}}},
    empieza(i,id){cambiar(()=>{doc.equipos[i].lead=id;});},proponer(){tool='mirar';if(tablero.proponer())pintar();},sinDesvios(){tablero.sinDesvios();},vaciar(){tool='ruta';tablero.vaciar();pintar();},quitaPunto(){tablero.quitarPunto();},guardaDesvio(){tool='mirar';tablero.guardarDesvio();pintar();},
    sube(i){cambiar(()=>mover(doc.nivel.blocks,+i,-1));},baja(i){cambiar(()=>mover(doc.nivel.blocks,+i,1));},
    persona(i,id){cambiar(()=>{const q=doc.nivel.blocks[i],l=q.named||[];q.named=l.includes(id)?l.filter(n=>n!==id):[...l,id];if(!q.named.length)delete q.named;for(const e of doc.equipos)if(e.lead===id&&!q.named?.includes(id))e.lead='';else if(!e.lead&&e.foco.includes(q.id)&&q.named)e.lead=q.named[0];});},
    kit(i,k){cambiar(()=>{const q=doc.nivel.blocks[i],l=q.kit||[];if(l.includes(k))q.kit=l.filter(n=>n!==k);else if(l.length<6)q.kit=[...l,k];else avisar(tr('Como mucho, seis objetos distintos.'));});},kitNo(i){cambiar(()=>{delete doc.nivel.blocks[i].kit;});},
    quitaBloque(i){cambiar(()=>{doc.nivel.blocks.splice(i,1);},false);irA('gente');},
    bloque(k){if(doc.nivel.blocks.length>=LIMITES.bloques)return avisar(tr('No caben más bloques.'));cambiar(()=>{const id=idBloque(doc,k),l=doc.nivel.blocks,q={id,kind:k,n:k==='batucada'?46:k==='cola'?40:70,...(k==='seguidores'?{off:true}:{})},j=l.findIndex(w=>w.relleno||w.kind==='cola');k==='cola'?l.push(q):l.splice(j<0?l.length:j,0,q);sitio='bloque:'+id;},false);irA(sitio);},
    tema(i,k,t){cambiar(()=>{const o=doc.ruta[i].opts[k];if(Object.values(LUGARES).includes(o.name))o.name=LUGARES[t];o.theme=t;});},

    tramo(){cambiar(()=>{doc.ruta.splice(-1,0,{x:0,to:70,opts:[{id:otroLugar('lugar'),name:LUGARES.escuelas,theme:'escuelas',ok:true,text:'',goal:null}]});});},quitaTramo(i){cambiar(()=>{doc.ruta.splice(i,1);});},
    opcion(i){cambiar(()=>{doc.ruta[i].opts.push({id:otroLugar('lugar'),name:LUGARES.callejon,theme:'callejon',ok:false,text:'',goal:null});});},quitaOpcion(i,k){cambiar(()=>{doc.ruta[i].opts.splice(k,1);});},
    tool(k){tool=tool===k?'mirar':k;if(TIPOS_OBJETO[k]||k==='muro'){if(!doc.mapa){tool=k;ponerCosa(Math.round(doc.ruta.at(-1).x*.6));tool='mirar';}if(!/^calle|^objeto|^muro/.test(sitio))sitio='calle';}else if((k==='ruta'||k==='desvio')&&tool===k){sitio='ruta';ver='mapa';}pintar();},quitaObjeto(i){cambiar(()=>{doc.nivel.objects.splice(i,1);},false);irA('calle');},quitaMuro(i){cambiar(()=>{doc.nivel.walls.splice(i,1);},false);irA('calle');},
    foco(i,id){cambiar(()=>{const e=doc.equipos[i];e.foco=e.foco.includes(id)?e.foco.filter(n=>n!==id):[...e.foco,id];const l=e.foco.flatMap(f=>bloqueDe(doc,f).named||[]);if(!l.includes(e.lead))e.lead=l[0]||'';});},
    grupo(){let nuevo='';cambiar(()=>{let n=1;while(doc.equipos.some(e=>e.id==='grupo-'+n))n++;const q=doc.nivel.blocks.find(w=>!w.relleno&&!w.off&&w.kind!=='cabeza'&&!dueno(w.id));nuevo='grupo:grupo-'+n;doc.equipos.push({id:'grupo-'+n,name:q?nombreBloque(q):tr('Grupo {n}',{n}),foco:q?[q.id]:[],lead:q?.named?.[0]||'',objetivos:[{t:'llegar'}]});},false);irA(nuevo);},quitaGrupo(i){cambiar(()=>{doc.equipos.splice(i,1);},false);irA('grupos');},
    objetivo(i){cambiar(()=>{doc.equipos[i].objetivos.push(nuevoObjetivo('hacer'));});},quitaObj(i,k){cambiar(()=>{doc.equipos[i].objetivos.splice(k,1);});},subeObj(i,k){cambiar(()=>mover(doc.equipos[i].objetivos,+k,-1));},bajaObj(i,k){cambiar(()=>mover(doc.equipos[i].objetivos,+k,1));},
    paso(id){cambiar(()=>{const d=manis.abrir(id);camp.pasos.push({mani:d,equipo:d.equipos[0]?.id||'',antes:''});});},quitaPaso(i){cambiar(()=>{camp.pasos.splice(i,1);});},subePaso(i){cambiar(()=>mover(camp.pasos,+i,-1));},bajaPaso(i){cambiar(()=>mover(camp.pasos,+i,1));},
    renueva(i){cambiar(()=>{const p=camp.pasos[i],d=manis.abrir(p.mani.id);p.mani=d;if(!d.equipos.some(e=>e.id===p.equipo))p.equipo=d.equipos[0]?.id||'';});}
  };
  const otroLugar=t=>{const l=new Set(doc.ruta.flatMap(g=>g.opts.map(o=>o.id)));let i=1;while(l.has(t+i))i++;return t+i;};
  function elegir(d){const l=revisar(d);if(d.equipos.length===1)return lanzar(d,d.equipos[0].id);modal='<h2>'+tr('¿Qué grupo llevas?')+'</h2><div class="fila">'+d.equipos.map(e=>b('probarSi:'+d.id+':'+e.id,esc(e.name),'oro',l.some(a=>a.grave&&(!a.equipo||a.equipo===e.id)))).join('')+b('cierra',tr('Cancelar'))+'</div>';pintar();}
  async function traer(t){try{const {tipo,doc:d}=await deTexto(t),c=tipo==='campana'?campanas:manis;if(c.abrir(d.id)){d.id=nuevoId(tipo==='campana'?'k':'c');if(d.nivel)d.nivel.id=d.id;}c.guardar(d);lugar=tipo==='campana'?'campanas':'manis';modal='';pintar();avisar(tr('Importada: {name}.',{name:nombre(d)}));}catch{avisar(tr('Ese código o archivo no es de una mani de Manifiest.'));}}
  const ESPECIAL={
    cantico([i],v){const t=textoCantico(v),l=doc.nivel.canticos;if(!t)avisar(tr('Escribe qué se canta.'));else if(l.some((q,k)=>k!==+i&&q.text===t))avisar(tr('Ya hay un cántico con esa letra.'));else l[i].text=t;},
    fondo(l,v){multitud(doc,personas(doc)-doc.nivel.blocks.filter(q=>q.relleno).reduce((n,q)=>n+q.n,0)+v);},espera([i],v){const q=doc.nivel.blocks[i];if(v)q.wait=doc.nivel.start+20;else delete q.wait;},
    largo([i],v){const g=doc.ruta[i];g.to=g.x+v;},trafico([i,k],v){const o=doc.ruta[i].opts[k];o.id=v?'avenida':otroLugar('lugar');},
    meta([i,k],v){const o=doc.ruta[i].opts[k];o.goal=v?{text:HACER[v].text,deeds:[v],n:o.goal?.n||1}:null;if(!v)delete o.prize;},premio([i,k],v){const o=doc.ruta[i].opts[k];if(v)o.prize=v;else delete o.prize;},
    furgones(l,v){doc.nivel.police.vans=Array(v).fill(0);},cordon(l,v){doc.nivel.cordon=v?1:0;},infiltrado(l,v){if(v)doc.nivel.infiltrado=true;else delete doc.nivel.infiltrado;},
    dueno([i],v){const q=doc.nivel.blocks[i];for(const e of doc.equipos){const l=e.foco.includes(q.id);if(l&&e.id!==v)e.foco=e.foco.filter(n=>n!==q.id);if(!l&&e.id===v)e.foco.push(q.id);const g=e.foco.flatMap(f=>bloqueDe(doc,f).named||[]);if(!g.includes(e.lead))e.lead=g[0]||'';}},
    tipo([i,k],v){doc.equipos[i].objetivos[k]=nuevoObjetivo(v);}
  };
  const mirarPara=(k,v)=>{if(vista!=='mani')return;const c=columna(doc.nivel),x=/police\.(tail)|furgones/.test(k)?c.at(-1).x0-2:/front/.test(k)?doc.nivel.start+10:/reserve/.test(k)?doc.nivel.length-6:/cordon/.test(k)&&v?doc.ruta.at(-1).x-3:/(objects|walls)\.\d+\.x$|\.wait$/.test(k)?v:null;if(x!==null)previa.mirar(x);};
  function escribir(q,vivo=false){
    const k=q.dataset.c,t=q.type,v=t==='checkbox'?q.checked:t==='range'?+q.value:q.value.trim();
    const f=()=>{if(k[0]==='@'){const [n,...l]=k.slice(1).split('.');ESPECIAL[n](l,v);}else{const vacio=/\.(guide|text|name)$/.test(k)&&!v&&/objetivos|blocks/.test(k);poner(vista==='campana'?camp:doc,k,vacio?undefined:v);}};
    if(/(^|\.)name$/.test(k)&&!v&&!/blocks/.test(k)){avisar(tr('Necesita un nombre.'));pintar();return;}
    if(k==='@largoReal'){tablero.largo(v);return;}if(k==='@ciudad'){const m=rutaDe(v);tool='mirar';if(m)cambiar(()=>trazar(doc,m));return;}
    mirarPara(k,v);
if(vivo)foto();gesto=vivo;cambiar(f,!vivo&&(t==='checkbox'||t==='range'||q.tagName==='SELECT'));gesto=vivo;
  }
  const poner2=q=>{const k=pasado.length;escribir(q);if(pasado.length>k)pasado.pop();refrescar();};
  const medir=q=>{q.parentNode.querySelector('output').textContent=miles(q.value)+q.dataset.un;};
  el.addEventListener('click',e=>{
    e.stopPropagation();const p=e.target.closest('[data-p]');
    if(p){const q=p.parentNode.querySelector('input'),v=q.value;p.dataset.p==='1'?q.stepUp():q.stepDown();if(q.value!==v){medir(q);escribir(q);}return;}
    const a=e.target.closest('[data-e]');if(!a||a.disabled)return;const [k,...l]=a.dataset.e.split(':');HACE[k](...l);
  });
  el.addEventListener('input',e=>{const q=e.target;if(q.type!=='range')return;medir(q);if(vista==='mani'&&!/largo|^campana/.test(q.dataset.c))escribir(q,true);});
  el.addEventListener('change',e=>{if(e.target.type==='file'){const f=e.target.files[0];if(f)f.text().then(traer);return;}if(e.target.dataset.c){if(gesto){gesto=false;const q=e.target;poner2(q);return;}escribir(e.target);}});
  for(const k of ['pointerdown','pointerup','pointermove','touchstart','touchmove','touchend','wheel','contextmenu'])el.addEventListener(k,e=>e.stopPropagation(),{passive:true});
  function tecla(e){if(!el.isConnected)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();HACE.atras();}else if((e.ctrlKey||e.metaKey)&&e.key==='z'&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName)){e.preventDefault();e.stopPropagation();HACE.deshacer();}else if(el.contains(e.target))e.stopImmediatePropagation();}
  document.addEventListener('keydown',tecla,true);
  if(describir)Promise.resolve(puedeDescribir?puedeDescribir():true).then(q=>{describe=!!q;if(describe&&!cerrado&&vista==='mani'&&sitio==='ruta')pintar();},()=>{});
  if(inicio?.campana&&campanas.abrir(inicio.campana)){lugar='campanas';abrir('campana',campanas.abrir(inicio.campana));}else if(inicio?.mani&&manis.abrir(inicio.mani))abrir('mani',manis.abrir(inicio.mani));else pintar();
  return {cerrar:irse};
}
export function pasoTerminado(ctx,kind,carry){
  const c=ctx?.campana&&campanas.abrir(ctx.campana);if(!c||kind==='disuelta')return null;const i=ctx.paso+1,p=c.pasos[i];avance.poner(c.id,{paso:p?i:0,carry:p?carry:null});
  return p?{doc:p.mani,equipo:p.equipo,ctx:{campana:c.id,paso:i,antes:p.antes,carry:c.arrastra?carry:null}}:null;
}
