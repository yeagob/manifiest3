import {FACHADA} from './seccion.js';
import {lead,get,block,able,mine,total,mid,nameOf,atHead,separada,meta,llegada,enMeta,gap} from './nucleo.js';
import {LLEVAR} from './policia.js';
import {who} from './gente.js';
import {near,leads,following,chants,conMusica} from './sim.js';
import {sirve,opciones,cosaDe,clave,lugar,destino,evaluar,listo,cosasCerca} from './cosas.js';
import {USOS,puedeUsar,dianas,enLaAcera,sinDianas} from './usos.js';
import {apuntar,caida,enOrden} from './lanzamiento.js';
import {arrojadizo} from './mobiliario.js';
import {stage} from './etapas.js';
import {frentes} from './desalojo.js';
import {mini,ficha,tuya,persona,esc} from './ficha.js';
import {LEVELS} from './levels.js';
import {escuchaCruce} from './cruce.js';
import {pintarMani,mapaGrande,queda,AVISO,rutaDibujada,tienePlano,bloqueEn,xEn} from './mapa.js';
import {enCabeza,pancartaHtml,lemaActual} from './pancarta.js';
import {iconosDe} from './estados.js';
import {makeControl} from './control.js';
import {makeArrastre} from './arrastrar.js';
import {suceso,charla,pausa,ayuda} from './ui.js';
import {movil,pestanaDe} from './movil.js';
import {guia,abierto} from './guia.js';
import {sanear,fijar,anotar,orden,propias,barra,DE_VOZ,DE_GRUPO,HUECOS} from './fijadas.js';
import {cara,icono} from './ficha.js';
import {leer as leerRedes,redes,cuenta,llevaMovil} from './redes.js';
import {tr,region} from './idioma.js';
const $=q=>document.querySelector(q);
const PIEZAS=['mapa','ritmo','objetos','medidas','companeria','volver'],CIERRA={mapa:'mapa',saltar:'mapa',pedir:'pedir',gente:'gente',volver:'volver'};
const PARADAS=new Set(['lanza','ans','dejar','dar','soltar','ir','cosa','relevo','usar','atender','llamar','accion','compartir','hablar','coger','hacer','pedir','grito','gente','volver']);
const ICONO={reloj:'<svg class="trazo" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/></svg>',pausa:'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',sigue:'<svg viewBox="0 0 24 24"><path d="M6 3l14 9-14 9z"/></svg>'};
const APRETAR=450,LEJOS=24;
export function makePantalla({scene,estado,hacer,v,menu=()=>{},sonar=()=>{},camara=null,ojos=null,dron=null,recordar={get:()=>null,set:()=>{}}}){
  const lienzo=$('#stage'),ultimo={};let modal='',vista='',juego=false,evVisto=null,elegida='',viendo=false,leyendo=0,sobreP=false,pedir=false,mapaAbierto=false,bloque='',velocidad=1,cosa=null,usando='',puntos=[],recado=null,recientes=[],apretado=false,fijo=false,leidoHasta=-1,objetivo='',destaca=0,manejo='',cambio=0,fuera=false,dicho='',quieta=false,mano=null,tras=0,tiempos=!!recordar.get('tiempo'),freno=0,fijadas=sanear(recordar.get('fijadas'));
  Object.assign(v,{zoom:v.zoom??1,mira:v.mira??null,sobre:'',marca:null,tactil:matchMedia('(pointer:coarse)').matches});
  const MOVEDIZAS=['#acciones','#marcadas','#etiqueta','#yo','#otra','#pedir'];let pulsando=false;
  addEventListener('pointerdown',e=>{pulsando=!!e.target.closest?.(MOVEDIZAS.join());},true);for(const k of ['pointerup','pointercancel'])addEventListener(k,()=>setTimeout(()=>{pulsando=false;},40),true);
  const poner=(q,h)=>{if(pulsando&&MOVEDIZAS.includes(q))return;if(ultimo[q]!==h){ultimo[q]=h;$(q).innerHTML=h;}};
  const activo=()=>juego&&!modal&&!camara?.abierta&&!dron?.abierto&&!ojos?.para&&!estado().ev&&!estado().ended;
  const control=makeControl({lienzo,scene,estado,hacer,v,activo,al:{quieta:()=>quieta,sirve:q=>sirve(estado(),q),cosa:q=>{if(!sirve(estado(),q))return false;elegida='';cosa=cosa&&clave(estado(),cosa)===clave(estado(),q)?null:q;pintar();return true;},apuntando:()=>!!usando,apunta,lanzando,punta:(X,Y)=>{mano=[X,Y];},lanza,elegir,leer,llevar,tecla,teclaModal,tocado:despejar,soltar(){const si=!!elegida||!!cosa;elegida='';cosa=null;if(si)pintar();return si;}}});
  makeArrastre({raiz:$('#yo'),lienzo,scene,estado,activo:()=>activo()&&!quieta,abrir:(h,n,c)=>abrir(h,n,c)});
  if(ojos)makeArrastre({raiz:ojos.e,lienzo,scene,estado,activo:()=>juego&&!quieta&&!modal&&ojos.tocable&&!estado().ev&&!estado().ended,abrir:(h,n,c)=>abrir(h,n,c),cara:'[data-a^="ojos:mira:"]',apunta:ojos.apunta,destaca:ojos.destaca});
  function abrir(html,nombre='x',css=''){modal=nombre;$('#modal').innerHTML=html;$('#modal').className=css;$('#veil').className=css.includes('portada')?'portada':'';$('#veil').hidden=false;$('#modal').scrollTop=0;control.quieto();sonar('paper');$('#modal button:not([disabled])')?.focus({preventScroll:true});}
  function cerrar(){modal='';vista='';$('#veil').hidden=true;$('#modal').innerHTML='';lienzo.focus({preventScroll:true});}
  function despejar(){const si=pedir||mapaAbierto;pedir=false;if(mapaAbierto)mapa(false);else if(si)pintar();return si;}
  function salir(){
    if(!juego){if(modal!=='intro')menu('escape');return;}
    if(modal==='ev'){if(hacer('dejar')){cerrar();evVisto=null;}else {const m=$('#modal');m.classList.remove('responde');void m.offsetWidth;m.classList.add('responde');}}else cerrar();pintar();
  }
  const avisa=t=>{recado={t:5,text:t};};
  function hazlo(q,id){
    const s=estado(),p=lead(s);usando='';cosa=null;elegida='';pedir=false;if(!p)return;const e=evaluar(s,p,q,id);
    if(!e.si){avisa(e.no?e.no+'.':tr('Ahora no se puede.'));return;}if(p.act||s.talk){avisa(tr('Termina antes lo que estás haciendo.'));return;}
    v.mira=null;control.irCosa(destino(s,q,p),()=>listo(estado(),q,id),()=>{
      const ok=id==='coger'?hacer('coger'):hacer('accion',id,clave(estado(),q));if(ok===false)avisa(tr('No se ha podido. Prueba otra vez.'));else {usada('hacer:'+id);sonar('paper');}pintar();
    });
  }
  function apunta(q,w){
    const s=estado(),u=USOS[usando],p=lead(s);if(!u||!p)return;const l=q.k==='suelo'?[{k:'calzada',o:{x:w.x,y:Math.max(2.4,w.y)}}]:['local','muro'].includes(q.k)?[q,{k:'fachada',o:{x:q.x,y:FACHADA}}]:[q];
    for(const c of l)if(u.en.includes(c.k))for(const id of u.ids)if(evaluar(s,p,c,id).si){hazlo(c,id);pintar();return;}
    avisa(tr('Ahí no se puede. Prueba en lo que está marcado.'));pintar();
  }
  function lanzando(){return !!USOS[usando]?.lanza;}
  function punteria(dt){
    if(!lanzando()){if(!v.tiro)return;v.tiro=null;if(tras<=0)v.mira=null;}
    if(!usando){if(tras>0&&(tras-=dt)<=0)v.mira=null;return;}
    const s=estado(),p=lead(s);if(!p||!able(p)){usando='';return;}
    const w=mano?scene.blanco(...mano):{x:p.x+p.dir*7,y:p.y};v.tiro=apuntar(s,p,w.x,w.y);v.mira=p.x+(v.tiro.x-p.x)*.45;tras=0;
  }
  function lanza(){
    const s=estado(),p=lead(s);if(!lanzando()||!v.tiro||!p)return;if(p.act||s.talk){avisa(tr('Termina antes lo que estás haciendo.'));return;}
    if(hacer('accion','piedra',enOrden(usando,v.tiro))===false){avisa(tr('Ahora no se puede.'));return;}usada('hacer:piedra');usando='';v.tiro=null;tras=1.8;pintar();
  }
  function usar(k){
    const s=estado(),p=lead(s),u=USOS[k];ojos?.cierra();pedir=false;cosa=null;elegida='';if(usando===k){usando='';return;}usando='';
    if(!p?.items.includes(k))return;if(!u||!puedeUsar(s,k)){abrir(ficha(s,p.id,k),'ficha');return;}if(modal)cerrar();
    if(!able(p)){avisa(tr('Ahora no puede.'));return;}if(k==='camara'){accion('hacer:foto');return;}
    if(u.pedir){if(!abierto(s,'pedir')){avisa(tr('Te hará falta en cuanto la mani eche a andar.'));return;}pedir=true;avisa(tr('Elige qué pedir. Con el megáfono se oye el doble de lejos.'));return;}
    if(u.lanza){control.quieto();usando=k;mano=null;return;}
    if(u.en){if(dianas(s,k).length)usando=k;else avisa(sinDianas(s,k));return;}
    if(u.acera){const q=enLaAcera(s);if(!q){avisa(tr('No queda nadie mirando en la acera.'));return;}v.mira=null;const va=()=>{const s=estado(),a=lead(s),q=enLaAcera(s);return q&&a?{x:q.x+(a.x<q.x?-1:1),y:q.y+.5,d:Math.hypot(q.x-a.x,q.y-a.y)}:null;};control.irCosa(va(),()=>(va()?.d??99)<2.6,()=>{accion('hacer:'+u.ids[0]);},va);return;}
    if(hacer('accion',u.ids[0])!==false)usada('hacer:'+u.ids[0]);else if(p.act)avisa(tr('Termina antes lo que estás haciendo.'));
  }
  function elegir(id){usando='';cosa=null;elegida=elegida===id?'':id;viendo=false;pintar();}
  function leer(si,raton){if(raton)sobreP=!!si;else if(si)leyendo=6;pancarta();}
  function llevar(id){usando='';if(ojos?.volando)return;if(ojos?.abierta&&ojos.para){ojos.salta(id);v.mira=null;elegida='';control.quieto();return;}ojos?.cierra();const s=estado(),p=get(s,id);if(!p||id===lead(s)?.id){elegir(id);return;}if(mine(s,p)&&able(p)){hacer('controlar',id);v.mira=null;elegida='';control.quieto();sonar('talk');}else {elegida=id;viendo=false;}pintar();}
  function mapa(si){mapaAbierto=si;if(!si){bloque='';fijo=false;}$('#mapa').classList.toggle('abierto',si);document.body.classList.toggle('con-mapa',si);$('#mapa').setAttribute('aria-expanded',si);pintar();}
  function saltar(id){
    const s=estado(),b=block(s,id);if(!b)return;const antes=lead(s)?.id;control.quieto();elegida='';
    hacer('zona',id);const a=lead(s),x=mid(b),aqui=a&&(a.id!==antes||a.b===id);
    if(!aqui)v.mira=x;else v.mira=null;scene.ir?.(aqui?a.x:x);mapa(false);sonar('paper');
  }
  function detenida(k,q){
    if(!quieta||!juego||estado().ended||!PARADAS.has(k)||k==='accion'&&q==='foto')return false;
    if(modal)cerrar();elegida='';freno=1.4;sonar('paper');pintar();return true;
  }
  const usada=k=>{if(!fijadas.includes(k))recientes=anotar(recientes,k);};
  function accion(a){
    const s=estado(),[k,...r]=a.split(':'),q=r.join(':'),[u,w]=q.split('|');if(juego&&s&&CIERRA[k]&&!abierto(s,CIERRA[k])||detenida(k,q))return;
    switch(k){
      case 'close':if(vista==='ficha'||modal!=='x')cerrar();break;
      case 'ans':hacer('responder',+q);if(modal==='ev'){cerrar();evVisto=null;sonar('talk');}break;
      case 'dejar':if(modal==='ev')salir();else if(hacer('dejar'))sonar('paper');break;
      case 'ficha':if(s.ev||s.ended||!tuya(s,get(s,q||lead(s)?.id)))break;elegida='';vista='ficha';abrir(ficha(s,q||lead(s).id),'ficha');break;
      case 'obj':if(s.ev||s.ended||!tuya(s,get(s,u)))break;{const y=modal==='ficha'?$('#modal').scrollTop:0;abrir(ficha(s,u,w),'ficha');$('#modal').scrollTop=y;$('#modal .detalle')?.scrollIntoView({block:'nearest'});}break;
      case 'dar':if(hacer('pasar',u,w)){sonar('join');ojos?.recibe(w);}cerrar();break;
      case 'soltar':if(hacer('soltar',q)){sonar('paper');abrir(ficha(s,lead(s).id),'ficha');}break;
      case 'llevar':cerrar();llevar(q);break;
      case 'tocar':elegir(q);break;
      case 'detalles':viendo=!viendo;break;
      case 'ir':elegida='';cosa=null;control.irA(q);break;
      case 'ver':{const c=cosaDe(s,q);elegida='';if(c)cosa=c;break;}
      case 'cosa':{const c=cosaDe(s,u);ojos?.cierra();if(c)hazlo(c,w);break;}
      case 'relevo':{const [id,c,que]=q.split('|'),o=cosaDe(s,c);ojos?.cierra();llevar(id);if(o&&lead(estado())?.id===id)hazlo(o,que);break;}
      case 'usar':if(s.ev||s.ended||!tuya(s,get(s,u)))break;if(u===lead(s)?.id)usar(w);else accion('obj:'+q);break;
      case 'cancela':usando='';break;
      case 'lanza':lanza();break;
      case 'atender':{const n=near(s);if(n)hacer('hablar',n.p.id);break;}
      case 'llamar':if(hacer('llamar',q)){sonar('join');cerrar();}break;
      case 'movil':if(s.ev||s.ended)break;{const t=pestanaDe(s,q);abrir(movil(s,q,camara?.imagen||(()=>''),cara),'movil','pr-movil');if(t==='red'||t==='noticias')leerRedes(s,t);}leidoHasta=s.time;break;
      case 'accion':cerrar();if(q==='foto'&&camara){control.quieto();camara.abre(s);}else if(q==='piedra'){const k=arrojadizo(lead(s));if(k)usar(k);}else hacer('accion',q);break;
      case 'compartir':hacer('compartir',+r[0],+r[1]);accion('movil:red');return;
      case 'hablar':pedir=false;elegida='';cosa=null;if(mapaAbierto)mapa(false);ojos?.abre(s);break;
      case 'ojos':ojos?.manda(r[0],r[1]);break;
      case 'coger':if(near(s)?.k==='pick'){hacer('hablar');cosa=null;}break;
      case 'hacer':pedir=false;if(q==='foto'&&camara){if(modal)cerrar();control.quieto();camara.abre(s);}else if(q==='piedra')usar(arrojadizo(lead(s)));else if(hacer('accion',q)!==false)usada('hacer:'+q);if(q==='arrastrar')cosa=null;break;
      case 'pedir':pedir=!pedir;break;
      case 'musica':pedir=false;hacer('musica');break;
      case 'fijar':if(fijadas.includes(q))recientes=anotar(recientes,q);fijadas=fijar(fijadas,q);recordar.set('fijadas',fijadas);sonar('paper');break;
      case 'grito':pedir=false;if(hacer('grito',u,w===undefined?-1:+w)!==false)usada(u==='consigna'?'hacer:cantar':u);break;
      case 'gente':pedir=false;if(hacer('gente',q)!==false)usada(q==='bailad'?q:'grupo');break;
      case 'volver':control.quieto();hacer('volver');break;
      case 'mapa':mapa(!mapaAbierto);fijo=mapaAbierto;break;
      case 'saltar':saltar(q);break;
      case 'conmigo':v.mira=null;scene.ir?.(lead(s).x);mapa(false);break;
      case 'leer':leer(true);break;
      case 'ritmo':tiempos=!tiempos;recordar.set('tiempo',tiempos);break;
      case 'quieta':quieta=!quieta;pedir=false;cosa=null;usando='';freno=0;if(!quieta)v.mira=null;sonar('paper');break;
      case 'veloz':velocidad=velocidad===+q&&!quieta?1:+q;if(quieta){quieta=false;v.mira=null;}break;
      case 'pausa':abrir(pausa(s),'pausa');break;
      case 'ayuda':abrir(ayuda(v.tactil),'ayuda');break;
      default:menu(a);
    }
    pintar();
  }
  document.addEventListener('click',e=>{pulsando=false;if(apretado&&e.target.closest('#acciones')){apretado=false;e.preventDefault();return;}const b=e.target.closest('[data-a]');if(b&&!b.disabled){e.preventDefault();if(mapaAbierto&&!modal&&!b.closest('#mapa'))mapa(false);accion(b.dataset.a);if(!modal)b.blur?.();}else if(e.target!==lienzo&&(pedir&&!e.target.closest('#pedir')||mapaAbierto&&!e.target.closest('#mapa')))despejar();});
  let dedo=null;const suelta=()=>{if(dedo)clearTimeout(dedo.t);dedo=null;};
  $('#acciones').addEventListener('contextmenu',e=>e.preventDefault());
  $('#acciones').addEventListener('pointerdown',e=>{
    suelta();apretado=false;const k=e.target.closest('[data-k]')?.dataset.k;if(!k||e.button||e.target.closest('.chincheta'))return;
    dedo={X:e.clientX,Y:e.clientY,t:setTimeout(()=>{dedo=null;apretado=true;accion('fijar:'+k);},APRETAR)};
  });
  addEventListener('pointermove',e=>{if(dedo&&Math.hypot(e.clientX-dedo.X,e.clientY-dedo.Y)>12)suelta();});
  addEventListener('pointerup',()=>{suelta();if(apretado)setTimeout(()=>{apretado=false;},80);});addEventListener('pointercancel',suelta);
  $('#veil').addEventListener('pointerdown',e=>{fuera=e.target===$('#veil');});
  $('#veil').addEventListener('click',e=>{if(fuera&&e.target===$('#veil'))salir();fuera=false;});
  const cruce=escuchaCruce($('#modal'));
  const caja=$('#mapa'),tira=$('#mani');
  caja.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&activo())mapa(true);});
  caja.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!fijo)mapa(false);});
  tira.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&mapaAbierto){const b=bloqueEn(estado(),xEn(tira,estado(),e.clientX));if(b&&b.id!==bloque){bloque=b.id;pintar();}}});
  tira.addEventListener('click',e=>{if(!activo())return;if(!mapaAbierto){mapa(true);fijo=true;return;}const s=estado(),b=bloqueEn(s,xEn(tira,s,e.clientX));if(!b)return;if(e.pointerType==='mouse')saltar(b.id);else {bloque=b.id;fijo=true;pintar();}});
  $('#rutas').addEventListener('click',()=>{if(!mapaAbierto&&activo()){mapa(true);fijo=true;}});
  function tecla(c){
    const s=estado(),n=/^Digit([1-4])$/.exec(c);
    const d=/^Digit([1-9])$/.exec(c);if(d&&s.charla){const b=$('#charla [data-a="ans:'+(d[1]-1)+'"]');if(b&&!b.disabled)accion(b.dataset.a);return;}
    if(lanzando()&&(c==='Escape'||n)){if(c==='Escape')usando='';else if(n[1]==='1')lanza();pintar();return;}
    if(usando&&(c==='Escape'||n)){const b=c==='Escape'?null:document.querySelectorAll('#acciones [data-a^="cosa:"]')[n[1]-1];if(c==='Escape')usando='';else if(b)accion(b.dataset.a);pintar();return;}
    if(n){const o=barra(s,fijadas,recientes)[n[1]-1];if(o&&!o.dis)accion(o.a);return;}
    if(c==='KeyE'&&(cosa||elegida&&elegida!==s.ctrl)){const b=$(elegida?'#otra [data-a^="ir:"]':'#etiqueta [data-a]');if(b)accion(b.dataset.a);return;}
    const m={KeyE:'hablar',KeyX:'coger',KeyG:'pedir',KeyC:'ficha',KeyM:'mapa',KeyR:'volver',KeyH:'ayuda',KeyP:'quieta',KeyV:'dron',Escape:'pausa'}[c];
    if(c==='Escape'&&(pedir||mapaAbierto||elegida||cosa)){pedir=false;elegida='';cosa=null;mapa(false);return;}
    if(c==='Escape'&&s.charla){accion('dejar');return;}
    if(c==='Space'){if(!quieta)hacer('saltar');return;}
    if(c==='KeyQ'){hacer('siguiente');v.mira=null;pintar();return;}
    if(c==='KeyF'){if(leads(lead(s))&&abierto(s,'gente'))accion('gente:'+(following(s)?'volved':'venid'));return;}
    if(m)accion(m);
  }
  function teclaModal(e){
    const n=/^Digit([1-9])$/.exec(e.code);
    if(modal==='ev'){if(n&&cruce.hay)cruce.marca(n[1]-1);else if(n){const b=$('#modal').querySelectorAll('[data-a^="ans:"]')[+n[1]-1];if(b&&!b.disabled)accion(b.dataset.a);}if(e.code==='Escape')salir();return;}
    if(e.code==='Escape'){if(['ficha','dar','pausa','ayuda','movil','x'].includes(modal))cerrar();else menu('escape');}
    if(e.code==='KeyC'&&modal==='ficha')cerrar();
  }
  const chincheta=(k,name)=>{const si=fijadas.includes(k),t=si?tr('Quitar de abajo: {name}',{name}):tr('Fijar abajo: {name}',{name});return '<button data-a="fijar:'+k+'" class="chincheta'+(si?' fijada':'')+'" aria-pressed="'+si+'" aria-label="'+t+'" title="'+t+'"><svg viewBox="0 0 24 24"><path d="M8 3h8l-1.4 7 4 4H5.4l4-4zM12 14v8"/></svg></button>';};
  const conChincheta=(s,k,o=orden(s,k))=>o?'<span class="orden"><button data-a="'+o.a+'"'+(o.dis?' disabled':'')+'>'+o.name+'</button>'+chincheta(k,o.name)+'</span>':'';
  function botones(s){
    if(lanzando())return '<p class="parado">'+(v.tactil?tr('Arrastra para apuntar.')+' ':tr('Apunta y pulsa.')+' ')+(v.tiro?esc(caida(s,v.tiro))+'.':'')+'</p><button class="main" data-a="lanza"><span>'+tr('Lanzar')+'</span><kbd>1</kbd></button><button class="cancela" data-a="cancela">'+tr('Cancelar')+'</button>';
    if(usando)return '<p class="parado">'+USOS[usando].que+'</p>'+puntos.slice(0,3).map((w,i)=>'<button data-a="cosa:'+w.clave+'|'+w.id+'"><span>'+esc(w.name)+(w.d>=1?', a '+Math.round(w.d)+' m':'')+'</span><kbd>'+(i+1)+'</kbd></button>').join('')+'<button class="cancela" data-a="cancela">'+tr('Cancelar')+'</button>';
    const m=LEVELS[s.level].parar&&block(s,'cabeza').st==='anda'&&meta(s),para=m&&m.faltan<=AVISO&&!m.pasada?' alto'+(m.dentro?' ya':''):'',l=barra(s,fijadas,recientes);
    return (s.talk?'<p class="parado">'+(s.talk.k==='help'?tr('Ayudando…'):tr('Hablando…'))+'</p>':'')+
      l.map((o,i)=>'<span class="op'+(o.fija?' fija':'')+(o.suelta?' aqui':'')+'"'+(o.suelta?'':' data-k="'+o.k+'"')+'><button data-a="'+o.a+'" class="'+(o.live?'on':'')+(o.k==='parad'?para:'')+'"'+(o.dis?' disabled':'')+'><span>'+esc(o.name)+'</span><kbd>'+(i+1)+'</kbd></button>'+(o.suelta?'':chincheta(o.k,o.name))+'</span>').join('')+
      (!abierto(s,'pedir')?'':'<button data-a="pedir" class="voz'+(pedir?' on':'')+(para&&abierto(s,'grito:parad')&&!l.some(o=>o.k==='parad')?para:'')+'" aria-expanded="'+pedir+'">'+tr('Pedir')+'<kbd>G</kbd></button>');
  }
  function pancarta(){
    const s=estado(),si=juego&&!mapaAbierto&&(enCabeza(s)||sobreP||leyendo>0),e=$('#pancarta');
    poner('#pancarta',pancartaHtml(lemaActual(s)));e.classList.toggle('alzada',si);document.body.classList.toggle('con-pancarta',si);
  }
  function panelPedir(s,p){
    const l=leads(p),lejos=p.micro>0?tr('toda la mani'):atHead(s,p)?tr('la cabeza, y con ella toda la mani'):tr('quien tengas cerca'),b=block(s,p.b),voz=s.voiceT>0,hechos=enMeta(s)?s.cantados:[],dj=conMusica(s),mias=propias(s).filter(a=>!a.dis);
    return (l&&abierto(s,'gente')?'<h4>'+tr('A tu gente')+'</h4><div class="fila">'+DE_GRUPO.map(k=>conChincheta(s,k)).join('')+'</div>':'')+'<h4>'+tr('A gritos. Te oirá {lejos}',{lejos})+'</h4><div class="fila">'+DE_VOZ.map(k=>conChincheta(s,k)).join('')+'</div>'+(dj?'<h4>'+tr('A quien lleva el radiocasete')+'</h4><div class="fila"><button data-a="musica">'+(dj.pose==='music'?tr('{name}, quita la música',{name:esc(dj.name)}):tr('{name}, pon música',{name:esc(dj.name)}))+'</button></div>':'')+(!abierto(s,'consigna')?'':'<h4>'+tr('Pide que canten')+'</h4><div class="fila larga">'+chants(s).map((t,i)=>'<button data-a="grito:consigna|'+i+'" class="'+(b.chant===t?'on':'')+'"'+(voz||s.cancion||hechos.includes(t)?' disabled':'')+'>'+(hechos.includes(t)?'✓ ':'')+esc(t)+'</button>').join('')+'</div>')+(mias.length?'<h4>'+tr('Lo que puedes hacer tú')+'</h4><div class="fila">'+mias.map(a=>conChincheta(s,a.k,a)).join('')+'</div>':'')+'<p class="pista-fija">'+tr('La chincheta deja algo siempre abajo. Caben {HUECOS}.',{HUECOS})+(v.tactil?' '+tr('También puedes dejar el dedo apretado sobre un botón de abajo.'):'')+'</p>';
  }
  function senalar(g){
    const l=(g?.senala||[]).map(a=>[...document.querySelectorAll(a.startsWith('|')?'#hud [data-a$="'+a+'"]':'#hud [data-a="'+a+'"],#hud [data-a^="'+a+(a.endsWith(':')?'':'|')+'"]')].filter(e=>e.offsetParent!==null&&!e.disabled&&!(a.startsWith('hacer:')&&e.classList.contains('on')))).filter(l=>l.length).pop()||[];
    for(const e of document.querySelectorAll('#hud .senalado'))if(!l.includes(e))e.classList.remove('senalado');for(const e of l)e.classList.add('senalado');
  }
  function pintar(){
    const s=estado();if(!juego||!s)return;const p=lead(s);if(!p)return;
    for(const k of PIEZAS)document.body.classList.toggle('sin-'+k,!abierto(s,k));const g=guia(s),pista=g?v.tactil?g.dedo:g.raton:'';
    const st=stage(s),pr=st?.prog?Math.min(1,Math.max(0,st.prog(s)||0)):0;
    poner('#objetivo','<h1>'+esc(st?.text||'')+'</h1>'+(st?.prog?'<div class="meter d"><i style="width:'+Math.round(pr*100)+'%"></i></div>':'')+(s.desalojo?'<ul class="frentes">'+frentes(s).map(([k,q,c])=>'<li class="'+c+'">'+k+'<b>'+q+'</b></li>').join('')+'</ul>':'')+(pista||st?.guide?'<p>'+esc(pista||st.guide)+'</p>':''));
    const clave=s.level+':'+s.stage;if(clave!==objetivo){objetivo=clave;destaca=s.stage===0?12:3;}$('#objetivo').classList.toggle('destaca',destaca>0);
    if(p.id!==manejo){if(manejo)cambio=3.5;manejo=p.id;}poner('#relevo',cambio>0?'<p><img src="'+cara(p.id)+'" alt=""><span>'+tr('Ahora manejas a')+' <b>'+esc(who(p.id).name)+'</b></span></p>':'');
    if(usando&&!p.items.includes(usando))usando='';marcar(s);
    const presas=s.people.filter(q=>q.held&&q.role==='mani').sort((a,b)=>gap(a,p)-gap(b,p)),presa=presas[0],carga=!presa&&v.mira===null&&!s.ended&&s.charge?.alas?.every(q=>Math.abs(q.x-p.x)>LEJOS)&&s.blocks.filter(b=>b.on).sort((a,b)=>Math.abs(mid(a)-s.charge.x)-Math.abs(mid(b)-s.charge.x))[0],faltan=presa?Math.max(1,Math.ceil(LLEVAR-presa.held.t)):0;
    poner('#detencion',presa?'<button data-a="ir:'+presa.id+'"><img src="'+cara(presa.id)+'" alt=""><span>'+tr('Están deteniendo a')+' <b>'+esc(who(presa.id).name)+'</b><small>'+(presa.id===s.ctrl?tr('Aguanta: tu gente puede rodearte'):(v.tactil?tr('Toca e id a rodearle entre tres'):tr('Pulsa e id a rodearle entre tres')))+' · '+faltan+' s'+(presas.length>1?' · '+tr('{n} más',{n:presas.length-1}):'')+'</small></span></button>':carga?'<button data-a="saltar:'+carga.id+'" class="carga"><span>'+(s.charge.lado==='detras'?tr('La policía carga <b>por detrás</b>'):s.charge.lado==='delante'?tr('La policía carga <b>por delante</b>'):tr('La policía carga <b>por los lados</b>'))+'<small>'+(v.tactil?tr('Toca y ve con {grupo}',{grupo:esc(nameOf(carga))}):tr('Pulsa y ve con {grupo}',{grupo:esc(nameOf(carga))}))+'</small></span></button>':'');
    const l=s.log[0],corto=l&&s.time-l.t<7&&!l.text.startsWith('[Obj')&&!recado&&!(presa&&l.text.startsWith(tr('¡Están deteniendo')))?l:recado&&{kind:'',text:recado.text};
    poner('#aviso',corto?'<p class="'+corto.kind+'">'+esc(corto.text.replace(/^\[(.+?)\] /,'$1: '))+'</p>':'');
    const post=redes(s).posts.find(q=>cuenta(q.by).id),suyo=post&&!carga&&abierto(s,'avisos')&&s.time-post.t<8&&post.t>leidoHasta&&post.by!==p.id&&llevaMovil(s)&&cuenta(post.by).id;
    poner('#noticia',suyo?'<button data-a="movil:red"><img src="'+cara(suyo)+'" alt=""><span><b>'+(post.foto?tr('{name} ha subido una foto',{name:esc(cuenta(post.by).name)}):esc(cuenta(post.by).name))+'</b><small>'+esc(post.text)+'</small></span></button>':'');
    document.body.classList.toggle('separada',separada(s));poner('#yo',mini(s,usando)+(separada(s)?'<button class="volver" data-a="volver">'+tr('Volver con tu grupo')+'</button>':''));
    document.body.classList.toggle('quieta',quieta);document.body.classList.toggle('lanza',lanzando());if(quieta)poner('#acciones','<p class="parado">'+tr('En pausa. Mira a quien quieras')+'</p><button class="main'+(freno>0?' ya':'')+'" data-a="quieta">'+tr('Seguir')+'<kbd>P</kbd></button>');else poner('#acciones',botones(s));
    $('#pedir').hidden=!pedir;if(pedir)poner('#pedir',panelPedir(s,p));
    $('#regresar').hidden=v.mira===null||!!v.tiro||tras>0||mapaAbierto;poner('#regresar',tr('Volver con {name}',{name:esc(who(p.id).name)}));
    poner('#ritmo',!quieta&&velocidad>1?'×'+velocidad:ICONO.reloj);$('#ritmo').setAttribute('aria-expanded',tiempos);
    $('#tiempo').hidden=!tiempos||!abierto(s,'ritmo');poner('#tiempo','<button data-a="quieta" aria-label="'+(quieta?tr('Seguir'):tr('Pausa'))+'" title="'+(quieta?tr('Seguir'):tr('Pausa'))+' (P)">'+(quieta?ICONO.sigue:ICONO.pausa)+'</button>'+[2,3].map(n=>'<button data-a="veloz:'+n+'" class="'+(velocidad===n&&!quieta?'on':'')+'" aria-pressed="'+(velocidad===n&&!quieta)+'" aria-label="'+tr('Velocidad por {n}',{n})+'">×'+n+'</button>').join(''));$('#tension').hidden=s.tension<40;$('#tension i i').style.width=Math.round(s.tension)+'%';
    const otra=elegida&&get(s,elegida);if(!otra)elegida='';$('#otra').hidden=!otra||pedir||mapaAbierto;document.body.classList.toggle('con-otra',!$('#otra').hidden);$('#otra').classList.toggle('viendo',viendo);if(otra)poner('#otra',persona(s,otra,viendo));
    pancarta();pintarMapa(s);senalar(g);
    hablar(s);
    const h=s.ev&&s.ev!==evVisto&&!modal?suceso(s):'';if(h){evVisto=s.ev;pedir=false;if(mapaAbierto)mapa(false);abrir(h,'ev',h.includes('class="habla"')?'dialogo':'');cruce.enfoca();}
  }
  function hablar(s){
    const c=charla(s),e=$('#charla');e.hidden=!c;document.body.classList.toggle('con-charla',!!c);if(!c){dicho='';return;}
    poner('#charla',c.html);if(c.texto&&c.texto!==dicho){sonar('talk',{dato:c.texto});e.scrollTop=0;}dicho=c.texto;
  }
  function pintarMapa(s){
    const e=$('#mapa'),W=Math.max(120,$('#rutas').clientWidth);
    if(mapaAbierto){const m=mapaGrande(s,W,bloque);poner('#rutas',m.ruta);poner('#claves',m.claves);poner('#metas',m.metas);poner('#bloque',m.bloque);poner('#saltos',m.saltos);poner('#calle',m.calle);}
    else {document.body.classList.toggle('con-plano',tienePlano(s));poner('#rutas',rutaDibujada(s,W,innerHeight<=520?52:e.clientWidth<200?78:110,false,e.clientWidth<200?26:34));const q=queda(s);poner('#cuantas','<strong class="queda-ruta '+q.k+'">'+q.t+'</strong><b>'+total(s).toLocaleString(region())+'</b> '+tr('personas'));}
    pintarMani($('#mani'),s,v,bloque);
  }
  const cosaHtml=o=>'<b>'+esc(o.name)+'</b>'+(o.sub?'<small>'+esc(o.sub)+'</small>':'')+(o.ops.length?'<div>'+o.ops.map(q=>'<button data-a="'+q.a+'">'+esc(q.name)+'</button>').join('')+'</div>':'');
  let tapan=[];const TAPAS='#objetivo,#mapa,#sistema>*,#yo,#otra,#acciones>*';
  function marcar(s){
    tapan=[...document.querySelectorAll(TAPAS)].filter(e=>e.offsetParent!==null).map(e=>e.getBoundingClientRect()).filter(r=>r.width);
    puntos=quieta||pedir||mapaAbierto||ojos?.abierta||lanzando()?[]:usando?dianas(s,usando).slice(0,8):cosasCerca(s);
    if(usando&&!lanzando()&&!puntos.length){avisa(sinDianas(s,usando));usando='';}
    v.cosas=new Map(puntos.filter(w=>w.q.k==='objeto').map(w=>[w.q.o,!!usando]));if(cosa?.k==='objeto')v.cosas.set(cosa.o,true);
    poner('#marcadas',puntos.filter(w=>w.q.k!=='calzada').sort((a,b)=>a.clave<b.clave?-1:1).map(w=>'<button data-a="'+(usando?'cosa:'+w.clave+'|'+w.id:'ver:'+w.clave)+'" data-c="'+w.clave+'" aria-label="'+esc(w.name)+'" title="'+esc(w.name)+'"'+(usando?' class="elige"':'')+'><span>'+icono(w.icono)+'</span></button>').join(''));
  }
  function colocar(){
    if(pulsando)return;const s=estado(),si=activo()&&!(scene.cargando<1),c=cosa&&clave(s,cosa),puestas=[];
    for(const b of $('#marcadas').children){
      const w=puntos.find(w=>w.clave===b.dataset.c);if(!w||!si||w.clave===c){b.hidden=true;continue;}
      const l=lugar(s,w.q),[X,Y]=scene.pantalla(l.x,l.y),k=(scene.alto?.(l)??90)/1.95,m=b.offsetWidth||44,x=Math.min(innerWidth-m-4,Math.max(4,X-m/2));let y=Math.max(techo+8,Y-l.alto*k-m);for(let i=0;i<puestas.length;i++){const o=puestas[i];if(Math.abs(o.x-x)<m-6&&Math.abs(o.y-y)<m-6){y=Math.max(techo+8,o.y-m+4);}}
      const bajo=()=>tapan.find(r=>x+m-6>r.left&&x+6<r.right&&y+m-6>r.top&&y+6<r.bottom);for(let i=0;i<3;i++){const r=bajo();if(r&&r.top<innerHeight*.5)y=r.bottom+2;}
      b.hidden=X<0||X>innerWidth||!!bajo()||y+m*.5>Y+l.alto*k*.5;b.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';if(!b.hidden)puestas.push({x,y});
    }
  }
  function flotante(){
    const s=estado(),e=$('#etiqueta');if(cosa&&!sirve(s,cosa))cosa=null;const id=elegida||(!cosa&&!v.tactil&&v.sobre),otra=cosa&&!['npc','coche'].includes(cosa.k),p=otra?lugar(s,cosa):cosa?cosa.o:id&&get(s,id);
    if(!p||!activo()){e.hidden=true;return;}
    poner('#etiqueta',cosa?cosaHtml(opciones(s,cosa)):'<b>'+who(id).name+'</b>'+iconosDe(s,p));e.hidden=false;e.classList.toggle('activa',!!cosa);
    const [X,Y]=scene.pantalla(p.x,p.y),pie=scene.pantalla(p.x,p.y+1),alto=(scene.alto?.(p)??Math.max(70,Math.abs(pie[1]-Y)*3.2))*(otra?p.alto/1.95:cosa&&cosa.k!=='npc'?.62:1),w=e.offsetWidth/2;
    const x=Math.round(Math.min(innerWidth-w-8,Math.max(w+8,X))-w),y=Math.round(Math.max(techo+8,Y-alto-e.offsetHeight-8));e.style.transform='translate('+x+'px,'+y+'px)';
    e.style.visibility=!cosa&&tapan.some(r=>x+2*w>r.left&&x<r.right&&y+e.offsetHeight>r.top&&y<r.bottom)?'hidden':'';
  }
  function flecha(){
    const s=estado(),e=$('#senal'),g=activo()&&!quieta&&!mapaAbierto?guia(s):null,p=g?.quien&&(get(s,g.quien)||s.npcs.find(n=>n.id===g.quien));if(!p||p.id===s.ctrl||elegida===p.id){e.hidden=true;return;}
    const [X,Y]=scene.pantalla(p.x,p.y),alto=scene.alto?.(p)??90,x=Math.min(innerWidth-48,Math.max(8,X-20)),lado=X<8?90:X>innerWidth-8?-90:0;
    e.hidden=false;e.style.transform='translate('+Math.round(x)+'px,'+Math.round(Math.max(techo+8,Y-alto-54))+'px) rotate('+lado+'deg)';
  }
  let pulso=0,hueco=0,techo=0;
  function pie(){
    techo=document.body.classList.contains('con-pancarta')?parseFloat(getComputedStyle(document.body).getPropertyValue('--tela'))||0:0;
    const h=innerHeight,alto=e=>e.offsetParent===null?0:h-e.getBoundingClientRect().top,vertical=innerWidth<=760&&h>innerWidth,l=[...document.querySelectorAll('#acciones button')],y=alto($('#yo'));document.documentElement.style.setProperty('--tarjeta',Math.round(y)+'px');const o=$('#otra'),a=Math.max(0,...l.map(alto),!o.hidden&&(vertical||h<=520)?Math.min(alto(o),h*.5):0);
    document.documentElement.style.setProperty('--pie',Math.round(Math.max(a,vertical?y:0))+'px');hueco=vertical?Math.max(a,y)-6:h<=520?Math.min(a,60):0;
  }
  function fotograma(dt){
    if(!juego)return;punteria(dt);if(leyendo>0)leyendo=Math.max(0,leyendo-dt);if(v.marca){v.marca.t-=dt;if(v.marca.t<=0)v.marca=null;}
    if(activo()){destaca=Math.max(0,destaca-dt);cambio=Math.max(0,cambio-dt);freno=Math.max(0,freno-dt);if(recado&&(recado.t-=dt)<=0)recado=null;}pulso+=dt;if(pulso>.12){pulso=0;pintar();pie();}const q=hueco-(v.abajo||0);v.abajo=Math.abs(q)<1?hueco:(v.abajo||0)+q*Math.min(1,dt*6);flotante();colocar();flecha();
  }
  function empezar(){ojos?.cierra(true);juego=true;leidoHasta=-1;objetivo=manejo='';cambio=0;evVisto=null;elegida='';cosa=null;usando='';recado=null;puntos=[];recientes=[];bloque='';pedir=false;leyendo=5;velocidad=1;quieta=false;v.mira=null;v.zoom=innerWidth<innerHeight?.8:1;$('#hud').hidden=false;cerrar();mapa(false);const s=estado();scene.ir?.(lead(s).x);pintar();}
  function parar(){ojos?.cierra(true);juego=false;$('#charla').hidden=true;document.body.classList.remove('con-charla');$('#hud').hidden=true;$('#pancarta').classList.remove('alzada');document.body.classList.remove('con-pancarta');}
  return {pintar,fotograma,entrada:dt=>activo()?ojos?.hablando?ojos.entrada():control.entrada(dt):{x:0,y:0,run:false},recorrer:dt=>{if(activo())control.recorrer(dt);},accion,abrir,cerrar,empezar,parar,activo,get quieta(){return quieta;},get modal(){return modal;},get velocidad(){return velocidad;}};
}
