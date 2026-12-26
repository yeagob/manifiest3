import {PIE} from './seccion.js';
import {lead,get,clamp,gap,edge,block} from './nucleo.js';
import {near} from './sim.js';
import {sobrePancarta} from './pancarta.js';
import {rodeo} from './lona.js';
import {aparcados,esquivar,despejado} from './estorbos.js';
import {extremos} from './mapa.js';
import {tr} from './idioma.js';
const LENTO=24;
export function makeControl({lienzo,scene,estado,hacer,v,activo,al}){
  const dedos=new Map(),teclas=new Set();let gesto=null,meta=null,pinza=null,ultimo=null,arrastre=null;
  const quieto=()=>{meta=null;teclas.clear();},cosa=q=>['objeto','coche','npc','suelto','local','muro','fachada'].includes(q.k);
  const punto=e=>{const r=lienzo.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  const mira=(X,Y)=>{const s=estado(),q=scene.tocar(s,X,Y);if(q&&!['suelo','local','muro','fachada'].includes(q.k))return q;const w=scene.mundo(X,Y);if(sobrePancarta(s,w))return {k:'pancarta'};return q||{k:'suelo',x:w.x,y:w.y};};
  const coches=()=>aparcados(scene.calle?.()?.adornos?.()||[]);
  function andar(w,run){v.mira=null;w=despejado(w,coches());meta={x:clamp(w.x,-400,edge(estado())),y:clamp(w.y,PIE,5.6),run,t:0};v.marca={x:meta.x,y:meta.y,t:1};}
  function irA(id){v.mira=null;meta={id,t:0,cerca:0};}
  function irCosa(w,vale,al,sigue=null){const a=lead(estado());if(!a)return;if(vale()){quieto();al();return;}andar(w,Math.abs(w.x-a.x)>6);Object.assign(meta,{vale,al,sigue});}
  function toque(X,Y,tipo,antes=null){
    const que=(X,Y)=>antes?.k==='persona'?antes:mira(X,Y);
    if(al.lanzando?.()){if(tipo==='mouse')al.lanza();return;}
    if(al.quieta?.()){const q=que(X,Y);if(q.k==='persona')al.elegir(q.p.id);else if(q.k==='pancarta')al.leer(tipo!=='mouse');else al.soltar?.();return;}
    if(al.apuntando?.()){al.apunta(scene.tocar(estado(),X,Y,true)||{k:'suelo'},scene.mundo(X,Y));return;}
    const s=estado(),q=que(X,Y),ahora=performance.now(),doble=ultimo&&ahora-ultimo.t<330&&Math.hypot(X-ultimo.X,Y-ultimo.Y)<30;ultimo={t:ahora,X,Y};
    if(q.k==='persona'){if(doble)al.llevar(q.p.id);else al.elegir(q.p.id);return;}
    if(q.k==='pancarta'){al.soltar?.();al.leer(tipo!=='mouse');return;}
    if(cosa(q)&&al.cosa?.(q))return;
    if(al.soltar?.())return;const w=scene.mundo(X,Y);andar(w,doble);
    if(!lead(s))meta=null;
  }
  lienzo.addEventListener('contextmenu',e=>e.preventDefault());
  lienzo.addEventListener('pointerdown',e=>{
    if(!activo()||e.pointerType==='mouse'&&e.button!==0)return;
    const [X,Y]=punto(e);dedos.set(e.pointerId,{X,Y});try{lienzo.setPointerCapture(e.pointerId);}catch{}
    v.tactil=e.pointerType!=='mouse';const cierra=al.tocado?.();if(al.lanzando?.()&&dedos.size===1)al.punta(X,Y);
    if(dedos.size===1)gesto={cierra,q:e.pointerType!=='mouse'&&!al.lanzando?.()&&!al.apuntando?.()?mira(X,Y):null,X,Y,X0:X,tipo:e.pointerType,mueve:false,mira:scene.cam.x,ancho:scene.cam.ancho||20};
    else if(dedos.size===2){const [a,b]=[...dedos.values()];pinza={d:Math.hypot(a.X-b.X,a.Y-b.Y)||1,zoom:v.zoom};gesto=null;arrastre=null;}
  });
  lienzo.addEventListener('pointermove',e=>{
    const [X,Y]=punto(e);
    if(dedos.has(e.pointerId))dedos.set(e.pointerId,{X,Y});
    if(!activo())return;
    if(pinza&&dedos.size>=2){const [a,b]=[...dedos.values()];v.zoom=clamp(pinza.zoom*Math.hypot(a.X-b.X,a.Y-b.Y)/pinza.d,.4,1.35);return;}
    if(al.lanzando?.()&&(gesto||e.pointerType==='mouse')){al.punta(X,Y);v.sobre='';lienzo.style.cursor='crosshair';return;}
    if(gesto){if(!gesto.mueve&&Math.hypot(X-gesto.X,Y-gesto.Y)>(gesto.tipo==='mouse'?7:12)){gesto.mueve=true;gesto.X0=X;v.mira=gesto.mira;meta=null;}if(gesto.mueve)arrastre=gesto.mira-(X-gesto.X0)/(lienzo.clientWidth||1)*gesto.ancho;return;}
    if(e.pointerType==='mouse'&&al.apuntando?.()){v.sobre='';lienzo.style.cursor='crosshair';}else if(e.pointerType==='mouse'){const q=mira(X,Y);v.sobre=q.k==='persona'?q.p.id:'';al.leer(q.k==='pancarta'||sobrePancarta(estado(),scene.mundo(X,Y)),true);lienzo.style.cursor=q.k==='persona'||q.k==='pancarta'||cosa(q)&&al.sirve?.(q)?'pointer':'default';}
  });
  const fin=(e,vale)=>{
    if(!dedos.delete(e.pointerId))return;const g=gesto;if(pinza){if(dedos.size<2)pinza=null;gesto=null;return;}
    gesto=null;if(g&&g.mueve){arrastre=null;return;}if(vale&&g&&!g.cierra&&activo())toque(...punto(e),g.tipo,g.q);
  };
  lienzo.addEventListener('pointerup',e=>fin(e,true));lienzo.addEventListener('pointercancel',e=>fin(e,false));
  lienzo.addEventListener('pointerleave',()=>{v.sobre='';al.leer(false,true);});
  lienzo.addEventListener('wheel',e=>{e.preventDefault();if(activo())v.zoom=clamp(v.zoom*(e.deltaY>0?.92:1.08),.4,1.35);},{passive:false});
  addEventListener('blur',()=>{teclas.clear();dedos.clear();gesto=pinza=arrastre=null;});
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||''))return;const c=e.code;
    if(!activo()){if(!e.repeat)al.teclaModal(e);return;}
    if(['Tab','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(c)&&(c!=='Tab'&&c!=='Space'||!e.target.closest?.('button')))e.preventDefault();
    teclas.add(c);if(!e.repeat)al.tecla(c,e);
  });
  addEventListener('keyup',e=>teclas.delete(e.code));
  const k=(...l)=>l.some(c=>teclas.has(c))?1:0;
  function arrastra(dt){if(arrastre!==null){const d=arrastre-(v.mira??scene.cam.x),m=LENTO*dt;v.mira=(v.mira??scene.cam.x)+clamp(d,-m,m);}}
  function recorrer(dt){
    arrastra(dt);const x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft');if(!x)return;
    const [a,b]=extremos(estado());v.mira=clamp((v.mira??scene.cam.x)+x*dt*(k('ShiftLeft','ShiftRight')?LENTO:LENTO/2),a-6,b+6);
  }
  function entrada(dt){const i=pasos(dt),a=lead(estado());return a?esquivar(a,i,coches()):i;}
  function pasos(dt){
    const s=estado(),a=lead(s);arrastra(dt);
    const x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),y=k('KeyS','ArrowDown')-k('KeyW','ArrowUp'),run=!!k('ShiftLeft','ShiftRight');
    if(x||y){meta=null;v.mira=null;return {x,y,run};}
    const j=al.palanca?.();if(j&&(j.x||j.y)){meta=null;v.mira=null;return j;}
    if(!meta||!a)return {x:0,y:0,run:false};
    meta.t+=dt;if(meta.t>45){meta=null;return {x:0,y:0,run:false};}
    if(meta.id){
      const p=get(s,meta.id)||s.npcs.find(n=>n.id===meta.id)||s.cars.find(c=>c.id===meta.id);if(!p||p.role==='gone'||p.role==='arrested'){meta=null;return {x:0,y:0,run:false};}
      if(gap(p,a)<(p.who?2.6:1.5)){const n=near(s);meta.cerca+=dt;if(n&&n.p===p||meta.cerca>.25){const id=meta.id;meta=null;if(!hacer('hablar',id)&&!s.talk)hacer('conversar',id);}return {x:0,y:0,run:false};}
      const [x,y]=rodeo(a,p.x,p.y,block(s,'cabeza'));return {x:x-a.x,y:(y-a.y)*1.6,run:gap(p,a)>9};
    }
    if(meta.sigue){const w=meta.sigue();if(w){meta.x=w.x;meta.y=w.y;}}
    if(meta.al&&meta.vale()||Math.hypot(meta.x-a.x,meta.y-a.y)<.35){const f=meta.al;meta=null;f?.();return {x:0,y:0,run:false};}
    const [mx,my]=rodeo(a,meta.x,meta.y,block(s,'cabeza'));return {x:mx-a.x,y:(my-a.y)*1.6,run:meta.run};
  }
  return {entrada,recorrer,irA,irCosa,andar,quieto,get arrastrando(){return arrastre!==null;},get andando(){return !!meta;}};
}
