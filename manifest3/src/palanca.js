import {tr} from './idioma.js';
export const RADIO=44;
export const MUERTA=.2;
export const CORRE=1.35;
export function empuje(dx,dy,radio=RADIO){
  const d=Math.hypot(dx,dy)/radio;if(d<MUERTA)return {x:0,y:0,run:false};
  return {x:dx/d/radio,y:dy/d/radio,run:d>CORRE};
}
export function makePalanca({padre,activo,alMover=()=>{}}){
  const e=document.createElement('div');e.id='palanca';e.setAttribute('role','application');e.setAttribute('aria-label',tr('Palanca para caminar'));e.innerHTML='<i><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5l5 6H15zM20 35l5-6H15zM5 20l6-5v10zM35 20l-6-5v10z"/></svg></i>';padre.append(e);
  const pomo=e.firstChild;let dedo=null,v={x:0,y:0,run:false};
  const suelta=()=>{dedo=null;v={x:0,y:0,run:false};pomo.style.transform='';e.classList.remove('puesta','corre');};
  function mueve(q){
    const dx=q.clientX-dedo.X,dy=q.clientY-dedo.Y,d=Math.hypot(dx,dy)||1,m=Math.min(d,RADIO)/d;v=empuje(dx,dy);
    pomo.style.transform='translate('+Math.round(dx*m)+'px,'+Math.round(dy*m)+'px)';e.classList.toggle('corre',v.run);
  }
  e.addEventListener('contextmenu',q=>q.preventDefault());
  e.addEventListener('pointerdown',q=>{
    if(dedo||!activo())return;const r=e.getBoundingClientRect();dedo={id:q.pointerId,X:r.x+r.width/2,Y:r.y+r.height/2};try{e.setPointerCapture(q.pointerId);}catch{}
    e.classList.add('puesta');alMover();mueve(q);
  });
  e.addEventListener('pointermove',q=>{if(dedo?.id===q.pointerId)mueve(q);});
  for(const k of ['pointerup','pointercancel','lostpointercapture'])e.addEventListener(k,q=>{if(dedo?.id===q.pointerId)suelta();});
  addEventListener('blur',suelta);
  return {e,leer:()=>dedo&&activo()?v:null,suelta,get puesta(){return !!dedo;}};
}
