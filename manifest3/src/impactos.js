import {camaraEn,ALCANCE} from './relato.js';
export const CON=['porra','escudo','pelota','gas','piedra','trasto','empujon','caida','fuego'];
export const ZONAS=['cabeza','ojo','torso','brazo','pierna','pulmones'];
export const LEVE=1;
export const HERIDA=2;
export const GRAVE=3;
const DONDE={porra:['brazo','torso','pierna','brazo','cabeza'],escudo:['torso','brazo'],pelota:['pierna','torso','brazo'],gas:['pulmones'],piedra:['brazo','pierna','torso','cabeza'],trasto:['brazo','torso'],empujon:['brazo','pierna'],caida:['pierna','brazo'],fuego:['brazo','pierna']};
const TOPE=2000;
const quien=q=>q&&{bando:q.bando||(q.role==='calle'?'calle':q.role?'mani':'policia'),id:q.id};
export function impacto(s,p,{por=null,con='caida',grave=LEVE,zona='',orden=true}={}){
  if(!p||p.kid)return null;
  const l=s.impactos??=[],n=(l[l.length-1]?.n||0)+1,z=DONDE[con];
  const r={n,t:Math.round(s.time*10)/10,x:Math.round(p.x*10)/10,y:Math.round(p.y*10)/10,a:quien(p),por:quien(por),con,grave,zona:zona||z[(n*7+Math.abs(Math.round(p.x)))%z.length],orden,graba:camaraEn(s,p.x,ALCANCE)?.id||''};
  l.push(r);if(l.length>TOPE)l.shift();return r;
}
