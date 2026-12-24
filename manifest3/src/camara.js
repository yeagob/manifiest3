import {canvas} from './paper.js';
import {encuadre,ojo,mejorAngulo,conCamara,CAMPO} from './prensa.js';
import {clamp,lead,holds} from './nucleo.js';
import {botonCompartir} from './compartir.js';
import {tr} from './idioma.js';
const FW=960,FH=640,CLAVE='manifest3:fotos',ROLLOS=3;
export function crearCamara({escena,hacer,v,alCerrar=()=>{},calma=()=>false}){
  const e=document.createElement('div');e.id='pr-visor';e.hidden=true;
  e.innerHTML='<div class="pr-marco"><i></i><i></i><i></i><i></i><b class="pr-rec"></b><span class="pr-pie"></span></div><div class="pr-mandos"><button data-pr="salir">'+tr('Guardar la cámara')+'</button><button data-pr="tirar" class="pr-tirar" aria-label="'+tr('Hacer la foto')+'"><i></i></button><button data-pr="selfie">'+tr('Selfi')+'</button></div><div class="pr-copia" hidden><figure><img alt=""><figcaption></figcaption></figure><div class="pr-luego"></div></div><div class="pr-flash"></div>';
  document.body.append(e);
  const $=q=>e.querySelector(q),marco=$('.pr-marco'),pie=$('.pr-pie'),rec=$('.pr-rec'),flash=$('.pr-flash'),tirar=$('.pr-tirar'),copia=$('.pr-copia'),girar=$('[data-pr=selfie]');
  const r={ang:0,alto:0,campo:1.1,selfie:false},dedos=new Map();let s=null,abierta=false,pellizco=0,ultimo='',hechas=new Map(),rollo='',mia=null;
  const lee=()=>{try{return JSON.parse(localStorage.getItem(CLAVE))||[];}catch{return [];}};
  const graba=()=>{const l=lee().filter(q=>q.id!==rollo);l.unshift({id:rollo,f:[...hechas]});for(let n=ROLLOS;n>0;n--)try{localStorage.setItem(CLAVE,JSON.stringify(l.slice(0,n)));return;}catch{}};
  const abreRollo=q=>{if((q.rollo||'')===rollo)return;rollo=q.rollo||'';hechas=new Map(lee().find(l=>l.id===rollo)?.f||[]);};
  const zoom=n=>{const [a,b]=CAMPO[conCamara(lead(s))?'camara':'movil'];r.campo=clamp(n,a,b);};
  function pon(){
    const W=innerWidth,H=innerHeight,tumbado=H<=520,h=Math.min(H*(tumbado?.86:.72),(tumbado?W-250:Math.min(W*.94,W-36))/1.5),w=h*1.5;
    marco.style.cssText='left:'+(W-w)/2+'px;top:'+(H-h)/2+'px;width:'+w+'px;height:'+h+'px;';
    r.ang=Math.atan2(Math.sin(r.ang),Math.cos(r.ang));r.alto=clamp(r.alto,-.35,.35);
    v.giro={id:s.ctrl,ang:r.ang,alto:r.alto,campo:2*Math.atan(Math.tan(r.campo/2)*W/w),selfie:r.selfie};
  }
  function toma(giro,calidad){
    const t=escena.fotograma({ancho:FW,alto:FH,giro,limpio:true}),o=canvas(FW,FH);o.getContext('2d').drawImage(t,0,0,t.width,t.height,0,0,FW,FH);return o.toDataURL('image/jpeg',calidad);
  }
  const girado=()=>copia.hidden;
  function dispara(){
    if(!abierta||!girado()||tirar.disabled)return;mia={ang:r.ang,alto:r.alto,campo:r.campo,selfie:r.selfie,id:s.ctrl};
    if(!hacer('foto',r.ang,r.campo,r.selfie?1:0)){mia=null;return;}
    revisa(s);const f=s.photos.find(q=>q.n===s.flash);
    if(!calma()){flash.classList.remove('va');void flash.offsetWidth;flash.classList.add('va');}
    if(!f){$('.pr-pie').textContent=tr('El carrete está lleno de fotos mejores.');return;}
    copia.querySelector('img').src=hechas.get(f.n)||'';copia.querySelector('figcaption').textContent=f.cap;
    $('.pr-luego').innerHTML='<button data-pr="otra">'+tr('Repetir')+'</button>'+(holds(lead(s),'movil')?'<button data-pr="deja" data-a="movil:subir:'+f.n+':0">'+tr('Publicar')+'</button>':'')+botonCompartir('enviar:foto:'+f.n,tr('Compartir'))+'<button data-pr="salir">'+tr('Seguir la marcha')+'</button>';copia.hidden=false;
  }
  function abre(q){
    const p=lead(q);if(!p||q.photoT>0)return;s=q;abierta=true;r.alto=0;r.selfie=false;const c=conCamara(p);r.campo=1.1;r.ang=mejorAngulo(q,p,r.campo);
    e.hidden=false;copia.hidden=true;e.classList.toggle('pr-prensa',c);rec.textContent=c?tr('Cámara de prensa'):tr('Móvil de {name}',{name:p.name});girar.hidden=!holds(p,'movil');document.body.classList.add('pr-mirando');ultimo='';pon();pinta(q,true);
  }
  function cierra(){if(!abierta)return;abierta=false;v.giro=null;e.hidden=true;dedos.clear();document.body.classList.remove('pr-mirando');alCerrar();}
  function pinta(q){
    s=q;if(!abierta)return;if(q.ended||q.ev){cierra();return;}pon();
    const p=lead(q);if(!p){cierra();return;}const f=encuadre(q,ojo(p,r.ang,r.campo)),t=(r.selfie?p.name+'. ':'')+f.pie+(f.n>9?' · '+tr('{n} personas',{n:f.n}):'');
    tirar.disabled=escena.cargando<1;if(t!==ultimo){ultimo=t;pie.textContent=t;}girar.classList.toggle('on',r.selfie);
  }
  function revisa(q){
    abreRollo(q);let nueva=false;
    for(const f of q.photos){if(hechas.has(f.n)||q.time-f.t>2)continue;hechas.set(f.n,mia&&!f.auto&&!f.ia?toma(mia,.76):toma({id:f.ojo,ang:f.ang,alto:0,campo:f.campo,selfie:f.selfie},.7));nueva=true;}
    mia=null;if(!nueva)return;for(const n of hechas.keys())if(!q.photos.some(f=>f.n===n))hechas.delete(n);graba();
  }
  e.addEventListener('pointerdown',q=>{if(q.target.closest('button')||!girado())return;e.setPointerCapture(q.pointerId);dedos.set(q.pointerId,[q.clientX,q.clientY]);});
  e.addEventListener('pointermove',q=>{
    const d=dedos.get(q.pointerId);if(!d)return;
    if(dedos.size===1){const k=v.giro.campo/innerWidth;r.ang-=(q.clientX-d[0])*k;r.alto+=(q.clientY-d[1])*k;}
    dedos.set(q.pointerId,[q.clientX,q.clientY]);
    if(dedos.size===2){const [a,b]=[...dedos.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pellizco)zoom(r.campo*pellizco/n);pellizco=n;}
    pon();
  });
  const suelta=q=>{dedos.delete(q.pointerId);pellizco=0;};e.addEventListener('pointerup',suelta);e.addEventListener('pointercancel',suelta);
  e.addEventListener('wheel',q=>{q.preventDefault();if(!girado())return;zoom(r.campo*(q.deltaY>0?1.06:.94));pon();},{passive:false});
  const manda={salir:cierra,deja:cierra,tirar:dispara,otra(){copia.hidden=true;},selfie(){r.selfie=!r.selfie;r.ang+=Math.PI;pon();}};
  e.addEventListener('click',q=>{const b=q.target.closest('[data-pr]');if(!b)return;if(!b.dataset.a)q.stopPropagation();b.blur();manda[b.dataset.pr]();});
  addEventListener('resize',()=>{if(abierta)pon();});
  addEventListener('keydown',q=>{
    if(!abierta||q.ctrlKey||q.metaKey||q.altKey||q.code==='Tab')return;const c=q.code,m={KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0],KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1]}[c];
    if((c==='Enter'||c==='Space')&&e.contains(document.activeElement)&&document.activeElement!==e){q.stopImmediatePropagation();return;}
    q.preventDefault();q.stopImmediatePropagation();
    if(c==='Escape'){girado()?cierra():manda.otra();return;}if(!girado())return;
    if(m){r.ang+=m[0]*.09;r.alto+=m[1]*.05;pon();}else if((c==='Space'||c==='Enter'||c==='KeyF')&&!q.repeat)dispara();
  },true);
  return {abre,cierra,mira(a){r.ang=a;pon();},pinta,revisa,dispara,get abierta(){return abierta;},imagen:(q,n)=>{abreRollo(q);return hechas.get(n)||'';}};
}
