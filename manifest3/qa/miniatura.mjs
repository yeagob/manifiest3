import fs from 'node:fs/promises';
import path from 'node:path';
import {bundle} from '../build.mjs';
import {IDIOMAS} from '../src/idioma.js';
import {PRESENTACION,ICONOS,miniatura} from '../servidor/cabecera.mjs';
import {launch,root,sleep} from './cdp.mjs';
const juego=process.argv[2]||'Jugar.html',salida=path.resolve(process.argv[3]||path.join(root,'web')),b=await launch(1200,630),papel=await bundle('paper.js');
const guarda=async(f,u)=>{await fs.writeFile(path.join(salida,f),Buffer.from(u.split(',')[1],'base64'));console.log(f);};
const pinta=(cuerpo,datos={})=>b.ev('(async()=>{'+papel+'\nconst {canvas,cut,rect,seeded,INK,CREAM,RED,GOLD}=M_paper_js,D='+JSON.stringify(datos)+';'+cuerpo+'})()');
const MINIATURA=`
  const s=qa.s,x=s.blocks.find(b=>b.kind==='cabeza').x,t=qa.escena.fotograma({ancho:1200,alto:630,giro:{id:s.ctrl,ang:Math.PI,alto:.012,campo:1.13,x:x+7,y:3.45,sube:.35},limpio:true}),o=canvas(1200,630),c=o.getContext('2d');
  c.drawImage(t,0,0,t.width,t.height,0,0,1200,630);
  const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'rgba(37,24,20,.62)');g.addColorStop(1,'rgba(37,24,20,0)');c.fillStyle=g;c.fillRect(0,0,1200,300);
  c.textAlign='center';c.textBaseline='alphabetic';c.font='900 168px "Liberation Sans",Arial,sans-serif';c.letterSpacing='-5px';c.fillStyle=INK;c.fillText('MANIFIEST!',607,169);c.fillStyle=CREAM;c.fillText('MANIFIEST!',600,162);c.letterSpacing='0px';
  c.font='700 34px "Liberation Sans",Arial,sans-serif';const w=c.measureText(D.lema).width+56;c.save();c.translate(600,216);c.rotate(-.012);cut(c,rect(-w/2,-29,w,58,2),RED,{seed:7,amp:1.6,step:12,text:.12});c.fillStyle=CREAM;c.textBaseline='middle';c.fillText(D.lema,0,2);c.restore();
  return o.toDataURL('image/jpeg',.86);`;
const ICONO=`
  const n=D.n,G=512,m=canvas(G,G),c=m.getContext('2d'),k=D.recorta?.76:1;c.fillStyle=GOLD;if(D.lleno)c.fillRect(0,0,G,G);else cut(c,[[14,18],[500,10],[504,498],[10,504]],GOLD,{seed:3,amp:3,step:26,shadow:0,text:.13,textScale:1.6});
  c.translate(G/2,G/2);c.scale(k,k);c.rotate(-.07);
  cut(c,rect(-17,60,34,D.recorta||D.lleno?330:176,2),'#6d4a30',{seed:5,amp:2,step:20,shadow:6});
  cut(c,rect(-216,-196,432,300,9),RED,{seed:11,amp:4,step:24,shadow:12,blur:12,text:.14,textScale:1.7});
  c.fillStyle=CREAM;c.textAlign='center';c.textBaseline='middle';c.font='900 296px "Liberation Sans",Arial,sans-serif';c.letterSpacing='-10px';c.fillText('M!',-4,-36);
  let a=m;while(a.width/2>=n){const q=canvas(a.width/2,a.width/2);q.getContext('2d').drawImage(a,0,0,q.width,q.width);a=q;}
  const o=canvas(n,n),d=o.getContext('2d');d.imageSmoothingQuality='high';d.drawImage(a,0,0,n,n);return o.toDataURL('image/png');`;
await fs.mkdir(salida,{recursive:true});
try{
  for(const k of Object.keys(IDIOMAS)){
    await b.open(juego,'?lang='+k+'#qa');await b.until('window.qa&&qa.escena.cargando===1',60000);
    await b.ev("qa.mision('grande')");await sleep(400);await b.ev("qa.s.ev=null;qa.P.cerrar();qa.hacer('grito','vamos')");await sleep(6000);await b.ev('qa.s.ev=null;qa.P.cerrar()');await b.until('qa.escena.cargando===1',60000);
    await guarda(miniatura(k),await pinta(MINIATURA,{lema:PRESENTACION[k].lema}));
  }
  for(const [f,n] of ICONOS)await guarda(f,await pinta(ICONO,{n}));
  await guarda('icono-180.png',await pinta(ICONO,{n:180,lleno:true}));await guarda('icono-recortable.png',await pinta(ICONO,{n:512,lleno:true,recorta:true}));
  if(b.errors.length)throw Error(b.errors.join('\n'));
}finally{await b.close();}
