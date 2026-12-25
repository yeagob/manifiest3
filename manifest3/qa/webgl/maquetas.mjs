import path from 'node:path';
import {abrir} from './abrir.mjs';
const out=path.resolve(process.argv[2]||'qa/maquetas'),solo=process.argv.slice(3);
const CALLE=`(()=>{const s=banco.s;s.people=s.people.filter(p=>p.id===s.ctrl);s.npcs=[];s.cops=[];s.blocks.forEach(b=>b.on=b.kind==='sindicato');const b=s.blocks.find(b=>b.kind==='sindicato');b.x=42.4+3.6*b.len/b.full;s.cars=[0,1,2,3].map(n=>({id:'c'+n,n,x:21+n*5.2,y:1.1,v:0,modelo:'coche'}));s.vans=[{id:'v0',tipo:'patrulla',x:26,y:4.7},{id:'v1',tipo:'furgon',x:33.5,y:4.7,luces:true}];s.objects=[{id:0,k:'contenedor',x:41.6,y:1,life:100},{id:1,k:'contenedor',x:44.6,y:1.1,life:20,dead:true}];})()`;
const G={w:1440,h:850},casos=[
  ['calle',G,{mira:33,zoom:.8}],['dron',G,{giro:{dron:1,x:25,y:8.1,sube:4.6,ang:-.75,alto:-.38,campo:1.25}}],['a-pie',G,{giro:{dron:1,x:19,y:3.1,sube:0,ang:.12,alto:0,campo:1.2}}],['movil',{w:390,h:844,dpr:2,movil:true},{mira:33,zoom:1}]
].filter(c=>!solo.length||solo.includes(c[0]));
for(const [k,o,v] of casos){
  const c=await abrir({...o,hash:'ya=1'});
  try{await c.ev('banco.corre=false');await c.ev(CALLE);await c.ev('Object.assign(banco.v,'+JSON.stringify(v)+')');const fin=Date.now()+60000;while(Date.now()<fin){await c.ev('for(let i=0;i<4;i++)banco.pinta(.05)');if(await c.ev('banco.escena.cargando===1')||c.errors.length)break;}for(let i=0;i<6;i++)await c.ev('banco.pinta(.05)');await c.shot(path.join(out,k+'.jpg'));console.log(k,JSON.stringify(await c.ev('banco.escena.medidas()')));}
  finally{if(c.errors.length)console.log(k,c.errors[0].slice(0,400));await c.close();}
}
