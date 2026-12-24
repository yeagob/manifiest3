import {tr} from './idioma.js';
import {canvas} from './paper.js';
import {clamp,lead,block} from './nucleo.js';
import {extremos} from './mapa.js';
import {BAJO,ALTO,LADO,encuadra,alargado,compensa,giroDe,vistaDe} from './vuelo.js';
import {FILTROS,filtro,cssDe,capasHtml,revela} from './filtros.js';
const LARGO=1280,CORRE=9,SUBE=4,GIRO=1.6,ZOOM=[.8,2.6];
const flecha=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
export function crearDron({escena,v,guardar,lugar=()=>'',calma=()=>false,sonar=()=>{},alCerrar=()=>{},recordar={get:()=>null,set:()=>{}}}){
  const e=document.createElement('div'),velo=document.createElement('div'),lienzo=document.getElementById('stage');e.id='dron';velo.id='velo';e.hidden=velo.hidden=true;
  e.innerHTML='<div class="dr-alto"><button data-dr="salir">'+tr('Volver')+'<kbd>'+tr('Esc')+'</kbd></button><p class="dr-nota" role="status"></p></div>'+
    '<div class="dr-mando" aria-hidden="true"><i></i></div>'+
    '<div class="dr-pie"><div class="dr-filtros" role="group" aria-label="'+tr('Filtros')+'">'+FILTROS.map(f=>'<button data-dr="filtro" data-f="'+f.id+'" aria-pressed="false">'+f.name+'</button>').join('')+'</div></div>'+
    '<div class="dr-lado"><button data-dr="sube" aria-label="'+tr('Subir')+'">'+flecha('M12 4l8 9h-5v7H9v-7H4z')+'</button><button data-dr="tirar" class="dr-tirar" aria-label="'+tr('Hacer la foto')+'"><i></i></button><button data-dr="baja" aria-label="'+tr('Bajar')+'">'+flecha('M12 20l8-9h-5V4H9v7H4z')+'</button></div><div class="dr-flash"></div>';
  document.body.append(velo,e);
  const $=q=>e.querySelector(q),nota=$('.dr-nota'),mando=$('.dr-mando'),bola=$('.dr-mando i'),flash=$('.dr-flash'),teclas=new Set(),dedos=new Map(),c={x:0,y:3,sube:3,ang:Math.PI,alto:-.3,zoom:1};
  let s=null,abierto=false,f=filtro(recordar.get('filtro')),palo=null,pellizco=0,alza=0,vel={x:0,y:0},reloj=0,ocupado=false;
  const limita=()=>{const [a,b]=extremos(s);c.x=clamp(c.x,a-14,b+16);c.y=clamp(c.y,...LADO);c.sube=clamp(c.sube,BAJO,ALTO);c.alto=clamp(c.alto,-.6,.35);c.ang=Math.atan2(Math.sin(c.ang),Math.cos(c.ang));c.zoom=clamp(c.zoom,...ZOOM);};
  function pon(){
    limita();const g=giroDe(c,innerWidth,innerHeight);if(!calma()&&!ocupado){g.sube=clamp(g.sube+Math.sin(reloj*1.3)*.035,BAJO,ALTO);g.ang+=Math.sin(reloj*.7)*.004;}v.giro=g;
  }
  function pinta(){
    lienzo.style.filter=cssDe(f);velo.innerHTML=capasHtml(f);for(const b of e.querySelectorAll('[data-f]')){const si=b.dataset.f===f.id;b.classList.toggle('on',si);b.setAttribute('aria-pressed',si);if(si)b.scrollIntoView({block:'nearest',inline:'center'});}
  }
  const ayuda=()=>v.tactil?tr('Mueve el dron con el círculo y arrastra para mirar.'):tr('WASD mueve, Q y E bajan y suben, arrastrar mira y la rueda acerca.');
  const dice=(t,dura=3)=>{nota.textContent=t;clearTimeout(dice.t);dice.t=setTimeout(()=>{nota.textContent='';},dura*1000);};
  function abre(q){
    const p=lead(q);if(!p||abierto)return;s=q;abierto=true;const b=block(q,'cabeza');const W=innerWidth,H=innerHeight;Object.assign(c,compensa(encuadra('frente',.6,{x:Math.abs(p.x-b.x)<14?b.x:p.x,y:3,largo:20},{mas:alargado(W,H)}),W,H));
    e.hidden=velo.hidden=false;document.body.classList.add('dr-volando');vel={x:0,y:0};teclas.clear();alza=0;pinta();pon();dice(ayuda(),7);sonar('paper');
  }
  function cierra(){if(!abierto)return;abierto=false;v.giro=null;lienzo.style.filter='';velo.innerHTML='';e.hidden=velo.hidden=true;dedos.clear();suelta();document.body.classList.remove('dr-volando');alCerrar();}
  function suelta(){palo=null;bola.style.transform='';alza=0;}
  async function dispara(){
    if(!abierto||ocupado||escena.cargando<1)return;ocupado=true;pon();const W=innerWidth,H=innerHeight,k=LARGO/Math.max(W,H),w=Math.round(W*k),h=Math.round(H*k),t=escena.fotograma({ancho:w,alto:h,giro:v.giro,limpio:true}),o=canvas(w,h);
    o.getContext('2d',{willReadFrequently:true}).drawImage(t,0,0,t.width,t.height,0,0,w,h);revela(o,f);sonar('foto');if(!calma()){flash.classList.remove('va');void flash.offsetWidth;flash.classList.add('va');}
    const foto=await new Promise(r=>o.toBlob(r,'image/jpeg',.84)),q=foto&&await guardar({clase:'dron',foto,titulo:lugar(s),pie:f.id==='papel'?'':tr('Filtro «{filtro}»',{filtro:f.name})});ocupado=false;if(abierto)dice(!q?tr('No se ha podido hacer la foto.'):q.fijo?tr('Foto guardada en tu biblioteca.'):tr('No queda sitio en este navegador: la foto se perderá al salir del juego.'),q?.fijo?3:7);
  }
  function pasa(dt){
    if(!abierto)return;reloj+=dt;const k=(...l)=>l.some(q=>teclas.has(q))?1:0,rapido=k('ShiftLeft','ShiftRight')?2:1;
    const ax=palo?palo.x:k('KeyD')-k('KeyA'),ay=palo?palo.y:k('KeyW')-k('KeyS'),m=Math.min(1,dt*(calma()?30:5)),cos=Math.cos(c.ang),sen=Math.sin(c.ang);
    vel.x+=((cos*ay-sen*ax)*CORRE*rapido-vel.x)*m;vel.y+=((sen*ay+cos*ax)*CORRE*rapido-vel.y)*m;c.x+=vel.x*dt;c.y+=vel.y*dt;
    c.sube+=(k('KeyE')-k('KeyQ')+alza)*SUBE*dt;c.ang+=(k('ArrowRight')-k('ArrowLeft'))*GIRO*dt;c.alto+=(k('ArrowUp')-k('ArrowDown'))*.7*dt;pon();$('.dr-tirar').disabled=escena.cargando<1;
  }
  const elige=id=>{f=filtro(id);recordar.set('filtro',f.id);pinta();},manda={salir:cierra,tirar:dispara,filtro:b=>elige(b.dataset.f),sube(){},baja(){}};
  e.addEventListener('contextmenu',q=>q.preventDefault());
  e.addEventListener('pointerdown',q=>{
    v.tactil=q.pointerType!=='mouse';const b=q.target.closest('[data-dr]')?.dataset.dr;
    if(b==='sube'||b==='baja'){alza=b==='sube'?1:-1;q.target.closest('button').setPointerCapture(q.pointerId);return;}if(b||q.target.closest('.dr-filtros'))return;
    e.setPointerCapture(q.pointerId);if(!palo&&q.target.closest('.dr-mando')){const r=mando.getBoundingClientRect();palo={id:q.pointerId,X:r.x+r.width/2,Y:r.y+r.height/2,r:r.width/2,x:0,y:0};lleva(q);return;}dedos.set(q.pointerId,[q.clientX,q.clientY]);
  });
  function lleva(q){let x=(q.clientX-palo.X)/palo.r,y=(q.clientY-palo.Y)/palo.r;const n=Math.hypot(x,y);if(n>1){x/=n;y/=n;}palo.x=x;palo.y=-y;bola.style.transform='translate('+Math.round(x*palo.r*.6)+'px,'+Math.round(y*palo.r*.6)+'px)';}
  e.addEventListener('pointermove',q=>{
    if(palo?.id===q.pointerId){lleva(q);return;}const d=dedos.get(q.pointerId);if(!d)return;
    if(dedos.size===1){const k=v.giro.campo/innerWidth;c.ang-=(q.clientX-d[0])*k;c.alto+=(q.clientY-d[1])*k;}dedos.set(q.pointerId,[q.clientX,q.clientY]);
    if(dedos.size===2){const [a,b]=[...dedos.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pellizco)c.zoom*=n/pellizco;pellizco=n;}
  });
  const acaba=q=>{if(palo?.id===q.pointerId){suelta();return;}if(q.target.closest?.('[data-dr=sube],[data-dr=baja]'))alza=0;dedos.delete(q.pointerId);pellizco=0;};e.addEventListener('pointerup',acaba);e.addEventListener('pointercancel',acaba);
  e.addEventListener('wheel',q=>{q.preventDefault();c.zoom*=q.deltaY>0?.93:1.07;},{passive:false});
  e.addEventListener('click',q=>{const b=q.target.closest('[data-dr]');if(!b)return;q.stopPropagation();b.blur();manda[b.dataset.dr](b);});
  addEventListener('blur',()=>{teclas.clear();dedos.clear();suelta();});addEventListener('keyup',q=>teclas.delete(q.code));
  addEventListener('keydown',q=>{
    if(!abierto||q.ctrlKey||q.metaKey||q.altKey||q.code==='Tab')return;const k=q.code;if((k==='Enter'||k==='Space')&&e.contains(document.activeElement)&&document.activeElement!==e){q.stopImmediatePropagation();return;}
    q.preventDefault();q.stopImmediatePropagation();if(q.repeat)return;const n=/^Digit([1-9])$/.exec(k);if(k==='Escape'||k==='KeyV')cierra();else if(k==='Space'||k==='Enter')dispara();else if(n&&FILTROS[n[1]-1])elige(FILTROS[n[1]-1].id);else teclas.add(k);
  },true);
  return {abre,cierra,pasa,dispara,elige,c,mira:()=>vistaDe(c),get abierto(){return abierto;}};
}
