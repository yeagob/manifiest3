import {PIE} from './seccion.js';
import {clamp} from './nucleo.js';
export const BAJO=.5;
export const ALTO=9;
export const LADO=[PIE,7.8];
const PECHO=1.2,MIRA=[-.6,.35];
export const foco=(w,h)=>Math.max(w*.72,Math.min(h*.75,w*1.3));
export const campoDe=(w,h,zoom=1)=>2*Math.atan(w/2/(foco(w,h)*zoom));
export const inclina=(sube,lejos)=>clamp(-Math.atan((1.9+sube-PECHO)/Math.max(2,lejos)),...MIRA);
export const giroDe=(c,w,h,toma='')=>({dron:true,id:'',x:c.x,y:clamp(c.y,...LADO),sube:clamp(c.sube,BAJO,ALTO),ang:c.ang,alto:clamp(c.alto,...MIRA),campo:campoDe(w,h,c.zoom||1),toma});
export const vistaDe=c=>c.x+Math.cos(c.ang)*12;
const mezcla=(a,b,u)=>a+(b-a)*u,suave=u=>u*u*(3-2*u);
export const TOMAS={
  frente:{lejos:[9.5,8],ang:[.42,.3],sube:[2.4,3.8]},
  vuelo:{lejos:[8,7],ang:[.3,.42],sube:[3,5.4],atras:[0,1]},
  lateral:{lejos:[6.4,5.8],ang:[.72,.88],sube:[2.2,3.2],dentro:3},
  momento:{lejos:[9.5,7.5],ang:[.62,.18],sube:[3,4.2]},
  salida:{lejos:[13,8.5],ang:[.2,.4],sube:[4.4,2]},
  cierre:{lejos:[7.5,13],ang:[.42,.3],sube:[1.8,6.2]}
};
export const alargado=(w,h)=>h>w?Math.min(1.2,1+(h/w-1)*.2):1;
export const compensa=(c,w,h)=>h>w?{...c,alto:clamp(Math.atan(Math.tan(c.alto)+.13*h/foco(w,h)),...MIRA)}:c;
export function encuadra(toma,u,o,{lado=1,mas=1}={}){
  const t=TOMAS[toma]||TOMAS.frente,k=suave(clamp(u,0,1)),va=l=>mezcla(l[0],l[1],k),lejos=va(t.lejos)*mas,giro=va(t.ang)*lado,sube=va(t.sube),x=o.x-(t.dentro?Math.min(t.dentro,o.largo/2):0)-(t.atras?va(t.atras)*Math.min(26,o.largo*.6):0);
  const y=clamp((o.y??3)+Math.sin(giro)*lejos,LADO[0]+.6,LADO[1]-.3);
  return {x:x+Math.cos(giro)*lejos,y,sube,ang:Math.PI+Math.asin(clamp((y-(o.y??3))/lejos,-1,1)),alto:inclina(sube,lejos),zoom:1};
}
