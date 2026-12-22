import {byId} from './cast.js';
import {KINDS,LEMAS} from './gente.js';
import {THEMES} from './levels.js';
import {PRIZES} from './rutas.js';
import {OBJETOS,compartible} from './objetos.js';
import {TIPOS,HACER,nuevoObjetivo,textoDe} from './objetivos.js';
import {LIMITES,LUGARES,TIPOS_OBJETO,REPARTO,nuevoId,personas,bloqueDe,nombreBloque,idBloque,sanear,ajustar,revisar,nuevaMani,multitud,nuevaCampana,revisarCampana,trazar} from './formato.js';
import {crearPlano} from './plano.js';
import {TOPES} from './trazado.js';
import {manis,campanas,avance,aCodigo,deTexto} from './biblioteca.js';
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const COLOR={cabeza:'#b7392f',batucada:'#e3b75c',familias:'#7d8b4d',vecindario:'#c07a4a',artistas:'#8a5f86',sindicato:'#a3402f',instituto:'#4f7f8a',tapados:'#3a3536',seguidores:'#5f86a8',cola:'#8c7a55'};
const PESTANAS=[['mani','La mani'],['bloques','Bloques'],['ruta','Ruta'],['calle','Calle'],['policia','Policía'],['grupos','Grupos'],['revisar','Revisar']];
const miles=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const largo=b=>Math.ceil(b.n/9)*.86+1;
const b=(a,t,css='',dis=false)=>'<button type="button" data-e="'+a+'" class="'+css+'"'+(dis?' disabled':'')+'>'+t+'</button>';
const campo=(n,h,ayuda='')=>'<div class="campo"><span class="n">'+n+'</span>'+h+(ayuda?'<small>'+ayuda+'</small>':'')+'</div>';
const texto=(k,v,max,sitio='',filas=0)=>filas?'<textarea data-c="'+k+'" maxlength="'+max+'" rows="'+filas+'" placeholder="'+esc(sitio)+'">'+esc(v)+'</textarea>':'<input type="text" data-c="'+k+'" maxlength="'+max+'" value="'+esc(v)+'" placeholder="'+esc(sitio)+'" autocomplete="off">';
const rango=(k,v,min,max,paso=1,un='',nombre='')=>'<div class="rango"><button type="button" data-p="-1" aria-label="Menos">−</button><input type="range" data-c="'+k+'" min="'+min+'" max="'+max+'" step="'+paso+'" value="'+v+'" aria-label="'+esc(nombre||k)+'" data-un="'+un+'"><button type="button" data-p="1" aria-label="Más">+</button><output>'+miles(v)+un+'</output></div>';
const elige=(k,v,l)=>'<select data-c="'+k+'">'+l.map(([i,n])=>'<option value="'+esc(i)+'"'+(String(i)===String(v)?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select>';
const si=(k,v,t,ayuda='')=>'<label class="si"><input type="checkbox" data-c="'+k+'"'+(v?' checked':'')+'><span><b>'+t+'</b>'+(ayuda?'<small>'+ayuda+'</small>':'')+'</span></label>';
const ficha=(a,t,on)=>b(a,esc(t),'ficha'+(on?' on':''));
export function plano(doc,sel='',ancho=0){
  const v=doc.nivel,R=doc.ruta,fin=v.length,l=[],P=(x,y,w,h,f,o='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+o+'/>';let x=v.start,min=0;
  const caja=[];for(const q of v.blocks){if(q.off||q.wait)continue;const w=largo(q);caja.push([q,x-w,w]);x-=w+.8;}min=Math.min(0,x-8,fin-ancho);
  const Y=26;l.push(P(min,Y-9,fin-min,40,'#6f6a62'),P(min,Y-9,fin-min,5,'#b8a98a'));
  R.forEach((g,i)=>{const n=g.opts.length;g.opts.forEach((o,k)=>{const h=16/n;l.push(P(g.x,k*h,g.to-g.x,h,THEMES[o.theme].walls[0],'stroke="#25201f" stroke-width=".4" data-e="ir:ruta:'+i+'"'),'<text x="'+(g.x+2)+'" y="'+(k*h+h/2+1.6)+'" font-size="'+Math.min(5,h*.72,(g.to-g.x-3)*1.9/o.name.length).toFixed(1)+'" fill="#fff" pointer-events="none">'+esc(o.name)+'</text>');});l.push('<path d="M'+g.x+' 0V57" stroke="#25201f" stroke-width=".5" stroke-dasharray="2 1.5"/>');});
  l.push(P(v.plaza.x,Y-4,v.plaza.to-v.plaza.x,35,'#c59a72'));
  for(const w of v.walls)l.push(P(w.x-3,Y-9,6,5,'#efe2bd','stroke="#25201f" stroke-width=".4" data-e="ir:calle"'));
  for(const [q,a,w] of caja)l.push('<g data-e="ir:bloques:'+q.id+'">'+P(a,Y,w,26,COLOR[q.kind],'rx="1"'+(sel===q.id?' stroke="#fff" stroke-width="1.2"':''))+P(a,Y,w,26,'url(#ed-gente)','rx="1"')+'</g>');
  for(const q of v.blocks)if(q.wait)l.push('<g data-e="ir:bloques:'+q.id+'"><path d="M'+(q.wait-3)+' '+(Y-3)+'h6l-3 5z" fill="'+COLOR[q.kind]+'" stroke="#fff" stroke-width=".6"/></g>');
  for(const o of v.objects)l.push(P(o.x-1.3,Y-3,2.6,3.4,o.k==='contenedor'?'#4f6a4a':o.k==='puesto'?'#e3b75c':'#8b8378','stroke="#25201f" stroke-width=".3" data-e="ir:calle"'));
  const p=v.police,cop=(cx,cy)=>'<circle cx="'+cx+'" cy="'+cy+'" r=".9" fill="#2d5b80" stroke="#dfe7ea" stroke-width=".25"/>';
  for(let i=0;i<p.flank;i++)l.push(cop(v.start+4-i*2.3,i%2?Y+29:Y-2));for(let i=0;i<p.tail;i++)l.push(cop(x-1-Math.floor(i/7)*2,Y+2+(i%7)*3.6));
  for(let i=0;i<p.vans.length;i++)l.push(P(x-9-i*7,Y+6+(i%2)*9,5.5,5,'#2d5b80','rx=".8"'));if(v.cordon)for(let i=0;i<20;i++)l.push(cop(v.cordon+Math.floor(i/10)*2.2,Y+1+(i%10)*2.8));
  return {min,fin,svg:'<svg viewBox="'+min+' 0 '+(fin-min)+' 57" role="img" aria-label="Plano de la mani"><defs><pattern id="ed-gente" width="2.4" height="2.9" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.4" r=".75" fill="#fff" opacity=".55"/></pattern></defs>'+l.join('')+'</svg>'};
}
const poner=(o,ruta,v)=>{const l=ruta.split('.'),k=l.pop();const t=l.reduce((q,i)=>q[i],o);if(v===undefined)delete t[k];else t[k]=v;};
export function abrirEditor({jugar,cerrar,publicar=null,raiz=document.body,inicio=null}={}){
  const el=document.createElement('div');el.id='editor';raiz.append(el);
  let vista='biblioteca',lugar='manis',doc=null,camp=null,tab='mani',sel='',tool='',nota='',modal='',pasado=[],guardado=true,t0=0,conMapa=false,mapaReal=null;
  const $=q=>el.querySelector(q);
  const guardar=()=>{guardado=camp&&vista==='campana'?campanas.guardar(camp):doc?manis.guardar(doc):true;};
  const foto=()=>{pasado.push(JSON.stringify(vista==='campana'?camp:doc));if(pasado.length>40)pasado.shift();};
  const cambiar=(f,todo=true)=>{foto();f(vista==='campana'?camp:doc);if(vista==='mani')ajustar(doc);guardar();todo?pintar():cabecera();};
  const avisar=t=>{nota=t;clearTimeout(t0);t0=setTimeout(()=>{nota='';$('.nota')?.remove();},4200);$('.nota')?.remove();el.insertAdjacentHTML('beforeend','<div class="nota" role="status">'+esc(t)+'</div>');};
  const avisos=()=>vista==='campana'?revisarCampana(camp):revisar(doc);
  const dueno=id=>doc.equipos.find(e=>e.foco.includes(id));
  const puedeJugar=()=>!avisos().some(a=>a.grave);
  function lanzar(d,equipo,ctx=null){
    const l=revisar(d).filter(a=>a.grave&&(!a.equipo||a.equipo===equipo));if(l.length){avisar(l[0].text);return;}
    if(!jugar){avisar('El juego no está conectado en esta página.');return;}irse();jugar(d,equipo,ctx);
  }
  function lanzarCampana(c){const l=revisarCampana(c).filter(a=>a.grave);if(l.length){avisar(l[0].text);return;}const a=avance.ver(c.id),i=a.paso<c.pasos.length?a.paso:0,p=c.pasos[i];lanzar(p.mani,p.equipo,{campana:c.id,paso:i,antes:p.antes,carry:i&&c.arrastra?a.carry:null});}
  const cab=(t,sub,der)=>'<header><button type="button" data-e="atras" aria-label="Volver">‹</button><div><h1>'+esc(t)+'</h1><p>'+sub+'</p></div>'+der+'</header>';
  const estado=()=>{const l=avisos(),g=l.filter(a=>a.grave).length;return (vista==='mani'?miles(personas(doc))+' personas · ':'')+(g?'<span class="mal">'+g+(g>1?' cosas por arreglar':' cosa por arreglar')+'</span>':'Lista para jugar')+(guardado?'':' · <span class="mal">No se ha podido guardar</span>');};
  function cabecera(){
    if(vista==='biblioteca')return;const c=$('header');c.querySelector('h1').textContent=vista==='campana'?camp.name:doc.nivel.name;c.querySelector('p').innerHTML=estado();$('[data-e=deshacer]').disabled=!pasado.length;
    if(vista==='mani'){dibujar();const n=avisos().filter(a=>a.grave).length,r=$('[data-e="tab:revisar"]');r.classList.toggle('mal',n>0);}
  }
  function dibujar(){
    const z=$('.plano');if(!z)return;const k=(z.clientHeight||120)/57,p=plano(doc,sel,z.clientWidth/k),antes=z.dataset.min;const dx=antes===undefined?null:z.scrollLeft+(+antes)*(+z.dataset.k);
    z.innerHTML=p.svg;const s=z.firstChild;s.style.width=(p.fin-p.min)*k+'px';const real=k;z.dataset.min=p.min;z.dataset.k=k;z.scrollLeft=dx===null?(doc.nivel.start-p.min)*real-z.clientWidth*.55:dx-p.min*real;
  }
  const tarjeta=(d,esC)=>'<article><div><h3>'+esc(esC?d.name:d.nivel.name)+'</h3><p>'+(esC?d.pasos.length+(d.pasos.length===1?' mani':' manis'):miles(personas(d))+' personas · '+d.equipos.length+(d.equipos.length===1?' grupo':' grupos'))+'</p></div><div class="fila">'+b('editar:'+d.id,'Editar','oro')+b('jugar:'+d.id,'Jugar')+b('compartir:'+d.id,'Compartir')+b('copiar:'+d.id,'Duplicar')+b('borrar:'+d.id,'Borrar')+'</div></article>';
  function biblioteca(){
    const C=lugar==='campanas',l=(C?campanas:manis).lista();
    return cab('Crear','Manis y campañas a tu medida','')+'<nav class="dos">'+b('lugar:manis','Manis',C?'':'on')+b('lugar:campanas','Campañas',C?'on':'')+'</nav><main><div class="fila nuevo">'+(C?b('nuevaCampana','Nueva campaña','rojo'):b('nueva:barrio','Mani de barrio','rojo')+b('nueva:varios','Mani con tres grupos','rojo'))+b('importar','Importar')+'</div>'+
      (l.length?l.map(d=>tarjeta(d,C)).join(''):'<p class="vacio">'+(C?'Una campaña es una lista de manis que se juegan en orden, cada una con su grupo. Crea antes alguna mani.':'Empieza por una de barrio, pequeña, o por una con tres grupos, pensada para repartir entre varias personas. Todo se puede cambiar.')+'</p>')+'</main>';
  }
  const PANEL={
    mani(){
      const v=doc.nivel,fondo=v.blocks.filter(q=>q.relleno).reduce((n,q)=>n+q.n,0),base=personas(doc)-fondo;
      return campo('Nombre',texto('nivel.name',v.name,40))+campo('De qué va',texto('nivel.text',v.text,140,'Una frase que se lee antes de empezar',2))+
        campo('Lema de la pancarta','<div class="lemas">'+LEMAS.map(q=>'<button type="button" data-e="lema:'+q.id+'" class="lema'+(q.id===v.lema?' on':'')+'"><b>'+q.text+'</b><small>'+q.note+'</small></button>').join('')+'</div>')+
        campo('Multitud de fondo',rango('@fondo',fondo,0,Math.max(0,11000-base),100,' personas','Multitud de fondo'),'Bloques de otros barrios que llenan la mani hasta la cola. Van por su cuenta.')+
        campo('Tensión al empezar',rango('nivel.tension',v.tension,0,80,1,'','Tensión'));
    },
    bloques(){
      const v=doc.nivel,vis=v.blocks.filter(q=>!q.relleno&&q.id!=='portales'),fondo=v.blocks.filter(q=>q.relleno);
      const usados=new Set(v.blocks.flatMap(q=>q.named||[]));
      return '<p class="guia">De la cabeza a la cola, en el orden en que marchan.</p>'+vis.map(q=>{
        const i=v.blocks.indexOf(q),abierto=sel===q.id,movil=!['cabeza','cola'].includes(q.kind),e=dueno(q.id);
        return '<section class="caja'+(abierto?' abierta':'')+'" id="ed-'+q.id+'"><div class="tira" style="--c:'+COLOR[q.kind]+'"><button type="button" data-e="abre:'+q.id+'" aria-expanded="'+abierto+'"><b>'+esc(nombreBloque(q))+'</b><small>'+q.n+' personas'+(e?' · lo lleva '+esc(e.name):' · va por su cuenta')+(q.off?' · llega con el directo':q.wait?' · se suma por el camino':'')+'</small></button>'+(movil?b('sube:'+i,'↑','ic',v.blocks[i-1]?.kind==='cabeza')+b('baja:'+i,'↓','ic',i>=v.blocks.length-1||v.blocks[i+1].kind==='cola'):'')+'</div>'+(abierto?'<div class="dentro"><p class="guia">'+KINDS[q.kind].about+'</p>'+
          campo('Nombre',texto('nivel.blocks.'+i+'.name',q.name||'',40,KINDS[q.kind].name))+campo('Personas',rango('nivel.blocks.'+i+'.n',q.n,...LIMITES.bloque,1,'','Personas'))+
          (movil&&!q.off?campo('Cuándo llega',si('@espera.'+i,!!q.wait,'Se suma por el camino')+(q.wait?rango('nivel.blocks.'+i+'.wait',q.wait,v.start+4,doc.ruta.at(-1).x-6,1,' m','Dónde espera'):'')):'')+
          campo('Gente con nombre','<div class="fichas">'+REPARTO.filter(id=>q.named?.includes(id)||!usados.has(id)).map(id=>ficha('persona:'+i+':'+id,byId[id].name,q.named?.includes(id))).join('')+'</div>','Quien empiece llevando el grupo tiene que ser una de estas personas.')+
          campo('Qué llevan','<div class="fichas">'+Object.values(OBJETOS).filter(o=>compartible(o.id)).map(o=>ficha('kit:'+i+':'+o.id,o.name,q.kit?.includes(o.id))).join('')+'</div>',q.kit?'Se reparte entre el bloque. '+b('kitNo:'+i,'Volver a lo habitual','enlace'):'Sin elegir nada, llevan lo habitual de su tipo.')+
          (q.kind!=='cabeza'?b('quitaBloque:'+i,'Quitar bloque','peligro'):'')+'</div>':'')+'</section>';
      }).join('')+(fondo.length?'<p class="guia">Detrás van '+fondo.length+' bloques de fondo con '+miles(fondo.reduce((n,q)=>n+q.n,0))+' personas.</p>':'')+
        campo('Añadir un bloque','<div class="fichas">'+Object.keys(KINDS).filter(k=>k!=='cabeza'&&(!['cola','seguidores'].includes(k)||!bloqueDe(doc,k))).map(k=>b('bloque:'+k,KINDS[k].name,'ficha')).join('')+'</div>');
    },
    ruta(){
      const R=doc.ruta,M=doc.mapa,trafico=R.some(g=>g.opts.some(o=>o.id==='avenida'));
      const real=M||conMapa?'<section class="real"><div id="ed-mapa"></div>'+(M?campo('Largo de la mani',rango('@largoReal',M.largo,...TOPES.largo,10,' m','Largo de la ruta'),'Las calles se acortan para que la mani dure lo que quieras.'):'')+b('sinMapa',M?'Dejar de usar el mapa':'Cerrar el mapa','peligro')+'</section>':'<div class="fila nuevo">'+b('conMapa','Marcar la ruta en una ciudad real','rojo')+'</div>';
      return real+R.map((g,i)=>{const fin=i===R.length-1;return '<section class="caja abierta" id="ed-tramo'+i+'"><div class="tira" style="--c:'+THEMES[g.opts[0].theme].walls[0]+'"><b>'+(i===0?'Salida':fin?'Llegada':'Tramo '+(i+1))+'</b>'+(M||!i||fin||R.length<3?'':b('quitaTramo:'+i,'Quitar','ic'))+'</div><div class="dentro">'+(M?'':campo('Largo',rango('@largo.'+i,g.to-g.x,fin?46:LIMITES.largo[0],LIMITES.largo[1],2,' m','Largo')))+
        (g.opts.length>1?campo('Qué se pregunta en el cruce',texto('ruta.'+i+'.ask',g.ask,120)):'')+
        g.opts.map((o,k)=>'<fieldset><legend>'+(g.opts.length>1?k?'Alternativa '+k:'Ruta acordada':'Lugar')+'</legend>'+campo('Nombre',texto('ruta.'+i+'.opts.'+k+'.name',o.name,40))+
          (fin?'':campo('Ambiente','<div class="fichas">'+Object.entries(LUGARES).map(([t,n])=>'<button type="button" data-e="tema:'+i+':'+k+':'+t+'" class="ficha'+(o.theme===t?' on':'')+'"><i style="background:linear-gradient(90deg,'+THEMES[t].sky+' 50%,'+THEMES[t].walls[0]+' 50%)"></i>'+n+'</button>').join('')+'</div>')+
          (!M&&(o.id==='avenida'||!trafico)?si('@trafico.'+i+'.'+k,o.id==='avenida','Con tráfico','Coches parados que pueden pitar con la mani.'):''))+
          (g.opts.length>1?campo('Qué se cuenta al elegir',texto('ruta.'+i+'.opts.'+k+'.text',o.text,140,'',2))+(k?si('ruta.'+i+'.opts.'+k+'.ok',o.ok,'También está acordada','Si no lo está, la tensión sube poco a poco.'):''):'')+
          (fin?'':campo('Objetivo secundario',elige('@meta.'+i+'.'+k,o.goal?.deeds[0]||'',[['','Ninguno'],...Object.entries(HACER).map(([q,h])=>[q,h.text])])+(o.goal?rango('ruta.'+i+'.opts.'+k+'.goal.n',o.goal.n,1,20,1,o.goal.n===1?' vez':' veces','Veces')+elige('@premio.'+i+'.'+k,o.prize||'',[['','Sin premio'],...Object.entries(PRIZES)]):'')))+
          (k&&!M?b('quitaOpcion:'+i+':'+k,'Quitar alternativa','peligro'):'')+'</fieldset>').join('')+
        (!M&&i&&!fin&&g.opts.length<LIMITES.alternativas?b('opcion:'+i,'Añadir una alternativa','oro'):'')+'</div></section>'+(!M&&i===R.length-2&&R.length<LIMITES.tramos?'<div class="fila">'+b('tramo','Añadir un tramo antes de la llegada','oro')+'</div>':'');}).join('');
    },
    calle(){
      const v=doc.nivel,H=[...Object.entries(TIPOS_OBJETO),['muro','Muro para pintar']],m=doc.ruta.at(-1).x-4;
      return campo('Colocar','<div class="fichas">'+H.map(([k,n])=>ficha('tool:'+k,n,tool===k)).join('')+'</div>',tool?'<b>Toca el plano donde quieras ponerlo.</b> Pulsa otra vez el objeto para dejar de colocar.':'Elige un objeto y toca el plano.')+
        v.objects.map((o,i)=>'<div class="linea"><b>'+TIPOS_OBJETO[o.k]+'</b>'+rango('nivel.objects.'+i+'.x',o.x,4,m,1,' m',TIPOS_OBJETO[o.k])+b('quitaObjeto:'+i,'✕','ic')+'</div>').join('')+
        v.walls.map((o,i)=>'<div class="linea"><b>Muro</b>'+rango('nivel.walls.'+i+'.x',o.x,4,m,1,' m','Muro')+b('quitaMuro:'+i,'✕','ic')+'</div>').join('')+
        campo('Gente mirando desde la acera',rango('nivel.peds.2',v.peds[2],0,LIMITES.acera,1,' grupos','Gente en la acera'));
    },
    policia(){
      const v=doc.nivel,p=v.police;
      return campo('A los lados',rango('nivel.police.flank',p.flank,0,LIMITES.policia,1,' agentes','A los lados'))+campo('Detrás de la cola',rango('nivel.police.tail',p.tail,0,21,1,' agentes','Detrás'))+campo('En reserva, al final de la calle',rango('nivel.police.reserve',p.reserve,0,LIMITES.policia,1,' agentes','Reserva'))+campo('Furgones que siguen a la mani',rango('@furgones',p.vans.length,0,LIMITES.furgones,1,'','Furgones'))+
        si('@cordon',!!v.cordon,'Cordón antes de la plaza','Cuarenta agentes cierran el paso. Se abre hablando, con una sentada o a empujones.')+si('@infiltrado',!!v.infiltrado,'Hay una persona infiltrada','Va en el bloque de quien empieza y avisa a la policía hasta que se la descubre.');
    },
    grupos(){
      return '<p class="guia">Cada grupo es lo que lleva una persona. A solas se elige uno; en compañía, uno por jugador.</p>'+doc.equipos.map((e,i)=>{
        const con=doc.nivel.blocks.filter(q=>e.foco.includes(q.id)),gente=con.flatMap(q=>q.off||q.wait?[]:q.named||[]);
        return '<section class="caja abierta" id="ed-'+e.id+'"><div class="tira" style="--c:'+(con[0]?COLOR[con[0].kind]:'#8b8378')+'"><b>'+esc(e.name)+'</b>'+b('probar:'+e.id,'Probar','ic')+(doc.equipos.length>1?b('quitaGrupo:'+i,'✕','ic'):'')+'</div><div class="dentro">'+campo('Nombre',texto('equipos.'+i+'.name',e.name,40))+
          campo('Bloques que lleva','<div class="fichas">'+doc.nivel.blocks.filter(q=>!q.relleno&&(!dueno(q.id)||dueno(q.id)===e)).map(q=>ficha('foco:'+i+':'+q.id,nombreBloque(q),e.foco.includes(q.id))).join('')+'</div>')+
          campo('Quién empieza',gente.length?elige('equipos.'+i+'.lead',e.lead,[...(gente.includes(e.lead)?[]:[['','Elige a alguien']]),...gente.map(id=>[id,byId[id].name+', '+byId[id].job])]):'<p class="guia">Añade gente con nombre a sus bloques.</p>')+
          '<div class="campo"><span class="n">Objetivos, en orden</span>'+e.objetivos.map((o,k)=>'<div class="obj"><div class="cab"><b>'+(k+1)+'</b>'+elige('@tipo.'+i+'.'+k,o.t,Object.entries(TIPOS).map(([t,q])=>[t,q.name]))+b('subeObj:'+i+':'+k,'↑','ic',!k)+b('bajaObj:'+i+':'+k,'↓','ic',k===e.objetivos.length-1)+b('quitaObj:'+i+':'+k,'✕','ic')+'</div>'+
            Object.entries(TIPOS[o.t].campos).map(([c,q])=>q.de?elige('equipos.'+i+'.objetivos.'+k+'.'+c,o[c],Object.entries(HACER).map(([h,w])=>[h,w.text])):q.opciones?elige('equipos.'+i+'.objetivos.'+k+'.'+c,o[c],Object.entries(q.opciones)):'<small>'+q.name+'</small>'+rango('equipos.'+i+'.objetivos.'+k+'.'+c,o[c],q.min,q.max,1,'',q.name)).join('')+
            texto('equipos.'+i+'.objetivos.'+k+'.text',o.text||'',90,textoDe({...o,text:''}))+texto('equipos.'+i+'.objetivos.'+k+'.guide',o.guide||'',160,'Pista (opcional)')+'</div>').join('')+(e.objetivos.length<LIMITES.objetivos?b('objetivo:'+i,'Añadir objetivo','oro'):'')+'</div></div></section>';
      }).join('')+(doc.equipos.length<LIMITES.equipos?b('grupo','Añadir un grupo','oro'):'');
    },
    revisar(){
      const l=avisos();return (l.length?'<ul class="avisos">'+l.map(a=>'<li class="'+(a.grave?'mal':'')+'"><span>'+esc(a.text)+'</span>'+b('ir:'+a.donde+':'+(a.equipo||''),'Ir')+'</li>').join('')+'</ul>':'<p class="vacio">Todo encaja. Elige con qué grupo quieres probarla.</p>')+'<div class="fila">'+doc.equipos.map(e=>b('probar:'+e.id,'Probar con '+esc(e.name),'rojo',l.some(a=>a.grave&&(!a.equipo||a.equipo===e.id)))).join('')+'</div>';
    }
  };
  function campana(){
    const l=avisos(),lib=manis.lista();
    return cab(camp.name,estado(),b('deshacer','Deshacer','',!pasado.length)+b('jugarCampana','Jugar','rojo'))+'<main>'+campo('Nombre',texto('name',camp.name,40))+campo('De qué va',texto('text',camp.text,200,'',2))+si('arrastra',camp.arrastra,'Lo que pasa en una mani se nota en la siguiente','Se conservan el ánimo del barrio, la repercusión y lo que ha vivido cada persona con nombre.')+
      '<h2>Manis, en orden</h2>'+camp.pasos.map((p,i)=>{const otra=lib.find(d=>d.id===p.mani.id),vieja=otra&&JSON.stringify(sanear(otra))!==JSON.stringify(sanear(p.mani));return '<section class="caja abierta"><div class="tira" style="--c:#b7392f"><b>'+(i+1)+'. '+esc(p.mani.nivel.name)+'</b>'+b('subePaso:'+i,'↑','ic',!i)+b('bajaPaso:'+i,'↓','ic',i===camp.pasos.length-1)+b('quitaPaso:'+i,'✕','ic')+'</div><div class="dentro">'+campo('Grupo que se lleva',elige('pasos.'+i+'.equipo',p.equipo,p.mani.equipos.map(e=>[e.id,e.name])))+campo('Qué se cuenta antes',texto('pasos.'+i+'.antes',p.antes,280,'La historia entre una mani y la siguiente',3))+l.filter(a=>a.paso===i).map(a=>'<p class="mal">'+esc(a.text)+'</p>').join('')+(vieja?'<p class="guia">Has cambiado esta mani en tu biblioteca.</p>'+b('renueva:'+i,'Usar la versión nueva','oro'):'')+'</div></section>';}).join('')+
      campo('Añadir una mani',lib.length?'<div class="fichas">'+lib.map(d=>b('paso:'+d.id,esc(d.nivel.name),'ficha',camp.pasos.length>=LIMITES.pasos)).join('')+'</div>':'<p class="guia">Todavía no has creado ninguna.</p>','La campaña guarda su propia copia, para que se pueda compartir entera.')+'</main>';
  }
  function soltarMapa(){mapaReal?.ui.quitar();mapaReal=null;}
  function montarMapa(){
    const hueco=$('#ed-mapa');if(!hueco)return;const hay=JSON.stringify(doc.mapa);
    if(mapaReal){hueco.replaceWith(mapaReal.nodo);if(mapaReal.hay!==hay){mapaReal.hay=hay;mapaReal.ui.poner(doc.mapa||null);}return;}
    hueco.addEventListener('click',e=>e.stopPropagation());mapaReal={nodo:hueco,hay};
    mapaReal.ui=crearPlano(hueco,{mapa:doc.mapa||null,alCambiar(m){if(!m)return;pintar.x=$('.plano')?.scrollLeft;cambiar(()=>{if(!trazar(doc,m))avisar('Con esos puntos no sale una ruta.');mapaReal.hay=JSON.stringify(doc.mapa);});}});
  }
  function pintar(){
    const m=$('main'),y=m?m.scrollTop:0,clave=vista+tab,z=$('.plano'),igual=el.dataset.vista===clave;let h;
    if(vista==='biblioteca')h=biblioteca();else if(vista==='campana')h=campana();
    else h=cab(doc.nivel.name,estado(),b('deshacer','Deshacer','',!pasado.length)+b('probar','Probar','rojo'))+'<div class="plano'+(tool?' coloca':'')+'"></div><nav class="tabs">'+PESTANAS.map(([k,n])=>b('tab:'+k,n,(k===tab?'on':'')+(k==='revisar'&&avisos().some(a=>a.grave)?' mal':''))).join('')+'</nav><main>'+PANEL[tab]()+'</main>';
    el.innerHTML=h+(modal?'<div class="velo"><div class="hoja" role="dialog" aria-modal="true">'+modal+'</div></div>':'')+(nota?'<div class="nota" role="status">'+esc(nota)+'</div>':'');el.dataset.vista=clave;el.className=vista;
    if(vista==='mani'){const n=$('.plano');if(z&&z.dataset.min!==undefined){n.dataset.min=z.dataset.min;n.dataset.k=z.dataset.k;}const s=pintar.x;dibujar();if(s!==undefined&&z)n.scrollLeft=s-(n.dataset.min-z.dataset.min)*n.dataset.k;}
    montarMapa();if(igual)$('main').scrollTop=y;$('.tabs .on')?.scrollIntoView({block:'nearest',inline:'center'});
  }
  const abrir=(v,d)=>{soltarMapa();conMapa=false;vista=v;pasado=[];sel='';tool='';tab='mani';modal='';pintar.x=undefined;if(v==='mani')doc=d;else if(v==='campana')camp=d;pintar();$('main').scrollTop=0;};
  const girar=()=>{if(vista==='mani')dibujar();};
  function irse(){soltarMapa();removeEventListener('resize',girar);document.removeEventListener('keydown',tecla,true);el.remove();}
  const mover=(l,i,d)=>{[l[i],l[i+d]]=[l[i+d],l[i]];};
  const caja=()=>lugar==='campanas'?campanas:manis,nombre=d=>d.nivel?d.nivel.name:d.name;
  const HACE={
    atras(){if(modal){modal='';pintar();}else if(vista==='biblioteca'){irse();cerrar?.();}else{doc=null;camp=null;abrir('biblioteca');}},
    lugar(k){lugar=k;pintar();},nueva(k){const d=nuevaMani(k);manis.guardar(d);abrir('mani',d);},nuevaCampana(){const c=nuevaCampana();campanas.guardar(c);abrir('campana',c);},
    editar(id){lugar==='campanas'?abrir('campana',campanas.abrir(id)):abrir('mani',manis.abrir(id));},
    jugar(id){if(lugar==='campanas')return lanzarCampana(campanas.abrir(id));elegir(manis.abrir(id));},
    copiar(id){const d=caja().abrir(id);if(d.nivel){d.id=d.nivel.id=nuevoId('c');d.nivel.name=(d.nivel.name+' (copia)').slice(0,40);}else{d.id=nuevoId('k');d.name=(d.name+' (copia)').slice(0,40);}caja().guardar(d);pintar();},
    borrar(id){const d=caja().abrir(id);modal='<h2>¿Borrar «'+esc(nombre(d))+'»?</h2><p>Se borra de este dispositivo y no se puede recuperar.</p><div class="fila">'+b('borrarSi:'+id,'Borrar','peligro')+b('cierra','Conservarla','oro')+'</div>';pintar();},
    borrarSi(id){caja().borrar(id);modal='';pintar();},cierra(){modal='';pintar();},
    async compartir(id){const d=caja().abrir(id);modal='<h2>Compartir «'+esc(nombre(d))+'»</h2><p>Quien reciba el archivo o el código lo abre con «Importar».</p><textarea readonly rows="4" id="ed-codigo">Preparando el código…</textarea><div class="fila">'+b('copiaCodigo','Copiar','oro')+b('archivo:'+id,'Guardar archivo')+(publicar?b('publicar:'+id,'Publicar'):'')+b('cierra','Cerrar')+'</div>';pintar();const t=await aCodigo(d);if($('#ed-codigo'))$('#ed-codigo').value=t;},
    async copiaCodigo(){const t=$('#ed-codigo');try{await navigator.clipboard.writeText(t.value);avisar('Copiado.');}catch{t.focus();t.select();avisar('Selecciona el texto y cópialo.');}},
    archivo(id){const d=caja().abrir(id),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download=nombre(d).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.mani.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);},
    async publicar(id){try{const r=await publicar(caja().abrir(id)),t=$('#ed-codigo');if(t)t.value=r.enlace||r.codigo;avisar('Publicada. Ya puedes copiar y enviar el enlace.');}catch(e){avisar(e.texto||'No se ha podido publicar.');}},
    importar(){modal='<h2>Importar</h2><p>Pega el código o elige el archivo.</p><textarea rows="4" id="ed-codigo" placeholder="MANI1…"></textarea><div class="fila">'+b('importa','Importar el código','oro')+'<label class="boton">Elegir archivo<input type="file" accept=".json,application/json,text/plain" hidden></label>'+b('cierra','Cancelar')+'</div>';pintar();$('#ed-codigo').focus();},
    importa(){traer($('#ed-codigo').value);},
    tab(k){tab=k;if(k!=='calle')tool='';pintar();$('main').scrollTop=0;},
    ir(k,id){if(k==='bloques')sel=id;tab=k;pintar();$(k==='ruta'&&id?'#ed-tramo'+id:'#ed-'+(id||'x'))?.scrollIntoView({block:'start'});},
    deshacer(){const t=pasado.pop();if(!t)return;if(vista==='campana')camp=JSON.parse(t);else doc=JSON.parse(t);guardar();pintar();},
    probar(id){const e=doc.equipos.find(q=>q.id===id);if(e)return lanzar(doc,e.id);if(!puedeJugar()){tab='revisar';pintar();avisar('Quedan cosas por arreglar.');return;}elegir(doc);},
    probarSi(id,e){lanzar(manis.abrir(id),e);},jugarCampana(){lanzarCampana(camp);},
    lema(k){cambiar(()=>{doc.nivel.lema=k;});},
    abre(id){sel=sel===id?'':id;pintar();if(sel)$('#ed-'+sel)?.scrollIntoView({block:'nearest'});},
    sube(i){cambiar(()=>mover(doc.nivel.blocks,+i,-1));},baja(i){cambiar(()=>mover(doc.nivel.blocks,+i,1));},
    persona(i,id){cambiar(()=>{const q=doc.nivel.blocks[i],l=q.named||[];q.named=l.includes(id)?l.filter(n=>n!==id):[...l,id];if(!q.named.length)delete q.named;for(const e of doc.equipos)if(e.lead===id&&!q.named?.includes(id))e.lead='';else if(!e.lead&&e.foco.includes(q.id)&&q.named)e.lead=q.named[0];});},
    kit(i,k){cambiar(()=>{const q=doc.nivel.blocks[i],l=q.kit||[];if(l.includes(k))q.kit=l.filter(n=>n!==k);else if(l.length<6)q.kit=[...l,k];else avisar('Como mucho, seis objetos distintos.');});},kitNo(i){cambiar(()=>{delete doc.nivel.blocks[i].kit;});},
    quitaBloque(i){cambiar(()=>{doc.nivel.blocks.splice(i,1);sel='';});},
    bloque(k){if(doc.nivel.blocks.length>=LIMITES.bloques)return avisar('No caben más bloques.');cambiar(()=>{const id=idBloque(doc,k),l=doc.nivel.blocks,q={id,kind:k,n:k==='batucada'?46:k==='cola'?40:70,...(k==='seguidores'?{off:true}:{})},j=l.findIndex(w=>w.relleno||w.kind==='cola');k==='cola'?l.push(q):l.splice(j<0?l.length:j,0,q);sel=id;});$('#ed-'+sel)?.scrollIntoView({block:'nearest'});},
    tema(i,k,t){cambiar(()=>{const o=doc.ruta[i].opts[k];if(Object.values(LUGARES).includes(o.name))o.name=LUGARES[t];o.theme=t;});},
    conMapa(){conMapa=true;pintar();},sinMapa(){conMapa=false;soltarMapa();if(doc.mapa)cambiar(()=>{delete doc.mapa;});else pintar();},
    tramo(){cambiar(()=>{doc.ruta.splice(-1,0,{x:0,to:70,opts:[{id:otroLugar('lugar'),name:LUGARES.escuelas,theme:'escuelas',ok:true,text:'',goal:null}]});});},quitaTramo(i){cambiar(()=>{doc.ruta.splice(i,1);});},
    opcion(i){cambiar(()=>{doc.ruta[i].opts.push({id:otroLugar('lugar'),name:LUGARES.callejon,theme:'callejon',ok:false,text:'',goal:null});});},quitaOpcion(i,k){cambiar(()=>{doc.ruta[i].opts.splice(k,1);});},
    tool(k){tool=tool===k?'':k;pintar();},quitaObjeto(i){cambiar(()=>{doc.nivel.objects.splice(i,1);});},quitaMuro(i){cambiar(()=>{doc.nivel.walls.splice(i,1);});},
    foco(i,id){cambiar(()=>{const e=doc.equipos[i];e.foco=e.foco.includes(id)?e.foco.filter(n=>n!==id):[...e.foco,id];const l=e.foco.flatMap(f=>bloqueDe(doc,f).named||[]);if(!l.includes(e.lead))e.lead=l[0]||'';});},
    grupo(){cambiar(()=>{let n=1;while(doc.equipos.some(e=>e.id==='grupo-'+n))n++;const q=doc.nivel.blocks.find(w=>!w.relleno&&!w.off&&w.kind!=='cabeza'&&!dueno(w.id));doc.equipos.push({id:'grupo-'+n,name:q?nombreBloque(q):'Grupo '+n,foco:q?[q.id]:[],lead:q?.named?.[0]||'',objetivos:[{t:'llegar'}]});});},quitaGrupo(i){cambiar(()=>{doc.equipos.splice(i,1);});},
    objetivo(i){cambiar(()=>{doc.equipos[i].objetivos.push(nuevoObjetivo('hacer'));});},quitaObj(i,k){cambiar(()=>{doc.equipos[i].objetivos.splice(k,1);});},subeObj(i,k){cambiar(()=>mover(doc.equipos[i].objetivos,+k,-1));},bajaObj(i,k){cambiar(()=>mover(doc.equipos[i].objetivos,+k,1));},
    paso(id){cambiar(()=>{const d=manis.abrir(id);camp.pasos.push({mani:d,equipo:d.equipos[0]?.id||'',antes:''});});},quitaPaso(i){cambiar(()=>{camp.pasos.splice(i,1);});},subePaso(i){cambiar(()=>mover(camp.pasos,+i,-1));},bajaPaso(i){cambiar(()=>mover(camp.pasos,+i,1));},
    renueva(i){cambiar(()=>{const p=camp.pasos[i],d=manis.abrir(p.mani.id);p.mani=d;if(!d.equipos.some(e=>e.id===p.equipo))p.equipo=d.equipos[0]?.id||'';});}
  };
  const otroLugar=t=>{const l=new Set(doc.ruta.flatMap(g=>g.opts.map(o=>o.id)));let i=1;while(l.has(t+i))i++;return t+i;};
  function elegir(d){const l=revisar(d);if(d.equipos.length===1)return lanzar(d,d.equipos[0].id);modal='<h2>¿Qué grupo llevas?</h2><div class="fila">'+d.equipos.map(e=>b('probarSi:'+d.id+':'+e.id,esc(e.name),'oro',l.some(a=>a.grave&&(!a.equipo||a.equipo===e.id)))).join('')+b('cierra','Cancelar')+'</div>';pintar();}
  async function traer(t){try{const {tipo,doc:d}=await deTexto(t),c=tipo==='campana'?campanas:manis;if(c.abrir(d.id)){d.id=nuevoId(tipo==='campana'?'k':'c');if(d.nivel)d.nivel.id=d.id;}c.guardar(d);lugar=tipo==='campana'?'campanas':'manis';modal='';pintar();avisar('Importada: '+nombre(d)+'.');}catch{avisar('Ese código o archivo no es de una mani de Manifiest.');}}
  const ESPECIAL={
    fondo(l,v){multitud(doc,personas(doc)-doc.nivel.blocks.filter(q=>q.relleno).reduce((n,q)=>n+q.n,0)+v);},espera([i],v){const q=doc.nivel.blocks[i];if(v)q.wait=doc.nivel.start+20;else delete q.wait;},
    largo([i],v){const g=doc.ruta[i];g.to=g.x+v;},trafico([i,k],v){const o=doc.ruta[i].opts[k];o.id=v?'avenida':otroLugar('lugar');},
    meta([i,k],v){const o=doc.ruta[i].opts[k];o.goal=v?{text:HACER[v].text,deeds:[v],n:o.goal?.n||1}:null;if(!v)delete o.prize;},premio([i,k],v){const o=doc.ruta[i].opts[k];if(v)o.prize=v;else delete o.prize;},
    furgones(l,v){doc.nivel.police.vans=Array(v).fill(0);},cordon(l,v){doc.nivel.cordon=v?1:0;},infiltrado(l,v){if(v)doc.nivel.infiltrado=true;else delete doc.nivel.infiltrado;},
    tipo([i,k],v){doc.equipos[i].objetivos[k]=nuevoObjetivo(v);}
  };
  function escribir(q){
    const k=q.dataset.c,t=q.type,v=t==='checkbox'?q.checked:t==='range'?+q.value:q.value.trim();
    const f=()=>{if(k[0]==='@'){const [n,...l]=k.slice(1).split('.');ESPECIAL[n](l,v);}else{const vacio=/\.(guide|text|name)$/.test(k)&&!v&&/objetivos|blocks/.test(k);poner(vista==='campana'?camp:doc,k,vacio?undefined:v);}};
    if(/(^|\.)name$/.test(k)&&!v&&!/blocks/.test(k)){avisar('Necesita un nombre.');pintar();return;}
    if(k==='@largoReal'){mapaReal.ui.largo(v);return;}
    pintar.x=$('.plano')?.scrollLeft;cambiar(f,t==='checkbox'||q.tagName==='SELECT');if(t==='range'&&/\.wait$|largo/.test(k)&&vista==='mani')cabecera();
  }
  const medir=q=>{q.parentNode.querySelector('output').textContent=miles(q.value)+q.dataset.un;};
  el.addEventListener('click',e=>{
    e.stopPropagation();const p=e.target.closest('[data-p]');
    if(p){const q=p.parentNode.querySelector('input'),v=q.value;p.dataset.p==='1'?q.stepUp():q.stepDown();if(q.value!==v){medir(q);escribir(q);}return;}
    const z=e.target.closest('.plano');if(z&&tool){const r=z.firstChild.getBoundingClientRect(),x=Math.round((e.clientX-r.left)/r.width*(doc.nivel.length-z.dataset.min)+ +z.dataset.min),m=tool==='muro',l=m?doc.nivel.walls:doc.nivel.objects;if(x<4||x>doc.ruta.at(-1).x-4)return avisar('Ahí no cabe. Tiene que quedar entre la salida y la plaza.');if(l.length>=(m?LIMITES.muros:LIMITES.objetos))return avisar('No caben más.');pintar.x=z.scrollLeft;cambiar(()=>{l.push(m?{x,w:6}:{k:tool,x,y:.6});});return;}
    const a=e.target.closest('[data-e]');if(!a||a.disabled)return;pintar.x=$('.plano')?.scrollLeft;const [k,...l]=a.dataset.e.split(':');HACE[k](...l);
  });
  el.addEventListener('input',e=>{if(e.target.type==='range')medir(e.target);});
  el.addEventListener('change',e=>{if(e.target.type==='file'){const f=e.target.files[0];if(f)f.text().then(traer);return;}if(e.target.dataset.c)escribir(e.target);});
  for(const k of ['pointerdown','pointerup','pointermove','touchstart','touchmove','touchend','wheel','contextmenu'])el.addEventListener(k,e=>e.stopPropagation(),{passive:true});
  function tecla(e){if(!el.isConnected)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();HACE.atras();}else if((e.ctrlKey||e.metaKey)&&e.key==='z'&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName)){e.preventDefault();e.stopPropagation();HACE.deshacer();}else if(el.contains(e.target))e.stopImmediatePropagation();}
  document.addEventListener('keydown',tecla,true);addEventListener('resize',girar);
  if(inicio?.campana&&campanas.abrir(inicio.campana)){lugar='campanas';abrir('campana',campanas.abrir(inicio.campana));}else if(inicio?.mani&&manis.abrir(inicio.mani))abrir('mani',manis.abrir(inicio.mani));else pintar();
  return {cerrar:irse};
}
export function pasoTerminado(ctx,kind,carry){
  const c=ctx?.campana&&campanas.abrir(ctx.campana);if(!c||kind==='disuelta')return null;const i=ctx.paso+1,p=c.pasos[i];avance.poner(c.id,{paso:p?i:0,carry:p?carry:null});
  return p?{doc:p.mani,equipo:p.equipo,ctx:{campana:c.id,paso:i,antes:p.antes,carry:c.arrastra?carry:null}}:null;
}
