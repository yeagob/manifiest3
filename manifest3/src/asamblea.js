import {ASAMBLEAS,FINALES,decisiones,suma} from './asambleas.js';
import {conversacion,empezar,vista,responder} from './dialogo.js';
import {bocadillo} from './ficha-dialogo.js';
import {crearEscenario} from './escenario.js';
import {boton,esc} from './ficha.js';
import {tr} from './idioma.js';
const REACCION={100:'contenta',75:'contenta',50:'',25:'asustada'};
const hoja=e=>'<div class="as-hoja" aria-hidden="true"><i></i><small>'+e.dia+'</small><b>'+e.numero+'</b><span>'+e.hora+'</span></div>';
export function abrirAsamblea({id,indice=0,refuerzo=0,base=0,calma=()=>false,guardar=()=>{},sonar=()=>{},alSalir}){
  const escenas=(ASAMBLEAS[id]||FINALES[id]).escenas,raiz=document.createElement('section');let i=-1,d=null,tomadas=0,sello='',estado={},viva=true,ultimo=-1;
  raiz.id='asamblea';raiz.setAttribute('role','dialog');raiz.setAttribute('aria-modal','true');raiz.setAttribute('aria-label',tr('Entre una mani y la siguiente'));
  raiz.innerHTML='<canvas aria-hidden="true"></canvas><div class="as-dia"></div><button class="as-saltar" data-b="saltar">'+tr('Saltar')+'</button><div class="as-panel papel" aria-live="polite" tabindex="-1"></div>';document.body.append(raiz);
  const $=q=>raiz.querySelector(q),lienzo=$('canvas'),panel=$('.as-panel'),escenario=crearEscenario(lienzo);
  const charla=escenas.findIndex(e=>e.charla),faltan=()=>i>charla||charla<0?0:decisiones(id)-tomadas;
  const ultima=()=>i===escenas.length-1;
  function pintar(){
    const e=escenas[i],v=d&&vista(d),ops=v&&v.opciones.length>1?v.opciones:[e.boton||(ultima()?tr('Salir a la calle'):tr('Seguir'))];
    panel.innerHTML=(v?bocadillo({...v,gesto:estado.tono,oficio:'',yo:v.yo===tr('Seguir')?'':v.yo}):'<p class="as-solo"><span>'+e.dia+' '+e.numero+'. '+e.hora+'. </span>'+esc(e.texto.replace('{n}',base+refuerzo))+'</p>')+sello+'<div class="choices row">'+ops.map((q,j)=>boton('ans:'+j,esc(q))).join('').replaceAll('data-a=','data-b=')+'</div>';
    panel.scrollTop=0;panel.focus({preventScroll:true});ultimo=-1;
  }
  function escuchar(){
    const {quien,falla,haremos,llega,acierto,todos='',tono='',animo}=conversacion(d.conv).nodos[d.nodo][2];
    if(falla)estado.listas[0].notas.push(falla);if(haremos)estado.listas[1].notas.push(haremos);if(llega)estado.llegaron.push(llega);
    sello='';if(acierto){const n=suma(id,acierto);refuerzo+=n;tomadas++;sello='<p class="as-sello a'+acierto+'"><b>'+tr('{n} % de acierto',{n:acierto})+'</b><span>'+(n>1?tr('+{n} personas',{n}):tr('+1 persona'))+'</span><small>'+tr('Seréis {n} en la próxima mani',{n:base+refuerzo})+'</small></p>';}
    estado.habla=quien;estado.todos=todos;estado.tono=tono;estado.animo=animo??(REACCION[acierto]||tono);if(falla||haremos||llega)sonar('paper');
  }
  function arranca(h){
    if(calma()){h.remove();return;}h.classList.add('rota');$('.as-dia').append(h);setTimeout(()=>h.remove(),280);
  }
  function ir(k){
    i=k;sello='';const e=escenas[i],dia=$('.as-dia'),vieja=dia.lastElementChild;d=e.charla?empezar('asamblea-'+id,e.gente[0].id):null;
    estado={llegaron:[],listas:e.listas?.map(titulo=>({titulo,notas:[]}))};escenario.poner(e,estado);if(d){refuerzo=0;tomadas=0;escuchar();}
    dia.innerHTML=hoja(e);if(vieja)arranca(vieja);
    guardar(i,refuerzo);sonar('paper');pintar();
  }
  function salir(){if(!viva)return;viva=false;document.removeEventListener('keydown',tecla,true);raiz.remove();alSalir(ASAMBLEAS[id]?refuerzo+faltan()*suma(id,50):0);}
  function hacer(b){
    if(b==='saltar')return salir();
    if(d&&responder(d,+b.split(':')[1])?.sigue){const h=$('.as-hoja:not(.rota)');if(h)arranca(h);escuchar();pintar();}
    else if(ultima())salir();else ir(i+1);
  }
  function tecla(ev){
    const n=+ev.key,l=[...raiz.querySelectorAll('.choices button')];if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();if(!ev.repeat)salir();}
    else if(l.length>1&&l[n-1]){ev.preventDefault();ev.stopPropagation();hacer('ans:'+(n-1));}
    else if((ev.key==='Enter'||ev.key===' ')&&document.activeElement===panel){ev.preventDefault();ev.stopPropagation();if(!ev.repeat&&l.length===1)hacer('ans:0');}
    else if(ev.key==='Tab'){const l=[...raiz.querySelectorAll('.choices button,.as-saltar')],k=l.indexOf(document.activeElement);ev.preventDefault();ev.stopPropagation();l[(k+(ev.shiftKey?l.length-1:1))%l.length].focus();}
    else {if(ev.repeat&&(ev.key==='Enter'||ev.key===' '))ev.preventDefault();ev.stopPropagation();}
  }
  raiz.addEventListener('click',ev=>{const b=ev.target.closest('[data-b]');ev.stopPropagation();if(b)hacer(b.dataset.b);});document.addEventListener('keydown',tecla,true);
  function tapado(){const a=lienzo.getBoundingClientRect(),b=panel.getBoundingClientRect();return b.left<a.right-4&&b.top<a.bottom?a.bottom-b.top:0;}
  function cuadro(t){
    if(!viva)return;requestAnimationFrame(cuadro);const g=Math.floor(t/50);if(g===ultimo||document.hidden)return;ultimo=g;escenario.pintar(t/1000,calma(),tapado());
  }
  ir(Math.min(indice,escenas.length-1));requestAnimationFrame(cuadro);
}
