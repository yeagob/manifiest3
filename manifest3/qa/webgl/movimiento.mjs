import {mkdirSync} from 'node:fs';
import {abrir,sleep} from './abrir.mjs';
const T=process.argv[2];if(!T)throw Error('Falta la carpeta de salida');mkdirSync(T,{recursive:true});
const c=await abrir({w:960,h:540,hash:'ya=1'});
try{
  await c.listo();await c.ev('banco.v.mira=38;banco.v.zoom=.85');await sleep(1800);
  await c.ev(`(()=>{banco.corre=false;const g=banco.s.people.filter(p=>p.x>20&&p.x<56).sort((a,b)=>a.y-b.y).slice(0,60);g.forEach((p,i)=>{p.x=26+i%12*2+i%5*.3;p.y=.8+Math.floor(i/12)*1.05;p.act=null;p.dir=1;p.va=i%7===0?0:i%11===3?5:1.3;p.v=p.va;if(!p.va)p.pose='chant';});for(const p of banco.s.people)if(!g.includes(p)&&p.x>10&&p.x<70)p.x=-700;window.avanza=()=>{for(const p of g)p.x+=p.va/24;banco.pinta(1/24);};})()`);
  for(let i=0;i<72;i++){await c.ev('avanza();0');await c.shot(T+'/m'+String(i).padStart(2,'0')+'.jpg');}
}finally{for(const e of c.errors)console.log(e);await c.close();}
