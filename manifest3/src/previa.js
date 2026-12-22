import {crearEscena} from './escena.js';
import {LEVELS} from './levels.js';
import {RUTAS} from './rutas.js';
import {STAGES} from './etapas.js';
import {empezar} from './formato.js';
import {step} from './sim.js';
import {byId} from './cast.js';
import {columna} from './tablero.js';
let turno=0;
export function crearPrevia(caja,{escena=null,lienzo=null,alMirar=()=>{},alTocar=()=>{}}={}){
  const casa=lienzo?.parentNode,sitio=lienzo?.nextSibling,cv=lienzo||document.createElement('canvas'),v={zoom:1,mira:0,limpio:true,calma:matchMedia('(prefers-reduced-motion:reduce)').matches};
  cv.classList.add('previa');caja.prepend(cv);const e=escena||crearEscena(cv);let s=null,id='',firma='',fila=0,antes=0,reloj=0,plazo=0,dedo=null,vivo=true,ultimo=null;
  const olvida=()=>{if(id){delete LEVELS[id];delete RUTAS[id];delete STAGES[id];}};
  function montar(doc,equipo){
    const f=JSON.stringify([doc.mapa,doc.ruta,doc.nivel.objects,doc.nivel.walls,doc.nivel.cordon]);if(f!==firma){olvida();firma=f;id='previa-'+ ++turno;}
    const d=structuredClone(doc);d.id=d.nivel.id=id;const llevables=d.equipos.filter(q=>d.nivel.blocks.some(b=>q.foco.includes(b.id)&&b.named?.includes(q.lead)&&!b.off&&!b.wait));
    if(!llevables.length){const b=d.nivel.blocks.find(q=>q.named?.length&&!q.off&&!q.wait);if(!b){s=null;return;}d.equipos=[{id:'previa',name:'',foco:[b.id],lead:b.named[0],objetivos:[{t:'llegar'}]}];equipo='previa';}
    else if(!llevables.some(q=>q.id===equipo))equipo=llevables[0].id;
    try{s=empezar(d,equipo);s.ev=null;s.pace=0;for(let i=0;i<20;i++){step(s);s.pace=0;}s.ev=null;}catch{s=null;}
  }
  const tope=()=>s?LEVELS[id].length:0;
  function fotograma(t){
    fila=requestAnimationFrame(fotograma);if(t-antes<31||!s||plazo||!cv.clientWidth)return;if(!s.people.every(p=>byId[p.id])){api.poner(...ultimo);return;}const dt=Math.min(.1,(t-antes)/1000||0);antes=t;reloj+=dt;step(s);s.pace=0;s.ev=null;e.dibujar(s,v,reloj,dt);
  }
  const baja=q=>{dedo={x:q.clientX,y:q.clientY,mira:v.mira,mueve:false};cv.setPointerCapture(q.pointerId);q.stopPropagation();};
  const mueve=q=>{q.stopPropagation();if(!dedo)return;const d=q.clientX-dedo.x;if(!dedo.mueve&&Math.abs(d)<8)return;dedo.mueve=true;v.mira=Math.max(-20,Math.min(tope(),dedo.mira-d/cv.clientWidth*(e.cam.ancho||30)));alMirar(v.mira);};
  const sube=q=>{q.stopPropagation();const d=dedo;dedo=null;if(!d||d.mueve||!s)return;const r=cv.getBoundingClientRect(),t=e.tocar(s,q.clientX-r.left,q.clientY-r.top);if(t?.k==='pancarta')alTocar('mani');else if(t?.p?.b)alTocar('bloque:'+t.p.b);};
  const nada=q=>q.stopPropagation(),oye=[['pointerdown',baja],['pointermove',mueve],['pointerup',sube],['pointercancel',sube],['click',nada],['dblclick',nada],['wheel',nada]];
  caja.addEventListener('pointerdown',baja,true);const capa=oye.slice(1);for(const [k,f] of capa)caja.addEventListener(k,f,true);
  fila=requestAnimationFrame(fotograma);
  const api={
    poner(doc,equipo){ultimo=[doc,equipo];if(!plazo)plazo=setTimeout(()=>{plazo=0;if(vivo)montar(...ultimo);},90);},
    mirar(x){v.mira=x;},bloque(doc,q){const b=doc.nivel.blocks.find(w=>w.id===q);if(!b)return null;if(b.off)return null;if(b.wait)return v.mira=b.wait;const c=columna(doc.nivel).find(w=>w.q===b);return v.mira=(c.x0+c.x1)/2;},
    get mira(){return v.mira;},get lista(){return !!s&&e.cargando>=1;},get estado(){return s;},ajustar:()=>e.ajustar(),
    quitar(){vivo=false;cancelAnimationFrame(fila);clearTimeout(plazo);caja.removeEventListener('pointerdown',baja,true);for(const [k,f] of capa)caja.removeEventListener(k,f,true);cv.classList.remove('previa');if(casa){casa.insertBefore(cv,sitio);e.ajustar();}else cv.remove();olvida();}
  };return api;
}
