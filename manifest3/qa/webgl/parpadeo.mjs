import {mkdirSync} from 'node:fs';
import {abrir,sleep} from './abrir.mjs';
const T=process.argv[2];if(!T)throw Error('Falta la carpeta de salida');mkdirSync(T,{recursive:true});
const c=await abrir({w:960,h:540,dpr:3,hash:'ya=1'});
try{
  await c.listo();await c.ev('banco.v.mira=38;banco.v.zoom=2.6;banco.v.limpio=true');await sleep(2500);
  await c.ev(`(()=>{banco.corre=false;const g=banco.s.people.filter(p=>p.x>20&&p.x<56).slice(0,16);g.forEach((p,i)=>{p.x=34.5+i%8*1.05+(i>7?.5:0);p.y=i>7?3.6:1.8;p.act=null;p.dir=1;p.v=0;p.pose='';p.raised=false;});for(const p of [...banco.s.people,...banco.s.cops,...banco.s.npcs])if(!g.includes(p)&&p.x>10&&p.x<70)p.x=-700;})()`);
  for(let i=0;i<120;i++){await c.ev('banco.pinta(1/24);0');await c.shot(T+'/m'+String(i).padStart(3,'0')+'.jpg');}
}finally{for(const e of c.errors)console.log(e);await c.close();}
