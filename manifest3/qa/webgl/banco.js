import {newGame,step,sync} from './sim.js';
import {block} from './nucleo.js';
import {crearEscena} from './escena.js';
const q=new URLSearchParams(location.hash.slice(1)),cv=document.querySelector('canvas');
if(q.get('gl1')){const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,o){return k==='webgl2'?null:g.call(this,k,o);};}
const s=newGame(q.get('nivel')||'grande'),escena=crearEscena(cv,q.get('calidad')?{calidad:q.get('calidad')}:{}),v={mira:null,zoom:+(q.get('zoom')||1),limpio:false};
const b={s,v,escena,block:id=>block(s,id),ritmo:[],paso:[],corre:true,t:0,pinta(dt=1/60){b.t+=dt;s.eye=escena.cam.x;escena.dibujar(s,v,b.t,dt);},simula(n){for(let i=0;i<n;i++){s.eye=escena.cam.x;step(s);}}};
let u=0,a=0;const G=cv.getContext('webgl2')||cv.getContext('webgl'),x=G.getExtension('WEBGL_debug_renderer_info');b.gpu=x?G.getParameter(x.UNMASKED_RENDERER_WEBGL):'';
function f(n){
  const dt=Math.min(.1,(n-u)/1000||.016);u=n;if(b.corre){a+=dt;const t0=performance.now();let k=0;s.eye=escena.cam.x;if(s.ev)sync(s);while(a>=1/30&&k++<3){step(s);a-=1/30;}if(k>=3)a=0;const t1=performance.now();b.t+=dt;escena.dibujar(s,v,b.t,dt);b.ritmo.push(dt*1000);b.paso.push([t1-t0,performance.now()-t1]);}
  requestAnimationFrame(f);
}
if(q.get('ya'))s.ev=null;window.banco=b;requestAnimationFrame(f);
