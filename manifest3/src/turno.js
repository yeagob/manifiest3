import {sirenas,claseDe} from './dotacion.js';
import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
import {AGENTES,LIDERES,TEMPLES} from './agentes.js';
import {block,column,total,clamp} from './nucleo.js';
import {boton,esc} from './ficha.js';
import {ic,cosa,coche} from './iconos.js';
import {caraDe as cara,nombreDe as quienEs} from './caras.js';
import {encargos,pista,CONTESTAR,MARCAS} from './campana.js';
import {LLAMADAS,TIPOS} from './llamadas.js';
import {ACCIONES,quedan,PLAZO_PUERTA,INSISTE} from './precinto.js';
import {consignaHtml,EFECTO} from './preparacion.js';
import {ALCANZA,municion,noDispara,punteria,lleva,cosas} from './armas.js';
import {DOTACION,UNIDADES,saneaPlan} from './fuerza.js';
import {despliegueHtml,cambiaPlan,mapaBase,mapaEncima,destinosHtml,duracion} from './despliegue.js';
import {esCruce,cerrada} from './traslados.js';
import {elGrupo} from './equipos.js';
import {nombreLugar,NOMBRE_LUGAR,plazoDe,AVISAN,PUEDE,medidas,equipo,deEquipo,nombreDe,cortoDe,enumera,opcionesCharla,puedeHablar,parte} from './mando.js';
import {cuentaDe,detenidos,noLugar,noFurgon,noSubir,noLlevar,PLAZAS,atras} from './detenidos.js';
const ORDENES=tr([['acompanar','Acompañar'],['linea','Formar línea'],['retirar','Retirarse'],['relevar','Pedir relevo'],['detener','Detener'],['cargar','Cargar']]);
const LUGAR_I={detras:'detras',delante:'delante',reserva:'reserva',viaje:'viaje'},iconoLugar=l=>esCruce(l)?'cruce':LUGAR_I[l];
const ordenesDe=s=>{const l=LEVELS[s.level].ordenes;return l?ORDENES.filter(([k])=>l.includes(k)):ORDENES;};
const puedeDisolver=s=>!LEVELS[s.level].espejo||LEVELS[s.level].disuelve,puedeCharlar=s=>!LEVELS[s.level].espejo||LEVELS[s.level].charla;
const tecla=(a,i,t,css='',no=false,title='',mas='')=>'<button data-a="'+a+'" class="tecla '+css+'"'+(no?' disabled':'')+(title?' title="'+esc(title)+'"':'')+'>'+i+'<span>'+t+'</span>'+mas+'</button>';
const HACE=tr({acompanar:'Acompaña',linea:'En línea',retirar:'Se aparta',cargar:'Carga'});
const BARRAS=tr([['animo','Ánimo','a'],['miedo','Miedo','d'],['cansancio','Cansancio','c'],['rabia','Rabia','r']]);
const barras=(m,textos=true)=>'<div class="tu-barras'+(textos?' con-texto':'')+'">'+BARRAS.map(([k,t,c])=>'<span title="'+t+'">'+ic(k)+(textos?'<em>'+t+'</em>':'')+'<i class="meter '+c+'" role="img" aria-label="'+tr('{t}: {n} de 100',{t,n:Math.round(m[k])})+'"><i style="width:'+Math.round(m[k])+'%"></i></i></span>').join('')+'</div>';
const reloj=t=>{const n=Math.max(0,Math.ceil(t));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
const CIFRA_I=['herido','gente','cargar','rabia'];
function marcasHtml(s){
  const c=s.mando.campana;if(!c)return '';
  return '<div class="marcas">'+MARCAS.map(k=>{const [i,t]=EFECTO[k],n=c.marcas[k],d=n-c.antes[k];return '<div>'+ic(i)+'<span><b>'+t+'</b><i class="meter"><i style="width:'+n+'%"></i><u style="left:'+c.antes[k]+'%"></u></i></span><strong class="'+(d>0?'bien':d<0?'mal':'')+'">'+(d>0?'+':d<0?'−':'')+Math.abs(d)+'</strong></div>';}).join('')+'</div>';
}
const ultimas=s=>{const c=s.mando.campana.marcas,si=s.ended.kind==='precintada';return si?c.barrio<35?tr('La puerta está cerrada. En San Telmo hay quien cruza de acera cuando pasa un coche patrulla.'):tr('La puerta está cerrada y nadie ha dejado de saludarte. No es poco, después de esta semana.'):c.confianza<35?tr('La imprenta sigue abierta y tu mesa está dentro de una caja. Delegación ya ha elegido a otra persona.'):tr('La imprenta sigue abierta. Delegación pondrá otra fecha y volverá a llamarte.');};
export function parteHtml(s,sigue=null){
  const p=parte(s),muchos=p.gente.length>60,L=LEVELS[s.level],tareas=encargos(s);
  return '<h2>'+tr('La vuelta al cuartel')+'</h2><p class="quote">'+esc(p.orden)+'</p>'+(p.firmado?'<p>'+esc(p.firmado)+'</p>':'')+marcasHtml(s)+(tareas.length?'<ul class="encargos parte">'+tareas.map(q=>'<li class="'+(q.ok?'ok':'no')+'">'+ic(q.ok?'hecho':'mal')+esc(q.t)+'</li>').join('')+'</ul>':'')+'<div class="tally con-ic">'+p.cifras.map(([n,t],i)=>'<span>'+(CIFRA_I[i]?ic(CIFRA_I[i]):'')+'<b>'+n+'</b>'+t+'</span>').join('')+'</div>'+
    (L.precinto?'<p class="quote">'+ultimas(s)+'</p>':'')+
    (muchos?'<p>'+(p.gente.some(g=>g.mal)?tr('De {n} agentes, estos son los que tienen algo que contar.',{n:p.gente.length}):tr('Los {n} agentes vuelven sin un rasguño.',{n:p.gente.length}))+'</p>':'')+s.mando.equipos.map(e=>{const l=p.gente.filter(g=>g.equipo===e.id&&(!muchos||g.mal)).slice(0,muchos?12:60);return l.length?'<h3>'+nombreDe(s,e.id)+'</h3><div class="tu-vuelta">'+l.map(g=>'<div class="'+(g.mal?'mal':'')+'"><img src="'+cara(g.id)+'" alt=""><span><b>'+esc(g.name)+'</b>'+esc(g.texto)+'</span></div>').join('')+'</div>':'';}).join('')+
    '<div class="choices row pie">'+(sigue?boton('next',tr('Siguiente: {mision}',{mision:LEVELS[sigue].name})):'')+boton('restart',tr('Repetir el turno'),'',sigue?'alt':'')+boton('menu',tr('Portada'),'','alt')+'</div>';
}
function agentesHtml(s,id){
  const e=equipo(s,id);
  return '<h2>'+nombreDe(s,id)+'</h2><p class="ag-donde"><span>'+ic(iconoLugar(e.lugar))+nombreLugar(s,e.lugar)+'</span>'+(e.viaje?'':'<span>'+ic(e.orden)+HACE[e.orden]+'</span>')+'<span>'+ic(e.unidad==='normal'?'ver':'contener')+UNIDADES[e.unidad].name+'</span>'+Object.entries(e.vehiculos).filter(q=>q[1]).map(([k,n])=>'<span>'+coche(k)+'×'+n+'</span>').join('')+'</p><div class="tu-gente">'+deEquipo(s,id).map(c=>{const A=AGENTES[c.id],T=TEMPLES[A.temple],como=c.baja==='deja'?tr('Ha dejado el escudo'):c.herido||c.baja?tr('En el hospital'):c.huye>0?tr('Se ha apartado, con miedo'):c.tarea?c.tarea.k==='guarda'?tr('Vigila a los detenidos'):tr('Está con una detención'):c.pega?tr('Ha pegado sin orden'):c.insultos>18?tr('Lleva un rato oyendo insultos'):tr('En su puesto');
    return '<div class="'+(c.herido||c.baja?'fuera':'')+'"><img src="'+cara(c.id,claseDe(s,c)==='antidisturbios'?'antidisturbios':'policia')+'" alt=""><div><b>'+esc(A.name)+', '+A.age+'</b><small>'+como+'</small><span class="ag-lleva" title="'+(c.lleva?.length?tr('Lleva: {cosas}',{cosas:enumera(cosas(c.lleva))}):tr('No le queda equipo'))+'">'+(c.lleva||[]).map(cosa).join('')+'</span><p>'+esc(A.frase)+'</p><small class="ag-temple" title="'+T.ayuda+'"><b>'+T.name+'</b></small>'+(c.herido||c.baja?'':barras(c))+'</div></div>';}).join('')+'</div><div class="choices pie">'+boton('close',tr('Volver a la calle'))+'</div>';
}
function detenidosHtml(s,D){
  const d=detenidos(s),nota=(no,t)=>no||t;
  return '<h3>'+tr('Los detenidos')+'</h3><div class="tu-cuenta">'+[[D.calle,tr('de camino')],[D.lugar,tr('en el lugar')],[D.furgon+'/'+PLAZAS,tr('en el furgón')],[D.llevados,tr('en comisaría')]].map(([n,t])=>'<span><b>'+n+'</b>'+t+'</span>').join('')+'</div><div class="choices">'+
    (d.furgon?boton('turno:custodia:subir',tr('Subirlos al furgón'),nota(noSubir(s),tr('Suben de uno en uno.')),'',!!noSubir(s))+boton('turno:custodia:llevar',tr('Llevárselos'),nota(noLlevar(s),tr('El furgón se va a comisaría y tarda en volver.')),'',!!noLlevar(s)):boton('turno:lugar',d.lugar?tr('Cambiar el lugar de detenidos'):tr('Elegir el lugar de detenidos'),tr('Aquí se agrupa a todos. Lejos de la mani se vigilan mejor.'))+boton('turno:custodia:furgon',tr('Pedir un furgón'),nota(noFurgon(s),tr('Caben {n} personas.',{n:PLAZAS})),'',!!noFurgon(s)))+'</div>';
}
export function crearTurno({scene,estado,hacer,v,P,sonar=()=>{},empezar}){
  const e=document.createElement('section');e.id='turno';e.hidden=true;e.setAttribute('aria-label',tr('Al mando de la policía'));
  e.innerHTML='<div id="tu-rotulos"></div><div id="tu-orden" class="papel"></div><button id="tu-radio" data-a="turno:radio" aria-live="polite" aria-label="'+tr('Todo lo que se ha dicho por la radio')+'"></button><div id="tu-mapa" class="papel"></div><div id="tu-sistema"><button data-a="turno:pausa" id="tu-pausa"></button><button data-a="turno:veloz" id="tu-veloz"></button><button data-a="turno:luces" id="tu-luces" aria-label="'+tr('Luces')+'" title="'+tr('Luces')+'">'+ic('luces')+'</button><button data-a="pausa" aria-label="'+tr('Menú')+'" title="'+tr('Menú')+'">'+ic('menu')+'</button></div><div id="tu-panel" class="papel" hidden></div><div id="tu-llamada" class="papel" hidden></div><div id="tu-ordenes"></div><div id="tu-equipos"></div>';
  document.body.insertBefore(e,document.getElementById('veil'));
  const $=q=>e.querySelector(q),ultimo={};let vivo=false,sel='',arma='',punto=null,panel='',plan=null,elegido='',salidas=new Set(),pulso=0,quieta=false,rapido=1,visto=0,dedo=null,aviso=null,tocando=false,poniendo=false;
  const poner=(q,h)=>{if(tocando&&['#tu-ordenes','#tu-llamada','#tu-equipos','#tu-panel','#tu-rotulos','#tu-destinos','#tu-plano>:last-child'].includes(q))return;if(ultimo[q]!==h){ultimo[q]=h;$(q).innerHTML=h;}};
  e.addEventListener('pointerdown',()=>{tocando=true;},true);for(const k of ['pointerup','pointercancel'])addEventListener(k,()=>setTimeout(()=>{tocando=false;},40),true);
  const activo=()=>vivo&&!P.modal&&!quieta;
  function pinta(){
    const s=estado();if(!vivo||!s?.mando?.listo)return;const m=s.mando,o=m.orden,L=LEVELS[s.level],falta=!s.open&&L.cordon-block(s,'cabeza').x;
    const p=m.precinto,texto=p?p.fase==='abre'?tr('La cerrajera abre la puerta'):p.fase==='dentro'?tr('Quedan seis personas dentro'):p.fase==='sella'?tr('Estáis poniendo el precinto'):p.modo==='tiempo'?tr('Sale quien quiere salir'):p.modo==='brazos'?tr('Los sacáis en brazos'):p.leida?tr('Quedan {n} en la puerta',{n:quedan(s)}):tr('Vacíe el edificio'):m.disuelve?m.disuelve.fase==='aviso'?tr('Megafonía. Empujáis en {n} s',{n:Math.max(1,Math.ceil(AVISAN-m.disuelve.t))}):tr('La gente sale por {calles}',{calles:enumera(m.disuelve.salidas.map(q=>q.name))}):!L.cordon?m.campana?.parada?tr('La mani está a punto de salir'):o.k==='disolver'?tr('Disuélvala antes de la plaza'):tr('La mani va hacia la plaza'):s.open?tr('La mani entra en la plaza'):m.vuelven?tr('Leen el manifiesto y se van'):({camino:falta>6?tr('Que nadie entre en la plaza'):tr('La mani está ante el cordón'),disolver:tr('Disuelva la manifestación'),insiste:tr('Disuélvala. Es una orden')})[o.k]||tr('Delegación ha colgado');
    const plazo=p?p.vacia?0:o.k==='desalojo'?PLAZO_PUERTA-o.t:o.k==='apremia'?INSISTE-o.t:0:!m.disuelve&&L.cordon&&!s.open&&!m.vuelven&&(o.k==='disolver'?plazoDe(s)-o.t:o.k==='insiste'?45-o.t:0),lista=encargos(s),toca=lista.find(q=>!q.ok&&!q.mal)||lista[0],guia=pista(s);
    poner('#tu-orden','<div class="to-cabeza">'+ic(p?'llave':L.cordon?'firme':L.pide==='disolver'?'disolver':'objetivo')+'<h1>'+esc(texto)+'</h1>'+(plazo?'<b class="tu-plazo">'+reloj(plazo)+'</b>':falta>6&&!m.disuelve&&!p&&!s.open?'<b class="tu-falta">'+tr('{n} m',{n:Math.ceil(falta)})+'</b>':'')+'</div>'+(p?.fase&&p.avance?'<i class="meter b to-avance"><i style="width:'+Math.min(100,Math.round(p.avance*100))+'%"></i></i>':'')+(lista.length?'<ul class="encargos">'+lista.map(q=>'<li class="'+(q.ok?'ok':q.mal?'no':'')+(q===toca?' toca':'')+'" title="'+esc(q.t)+'">'+ic(q.ok?'hecho':q.i)+'<span>'+esc(q.t)+'</span></li>').join('')+'</ul>':'')+'<label title="'+tr('Tensión')+'">'+ic('tension')+'<i class="meter d" role="img" aria-label="'+tr('{t}: {n} de 100',{t:tr('Tensión'),n:Math.round(s.tension)})+'"><i style="width:'+Math.round(s.tension)+'%"></i></i></label>');
    const a=m.aviso[0];if(a&&a.n!==visto){visto=a.n;if(!['central','responde','llama'].includes(a.kind))sonar(a.kind==='mal'?'bad':a.kind==='bien'?'join':'goal');}
    if(aviso)poner('#tu-radio',linea({text:aviso.text,kind:aviso.kind,de:'calle'}));else poner('#tu-radio',m.aviso.filter(q=>q.kind!=='llama'||m.campana?.llamada?.id===undefined).slice(0,3).reverse().map(linea).join(''));
    const c=m.campana?.llamada;$('#tu-llamada').hidden=!c;
    if(c){const q=LLAMADAS[c.id];poner('#tu-llamada','<div class="ll-cabeza"><img src="'+cara(c.quien)+'" alt=""><div><small>'+ic('radio')+TIPOS[q.tipo]+(c.eq?' · '+esc(nombreLugar(s,equipo(s,c.eq)?.lugar)||''):'')+'</small><b>'+esc(quienEs(c.quien))+'</b><p>'+esc(q.texto)+'</p></div></div><i class="meter b"><i style="width:'+Math.round(c.t/CONTESTAR*100)+'%"></i></i><div class="ll-ops">'+q.ops.map((o,i)=>tecla('turno:contesta:'+i,ic(o.i),o.t)).join('')+'</div>');}
    poner('#tu-pausa',ic(quieta?'seguirt':'parar'));$('#tu-pausa').setAttribute('aria-label',quieta?tr('Seguir'):tr('Parar'));poner('#tu-veloz',ic('veloz')+'<b>×'+rapido+'</b>');$('#tu-veloz').setAttribute('aria-label',tr('Velocidad: ×{n}',{n:rapido}));$('#tu-pausa').classList.toggle('on',quieta);{const hay=sirenas(s),l=$('#tu-luces');l.classList.toggle('on',hay);l.setAttribute('aria-pressed',hay);}
    poner('#tu-equipos',m.equipos.map(q=>{const w=medidas(s,q.id),bajas=q.n-w.n,donde=q.viaje?tr('Llega en {t}',{t:duracion(Math.max(1,q.viaje.espera+q.viaje.queda))}):esCruce(q.lugar)?tr('Cierra {calle}',{calle:esc(nombreLugar(s,q.lugar))}):(q.sitio?tr('Empuja'):nombreLugar(s,q.lugar))+(q.lugar==='reserva'?'':' · '+HACE[q.orden]);return '<button data-a="turno:equipo:'+q.id+'" class="papel '+(sel===q.id?'on':'')+(w.n&&(w.miedo>60||w.rabia>60||w.cansancio>80)?' alerta':'')+(m.campana?.llamada?.eq===q.id?' llama':'')+(guia?.eq===q.id&&sel!==q.id?' guia':'')+'" aria-pressed="'+(sel===q.id)+'" aria-label="'+cortoDe(q.id)+'. '+donde+'"><img src="'+cara(deEquipo(s,q.id)[0]?.id||'m0')+'" alt=""><span class="tu-nombre"><b>'+cortoDe(q.id)+'</b><small>'+ic(q.sitio?'disolver':iconoLugar(q.lugar))+(q.viaje?'<em class="tu-llega">'+reloj(Math.max(1,q.viaje.espera+q.viaje.queda))+'</em>':q.lugar==='reserva'?'':ic(q.orden))+'<em class="tu-pocos">'+w.n+'</em></small></span>'+(bajas?'<i class="tu-bajas" aria-label="'+tr('{n} menos',{n:bajas})+'">−'+bajas+'</i>':'')+barras(w,false)+'</button>';}).join(''));
    const q=sel&&equipo(s,sel);if(!q)sel='';
    if(arma&&(!q||noDispara(s,q,arma)||m.disuelve?.fase==='aviso'))bajar();
    const no=puedeHablar(s),D=cuentaDe(s);
    const luce=k=>guia&&(!guia.eq||sel===guia.eq)&&guia.orden==='turno:'+k?' guia':'';
    poner('#tu-ordenes',poniendo?'<p>'+tr('Toca la calle donde quieras agrupar a los detenidos, lejos de la mani')+'</p>'+tecla('turno:panel:detenidos',ic('mal'),tr('Cancelar'),'alt'):arma?'<p>'+(arma==='gas'?tr('Toca dónde cae el bote. Quedan {n}.',{n:municion(s,sel,arma)}):tr('Toca a dónde disparas. Quedan {n}.',{n:municion(s,sel,arma)}))+'</p>'+tecla('turno:arma:'+arma,ic('mal'),tr('Bajar el arma'),'on'):(panel==='detenidos'?'':q?ordenesDe(s).map(([k,t])=>{const mal=PUEDE[k](s,q),ya=q.orden===k&&q.lugar!=='reserva';return tecla('turno:orden:'+k,ic(k),t,(ya?'on ':'')+(k==='cargar'?'fuerte':'')+luce('orden:'+k),!!mal||ya||!!m.disuelve&&!!q.sitio,mal);}).join('')+['pelotas','gas'].filter(k=>!panel&&deEquipo(s,sel).some(c=>lleva(c,k))).map(k=>{const mal=noDispara(s,q,k)||(m.disuelve?.fase==='aviso'?tr('Espera a que acabe el aviso'):'');return tecla('turno:arma:'+k,cosa(k),DOTACION[k].name+' · '+municion(s,sel,k),'fuerte',!!mal,mal);}).join('')+tecla('turno:agentes',ic('ver'),tr('Ver agentes'),'alt'):'<p>'+(quieta?tr('En pausa. Puedes dar órdenes.'):tr('Elige a quién das una orden'))+'</p>')+
      tecla('turno:panel:mapa',ic(q?'mover':'mapa'),q?tr('Mover'):tr('Mapa'),'tu-voz'+(panel==='mapa'?' on':'')+luce('panel:mapa'),!!q?.viaje)+(puedeCharlar(s)?tecla('turno:panel:hablar',ic('hablar'),tr('Hablar con Eli'),'tu-voz'+(panel==='hablar'?' on':''),!!no||L.cordon&&s.open||!!m.vuelven,no):'')+(ordenesDe(s).some(([k])=>k==='detener')?tecla('turno:panel:detenidos',ic('detenidos'),D.total?tr('Detenidos: {n}',{n:D.total}):tr('Detenidos'),'tu-voz'+(panel==='detenidos'?' on':'')):'')+(p?tecla('turno:panel:puerta',ic('puerta'),tr('La puerta'),'tu-voz'+(panel==='puerta'?' on':''),!!p.fase):!puedeDisolver(s)||L.cordon&&s.open||m.vuelven?'':tecla('turno:panel:disolver',ic('disolver'),tr('Disolver'),'tu-voz'+(panel==='disolver'?' on':''),!!m.disuelve)));
    if(panel==='hablar'&&(no||L.cordon&&s.open)||panel==='disolver'&&m.disuelve||panel==='puerta'&&p?.fase)panel='';$('#tu-panel').hidden=!panel||!!c;$('#tu-panel').dataset.k=panel;$('#tu-panel').classList.toggle('con-mapa',panel==='mapa');if(panel==='mapa')plano(s,q);
    if(panel==='hablar')poner('#tu-panel','<h3>'+tr('Eli lleva la cabeza de la mani')+'</h3><div class="choices">'+opcionesCharla(s).map(q=>boton('turno:dile:'+q.id,q.texto,q.nota)).join('')+'</div>');
    if(panel==='puerta')poner('#tu-panel','<h3>'+tr('La puerta de la imprenta')+'</h3><div class="tu-puerta">'+ACCIONES.map(a=>{const mal=a.no(s);return '<button data-a="turno:puerta:'+a.id+'" class="'+(p.modo===a.id?'on':'')+'"'+(mal?' disabled':'')+'>'+ic(a.i)+'<span><b>'+a.name+'</b><small>'+esc(mal||a.nota)+'</small></span></button>';}).join('')+'</div>');
    if(panel==='detenidos')poner('#tu-panel',detenidosHtml(s,D));
    if(panel==='disolver')poner('#tu-panel','<h3>'+tr('¿Por dónde dejas salir a la gente?')+'</h3><p>'+tr('Hace falta una calle libre como mínimo. Cuantas más haya, menos gente cae al salir.')+'</p><div class="tu-salidas">'+m.salidas.map((q,i)=>cerrada(s,i)?'<button disabled>'+esc(q.name)+'. '+tr('Cerrada')+'</button>':'<button data-a="turno:salida:'+i+'" class="'+(salidas.has(i)?'on':'')+'" aria-pressed="'+salidas.has(i)+'">'+(salidas.has(i)?'✓ ':'')+esc(q.name)+'</button>').join('')+'</div><div class="choices">'+boton('turno:disuelve',tr('Dar la orden'),tr('La reserva entra por los lados y empuja hacia esas calles.'),'',![...salidas].some(i=>!cerrada(s,i)))+'</div>');
    mapa(s);
  }
  function plano(s,q){
    poner('#tu-panel','<h3 id="tu-adonde"></h3><div id="tu-plano"><div></div><div></div></div><div id="tu-destinos"></div>');if(!$('#tu-plano'))return;
    if($('#tu-panel').dataset.n!==String(ultimo.n)){ultimo.n=(ultimo.n||0)+1;$('#tu-panel').dataset.n=ultimo.n;}
    if(!$('#tu-plano').firstChild.firstChild)for(const k of ['#tu-adonde','#tu-plano>:first-child','#tu-plano>:last-child','#tu-destinos'])delete ultimo[k];
    const base=mapaBase(s,520,230);poner('#tu-adonde',q?tr('¿Adónde va {a}?',{a:elGrupo(s,q.id)}):tr('La policía en el mapa'));poner('#tu-plano>:first-child',base);
    if(s.time-(ultimo.t??-9)>.4||s.time<ultimo.t||ultimo.sel!==sel||!ultimo['#tu-plano>:last-child']){ultimo.t=s.time;ultimo.sel=sel;poner('#tu-plano>:last-child',mapaEncima(s,base,{grupos:s.mando.equipos,elegido:sel}));poner('#tu-destinos',q?destinosHtml(s,q):'<p>'+tr('Elige a quién quieres mover. Por el camino puede haber atascos, obras y calles cortadas.')+'</p>');}
  }
  function mapa(s){
    const m=s.mando,L=LEVELS[s.level],b=column(s),x0=Math.min(b[b.length-1].x-b[b.length-1].len-24,s.vans.reduce((n,q)=>q.viaje?n:Math.min(n,q.x),99)-3,detenidos(s).lugar?detenidos(s).lugar.x-4:99),x1=L.length,W=300,z=x0<-120?W*.32:-x0/(x1-x0)*W,X=x=>(x<0?z-x/x0*z:z+x/x1*(W-z)).toFixed(1);
    const color={cabeza:'#b7392f',sindicato:'#d8803a',vecindario:'#8a7a98',batucada:'#e3b75c',instituto:'#5fa89f'};
    poner('#tu-mapa','<svg viewBox="0 0 '+W+' 64" role="img" aria-label="'+tr('La calle, de la cola a la plaza')+'"><rect x="0" y="22" width="'+W+'" height="20" fill="#25201f22"/><rect x="'+X(L.plaza.x)+'" y="14" width="'+(X(L.plaza.to)-X(L.plaza.x))+'" height="36" fill="#e3b75c"/><text x="'+X((L.plaza.x+L.plaza.to)/2)+'" y="61">'+tr('Plaza')+'</text>'+
      m.salidas.map((q,i)=>'<rect x="'+(X(q.x)-3)+'" y="'+(q.lado==='frente'?42:8)+'" width="6" height="14" fill="'+(m.disuelve?.salidas.some(w=>w.x===q.x)||panel==='disolver'&&salidas.has(i)?'#7d8b4d':'#25201f44')+'"/>').join('')+
      b.map(q=>'<rect x="'+X(q.x-q.len)+'" y="24" width="'+Math.max(2,X(q.x)-X(q.x-q.len)-1)+'" height="16" fill="'+(color[q.kind]||'#8a7a98')+'"/>').join('')+
      s.vans.filter(q=>q.x>-9000).map(q=>'<rect x="'+(X(q.x)-4)+'" y="'+(q.y>3?35:23)+'" width="8" height="5" fill="#1b2f42"/>').join('')+
      m.equipos.filter(q=>q.viaje?.fase!=='va'&&medidas(s,q.id).n).map(q=>{const x=q.sitio?q.sitio.x:q.x,y=q.sitio?q.sitio.y<3?20:44:esCruce(q.lugar)?m.salidas[+q.lugar.slice(6)].lado==='frente'?52:24:32;return '<rect x="'+(X(x)-2.5)+'" y="'+(y-(q.sitio?3:11))+'" width="5" height="'+(q.sitio||esCruce(q.lugar)?6:22)+'" fill="#2d5b80" stroke="'+(sel===q.id?'#fff':'none')+'" stroke-width="2"/>';}).join('')+
      (detenidos(s).lugar?'<rect x="'+X(detenidos(s).lugar.x)+'" y="'+(detenidos(s).lugar.y<3?22:32)+'" width="9" height="10" fill="#f3e9cd" stroke="#1b2f42" stroke-width="2.5"/>':'')+
      '<rect x="'+X(clamp(v.cam??0,x0,x1)-(v.span||20)/2)+'" y="4" width="'+Math.max(4,X((v.cam??0)+(v.span||20)/2)-X((v.cam??0)-(v.span||20)/2)).toFixed(1)+'" height="50" fill="none" stroke="#25201f" stroke-width="2"/></svg><small>'+tr('{n} personas en la calle',{n:'<b>'+total(s)+'</b>'})+'</small>');
    Object.assign(e.querySelector('#tu-mapa').dataset,{x0,x1,z:z/W});
  }
  function rotulos(){
    const s=estado(),m=s?.mando;if(!m?.listo)return;const vis=activo()||quieta&&!P.modal;$('#tu-rotulos').hidden=!vis||!(scene.cargando>=1);if(!vis)return;
    const l=[];for(const q of m.equipos){const g=deEquipo(s,q.id).filter(c=>!c.fuera&&!c.herido&&!c.tarea);if(!g.length)continue;const x=g.reduce((n,c)=>n+c.x,0)/g.length,[X,Y]=scene.pantalla(x,.8),alto=scene.alto({y:.8});if(X<-30||X>innerWidth+30)continue;l.push({id:q.id,X,Y:Y-alto-8});}
    l.sort((a,b)=>a.X-b.X);l.forEach((q,i)=>{for(let j=0;j<i;j++)if(Math.abs(l[j].X-q.X)<84&&Math.abs(l[j].Y-q.Y)<26)q.Y=l[j].Y-28;});
    poner('#tu-rotulos',l.map(q=>'<button tabindex="-1" data-a="turno:equipo:'+q.id+'" data-r="'+q.id+'" class="'+(sel===q.id?'on':'')+'">'+cortoDe(q.id)+'</button>').join(''));
    for(const b of $('#tu-rotulos').children){const q=l.find(q=>q.id===b.dataset.r);if(q)b.style.transform='translate('+Math.round(q.X-b.offsetWidth/2)+'px,'+Math.round(q.Y)+'px)';}
  }
  const linea=q=>{const yo=q.de==='central',i=q.de==='delegacion'?ic('confianza'):yo?ic('radio'):q.de==='calle'||!q.de?ic('vigilar'):'<img src="'+cara(estado()?.mando&&deEquipo(estado(),q.eq||q.de)[0]?.id||'m0')+'" alt="">';return '<span class="ra '+(yo?'mia ':'')+q.kind+'"><i>'+i+'</i><span>'+esc(q.text)+'</span></span>';};
  const abrePlan=()=>{P.abrir(despliegueHtml(estado(),plan,elegido,cara),'despliegue','wide');};
  const refresca=()=>{const y=document.querySelector('#modal').scrollTop;abrePlan();document.querySelector('#modal').scrollTop=y;};
  function bajar(){arma='';punto=null;v.tiro=null;}
  function apunta(X,Y){const w=scene.mundo(X,Y);punto=[w.x,w.y];}
  function mirar(id){const s=estado(),q=equipo(s,id);if(q&&q.viaje?.fase!=='va')v.mira=q.sitio?q.sitio.x:q.x+(esCruce(q.lugar)?0:q.lugar==='detras'?5:-5);}
  function menu(a){
    const s=estado(),[k,q,...x]=a.split(':');
    switch(k){
      case 'ficha':elegido=elegido===q?'':q;refresca();break;
      case 'g':({plan,id:elegido}=cambiaPlan(s,plan,elegido,q,...x));sonar('paper');refresca();break;
      case 'sitio':{const l=[q,...x].join(':');if(!s.mando.listo){if(elegido){({plan}=cambiaPlan(s,plan,elegido,'lugar',l));sonar('paper');refresca();}}else if(sel&&hacer('trasladar',sel,l)){sonar('talk');panel='';}break;}
      case 'empieza':hacer('desplegar',plan);P.cerrar();sel='';v.mira=block(s,'cabeza').x-4;sonar('shield');break;
      case 'arma':poniendo=false;if(arma===q)bajar();else if(sel&&!noDispara(s,equipo(s,sel),q)){arma=q;panel='';punto=null;mirar(sel);}break;
      case 'equipo':panel='';poniendo=false;bajar();if(sel===q)mirar(q);else {sel=q;mirar(q);}break;
      case 'orden':if(sel&&hacer('mandar',sel,q)){sonar('talk');if(q==='relevar')sel='';}break;
      case 'agentes':if(sel)P.abrir(agentesHtml(s,sel),'x','wide');break;
      case 'panel':poniendo=false;panel=panel===q?'':q;if(q==='disolver'&&!salidas.size)s.mando.salidas.forEach((_,i)=>{if(!cerrada(s,i))salidas.add(i);});break;
      case 'salida':salidas.has(+q)?salidas.delete(+q):salidas.add(+q);break;
      case 'lugar':bajar();poniendo=true;panel='';break;
      case 'custodia':if(hacer('custodiar',q))sonar('talk');break;
      case 'disuelve':if(hacer('disolver',[...salidas]))panel='';break;
      case 'dile':if(hacer('dialogar',q)){panel='';v.mira=block(s,'cabeza').x-3;}break;
      case 'radio':P.abrir('<h2>'+tr('La radio')+'</h2>'+(s.mando.campana?.consigna?'<p>'+tr('Lo que les has dicho antes de salir:')+'</p>'+consignaHtml(s.level,s.mando.campana.consigna):'')+'<div class="tu-diario">'+s.mando.aviso.map(linea).join('')+'</div><div class="choices pie">'+boton('close',tr('Volver a la calle'))+'</div>','x');break;
      case 'contesta':hacer('contestar',+q);break;
      case 'puerta':if(hacer('puerta',q)&&q!=='leer')panel='';break;
      case 'pausa':quieta=!quieta;sonar('paper');break;
      case 'luces':hacer('luces',!sirenas(s));break;
      case 'veloz':rapido=rapido%3+1;break;
    }
    pinta();if(k==='equipo')$('#tu-equipos .on')?.scrollIntoView({inline:'nearest',block:'nearest'});
  }
  const lienzo=document.getElementById('stage');
  lienzo.addEventListener('pointerdown',q=>{if(!vivo||P.modal||q.button)return;lienzo.setPointerCapture?.(q.pointerId);if(arma)apunta(q.clientX,q.clientY);dedo={id:q.pointerId,x:q.clientX,y:q.clientY,m:v.mira??0,va:false};});
  lienzo.addEventListener('pointermove',q=>{if(arma&&vivo&&!P.modal){if(!dedo||q.pointerId===dedo.id)apunta(q.clientX,q.clientY);return;}if(!dedo||q.pointerId!==dedo.id)return;const d=q.clientX-dedo.x;if(Math.abs(d)>7)dedo.va=true;if(dedo.va)mover(dedo.m-d*(v.span||20)/innerWidth);});
  lienzo.addEventListener('pointerup',q=>{
    if(!dedo||q.pointerId!==dedo.id)return;const va=dedo.va;dedo=null;if(arma&&vivo&&!P.modal){apunta(q.clientX,q.clientY);if(!quieta)hacer('disparar',sel,arma,...punto);pinta();return;}if(va||!vivo||P.modal)return;const s=estado();
    if(poniendo){const w=scene.mundo(q.clientX,q.clientY),mal=noLugar(s,w.x-1.5);if(mal){aviso={text:mal,kind:'mal',q:3};sonar('bad');}else if(hacer('custodiar','lugar',w.x-1.5,w.y)){poniendo=false;panel='detenidos';}pinta();return;}
    const r=scene.tocar(s,q.clientX,q.clientY,true);
    if(r?.k==='agente'&&r.o.equipo){sel=r.o.equipo;panel='';}else {sel='';panel='';}pinta();
  });
  lienzo.addEventListener('pointercancel',()=>{dedo=null;});
  lienzo.addEventListener('wheel',q=>{if(vivo&&!P.modal){v.zoom=clamp(v.zoom*(q.deltaY>0?.92:1.08),.45,1.3);q.preventDefault();}},{passive:false});
  $('#tu-mapa').addEventListener('click',q=>{const r=$('#tu-mapa svg').getBoundingClientRect(),d=$('#tu-mapa').dataset;{const f=clamp((q.clientX-r.left)/r.width,0,1);mover(f<+d.z?d.x0*(1-f/d.z):(f-d.z)/(1-d.z)*d.x1);}});
  const mover=x=>{v.mira=clamp(x,atras(estado()),LEVELS[estado().level].length);};
  const teclas=new Set();
  addEventListener('keyup',q=>teclas.delete(q.code));
  addEventListener('keydown',q=>{
    if(!vivo||P.modal||q.target.closest?.('input'))return;const n=/^Digit([1-9])$/.exec(q.code);if(n){const q=estado().mando.equipos[n[1]-1];if(q)menu('equipo:'+q.id);return;}
    if(q.code==='KeyP'||q.code==='Space'){q.preventDefault();menu('pausa');}else if(q.code==='Escape'){if(arma){bajar();pinta();}else if(panel||sel||poniendo){panel='';sel='';poniendo=false;pinta();}else P.accion('pausa');}else teclas.add(q.code);
  });
  return {menu,activo,
    abre(guardado=null){const s=estado();vivo=true;sel=panel=elegido='';bajar();salidas=new Set();quieta=poniendo=false;rapido=1;visto=s.mando.aviso[0]?.n||0;aviso=null;plan=saneaPlan(guardado||s.mando.plan,s.mando.gente,s.mando.salidas.length,s.mando.max);v.yo='nadie';v.limpio=false;v.zoom=innerWidth<innerHeight?.7:.85;v.mira=block(s,'cabeza').x-4;for(const k in ultimo)delete ultimo[k];e.hidden=false;document.body.classList.add('de-turno');scene.ir?.(v.mira);if(!s.mando.listo&&LEVELS[s.level].tutorial)hacer('desplegar',plan);if(s.mando.listo)P.cerrar();else abrePlan();pinta();},
    cierra(){if(!vivo)return;vivo=false;bajar();e.hidden=true;v.yo='';v.equipo='';document.body.classList.remove('de-turno');},
    fotograma(dt){
      if(!vivo)return;v.equipo=sel;{const s=estado(),q=arma&&equipo(s,sel);v.tiro=q&&!P.modal?punteria(s,sel,arma,...(punto||[q.x+(q.lugar==='detras'?1:-1)*ALCANZA[arma]*.5,3.2])):null;}e.classList.toggle('tapado',!!P.modal);const l=(teclas.has('KeyD')||teclas.has('ArrowRight')?1:0)-(teclas.has('KeyA')||teclas.has('ArrowLeft')?1:0);if(l&&!P.modal)mover((v.mira??0)+l*22*dt);if(P.modal)teclas.clear();
      if(aviso&&activo()&&(aviso.q-=dt)<0)aviso=null;pulso+=dt;if(pulso>.12){pulso=0;pinta();}rotulos();
      const alto=innerHeight-Math.min($('#tu-ordenes').getBoundingClientRect().top||innerHeight,$('#tu-equipos').getBoundingClientRect().top||innerHeight);v.abajo=innerWidth<innerHeight?alto-6:Math.min(alto*.55,110);
    },
    get velocidad(){return rapido;},get plan(){return plan;},get vivo(){return vivo;},get quieta(){return quieta;}};
}
