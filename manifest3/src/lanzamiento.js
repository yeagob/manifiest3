import {FACHADA,PIE} from './seccion.js';
import {clamp,rnd,LEN} from './nucleo.js';
import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
import {romperLocal,nombreLocal} from './locales.js';
export const TIRO=16;
export const PARED=FACHADA+.4;
const MANO=1.2,CRISTAL=1.2,VUELO=2.2,GOLPE=1.1,CERCA=.35,LEJOS=.055;
export const enPared=w=>w.y<PIE-.02;
export const abre=d=>CERCA+d*LEJOS;
export const altura=(t,fin=CRISTAL)=>Math.sin(t*Math.PI)*VUELO+MANO*(1-t)+fin*t;
export function apuntar(s,p,x,y){
  const pared=enPared({y}),Y=pared?PARED:clamp(y,PIE+.1,5.6),dy=Y-p.y,m=Math.sqrt(Math.max(0,TIRO*TIRO-dy*dy)),X=clamp(clamp(x,p.x-m,p.x+m),-400,LEN(s)+20),d=Math.hypot(X-p.x,dy);
  return {x:X,y:Y,x0:p.x,y0:p.y,r:abre(d),fin:pared?CRISTAL:0};
}
export const cristal=(s,w)=>enPared(w)?(s.locales||[]).find(l=>w.x>l.x&&w.x<l.x+l.w):null;
export const golpeado=(s,w,r=GOLPE)=>enPared(w)?null:s.cops.filter(c=>Math.hypot(c.x-w.x,(c.y-w.y)*.8)<r).sort((a,b)=>Math.abs(a.x-w.x)-Math.abs(b.x-w.x))[0]||null;
export function caida(s,w){
  const l=cristal(s,w),local=l&&nombreLocal(l);if(l)return l.roto?tr('Caerá en {local}, que ya está roto',{local}):tr('Caerá en el cristal de {local}',{local});
  return enPared(w)?tr('Caerá contra la pared'):golpeado(s,w,GOLPE+w.r)?tr('Caerá donde está la policía'):tr('Caerá en la calle');
}
export const enOrden=(k,w)=>'t'+k+'|'+w.x.toFixed(2)+'|'+w.y.toFixed(2);
export function lanzada(s,p){
  if(p.en?.[0]!=='t')return null;const [k,x,y]=p.en.slice(1).split('|');if(!['piedra','trasto'].includes(k)||!p.items.includes(k)||!Number.isFinite(+x)||!Number.isFinite(+y))return null;
  const w=apuntar(s,p,+x,+y),a=rnd(s)*Math.PI*2,r=Math.sqrt(rnd(s))*w.r;
  return {k,x:p.x,y:p.y,x0:p.x,y0:p.y,tx:w.x+Math.cos(a)*r,ty:enPared(w)?PARED:clamp(w.y+Math.sin(a)*r,PIE+.05,5.8),fin:w.fin,libre:true,t:0,by:p.id};
}
export function aterriza(s,k){
  if(!k.libre)return false;const w={x:k.tx,y:k.ty},l=cristal(s,w);
  if(l&&!l.roto&&!LEVELS[s.level].calma){romperLocal(s,k.by,l);return true;}
  k.who=golpeado(s,w)?.id;return false;
}
