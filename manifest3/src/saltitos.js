import {hash} from './paper.js';
export const CORRE=3.7;
export const RITMO={'':1.1,sit:.9,silla:.9,talk:3,doubt:2.4,held:4,record:1.2,music:3,push:2.6,poem:2,speech:3.4,paint:5,strike:4,throw:9,chant:3.6,grito:4,palmas:4.4,dance:4.2,capoeira:3.4,capoeira2:3.4,cacerola:6,tambor:6.5,ufo:3};
export const BOTAN=new Set(['chant','grito','palmas','dance','cacerola','tambor','music','ufo']);
export const CIERRA=.15;
export const ANIMO={chant:'canta',grito:'canta',speech:'canta',poem:'habla',talk:'habla',ko:'asustada',held:'asustada',doubt:'asustada',dance:'contenta',music:'contenta',palmas:'contenta',tambor:'contenta',cacerola:'contenta',capoeira:'contenta',capoeira2:'contenta',ufo:'contenta'};
const CARAS={'':['','mira','','','mira','','','contenta','','mira','',''],contenta:['contenta','contenta','mira','contenta','','contenta','contenta','contenta','','contenta','contenta','mira'],asustada:['asustada','asustada','asustada','mira','asustada','asustada','asustada','','asustada','asustada','asustada','mira']};
export const golpe=(t,veces)=>Math.floor(t*veces)/veces;
export function crearSaltitos(){
  const m=new WeakMap();
  const nuevo=p=>{const h=hash('paso'+p.id),n=k=>(h>>>k&31)/31;return {x:p.x,y:p.y,t:-9,u:-1,lado:h&1?1:-1,aire:false,zancada:(.3+n(3)*.24)*(p.kid?.7:1),dura:.09+n(8)*.07,ritmo:.82+n(13)*.4,fase:n(18)*7,alto:.045+n(23)*.05,giro:.05+n(4)*.06,cada:2.4+n(11)*3.2,guino:h%97};};
  const de=p=>{let q=m.get(p);if(!q){q=nuevo(p);m.set(p,q);}return q;};
  function paso(p,t){
    const q=de(p);if(q.u===t)return q;if(t<q.t)q.t=-9;q.u=t;
    const corre=(p.v||0)>CORRE,d=Math.hypot(p.x-q.x,p.y-q.y),dura=corre?.07:q.dura;
    if(d>2.5){q.x=p.x;q.y=p.y;}else if((d>=q.zancada*(corre?1.8:1)||d>.04&&!p.v)&&t-q.t>=dura*1.6){q.x=p.x;q.y=p.y;q.t=t;q.lado=-q.lado;}
    q.aire=t-q.t<dura;q.corre=corre;return q;
  }
  function rueda(o,t){
    let q=m.get(o);if(!q){q={x:o.x,y:o.y,t:-9,lado:1,aire:false};m.set(o,q);}if(t<q.t)q.t=-9;const d=Math.hypot(o.x-q.x,o.y-q.y);
    if(d>3){q.x=o.x;q.y=o.y;}else if((d>=.4||d>.03&&!o.v)&&t-q.t>.085){q.x=o.x;q.y=o.y;q.t=t;q.lado=-q.lado;}q.aire=t-q.t<.09;return q;
  }
  const compas=(q,pose,t)=>Math.floor(t*(RITMO[pose]??2)*q.ritmo+q.fase);
  function parpadea(q,t){
    const u=t/q.cada+q.fase,n=Math.floor(u),k=n*31+q.guino,s=(u-n)*q.cada-k%97/97*(q.cada-.6);
    return s>=0&&s<CIERRA||k%4===0&&s>=CIERRA*2&&s<CIERRA*3;
  }
  function gesto(q,animo,t,tono=''){
    const k=Math.floor(t/(q.cada*.42)+q.fase)+q.guino;if(animo==='canta')return compas(q,'chant',t)%3?'canta':'coro';
    return animo==='habla'&&compas(q,'talk',t)%2?'coro':(CARAS[tono||animo]||CARAS[''])[k%12];
  }
  const entorna=(q,animo,t)=>animo==='canta'&&(Math.floor(t/(q.cada*.42)+q.fase)+q.guino)%4===0;
  return {de,paso,rueda,parpadea,gesto,entorna,compas,reloj:(q,pose,t)=>compas(q,pose,t)/((RITMO[pose]??2)*q.ritmo)};
}
