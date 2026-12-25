import path from 'node:path';
import {abrir} from './abrir.mjs';
const out=path.resolve(process.argv[2]||'qa/calle'),solo=process.argv.slice(3),G={w:1440,h:850};
const dron={giro:{dron:1,x:13,y:8.1,sube:4.6,ang:-.75,alto:-.38,campo:1.25}},pie={giro:{dron:1,x:6,y:2.4,sube:0,ang:-.12,alto:0,campo:1.2}};
const casos=[['aceras',G,'',{mira:23,zoom:.8}],['aceras-dron',G,'',dron],['ancha',G,'ancha',{mira:23,zoom:.8}],['ancha-cruce',G,'ancha',{mira:28,zoom:.55}],['ancha-dron',G,'ancha',dron],['ancha-a-pie',G,'ancha',pie],['ancha-movil',{w:390,h:844,dpr:2,movil:true},'ancha',{mira:21,zoom:1}],['ancha-grande',G,'ancha',{mira:40,zoom:.7},'grande']].filter(c=>!solo.length||solo.includes(c[0]));
for(const [k,o,calle,v,nivel='gatos'] of casos){
  const c=await abrir({...o,hash:'ya=1&nivel='+nivel});
  try{await c.ev('banco.corre=false;banco.s.calle='+JSON.stringify(calle));await c.ev('Object.assign(banco.v,'+JSON.stringify(v)+')');const fin=Date.now()+60000;while(Date.now()<fin){await c.ev('for(let i=0;i<4;i++)banco.pinta(.05)');if(await c.ev('banco.escena.cargando===1')||c.errors.length)break;}for(let i=0;i<6;i++)await c.ev('banco.pinta(.05)');await c.shot(path.join(out,k+'.jpg'));}
  finally{if(c.errors.length)console.log(k,c.errors[0].slice(0,400));await c.close();}
}
