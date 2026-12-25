import {seeded} from './paper.js';
import {golpe} from './saltitos.js';
import {altura} from './lanzamiento.js';
export const EFECTOS={fogonazo:.24,impacto:.45,chispas:.6,polvo:1.1,trozos:1.2,humo:2.8};
const MAXIMO=60,AZUL=0x2f7dff,CLARO=0xd6ebff,NIEBLA=[0xf4f1e2,0xdcdccf,0xc3c8bd,0xe9e2c4],SUCIO=[0xd8c79a,0xb9ab86,0x9c937f],FUEGO=[0xfff3c0,0xf0b548,0xd9702f],NEGRO=0x261b20,PIEZAS=[0x35628a,0xbcd0d4,0x1d3d5b,0x8b98a3];
export function efecto(s,k,x,y,{dir=1,h=1.1}={}){
  if(!EFECTOS[k])return;const l=s.efectos??=[];s.efectoN=(s.efectoN||0)+1;l.push({n:s.efectoN,k,x,y,dir,h,t0:s.time});if(l.length>MAXIMO)l.shift();
}
export function efectosStep(s){if(s.efectos?.length)s.efectos=s.efectos.filter(e=>s.time-e.t0<EFECTOS[e.k]);}
export function pintarEfecto(e,ahora,pon){
  const dur=EFECTOS[e.k],u=Math.min(1,Math.max(0,golpe(ahora-e.t0,14)/dur)),r=seeded(e.n*17+5),h=e.h,d=e.dir;if(u>=1)return;
  if(e.k==='fogonazo'){pon('halo',d*.2,-h,2.4,2.4,FUEGO[1],.6*(1-u),0,1);pon('destello',d*.12,-h,d*(1-u*.4),1-u*.5,FUEGO[u>.4?1:0],1,0,0);for(let i=0;i<4;i++)pon('humo'+i%3,d*(.3+u*(.5+i*.2)),-h-u*.25*i,.25+u*.5,.25+u*.5,NIEBLA[i],.7*(1-u),0,0);return;}
  if(e.k==='impacto'){pon('rayo',0,-h,.45+u*.5,.45+u*.5,FUEGO[0],1-u,r()*3,0);for(let i=0;i<6;i++){const a=r()*6.28,m=.15+u*(.4+r()*.4);pon('chispa',Math.cos(a)*m,-h+Math.sin(a)*m,.7,.7,NEGRO,1-u*.6,a,0);}return;}
  if(e.k==='chispas'){for(let i=0;i<12;i++){const a=-.3-r()*2.5,v=1+r()*1.6,x=Math.cos(a)*v*u,y=Math.min(0,-h+Math.sin(a)*v*u+u*u*1.8);pon('chispa',x,y,.8,.8,FUEGO[i%3],1-u*u,a+u*2,0);}return;}
  if(e.k==='trozos'){for(let i=0;i<8;i++){const a=-.4-r()*2.3,v=.8+r()*1.1,x=Math.cos(a)*v*u*1.4,y=Math.min(-.03,-h+Math.sin(a)*v*u*1.5+u*u*2.6);pon('trozo'+i%3,x,y,.8+r()*.5,.8+r()*.5,PIEZAS[i%4],u>.8?(1-u)*5:1,r()*6+Math.floor(u*9)*(i%2?.7:-.7),0);}return;}
  const polvo=e.k==='polvo',c=polvo?SUCIO:NIEBLA,n=polvo?7:9;for(let i=0;i<n;i++){const a=r()*6.28,m=(polvo?.9:.6)*u*(.4+r()),z=(polvo?.3:.45)+u*(polvo?.6:1.1);pon('humo'+i%3,Math.cos(a)*m+d*u*.4,-(polvo?.1+u*.5*r():h*.3+u*(1+r()*1.6)),z,z,c[i%c.length],(1-u)*.75,0,0);}
}
export const CAPAS=[-.55,0,.55];
const NUBE=8;
export const pasoGas=(g,i)=>CAPAS[i]*Math.min(g.r,4);
export function pintarGas(g,capa,t,pon){
  const f=Math.min(1,Math.max(0,g.fuerza??1-g.t/g.dur));if(f<=0)return;const n=Math.round((g.x0??g.x)*7+(g.y0??g.y)*13+(g.id||0)*31),r=seeded(n*3+capa*101+7),q=golpe(t,5),R=g.r*(capa===1?1:.82);
  for(let i=0;i<NUBE;i++){
    const a=r()*6.28,m=Math.sqrt(r())*R,sube=r(),v=.3+r()*.5,x=Math.cos(a)*m+Math.sin(q*v+i*2)*.22,y=-.15-sube*(.7+R*.42)-Math.sin(q*v*1.3+i)*.1,z=.75+R*(.34+r()*.2);
    pon('humo'+(i+capa)%3,x,y,z*1.15,z,NIEBLA[(i+capa)%4],(.3+.34*(1-sube))*Math.min(1,f*1.5),0,0);
  }
}
export function pintarDisparo(o,t,pon){
  const u=Math.min(1,Math.max(0,o.t)),d=(o.tx??o.x)<(o.x0??o.x)?-1:1;
  if(o.k==='bote'){
    const h=altura(u,0);for(let i=6;i>0;i--){const q=u-i*.035;if(q<0)continue;const x=(o.x0+(o.tx-o.x0)*q)-o.x;pon('humo'+i%3,x,-altura(q,0),.18+i*.05,.18+i*.05,NIEBLA[i%4],.75-i*.1,0,0);}
    pon('bote',0,-h,1.2,1.2,0xffffff,1,Math.floor(t*12)*.8*d,0);return;
  }
  const h=1.25-u*.15;for(let i=1;i<5;i++)pon('pelota',-d*i*.2,-h,1.1-i*.18,.9-i*.18,NEGRO,.5-i*.1,0,0);pon('pelota',0,-h,1.4,1.4,0xffffff,1,0,0);
}
export const RITMO_LUZ=4;
const turno=(t,k,n,calma)=>calma||(Math.floor(t*RITMO_LUZ+k)&1)===n%2;
export function sueloLuces(luces,t,k,flip,calma,pon){
  luces.forEach(([x],i)=>{if(turno(t,k,i,calma))pon('halo',x*flip,0,8,2.1,AZUL,calma?.3:.5,0,1);});
}
export function pintarLuces(luces,t,k,flip,calma,pon){
  luces.forEach(([x,y],i)=>{if(!turno(t,k,i,calma))return;pon('halo',x*flip,y,4.6,4.6,AZUL,calma?.35:.62,0,1);pon('rayo',x*flip,y,.95,.95,AZUL,.9,i*.4,0);pon('rayo',x*flip,y,.5,.5,CLARO,1,.3+i*.4,0);});
}
