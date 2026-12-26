import {textures,canvas} from './paper.js';
import {crearEscena} from './escena.js';
import {crearSonido} from './sonido.js';
import {LEVELS,ORDEN,ORDEN_POLICIA,personasDe} from './levels.js';
import {newGame,carryFrom,step,save,load} from './sim.js';
import {DT,lead,block,mine,clamp} from './nucleo.js';
import {stage} from './etapas.js';
import {ordenar} from './ordenes.js';
import {makePantalla} from './pantalla.js';
import {crearCamara} from './camara.js';
import {crearOjos} from './ojos.js';
import {redaccion,portada as diario,hoja as hojaDelDiario,candidatas,titular,datosDePortada} from './portada.js';
import {pieDeFoto} from './movil.js';
import {crearOpinion} from './opinion.js';
import {crearCompartir,laminaFoto,laminaPortada} from './compartir.js';
import {fotoDePortada} from './prensa.js';
import {boton} from './ficha.js';
import {empezar as empezarDoc,instalar} from './formato.js';
import {abrirEditor,pasoTerminado} from './editor.js';
import {leer as leerVoz} from './grabaciones.js';
import {consignaDe} from './gritos.js';
import {hayDescriptor,pedirSitio} from './sitio.js';
import {retrato} from './figura.js';
import {claveDe} from './perfil.js';
import {MANIS} from './manis.js';
import {manis as misManis,campanas as misCampanas} from './biblioteca.js';
import {empezarParte,resumir} from './huellas.js';
import {crearCompania,publicar} from './compania.js';
import {abrirCompania} from './sala.js';
import {asambleaTras} from './asambleas.js';
import {abrirAsamblea} from './asamblea.js';
import {abrirPrevia,hayPrevia} from './preparacion.js';
import {bandosHtml,introHtml,INTRO_POLICIA} from './bandos.js';
import {vestirBandos} from './fondo-bandos.js';
import {crearCinta} from './cinta.js';
import {crearDron} from './dron.js';
import {crearVideo} from './video.js';
import {crearVitrina} from './vitrina.js';
import {guardar,cintas} from './album.js';
import {redes} from './redes.js';
import {who} from './gente.js';
import {optOf} from './rutas.js';
import {crearTurno,parteHtml} from './turno.js';
import {parteDeHeridos,cifraHtml,informeHtml,hayHeridos} from './informe.js';
import {heridos} from './heridas.js';
import {tr,idioma,region,ponerIdioma,conIdioma,trasladar,traducirPagina} from './idioma.js';
import * as U from './ui.js';
const $=q=>document.querySelector(q),KEY='manifest3:';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(KEY+k))??d;}catch{return d;}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v));return true;}catch{return false;}}};
const opt={general:.8,music:.7,gente:.8,fx:.8,text:16,easy:false,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,...store.get('opt',{})};
traducirPagina();
const T=textures(),acompanada=document.documentElement.dataset.compania!=='no';
{const n=canvas(640,520),c=n.getContext('2d');c.globalAlpha=.075;c.drawImage(T.news,0,0);document.documentElement.style.setProperty('--news','url('+n.toDataURL()+')');$('#grain').style.backgroundImage='url('+T.grain.toDataURL()+')';}
let s=null,modo='menu',propia=null,intro=0,visto=false,ultimaPista=0,acc=0,antes=0,reloj=0,auto=0,red=null,sala=null,entrega=null,ultima=null;
const v={zoom:1,mira:null,sobre:'',marca:null},sonido=crearSonido(),cinta=crearCinta(cintas);
function hacer(o,...d){if((modo==='juego'||modo==='turno')&&s)cinta.orden(s,o,d);const ok=ordenar(s,o,...d);if(ok&&o==='compartir'&&d[0])comparte(d[0],tr('{nombre}, en Corrillo: «{texto}»',{nombre:who(s.ctrl).name,texto:redes(s).posts[0].text}));return ok;}
const escena=crearEscena($('#stage')),semilla=()=>Date.now()%99991+1;
const hoja=crearCompartir({sonar:k=>{sonido.despertar();sonido.suena(k);}});
const buzon=crearOpinion({version:document.querySelector('meta[name=version]')?.content,sonar:k=>{sonido.despertar();sonido.suena(k);}});
const camara=crearCamara({escena,hacer,v,alCerrar:()=>P.pintar(),calma:()=>opt.calm});
const ojos=crearOjos({escena,hacer,v,ocupado:()=>!!P.modal,sonar:(k,d)=>{sonido.despertar();sonido.suena(k,d);}});
const dron=crearDron({escena,v,guardar,recordar:store,calma:()=>opt.calm,lugar:s=>LEVELS[s.level].name+'. '+optOf(s,s.seg).name,sonar:k=>sonido.suena(k),alCerrar:()=>P.pintar()});
const video=crearVideo({escena,calma:()=>opt.calm,alCerrar:()=>{modo=s.mando?'turno':'juego';if(ultima)P.abrir(...ultima);}});
const P=makePantalla({dron,ojos,recordar:store,scene:escena,estado:()=>s,hacer,v,menu,sonar:(k,d)=>{sonido.despertar();sonido.suena(k,d);},camara});
const vitrina=crearVitrina({abrir:P.abrir,antiguas:()=>store.get('best',[])});
function comparte(n,pie){
  const f=s.photos.find(q=>q.n===+n),foto=f&&camara.imagen(s,f.n);if(foto)guardar({clase:'compartida',id:'compartida-'+cinta.id+'-'+f.n,foto,titulo:f.cap,pie});
}
let declara=0,bando='mani';
function cierra(...d){ultima=d;P.abrir(...d);}
const turno=crearTurno({scene:escena,estado:()=>s,hacer,v,P,sonar:(k,d)=>{sonido.despertar();sonido.suena(k,d);}});
function aplicar(){document.documentElement.style.setProperty('--fs',opt.text+'px');sonido.poner({general:opt.general,musica:opt.music,gente:opt.gente,efectos:opt.fx});v.calma=opt.calm;if(s)s.easy=opt.easy;store.set('opt',opt);}
function fondo(){s=newGame('grande',null,5);s.ev=null;s.pace=1;for(let i=0;i<240;i++)step(s);v.limpio=true;v.zoom=1;v.mira=block(s,'cabeza').x-5;escena.ir(v.mira);}
const viste=b=>{document.body.dataset.bando=b;};
function inicio(){modo='menu';viste('');turno.cierra();propia=null;P.parar();fondo();P.abrir(U.portada(!!store.get('auto'),acompanada,document.querySelector('meta[name=version]')?.content),'menu','portada');}
async function voces(doc){
  sonido.propias([]);const l=[];for(const q of doc?.nivel?.canticos||[]){const g=await leerVoz(q.voz);if(g)l.push({...g,voz:q.voz,texto:consignaDe(q)});}
  if(l.length&&propia?.doc===doc)sonido.propias(l);
}
function rueda(id=''){const nueva=id||Date.now().toString(36),hasta=s.tick;ultima=null;cinta.empieza(nueva);cintas.deja(nueva).then(()=>id?cintas.lee(id):[]).then(l=>cinta.une(nueva,l.filter(p=>p.t+p.dura<=hasta)));}
function jugar(state,de=null,id=''){turno.cierra();viste(state.mando?'policia':'mani');if(state.mando){dirigir(state,id);return;}s=state;rueda(id);propia=de;voces(de?.doc);s.easy=opt.easy;modo='juego';visto=false;acc=0;v.limpio=false;ultimaPista=s.stamp;P.empezar();}
function dirigir(state,id=''){P.parar();propia=null;s=state;rueda(id);modo='turno';visto=false;acc=0;ultimaPista=s.stamp;v.mira=null;turno.abre(state.mando.listo?null:store.get('despliegue-'+state.level));}
const mision=(id,carry=store.get('carry'))=>hayPrevia(id)?preparacion(id):jugar(newGame(id,id===ORDEN[0]?null:carry,semilla()));
function preparacion(id,indice=0,consigna={}){
  const nueva=newGame(id,{policia:ORDEN_POLICIA.includes(id)?store.get('policia'):null},semilla());turno.cierra();P.parar();P.cerrar();viste('policia');modo='asamblea';
  abrirPrevia({level:id,s:nueva,indice,consigna,calma:()=>opt.calm,sonar:(k,d)=>{sonido.despertar();sonido.suena(k,d);},guardar:(escena,q)=>store.set('auto',{preparacion:id,escena,consigna:q}),alSalir:q=>{store.set('auto',null);ordenar(nueva,'consigna',q);jugar(nueva);}});
}
const ficha=()=>({data:save(s),idioma:idioma(),propia,cinta:cinta.id});
const enSuIdioma=q=>(q.idioma||'es')===idioma()?q.data:JSON.stringify(trasladar(JSON.parse(q.data),q.idioma||'es'));
function persistir(){if((modo==='juego'||modo==='turno'&&s.mando.listo)&&s&&!s.ended)store.set('auto',ficha());}
function retomar(q){
  if(hayPrevia(q?.preparacion)){preparacion(q.preparacion,q.escena,q.consigna);return true;}
  if(asambleaTras(q?.asamblea)){asamblea(q.asamblea,q.escena,q.refuerzo);return true;}if(!q?.data)return false;if(q.propia)instalar(q.propia.doc,q.propia.equipo);
  const g=load(enSuIdioma(q));if(!g)return false;jugar(g,q.propia,q.cinta);return true;
}
const siguiente=()=>{const l=s.mando?ORDEN_POLICIA:ORDEN;return propia||!l.includes(s.level)?null:l[l.indexOf(s.level)+1]||null;};
function asamblea(id,indice=0,refuerzo=0){
  const para=ORDEN[ORDEN.indexOf(id)+1];P.parar();P.cerrar();modo='asamblea';
  abrirAsamblea({id,indice,refuerzo,base:personasDe(para),calma:()=>opt.calm,sonar:(k,d)=>sonido.suena(k,d),guardar:(escena,n)=>store.set('auto',{asamblea:id,escena,refuerzo:n}),alSalir:n=>{store.set('auto',null);store.set('carry',{...store.get('carry'),refuerzo:{para,n}});mision(para);}});
}
function final(id){P.parar();P.cerrar();modo='asamblea';abrirAsamblea({id,calma:()=>opt.calm,sonar:(k,d)=>sonido.suena(k,d),alSalir:inicio});}
const cuento=()=>bando==='policia'?INTRO_POLICIA:U.INTRO;
function contar(){viste(bando);P.abrir(introHtml(bando,cuento()[intro],intro,cuento().length),'intro');}
function estrenar(){if(bando==='policia'){store.set('policia',null);mision(ORDEN_POLICIA[0]);}else {store.set('carry',null);mision(ORDEN[0]);}}
function editor(ini=null){P.parar();P.cerrar();modo='editor';abrirEditor({sonido,inicio:ini,cerrar:inicio,publicar:acompanada?publicar:null,describir:pedirSitio,puedeDescribir:hayDescriptor,escena,lienzo:$('#stage'),jugar:(doc,equipo,ctx=null)=>jugar(empezarDoc(doc,equipo,ctx?.carry||null,semilla()),{doc,equipo,ctx})});}
const parte=r=>jugar(empezarParte(r),r);
function compania(codigo=''){
  P.parar();P.cerrar();modo='editor';red??=crearCompania({clave:claveDe()});
  const mias=[...misManis.lista(),...misCampanas.lista()].map(d=>({id:d.id,name:d.nivel?.name||d.name,text:tr('Creada por ti.'),doc:d,mani:{doc:d}}));
  sala=abrirCompania({compania:red,manis:[...MANIS,...mias],retrato,codigo,cerrar:inicio,jugar:parte});
}
async function regresar(){const c=propia.codigo;await Promise.race([entrega,new Promise(f=>setTimeout(f,4000))]);sala?sala.volver(c):compania(c);}
function enviar(q,n){
  if(q==='foto'){const f=s.photos.find(f=>f.n===+n),url=f&&camara.imagen(s,f.n);if(url)hoja.compartir({titulo:tr('Una foto de Manifiest'),texto:tr('{pie}. Mi foto de la mani en Manifiest.',{pie:f.cap}),nombre:'manifiest-foto-'+f.n,imagen:()=>laminaFoto(url,pieDeFoto(f))});if(url)comparte(n,pieDeFoto(f));}
  else if(q==='portada'){const d=datosDePortada(s,camara.imagen);hoja.compartir({titulo:tr('La Voz del Barrio: {titular}',{titular:d.titular}),texto:tr('«{titular}». La portada de mi mani en Manifiest.',{titular:d.titular}),nombre:'manifiest-portada',imagen:()=>laminaPortada(d)});}
  else hoja.compartir();
}
function volver(){modo==='juego'||modo==='turno'&&s.mando.listo&&!s.ended?P.accion('pausa'):inicio();}
function menu(a){
  sonido.despertar();const [k,q]=a.split(':');
  switch(k){
    case 'new':P.abrir(bandosHtml(),'bandos','bandos-modal');vestirBandos($('#modal'));break;
    case 'bando':bando=q==='policia'?q:'mani';intro=0;contar();break;
    case 'introNext':if(++intro<cuento().length)contar();else estrenar();break;
    case 'introSkip':estrenar();break;
    case 'continue':if(!retomar(store.get('auto'))){store.set('auto',null);inicio();}break;
    case 'misiones':P.abrir(U.misiones(store.get('hechas',[])),'misiones');break;
    case 'mision':mision(q);break;
    case 'slots':P.abrir(U.slots(store.get('partidas',[])),'slots');break;
    case 'load':if(!retomar(store.get('partidas',[])[+q]))P.abrir('<h2>'+tr('No se puede abrir')+'</h2><p>'+tr('Esta partida es de una versión anterior del juego.')+'</p><div class="choices">'+boton('back',tr('Volver'))+'</div>','slots');break;
    case 'save':{const l=store.get('partidas',[]);l.unshift({name:LEVELS[s.level].name+' · '+(stage(s)?.text||''),date:new Date().toLocaleString(region()),...ficha()});const ok=store.set('partidas',l.slice(0,8));persistir();P.abrir('<h2>'+(ok?tr('Partida guardada'):tr('No se ha podido guardar'))+'</h2><p>'+(ok?tr('Queda en este navegador.'):tr('El navegador no deja guardar más datos.'))+'</p><div class="choices">'+boton('close',tr('Seguir la marcha'))+'</div>','guardada');break;}
    case 'options':P.abrir(U.options(opt),'options');break;
    case 'archive':vitrina.abre(q);break;
    case 'album':vitrina.manda(a.slice(6));break;
    case 'dron':if(modo==='juego'&&s&&!s.ended&&!s.ev&&!camara.abierta&&!ojos.abierta){P.cerrar();dron.abre(s);}break;
    case 'video':if(s?.ended&&cinta.planos.length){P.cerrar();modo='video';if(!video.abre(cinta.planos,LEVELS[s.level].name)){modo=s.mando?'turno':'juego';P.abrir(...ultima);}}break;
    case 'credits':P.abrir(U.credits(),'credits');break;
    case 'asamblea':P.abrir(U.asamblea(s),'asamblea','wide');break;
    case 'final':final(s.level);break;
    case 'editor':editor();break;
    case 'compania':compania();break;
    case 'sala':regresar();break;
    case 'turno':if(q==='empieza')store.set('despliegue-'+s.level,turno.plan);turno.menu(a.slice(6));break;
    case 'heridos':declara=clamp(declara+ +q,0,Math.max(heridos(s).policia.length,s.cops.length));$('#modal .in-cifra').innerHTML=cifraHtml(s,declara);($('#modal [data-a="'+a+'"]:not(:disabled)')||$('#modal .in-cifra button:not(:disabled)'))?.focus({preventScroll:true});break;
    case 'firma':if(hacer('firmar',declara))prensa();break;
    case 'informe':P.abrir(informeHtml(s),'informe','wide');break;
    case 'diario':P.abrir(...ultima);break;
    case 'vuelta':P.abrir(parteHtml(s,siguiente()),'vuelta','wide');break;
    case 'restart':{const p=propia;p?.codigo?parte(p):p?jugar(empezarDoc(p.doc,p.equipo,p.ctx?.carry||null,semilla()),p):mision(s.level);break;}
    case 'next':{const n=siguiente();n&&asambleaTras(s.level)?asamblea(s.level):n?mision(n):menu('asamblea');break;}
    case 'paso':{const n=pasoTerminado(propia?.ctx,s.ended.kind,carryFrom(s));n?jugar(empezarDoc(n.doc,n.equipo,n.ctx.carry,semilla()),n):editor(propia?.ctx?.campana?{campana:propia.ctx.campana}:{mani:propia?.doc.id});break;}
    case 'portada':hacer('portada',+q);prensa();break;
    case 'opinion':buzon.abre();break;
    case 'enviar':{const [,que,n]=a.split(':');enviar(que,n);break;}
    case 'menu':persistir();inicio();break;
    case 'back':volver();break;
    case 'escape':if(P.modal==='guardada')P.cerrar();else if(P.modal==='intro')menu('introSkip');else if(['options','slots','archive','credits','misiones','compania','bandos'].includes(P.modal))volver();break;
  }
}
const FALLO=['disuelta','largo'];
function anotar(bien){
  if(s.mando&&ORDEN_POLICIA.includes(s.level)){const h=store.get('hechas',[]);if(!h.includes(s.level))store.set('hechas',[...h,s.level]);store.set('policia',s.mando.campana.marcas);}
  if(bien&&!propia&&!s.mando){const h=store.get('hechas',[]);if(!h.includes(s.level))store.set('hechas',[...h,s.level]);store.set('carry',carryFrom(s));}
  const l=store.get('best',[]);l.push({title:titular(s),score:s.ended.score,people:s.ended.standing,date:new Date().toLocaleDateString(region())});l.sort((a,b)=>b.score-a.score);store.set('best',l.slice(0,12));
}
function prensa(){
  const n=siguiente(),bien=!FALLO.includes(s.ended.kind);anotar(bien);
  const f=fotoDePortada(s);guardar({clase:'portada',id:'portada-'+cinta.id,titulo:titular(s),foto:f&&camara.imagen(s,f.n)||null,html:hojaDelDiario(s,f?'{{foto}}':''),puntos:s.ended.score,gente:s.ended.standing});
  cierra(diario(s,camara.imagen,(hayHeridos(s)?boton('informe',tr('Informe de heridos'),'','alt'):'')+(s.mando?boton('vuelta',tr('La vuelta al cuartel'))+U.VIDEO:propia?.codigo?boton('sala',tr('Volver con los demás'))+U.VIDEO:(propia?boton('paso',tr('Seguir')):bien&&n?boton('next',tr('Siguiente: {mision}',{mision:LEVELS[n].name})):bien?boton('asamblea',U.noche(s)):'')+U.VIDEO+boton('restart',tr('Repetir'),'','alt')+boton('menu',tr('Portada'),'','alt'))),'diario','wide');
}
function terminar(){
  visto=true;store.set('auto',null);if(propia?.codigo){red??=crearCompania({clave:claveDe()});entrega=red.entregar({codigo:propia.codigo,jornada:propia.jornada,resultado:resumir(s)}).catch(()=>{});}camara.cierra();dron.cierra();ojos.cierra(true);P.parar();sonido.suena(FALLO.includes(s.ended.kind)?'bad':'done');
  if(s.ended.kind==='largo'){cierra(U.largo(),'largo');return;}
  const cierre=!propia&&{gatos:U.gatos,vispera:U.vispera}[s.level];if(cierre&&s.ended.kind!=='disuelta'){anotar(true);cierra(cierre(s),s.level);return;}
  if(candidatas(s,camara.imagen).length)P.abrir(redaccion(s,camara.imagen),'redaccion','wide');else prensa();
}
document.addEventListener('input',e=>{const k=e.target.dataset?.o;if(!k)return;opt[k]=e.target.type==='checkbox'?e.target.checked:k==='text'?+e.target.value:e.target.value/100;aplicar();});
for(const t of ['pointerdown','keydown'])document.addEventListener(t,()=>sonido.despertar());
addEventListener('resize',()=>escena.ajustar());
document.addEventListener('visibilitychange',()=>{if(document.hidden){persistir();sonido.oir(s);}else sonido.despertar();});
addEventListener('pagehide',persistir);
function fotograma(ahora){
  requestAnimationFrame(fotograma);const dt=Math.min(.1,(ahora-antes)/1000||0);antes=ahora;
  if(modo==='video'){const q=video.pasa(dt);if(q){escena.dibujar(q.s,q.v,q.reloj,dt);sonido.oir(q.s,{calle:q.anda});}return;}
  if(modo==='editor'||modo==='asamblea'||!s){sonido.oir(null,{menu:true});return;}
  const mando=modo==='turno',juego=modo==='juego',vivo=mando?turno.activo()&&!s.ended:juego?P.activo()&&!P.quieta:true;
  if(vivo){
    const i=juego?P.entrada(dt):{x:0,y:0,run:false};acc+=dt*(mando?turno.velocidad:juego&&!s.cancion?P.velocidad:1);let n=0;while(acc>=DT&&n++<12){if(juego||mando)cinta.paso(s,i);step(s,i);acc-=DT;}if(n>=12)acc=0;
    reloj+=dt;if(!juego&&!mando){s.ev=null;v.mira=block(s,'cabeza').x-5;if(s.ended||block(s,'cabeza').x>170)fondo();}
    auto+=dt;if(auto>10){auto=0;persistir();}
  }else if(juego){P.recorrer(dt);dron.pasa(dt);}
  if(mando)turno.fotograma(dt);if(juego)ojos.pinta(s,dt);escena.dibujar(s,v,reloj,dt);hacer('mirar',dron.abierto?dron.mira():escena.cam.x);
  if(mando){camara.revisa(s);if(s.ended&&!visto){visto=true;store.set('auto',null);sonido.suena('done');const f=candidatas(s,camara.imagen).sort((a,b)=>b.t-a.t)[0];if(f)hacer('portada',f.n);declara=heridos(s).policia.length;cierra(parteDeHeridos(s,declara),'parte','wide');}}
  if(juego){
    camara.pinta(s);camara.revisa(s);P.fotograma(dt);
    if(s.stamp!==ultimaPista){const l=s.log.find(l=>l.kind);if(l&&l.n>ultimaPista)sonido.suena(l.kind);ultimaPista=s.stamp;}
    if(s.ended&&!visto)terminar();
  }
  sonido.oir(s,{calle:vivo&&(juego||mando),menu:!juego&&!mando||!!s.ended});
}
function cambiarIdioma(k){if(k===idioma())return;persistir();if(ponerIdioma(k)){sessionStorage.setItem(KEY+'vuelve',modo);location.replace(conIdioma(location.href,k));}}
document.addEventListener('change',e=>{if(e.target.dataset?.idioma!==undefined)cambiarIdioma(e.target.value);});
escena.ajustar();aplicar();inicio();requestAnimationFrame(fotograma);
{const m=sessionStorage.getItem(KEY+'vuelve');sessionStorage.removeItem(KEY+'vuelve');if(m){if(m==='juego'||m==='turno')retomar(store.get('auto'));menu('options');}}
const invitacion=location.hash.match(/^#mani=([a-z]{5,7})$/i)?.[1];if(invitacion){history.replaceState(null,'',location.pathname+location.search);if(acompanada)compania(invitacion);}
if(location.hash==='#qa')window.qa={dron,video,cinta,vitrina,pasa:()=>step(s,{x:0,y:0,run:false}),get parar(){return LEVELS[s?.level]?.parar;},v,P,sonido,escena,camara,ojos,turno,hoja,hacer,ordenar,lead,mia:p=>mine(s,p),mision,jugar,menu,get s(){return s;},get modal(){return P.modal;},get modo(){return modo;}};
