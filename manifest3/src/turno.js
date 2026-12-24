import {LEVELS} from './levels.js';
import {AGENTES,EQUIPOS,TEMPLES} from './agentes.js';
import {block,column,total,clamp} from './nucleo.js';
import {boton,esc} from './ficha.js';
import {retrato} from './figura.js';
import {planoSvg} from './plano.js';
import {RUTAS} from './rutas.js';
import {LUGARES,NOMBRE_LUGAR,FURGONES,PLAZO,AVISAN,PUEDE,saneaPlan,medidas,equipo,deEquipo,nombreDe,opcionesCharla,puedeHablar,parte} from './mando.js';
const ORDENES=[['acompanar','Acompañar'],['linea','Formar línea'],['retirar','Retirarse'],['relevar','Pedir relevo'],['cargar','Cargar']];
const HACE={acompanar:'Acompaña',linea:'En línea',retirar:'Se aparta',cargar:'Carga'};
const EXPLICA={detras:'Sigue a la mani. Es lo normal.',delante:'Cierra el paso a la plaza.',reserva:'Descansa y releva a quien se canse.'};
const BARRAS=[['animo','Ánimo','a'],['miedo','Miedo','d'],['cansancio','Cansancio','c'],['rabia','Rabia','r']];
const FONDO=['#a9b3b8','#c9b98d','#b3a88f'],caras=new Map();
const cara=id=>{if(!caras.has(id))caras.set(id,retrato(id,120,136,'policia',{fondo:FONDO[+id.slice(1)%3],descubierta:true}).toDataURL('image/png'));return caras.get(id);};
const barras=(m,textos=true)=>'<div class="tu-barras">'+BARRAS.map(([k,t,c])=>'<span title="'+t+'">'+(textos?'<em>'+t+'</em>':'')+'<i class="meter '+c+'" role="img" aria-label="'+t+': '+Math.round(m[k])+' de 100"><i style="width:'+Math.round(m[k])+'%"></i></i></span>').join('')+'</div>';
const reloj=t=>{const n=Math.max(0,Math.ceil(t));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
const lista=l=>l.join(', ').replace(/, ([^,]*)$/,' y $1');
export function despliegueHtml(s,plan,elegido){
  const L=LEVELS[s.level],m=s.mando,X=x=>4+x/L.length*92,zona={detras:X(24),delante:X(L.cordon),reserva:X(L.cordon+24)},en=l=>EQUIPOS.filter(e=>plan[e.id]===l);
  const mapa=planoSvg(RUTAS[s.level],{ciudad:L.ciudad||'valencia',eleccion:s.route,x:L.start,W:560,H:210,letras:true,fin:{x:L.plaza.x,to:L.plaza.to,rotulo:'LA PLAZA'}});
  return '<h2>¿Dónde pones a tu gente?</h2><p>Eres la capitana Ferrer. Bajan '+total(s)+' personas hacia la plaza de la Vila y tienes cinco equipos de seis agentes.</p>'+
    '<div class="tu-plan"><div class="tu-plano">'+mapa+'</div><div class="tu-saber"><h3>Quién viene</h3><p>'+column(s).map(b=>'<span><b>'+b.n+'</b> '+esc(({cabeza:'en la pancarta de cabeza',sindicato:'del sindicato, con su camión',vecindario:'del vecindario',batucada:'de la batucada',instituto:'del instituto'})[b.kind]||b.kind)+'</span>').join('')+'</p><h3>Por dónde puede salir la gente</h3><p>'+esc(lista(m.salidas.map(q=>q.name)))+'. A los lados no se pone a nadie: esas calles quedan libres.</p></div></div>'+
    '<div class="tu-zonas">'+LUGARES.map(l=>'<div class="tu-zona"><button data-a="turno:zona:'+l+'"'+(elegido?' class="espera"':'')+'><b>'+NOMBRE_LUGAR[l]+'</b><small>'+EXPLICA[l]+'</small></button><div class="tu-fichas">'+en(l).map(e=>'<button data-a="turno:ficha:'+e.id+'" class="'+(elegido===e.id?'on':'')+'" aria-pressed="'+(elegido===e.id)+'"><img src="'+cara('m'+EQUIPOS.indexOf(e)*6)+'" alt=""><span>'+e.name+'</span></button>').join('')+'</div><div class="tu-furgon"><button data-a="turno:furgon:'+l+':-1" aria-label="Quitar un furgón de '+NOMBRE_LUGAR[l]+'"'+(plan.furgones[l]?'':' disabled')+'>−</button><span><b>'+plan.furgones[l]+'</b> '+(plan.furgones[l]===1?'furgón':'furgones')+'</span><button data-a="turno:furgon:'+l+':1" aria-label="Poner un furgón en '+NOMBRE_LUGAR[l]+'"'+(l==='reserva'&&plan.furgones[l]===FURGONES||l!=='reserva'&&!plan.furgones.reserva&&!plan.furgones[l==='detras'?'delante':'detras']?' disabled':'')+'>+</button></div></div>').join('')+'</div>'+
    '<p class="tu-pista">'+(elegido?'Ahora pulsa el sitio adonde va el '+nombreDe(elegido).toLowerCase().replace(/ de (.)/,(q,a)=>' de '+a.toUpperCase())+'.':'Pulsa un equipo y después el sitio adonde va. Junto a un furgón se descansa antes, pero verlo cerca pone nerviosa a la gente.')+'</p>'+
    '<div class="choices row pie">'+boton('turno:empieza','Empezar el turno')+boton('menu','Volver a la portada','','alt')+'</div>';
}
export function ponFurgon(plan,l,d){
  const f={...plan.furgones};if(d<0&&f[l]>0){f[l]--;f[l==='reserva'?'detras':'reserva']++;}
  else if(d>0){const de=['reserva','delante','detras'].find(q=>q!==l&&f[q]>0);if(de){f[de]--;f[l]++;}}return {...plan,furgones:f};
}
export function parteHtml(s){
  const p=parte(s);
  return '<h2>La vuelta al cuartel</h2><p class="quote">'+esc(p.orden)+'</p><div class="tally">'+p.cifras.map(([n,t])=>'<span><b>'+n+'</b>'+t+'</span>').join('')+'</div>'+
    EQUIPOS.map(e=>'<h3>'+e.name+'</h3><div class="tu-vuelta">'+p.gente.filter(g=>g.equipo===e.id).map(g=>'<div class="'+(g.mal?'mal':'')+'"><img src="'+cara(g.id)+'" alt=""><span><b>'+esc(g.name)+'</b>'+esc(g.texto)+'</span></div>').join('')+'</div>').join('')+
    '<div class="choices row pie">'+boton('restart','Repetir el turno')+boton('menu','Portada','','alt')+'</div>';
}
function agentesHtml(s,id){
  const e=equipo(s,id);
  return '<h2>'+nombreDe(id)+'</h2><p>'+NOMBRE_LUGAR[e.lugar]+'. '+HACE[e.orden]+'.</p><div class="tu-gente">'+deEquipo(s,id).map(c=>{const A=AGENTES[c.id],T=TEMPLES[A.temple],como=c.baja==='deja'?'Ha dejado el escudo':c.herido||c.baja?'En el hospital':c.huye>0?'Se ha apartado, con miedo':c.pega?'Ha pegado sin orden':c.insultos>18?'Lleva un rato oyendo insultos':'En su puesto';
    return '<div class="'+(c.herido||c.baja?'fuera':'')+'"><img src="'+cara(c.id)+'" alt=""><div><b>'+esc(A.name)+', '+A.age+'</b><small>'+como+'</small><p>'+esc(A.frase)+'</p><small><b>'+T.name+'.</b> '+T.ayuda+'</small>'+(c.herido||c.baja?'':barras(c))+'</div></div>';}).join('')+'</div><div class="choices pie">'+boton('close','Volver a la calle')+'</div>';
}
export function crearTurno({scene,estado,hacer,v,P,sonar=()=>{},empezar}){
  const e=document.createElement('section');e.id='turno';e.hidden=true;e.setAttribute('aria-label','Al mando de la policía');
  e.innerHTML='<div id="tu-orden" class="papel"></div><div id="tu-aviso" role="status"></div><div id="tu-mapa" class="papel"></div><div id="tu-sistema"><button data-a="turno:pausa" id="tu-pausa"></button><button data-a="turno:veloz" id="tu-veloz"></button><button data-a="pausa">Menú</button></div><div id="tu-rotulos"></div><div id="tu-panel" class="papel" hidden></div><div id="tu-ordenes"></div><div id="tu-equipos"></div>';
  document.body.insertBefore(e,document.getElementById('veil'));
  const $=q=>e.querySelector(q),ultimo={};let vivo=false,sel='',panel='',plan=null,elegido='',salidas=new Set(),pulso=0,quieta=false,rapido=1,visto=0,dedo=null,aviso=null,tocando=false;
  const poner=(q,h)=>{if(tocando&&['#tu-ordenes','#tu-equipos','#tu-panel','#tu-rotulos'].includes(q))return;if(ultimo[q]!==h){ultimo[q]=h;$(q).innerHTML=h;}};
  e.addEventListener('pointerdown',()=>{tocando=true;},true);for(const k of ['pointerup','pointercancel'])addEventListener(k,()=>setTimeout(()=>{tocando=false;},40),true);
  const activo=()=>vivo&&!P.modal&&!quieta;
  function pinta(){
    const s=estado();if(!vivo||!s?.mando?.listo)return;const m=s.mando,o=m.orden,falta=!s.open&&LEVELS[s.level].cordon-block(s,'cabeza').x;
    const texto=m.disuelve?m.disuelve.fase==='aviso'?'Megafonía. Empujáis en '+Math.max(1,Math.ceil(AVISAN-m.disuelve.t))+' s':'La gente sale por '+lista(m.disuelve.salidas.map(q=>q.name)):s.open?'La mani entra en la plaza':m.vuelven?'Leen el manifiesto y se van':({camino:falta>6?'Que nadie entre en la plaza':'La mani está ante el cordón',disolver:'Disuelva la manifestación',insiste:'Disuélvala. Es una orden'})[o.k]||'Delegación ha colgado';
    const plazo=!m.disuelve&&!s.open&&!m.vuelven&&(o.k==='disolver'?PLAZO-o.t:o.k==='insiste'?45-o.t:0);
    poner('#tu-orden','<small>'+(m.disuelve||s.open||m.vuelven?'En la calle':'Delegación ordena')+'</small><h1>'+esc(texto)+'</h1>'+(plazo?'<b class="tu-plazo">'+reloj(plazo)+'</b>':falta>6&&!m.disuelve?'<p>Llega en '+Math.ceil(falta)+' m</p>':'')+'<label>Tensión<i class="meter d"><i style="width:'+Math.round(s.tension)+'%"></i></i></label>');
    const a=m.aviso[0];if(a&&a.n!==visto){visto=a.n;aviso={...a,q:5};sonar(a.kind==='mal'?'bad':a.kind==='bien'?'join':'goal');}
    poner('#tu-aviso',aviso?'<p class="'+aviso.kind+'">'+esc(aviso.text)+'</p>':'');
    poner('#tu-pausa',quieta?'Seguir':'Parar');poner('#tu-veloz','×'+rapido);$('#tu-pausa').classList.toggle('on',quieta);
    poner('#tu-equipos',m.equipos.map(q=>{const w=medidas(s,q.id),bajas=6-w.n;return '<button data-a="turno:equipo:'+q.id+'" class="papel '+(sel===q.id?'on':'')+(w.n&&(w.miedo>60||w.rabia>60||w.cansancio>80)?' alerta':'')+'" aria-pressed="'+(sel===q.id)+'"><span class="tu-nombre"><b>'+nombreDe(q.id).replace('Equipo de ','')+'</b><small>'+NOMBRE_LUGAR[q.sitio?'reserva':q.lugar].replace('Reserva',q.sitio?'Empuja':'Reserva')+(q.lugar==='reserva'?'':' · '+HACE[q.orden])+'</small></span>'+(bajas?'<i class="tu-bajas" aria-label="'+bajas+' menos">−'+bajas+'</i>':'')+barras(w)+'</button>';}).join(''));
    const q=sel&&equipo(s,sel);if(!q)sel='';
    const no=puedeHablar(s);
    poner('#tu-ordenes',(q?ORDENES.map(([k,t])=>{const mal=PUEDE[k](s,q),ya=q.orden===k&&q.lugar!=='reserva';return '<button data-a="turno:orden:'+k+'" class="'+(ya?'on ':'')+(k==='cargar'?'fuerte':'')+'"'+(mal||ya||m.disuelve&&q.sitio?' disabled':'')+' title="'+esc(mal)+'">'+t+'</button>';}).join('')+'<button data-a="turno:agentes" class="alt">Ver agentes</button>':'<p>'+(quieta?'En pausa. Puedes dar órdenes.':'Elige un equipo para darle una orden')+'</p>')+
      '<button data-a="turno:panel:hablar" class="tu-voz'+(panel==='hablar'?' on':'')+'"'+(no||s.open||m.vuelven?' disabled':'')+' title="'+esc(no)+'">Hablar con Eli</button>'+(s.open||m.vuelven?'':'<button data-a="turno:panel:disolver" class="tu-voz'+(panel==='disolver'?' on':'')+'"'+(m.disuelve?' disabled':'')+'>Disolver</button>'));
    if(panel==='hablar'&&(no||s.open)||panel==='disolver'&&m.disuelve)panel='';$('#tu-panel').hidden=!panel;
    if(panel==='hablar')poner('#tu-panel','<h3>Eli lleva la cabeza de la mani</h3><div class="choices">'+opcionesCharla(s).map(q=>boton('turno:dile:'+q.id,q.texto,q.nota)).join('')+'</div>');
    if(panel==='disolver')poner('#tu-panel','<h3>¿Por dónde dejas salir a la gente?</h3><p>Hace falta una calle libre como mínimo. Cuantas más haya, menos gente cae al salir.</p><div class="tu-salidas">'+m.salidas.map((q,i)=>'<button data-a="turno:salida:'+i+'" class="'+(salidas.has(i)?'on':'')+'" aria-pressed="'+salidas.has(i)+'">'+(salidas.has(i)?'✓ ':'')+esc(q.name)+'</button>').join('')+'</div><div class="choices">'+boton('turno:disuelve','Dar la orden','La reserva entra por los lados y empuja hacia esas calles.','',!salidas.size)+'</div>');
    mapa(s);
  }
  function mapa(s){
    const m=s.mando,L=LEVELS[s.level],b=column(s),x0=Math.min(b[b.length-1].x-b[b.length-1].len-24,s.vans.reduce((n,q)=>Math.min(n,q.x),99)-3),x1=L.length,W=300,X=x=>((x-x0)/(x1-x0)*W).toFixed(1);
    const color={cabeza:'#b7392f',sindicato:'#d8803a',vecindario:'#8a7a98',batucada:'#e3b75c',instituto:'#5fa89f'};
    poner('#tu-mapa','<svg viewBox="0 0 '+W+' 64" role="img" aria-label="La calle, de la cola a la plaza"><rect x="0" y="22" width="'+W+'" height="20" fill="#25201f22"/><rect x="'+X(L.plaza.x)+'" y="14" width="'+(X(L.plaza.to)-X(L.plaza.x))+'" height="36" fill="#e3b75c"/><text x="'+X((L.plaza.x+L.plaza.to)/2)+'" y="61">Plaza</text>'+
      m.salidas.map((q,i)=>'<rect x="'+(X(q.x)-3)+'" y="'+(q.lado==='frente'?42:8)+'" width="6" height="14" fill="'+(m.disuelve?.salidas.some(w=>w.x===q.x)||panel==='disolver'&&salidas.has(i)?'#7d8b4d':'#25201f44')+'"/>').join('')+
      b.map(q=>'<rect x="'+X(q.x-q.len)+'" y="24" width="'+Math.max(2,X(q.x)-X(q.x-q.len)-1)+'" height="16" fill="'+(color[q.kind]||'#8a7a98')+'"/>').join('')+
      s.vans.map(q=>'<rect x="'+(X(q.x)-4)+'" y="'+(q.y>3?35:23)+'" width="8" height="5" fill="#1b2f42"/>').join('')+
      m.equipos.filter(q=>medidas(s,q.id).n).map(q=>{const x=q.sitio?q.sitio.x:q.x,y=q.sitio?q.sitio.y<3?20:44:32;return '<rect x="'+(X(x)-2.5)+'" y="'+(y-(q.sitio?3:11))+'" width="5" height="'+(q.sitio?6:22)+'" fill="#2d5b80" stroke="'+(sel===q.id?'#fff':'none')+'" stroke-width="2"/>';}).join('')+
      '<rect x="'+X(clamp(v.cam??0,x0,x1)-(v.span||20)/2)+'" y="4" width="'+((v.span||20)/(x1-x0)*W).toFixed(1)+'" height="50" fill="none" stroke="#25201f" stroke-width="2"/></svg><small><b>'+total(s)+'</b> personas en la calle</small>');
    e.querySelector('#tu-mapa').dataset.x0=x0;e.querySelector('#tu-mapa').dataset.x1=x1;
  }
  function rotulos(){
    const s=estado(),m=s?.mando;if(!m?.listo)return;const vis=activo()||quieta&&!P.modal;$('#tu-rotulos').hidden=!vis||!(scene.cargando>=1);if(!vis)return;
    const l=[];for(const q of m.equipos){const g=deEquipo(s,q.id).filter(c=>!c.fuera&&!c.herido);if(!g.length)continue;const x=g.reduce((n,c)=>n+c.x,0)/g.length,[X,Y]=scene.pantalla(x,.8),alto=scene.alto({y:.8});if(X<-30||X>innerWidth+30)continue;l.push({id:q.id,X,Y:Y-alto-8});}
    l.sort((a,b)=>a.X-b.X);l.forEach((q,i)=>{for(let j=0;j<i;j++)if(Math.abs(l[j].X-q.X)<84&&Math.abs(l[j].Y-q.Y)<26)q.Y=l[j].Y-28;});
    poner('#tu-rotulos',l.map(q=>'<button tabindex="-1" data-a="turno:equipo:'+q.id+'" data-r="'+q.id+'" class="'+(sel===q.id?'on':'')+'">'+nombreDe(q.id).replace('Equipo de ','')+'</button>').join(''));
    for(const b of $('#tu-rotulos').children){const q=l.find(q=>q.id===b.dataset.r);if(q)b.style.transform='translate('+Math.round(q.X-b.offsetWidth/2)+'px,'+Math.round(q.Y)+'px)';}
  }
  const abrePlan=()=>{P.abrir(despliegueHtml(estado(),plan,elegido),'despliegue','wide');};
  const refresca=()=>{const y=document.querySelector('#modal').scrollTop;abrePlan();document.querySelector('#modal').scrollTop=y;};
  function mirar(id){const s=estado(),q=equipo(s,id);if(q)v.mira=q.sitio?q.sitio.x:q.x+(q.lugar==='detras'?5:-5);}
  function menu(a){
    const s=estado(),[k,q,n]=a.split(':');
    switch(k){
      case 'ficha':elegido=elegido===q?'':q;refresca();break;
      case 'zona':if(elegido){plan={...plan,[elegido]:q};elegido='';sonar('paper');}refresca();break;
      case 'furgon':plan=ponFurgon(plan,q,+n);refresca();break;
      case 'empieza':hacer('desplegar',plan);P.cerrar();sel='';v.mira=block(s,'cabeza').x-4;sonar('shield');break;
      case 'equipo':panel='';if(sel===q)mirar(q);else {sel=q;mirar(q);}break;
      case 'orden':if(sel&&hacer('mandar',sel,q)){sonar('talk');if(q==='relevar')sel='';}break;
      case 'agentes':if(sel)P.abrir(agentesHtml(s,sel),'x','wide');break;
      case 'panel':panel=panel===q?'':q;if(q==='disolver'&&!salidas.size)s.mando.salidas.forEach((_,i)=>salidas.add(i));break;
      case 'salida':salidas.has(+q)?salidas.delete(+q):salidas.add(+q);break;
      case 'disuelve':if(hacer('disolver',[...salidas]))panel='';break;
      case 'dile':if(hacer('dialogar',q)){panel='';v.mira=block(s,'cabeza').x-3;}break;
      case 'pausa':quieta=!quieta;sonar('paper');break;
      case 'veloz':rapido=rapido%3+1;break;
    }
    pinta();
  }
  const lienzo=document.getElementById('stage');
  lienzo.addEventListener('pointerdown',q=>{if(!vivo||P.modal||q.button)return;lienzo.setPointerCapture?.(q.pointerId);dedo={id:q.pointerId,x:q.clientX,y:q.clientY,m:v.mira??0,va:false};});
  lienzo.addEventListener('pointermove',q=>{if(!dedo||q.pointerId!==dedo.id)return;const d=q.clientX-dedo.x;if(Math.abs(d)>7)dedo.va=true;if(dedo.va)mover(dedo.m-d*(v.span||20)/innerWidth);});
  lienzo.addEventListener('pointerup',q=>{
    if(!dedo||q.pointerId!==dedo.id)return;const va=dedo.va;dedo=null;if(va||!vivo||P.modal)return;const s=estado(),r=scene.tocar(s,q.clientX,q.clientY,true);
    if(r?.k==='agente'&&r.o.equipo){sel=r.o.equipo;panel='';}else {sel='';panel='';}pinta();
  });
  lienzo.addEventListener('pointercancel',()=>{dedo=null;});
  lienzo.addEventListener('wheel',q=>{if(vivo&&!P.modal){v.zoom=clamp(v.zoom*(q.deltaY>0?.92:1.08),.45,1.3);q.preventDefault();}},{passive:false});
  $('#tu-mapa').addEventListener('click',q=>{const r=$('#tu-mapa svg').getBoundingClientRect(),d=$('#tu-mapa').dataset;mover(+d.x0+clamp((q.clientX-r.left)/r.width,0,1)*(d.x1-d.x0));});
  const mover=x=>{v.mira=clamp(x,-14,LEVELS[estado().level].length);};
  const teclas=new Set();
  addEventListener('keyup',q=>teclas.delete(q.code));
  addEventListener('keydown',q=>{
    if(!vivo||P.modal||q.target.closest?.('input'))return;const n=/^Digit([1-5])$/.exec(q.code);if(n){menu('equipo:'+EQUIPOS[n[1]-1].id);return;}
    if(q.code==='KeyP'||q.code==='Space'){q.preventDefault();menu('pausa');}else if(q.code==='Escape'){if(panel||sel){panel='';sel='';pinta();}else P.accion('pausa');}else teclas.add(q.code);
  });
  return {menu,activo,
    abre(guardado=null){const s=estado();vivo=true;sel=panel=elegido='';salidas=new Set();quieta=false;rapido=1;visto=s.mando.aviso[0]?.n||0;aviso=null;plan=saneaPlan(guardado||s.mando.plan);v.yo='nadie';v.limpio=false;v.zoom=innerWidth<innerHeight?.7:.85;v.mira=block(s,'cabeza').x-4;for(const k in ultimo)delete ultimo[k];e.hidden=false;document.body.classList.add('de-turno');scene.ir?.(v.mira);if(s.mando.listo)P.cerrar();else abrePlan();pinta();},
    cierra(){if(!vivo)return;vivo=false;e.hidden=true;v.yo='';v.equipo='';document.body.classList.remove('de-turno');},
    fotograma(dt){
      if(!vivo)return;v.equipo=sel;e.classList.toggle('tapado',!!P.modal);const l=(teclas.has('KeyD')||teclas.has('ArrowRight')?1:0)-(teclas.has('KeyA')||teclas.has('ArrowLeft')?1:0);if(l&&!P.modal)mover((v.mira??0)+l*22*dt);if(P.modal)teclas.clear();
      if(aviso&&activo()&&(aviso.q-=dt)<0)aviso=null;pulso+=dt;if(pulso>.12){pulso=0;pinta();}rotulos();
      const alto=innerHeight-Math.min($('#tu-ordenes').getBoundingClientRect().top||innerHeight,$('#tu-equipos').getBoundingClientRect().top||innerHeight);v.abajo=innerWidth<innerHeight?alto-6:Math.min(alto*.55,110);
    },
    get velocidad(){return rapido;},get plan(){return plan;},get vivo(){return vivo;},get quieta(){return quieta;}};
}
