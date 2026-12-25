import {LEVELS} from './levels.js';
import {block,column,total,clamp,LEN} from './nucleo.js';
import {largo} from './detenidos.js';
const ABRE=['patrulla','moto','patrulla'],CIERRA=['coche','taxi','reparto','coche','coche','reparto'];
const DELANTE=18,ENTRE=7.5,DETRAS=8,COLA=[0,7.2,13.4,22,28.6,37],CARRIL=[3.1,1.7,4.4],BORDE=1,MARCHA=3.2,LADEA=1.1,LEJOS=34;
const agentes=P=>(P.front||0)+(P.tail||0)+(P.reserve||0)+(P.line||0);
export const cuantosAbren=s=>{const L=LEVELS[s.level],n=total(s);return s.mando||L.desalojo||!agentes(L.police||{})?0:n<60?1:n<400?2:3;};
export const cuantosCierran=s=>LEVELS[s.level].desalojo?0:clamp(2+Math.floor(total(s)/70),2,CIERRA.length);
const fin=s=>{const L=LEVELS[s.level];return (L.cordon&&!s.open?L.cordon:LEN(s))-5;};
function cola(s){
  let x=Infinity;for(const b of column(s))x=Math.min(x,b.x-b.len);
  for(const c of s.cops)if((c.base==='cola'||c.lugar==='detras')&&c.x>x-30)x=Math.min(x,c.x);
  for(const v of s.vans)if((v.off!==undefined||v.lugar==='detras')&&!v.viaje&&v.x>-900)x=Math.min(x,v.x-3);
  return x;
}
const esquiva=(s,x,y)=>{const d=s.mando?.detenidos,l=d?.lugar;return !l||x<l.x-10||x>l.x+largo(d.presos.length)+4?y:l.y<3?4.6:1.7;};
export function comitivaStep(s,dt){
  s.comitiva??=[];const L=s.comitiva;
  if(!L.length||s.tick%60===0){
    for(let i=L.filter(v=>v.abre).length;i<cuantosAbren(s);i++)L.push({id:'d'+i,abre:true,i,tipo:ABRE[i],x:-999,y:CARRIL[i],dir:1,luces:true,v:0});
    for(let i=L.filter(v=>!v.abre).length;i<cuantosCierran(s);i++)L.push({id:'k'+i,abre:false,i,modelo:CIERRA[i],x:-999,y:CARRIL[(i*2+1)%3],dir:1,v:0});
  }
  if(!L.length)return;const h=block(s,'cabeza').x,z=cola(s),tope=fin(s),aparta=!!(s.charge||s.cut);
  for(const v of L){
    const x=v.abre?Math.min(h+DELANTE+v.i*ENTRE,tope-v.i*ENTRE):z-DETRAS-COLA[v.i],y=v.abre&&(aparta||x-h<9)?BORDE:esquiva(s,x,CARRIL[v.abre?v.i:(v.i*2+1)%3]);
    if(Math.abs(x-v.x)>LEJOS){v.x=x;v.y=y;v.v=0;continue;}
    const d=v.abre?Math.max(0,x-v.x):x-v.x,m=v.abre||d>0?Math.abs(d)>.8||v.v?clamp(d,-MARCHA*dt,MARCHA*dt):0:0;v.x+=m;v.y+=clamp(y-v.y,-LADEA*dt,LADEA*dt);v.v=Math.abs(m)>.002?1:0;
  }
}
