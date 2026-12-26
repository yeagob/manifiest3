import fs from 'node:fs/promises';
import path from 'node:path';
import {bundle} from '../build.mjs';
import {ICONOS,MINIATURA as MINIATURA_WEB} from '../servidor/cabecera.mjs';
import {launch,root} from './cdp.mjs';
const ORIGINAL=path.join(root,'docs/proceso/imagenes/2026-12-26-1016-imagen-principal-en-rojo-para-compartir/principal-rojo.png'),salida=path.resolve(process.argv[2]||path.join(root,'web')),b=await launch(1200,630),papel=await bundle('paper.js');
const guarda=async(f,u)=>{await fs.writeFile(path.join(salida,f),Buffer.from(u.split(',')[1],'base64'));console.log(f);};
const pinta=(cuerpo,datos={})=>b.ev('(async()=>{'+papel+'\nconst {canvas,cut,rect,seeded,INK,CREAM,RED,GOLD}=M_paper_js,D='+JSON.stringify(datos)+';'+cuerpo+'})()');
const MINIATURA=`
  const i=new Image();i.src=D.imagen;await i.decode();const o=canvas(1200,630),c=o.getContext('2d'),h=i.naturalWidth*630/1200;c.imageSmoothingQuality='high';
  c.drawImage(i,0,0,i.naturalWidth,h,0,0,1200,630);return o.toDataURL('image/jpeg',.88);`;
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
  await guarda(MINIATURA_WEB,await pinta(MINIATURA,{imagen:'data:image/png;base64,'+await fs.readFile(ORIGINAL,'base64')}));
  for(const [f,n] of ICONOS)await guarda(f,await pinta(ICONO,{n}));
  await guarda('icono-180.png',await pinta(ICONO,{n:180,lleno:true}));await guarda('icono-recortable.png',await pinta(ICONO,{n:512,lleno:true,recorta:true}));
  if(b.errors.length)throw Error(b.errors.join('\n'));
}finally{await b.close();}
