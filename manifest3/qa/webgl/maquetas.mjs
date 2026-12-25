import path from 'node:path';
import {abrir} from './abrir.mjs';
const out=path.resolve(process.argv[2]||'qa/maquetas'),solo=process.argv.slice(3);
const CALLE=`(()=>{const s=banco.s;s.people=s.people.filter(p=>p.id===s.ctrl);s.npcs=[];s.cops=[];s.blocks.forEach(b=>b.on=b.kind==='sindicato');const b=s.blocks.find(b=>b.kind==='sindicato');b.x=42.4+3.6*b.len/b.full;s.cars=[0,1,2,3].map(n=>({id:'c'+n,n,x:21+n*5.2,y:1.1,v:0,modelo:'coche'}));s.vans=[{id:'v0',tipo:'patrulla',x:26,y:4.7},{id:'v1',tipo:'furgon',x:33.5,y:4.7,luces:true}];s.objects=[{id:0,k:'contenedor',x:41.6,y:1,life:100},{id:1,k:'contenedor',x:44.6,y:1.1,life:20,dead:true}];})()`;
const FLOTA=`(()=>{const s=banco.s;s.people=s.people.filter(p=>p.id===s.ctrl);s.npcs=[];s.cops=[];s.comitiva=[];s.objects=[];s.cars=[];s.blocks.forEach(b=>b.on=b.kind==='cabeza');s.vans=[['moto',23,4.9],['patrulla',27.5,4.9],['antidisturbios',34,4.9],['celular',41,4.9],['ambulancia',24.5,.9],['taxi',30.5,.9],['reparto',36,.9],['celular',42,.9,-1]].map(([tipo,x,y,dir],i)=>({id:'v'+i,tipo,x,y,dir:dir||1,luces:i===2,abierto:i===3}));})()`;
const G={w:1440,h:850},casos=[
  ['calle',G,{mira:33,zoom:.8}],['dron',G,{giro:{dron:1,x:25,y:8.1,sube:4.6,ang:-.75,alto:-.38,campo:1.25}}],['a-pie',G,{giro:{dron:1,x:19,y:3.1,sube:0,ang:.12,alto:0,campo:1.2}}],['movil',{w:390,h:844,dpr:2,movil:true},{mira:33,zoom:1}],
  ['flota-calle',G,{mira:32.5,zoom:.72},FLOTA],['flota-dron',G,{giro:{dron:1,x:22,y:9.5,sube:5,ang:-.7,alto:-.42,campo:1.25}},FLOTA],['flota-detras',G,{giro:{dron:1,x:46.5,y:8.6,sube:3,ang:-2.35,alto:-.3,campo:1.25}},FLOTA],['flota-a-pie',G,{giro:{dron:1,x:20.5,y:8.6,sube:0,ang:-.62,alto:0,campo:1.2}},FLOTA]
].filter(c=>!solo.length||solo.includes(c[0]));
for(const [k,o,v,pone=CALLE] of casos){
  const c=await abrir({...o,hash:'ya=1'});
  try{await c.ev('banco.corre=false');await c.ev(pone);await c.ev('Object.assign(banco.v,'+JSON.stringify(v)+')');const fin=Date.now()+60000;while(Date.now()<fin){await c.ev('for(let i=0;i<4;i++)banco.pinta(.05)');if(await c.ev('banco.escena.cargando===1')||c.errors.length)break;}for(let i=0;i<6;i++)await c.ev('banco.pinta(.05)');await c.shot(path.join(out,k+'.jpg'));console.log(k,JSON.stringify(await c.ev('banco.escena.medidas()')));}
  finally{if(c.errors.length)console.log(k,c.errors[0].slice(0,400));await c.close();}
}
