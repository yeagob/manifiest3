import {who} from './gente.js';
import {able,lead,grupo} from './nucleo.js';
export const ALTO=[.77,5.62];
export const FILO=.35;
const BORDE=.7,PASO=.42;
export const lonaX=(b,y)=>b.x+.05+(ALTO[1]-y)/(ALTO[1]-ALTO[0])*1.75;
export const delante=(b,p)=>p.x>lonaX(b,Math.max(p.y,BORDE));
export const puesto=(b,lado)=>{const y=lado?5.5:.85;return [lonaX(b,y)-.53,y];};
export function rodeo(p,x,y,b){
  if(!b||!b.on||delante(b,p)===delante(b,{x,y}))return [x,y];
  const c=lonaX(b,BORDE);if(p.y<BORDE-.1)return [x>p.x?c+1:c-1,PASO];
  return Math.abs(p.x-c)<1.4?[p.x,PASO]:[c+(delante(b,p)?.7:-.7),Math.min(p.y,1.4)];
}
export function contener(p,b){
  if(!b||!b.on||Math.abs(p.x-b.x)>6)return;
  if(p.y<BORDE){p.lado=delante(b,p);return;}
  const x=lonaX(b,p.y),d=p.x-x;p.lado??=d>0;
  if(p.lado&&d<FILO)p.x=x+FILO;else if(!p.lado&&d>-.15)p.x=x-.15;
}
export function portaStep(s){
  const b=s.blocks.find(b=>b.kind==='cabeza'&&b.on);if(!b||!b.in){s.porta=null;return null;}
  const a=lead(s),mio=a?grupo(a):[],vale=p=>p&&p.b===b.id&&p.id!==s.ctrl&&able(p)&&!p.kid&&!p.act&&p.ord==='fila';
  const antes=s.porta||[],l=[0,1].map(i=>{const p=s.people.find(p=>p.id===antes[i]);return vale(p)&&!mio.includes(p.id)?p:null;});
  if(l[0]&&l[1])return s.porta;
  for(const i of [0,1])if(!l[i]){
    const [x,y]=puesto(b,i),pega=p=>mio.includes(p.id)?100:p.items.includes('musica')?20:who(p.id).tags.includes('cabecera')?0:4;let m=1e9;
    for(const p of s.people){if(!vale(p)||l.includes(p))continue;const d=Math.hypot(p.x-x,p.y-y)+pega(p);if(d<m){m=d;l[i]=p;}}
    if(l[i]){l[i].pose='';l[i].stay=false;if(!s.porta)[l[i].x,l[i].y]=[l[i].ox,l[i].oy]=[x,y];}
  }
  s.porta=l.map(p=>p?.id||'');return s.porta;
}
