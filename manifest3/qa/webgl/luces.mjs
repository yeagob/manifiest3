import {join} from 'node:path';
import {abrir,sleep} from './abrir.mjs';
const [,,salida='.',solo='']=process.argv;
const MUESTRA=`{const s=banco.s,x=X;s.gases=[{x:x+4,y:2,r:2.6,t:2,dur:14,fuerza:1},{x:x+7.5,y:4.2,r:1.5,t:1,dur:14,fuerza:.7}];s.disparos=[{k:'pelota',x:x-1,y:3.2,x0:x-5,y0:3,tx:x+5,ty:3.4,t:.4,dur:1},{k:'bote',x:x+1.6,y:2.4,x0:x-5,y0:2,tx:x+6,ty:2.6,t:.6,dur:1}];s.efectos=['fogonazo','impacto','chispas','polvo','trozos','humo'].map((k,i)=>({n:i+1,k,x:x-6+i*2.2,y:5.4,dir:1,h:1.1,t0:s.time-[.05,.12,.2,.4,.3,.9][i]}));}`;
const L=[
  ['dos-niveles',{hash:'nivel=grande&ya=1&zoom=1.35'},`{const s=banco.s,x=s.blocks[0].x+14;s.comitiva=[];s.vans=[{id:'q1',tipo:'antidisturbios',x:x+8,y:.6,luces:true},{id:'q2',tipo:'patrulla',x:x-8,y:.6,luces:true}];s.cops=s.cops.slice(0,14);s.cops.forEach((c,i)=>{const a=i>6;Object.assign(c,{clase:a?'antidisturbios':'normal',lleva:a?i===9?['casco','porra','pelotas']:i===10?['casco','porra','gas']:['casco','escudo','porra']:['porra'],arma:'',dispara:i===9||i===10?.5:0,golpe:i===13?.5:0,mode:i%3?'linea':'cola',calm:false,v:0,x:x-9.5+i*1.45,y:2+i%3*1.3,ox:x-9.5+i*1.45,oy:2+i%3*1.3,dir:1});if(i===8)c.lleva=['porra'];});banco.v.mira=x;}`],
  ['comitiva-delante',{hash:'nivel=grande&ya=1&zoom=1'},`{banco.v.mira=banco.s.blocks[0].x+14;}`],
  ['comitiva-detras',{hash:'nivel=papel&ya=1&zoom=1'},`{banco.v.mira=banco.s.comitiva.find(v=>!v.abre).x+1;}`],
  ['luces-furgones',{hash:'nivel=grande&ya=1&zoom=1'},`{const s=banco.s;s.tension=60;const x=s.blocks[0].x-6;s.vans=['antidisturbios','celular','patrulla'].map((tipo,i)=>({id:'q'+i,tipo,x:x-7+i*7,y:[1.2,4.6,1.4][i],luces:true,abierto:i===1}));banco.v.mira=x;}`],
  ['particulas',{hash:'nivel=grande&ya=1&zoom=1.1'},`{const X=banco.s.blocks[0].x+9;banco.v.mira=X;banco.s.vans=[];${MUESTRA}}`],
  ['particulas-movil',{w:390,h:780,dpr:2,movil:true,hash:'nivel=grande&ya=1&zoom=1'},`{const X=banco.s.blocks[0].x+5;banco.v.mira=X;banco.s.vans=[{id:'q1',tipo:'antidisturbios',x:X-2,y:1,luces:true}];${MUESTRA}}`],
  ['luces-y-gas-360',{hash:'nivel=grande&ya=1'},`{const s=banco.s,X=s.blocks[0].x+12;s.vans=[{id:'q1',tipo:'antidisturbios',x:X+3,y:1,luces:true}];${MUESTRA}banco.v.giro={id:s.ctrl,ang:0,alto:0,campo:1.3};}`]
];
for(const [n,o,js] of L){
  if(solo&&!n.includes(solo))continue;const c=await abrir({w:1440,h:810,...o});
  try{await c.listo();await c.ev('banco.corre=false');await c.ev(js);for(let i=0;i<40;i++){await c.ev('banco.pinta(1/20)');if(i%8===0)await sleep(60);}await c.listo().catch(()=>{});await c.ev('banco.pinta(1/60)');await c.shot(join(salida,n+'.jpg'));console.log(n,await c.ev('JSON.stringify(banco.escena.medidas())'),c.errors.join('\n'));}finally{await c.close();}
}
