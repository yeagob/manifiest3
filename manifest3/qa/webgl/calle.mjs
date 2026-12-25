import path from 'node:path';
import {abrir} from './abrir.mjs';
const out=path.resolve(process.argv[2]||'qa/calle'),solo=process.argv.slice(3),G={w:1440,h:850,dpr:2};
const dron={giro:{dron:1,x:121,y:8.1,sube:4.6,ang:-.75,alto:-.38,campo:1.25}},pie={giro:{dron:1,x:122,y:2.4,sube:0,ang:-.12,alto:0,campo:1.2}};
const casos=[['arboles',G,'papel',{mira:185,zoom:.6}],['obras',G,'compas',{mira:122,zoom:.8}],['perro',G,'compas',{mira:88,zoom:1.1}],['contenedores',G,'cordon',{mira:66,zoom:.8}],['marcha',G,'grande',{mira:42,zoom:.6}],['dron',G,'compas',dron],['a-pie',G,'compas',pie],['movil',{w:390,h:844,dpr:2,movil:true},'vispera',{mira:56,zoom:.9}]].filter(c=>!solo.length||solo.includes(c[0]));
for(const [k,o,nivel,v] of casos){
  const c=await abrir({...o,hash:'ya=1&nivel='+nivel});
  try{await c.ev('banco.corre=false');await c.ev('Object.assign(banco.v,'+JSON.stringify(v)+')');const fin=Date.now()+60000;while(Date.now()<fin){await c.ev('for(let i=0;i<4;i++)banco.pinta(.05)');if(await c.ev('banco.escena.cargando===1')||c.errors.length)break;}for(let i=0;i<6;i++)await c.ev('banco.pinta(.05)');await c.shot(path.join(out,k+'.jpg'));}
  finally{if(c.errors.length)console.log(k,c.errors[0].slice(0,400));await c.close();}
}
