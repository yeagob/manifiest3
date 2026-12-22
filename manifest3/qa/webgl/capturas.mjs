import path from 'node:path';
import {abrir,root,sleep} from './abrir.mjs';
const G={w:1600,h:900,dpr:2},M={w:844,h:390,dpr:3,movil:true},casos=[
  ['zonas/cabeza-en-marcha',G,{mira:41,zoom:.8}],['zonas/mitad-de-la-mani',G,{mira:-140,zoom:.42}],['zonas/cientos-de-personas',G,{mira:-505,zoom:.42}],['zonas/cola',G,{mira:-880,zoom:.5}],
  ['zonas/calles-al-fondo',G,{mira:-130,zoom:.5}],['zonas/edificios-altos',G,{mira:-60,zoom:.7}],['movil/calles-al-fondo',M,{mira:-104,zoom:.6}],['zonas/mitad-de-la-mani-2',G,{mira:-203,zoom:.42}],
  ['policia/linea-y-furgon',G,{mira:203,zoom:.8}],['movil/mani-grande',M,{mira:-120,zoom:.5}],
  ['zonas/a-quien-llevas',G,{mira:null,zoom:1,lleva:"p.b==='cabeza'&&p.y<2.2&&p.sx>3&&p.sx<6"}],['movil/a-quien-llevas',{w:390,h:844,dpr:3,movil:true},{mira:null,zoom:1,lleva:"p.b==='batucada'&&p.y<2.6&&p.sx>1.5&&p.sx<4"}],
  ['prensa/vista-360',{w:1500,h:1000,dpr:1.6},{giro:{ang:2.6,bloque:'batucada'}}],['prensa/vista-360-selfie',{w:1500,h:1000,dpr:1.6},{giro:{ang:2.75,selfie:true,bloque:'instituto'}}]
],solo=process.argv.slice(2);
const lista=casos.filter(c=>!solo.length||solo.some(s=>c[0].includes(s)));
async function una([n,o,q],i){
  await sleep(i*700);const c=await abrir({hash:'ya=1',...o});
  try{
    await c.listo();
    if(q.lleva)await c.ev(`banco.s.ctrl=banco.s.people.find(p=>!p.kid&&${q.lleva}).id`);
    if(q.giro)await c.ev(`(()=>{const q=${JSON.stringify(q.giro)},b=banco.s.blocks.find(b=>b.kind===q.bloque&&b.on);banco.v.mira=b.x-b.len*.4;setTimeout(()=>{const l=banco.s.people.filter(p=>p.b===b.id&&p.y>2&&p.y<4).sort((a,z)=>Math.abs(a.x-b.x+b.len*.4)-Math.abs(z.x-b.x+b.len*.4));banco.corre=false;setInterval(()=>banco.pinta(),16);banco.v.giro={id:l[0].id,ang:q.ang,selfie:!!q.selfie,campo:1.15};},2500);})()`);
    else await c.ev(`banco.v.mira=${q.mira};banco.v.zoom=${q.zoom}`);
    await sleep(4200);await c.listo();await sleep(500);await c.shot(path.join(root,'docs/capturas',n+'.jpg'));console.log(n,await c.ev('banco.escena.medidas().personas'));
  }catch(e){console.log('ERR',n,e.message.slice(0,300));}
  if(c.errors.length)console.log(n,c.errors[0].slice(0,300));await c.close();
}
await Promise.all(lista.map(una));
