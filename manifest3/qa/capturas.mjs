import path from 'node:path';
import {launch,root,sleep} from './cdp.mjs';
const solo=process.argv.slice(2),b=await launch(1440,850),dir=path.join(root,'docs/capturas');
const mision=async(id,t=2500)=>{await b.ev(`qa.mision('${id}')`);await sleep(400);await b.ev("qa.s.ev&&qa.P.accion('ans:0')");await sleep(t);};
const DE={tapados:'tapadas',familias:'cuidar',instituto:'cordon',maestros:'leccion'};
const zona=async(k,z=1)=>{if(!await b.ev(`qa.s.blocks.some(b=>b.on&&b.kind==='${k}')`))await mision(DE[k]||'papel',800);if(!await b.ev(`qa.s.blocks.some(b=>b.on&&b.kind==='${k}')`)){console.log('sin bloque',k);return;}await b.ev(`(()=>{const s=qa.s,b=s.blocks.find(b=>b.on&&b.kind==='${k}');qa.hacer('zona',b.id);qa.v.mira=b.x-Math.min(6,b.len/2);qa.v.zoom=${z};qa.escena.ir(qa.v.mira);})()`);await sleep(1500);};
const ante=async(marca,tipo)=>{await mision('papel',600);await b.ev(`(()=>{const s=qa.s,p=qa.lead(s),l=s.locales.filter(l=>l.x>20).sort((a,b)=>a.x-b.x)[1];l.marca='${marca}';l.tipo='${tipo}';s.cops=[];p.x=p.ox=l.x+l.w/2;p.y=p.oy=1.3;p.ord='sola';p.stay=true;p.activism=90;p.items=['dni','movil','piedra','mechero','liquido'];qa.local=l;qa.v.mira=p.x;qa.escena.ir(p.x);})()`);await sleep(2500);};
const L=[
  ['locales/intacto',()=>ante('pera','multinacional')],
  ['locales/roto',async()=>{await b.ev("qa.hacer('accion','escaparate')");await sleep(3000);}],
  ['locales/ardiendo',async()=>{await ante('pera','multinacional');await b.ev("qa.hacer('accion','escaparate')");await sleep(3000);await b.ev("qa.hacer('accion','incendio')");await sleep(4000);}],
  ['zonas/cabeza',async()=>{await mision('grande',3500);}],
  ['zonas/mapa',async()=>{await b.ev("qa.P.accion('mapa')");await sleep(600);},async()=>{await b.ev("qa.P.accion('mapa')");}],
  ['zonas/multitud',async()=>{await b.ev("qa.v.mira=qa.s.blocks[4].x;qa.v.zoom=.4;qa.escena.ir(qa.v.mira)");await sleep(2500);}],
  ...['batucada','sindicato','artistas','tapados','familias','instituto','vecindario','maestros','cola'].map(k=>['bloques/'+k,()=>zona(k)]),
  ['personajes/ficha',async()=>{await mision('papel',800);await b.ev("qa.P.accion('ficha')");await sleep(400);},()=>b.ev('qa.P.cerrar()')],
  ['personajes/dni',async()=>{await b.ev("qa.P.accion('llevar:manuel');qa.P.accion('ficha:manuel')");await sleep(500);},()=>b.ev('qa.P.cerrar()')],
  ['acciones/pedir',async()=>{await b.ev("qa.P.accion('pedir')");await sleep(300);}],
  ['acciones/camara',async()=>{await mision('directo',1500);await b.ev('qa.camara.abre(qa.s)');await sleep(700);},()=>b.ev('qa.camara.cierra()')],
  ['acciones/movil',async()=>{await b.ev("qa.P.accion('movil:redes')");await sleep(400);},()=>b.ev('qa.P.cerrar()')],
  ['policia/cordon',async()=>{await mision('cordon',2500);await b.ev("(()=>{const x=qa.s.npcs.find(n=>n.id==='ferrer')?.x;if(x){qa.v.mira=x-3;qa.escena.ir(x-3)}})()");await sleep(1500);}],
  ['lugares/vispera',()=>mision('vispera',2500)],
  ['interfaz/portada',async()=>{await b.ev("qa.menu('menu')");await sleep(1500);}],
  ['interfaz/misiones',async()=>{await b.ev("qa.menu('misiones')");await sleep(400);}],
  ['movil/vertical',async()=>{await b.size(390,844,true);await sleep(500);await mision('compas',3000);}],
  ['movil/horizontal',async()=>{await b.size(844,390,true);await sleep(1500);}]
];
await b.open();await sleep(3500);
for(const [n,f,fin] of L){await f();if(!solo.length||solo.some(q=>n.startsWith(q)))await b.shot(path.join(dir,n+'.jpg'));await fin?.();}
console.log(L.length+' escenas',b.errors.slice(0,5).join('\n'));await b.close();
