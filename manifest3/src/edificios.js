import {INK,CREAM,RED,GOLD,seeded,shade,mix,cut,rect,label,sans} from './paper.js';
import {GRAFFITI} from './levels.js';
import {papel,capas} from './papeles.js';
import {PX,fachada} from './fachadas.js';
import {imprenta as imprentaTelmo,ministerio as ministerioTrabajo,villa as casaVila,cine,instituto,solaria,travesia as calleFondo} from './singulares.js';
export const BR=PX;
import {TIPOS_LOCAL,bajo} from './comercios.js';
import {tr} from './idioma.js';
export const FS=.86;
const SINGULARES={'CINE SAN TELMO':cine,'INSTITUTO SAN TELMO':instituto,'SOLARIA · INVERSIONES':solaria};
export const casa=(seed,w,h,th,o={})=>SINGULARES[o.name]?SINGULARES[o.name](th):fachada(seed,w,h,th,o);
export const local=(seed,w,h,th,l)=>fachada(seed,w,h,th,{tipo:TIPOS_LOCAL[l.marca]?.casa,local:l,bajo});
export const imprenta=imprentaTelmo;
export const ministerio=ministerioTrabajo;
export const villa=casaVila;
export const travesia=calleFondo;
export function muro(w,art){
  const W=w*BR*1.5,H=2.5*BR*1.5,Q=BR*1.5;return {pw:W+20,ph:H+24,w:(W+20)/Q,h:(H+24)/Q,ox:8/Q,oy:(H+10)/Q,pasos:function*(g){g.translate(8,10);
  cut(g,rect(0,0,W,H,3),'#c9ac88',{seed:w*9,amp:2,step:24,shadow:5,print:papel('ladrillo'),printScale:1.05,printA:.6});cut(g,rect(-4,-6,W+8,20,1),'#8f7458',{seed:w,shadow:3});yield;
  for(const x of [6,W-W*.13-6])capas(g,x,H*.4,W*.13,H*.5,w+Math.round(x));yield;
  if(art<0){label(g,tr('MURO LIBRE'),W*.5,H*.5,W*.44,40,{color:GOLD,rot:-.04});}
  else {
    const a=GRAFFITI[art],r=seeded(art*31+9);g.lineCap='round';
    for(let i=0;i<13;i++){g.strokeStyle=shade(a.color,(r()-.6)*.4);g.lineWidth=26+r()*20;g.beginPath();g.moveTo(W*.08+r()*30,H*.14+i*H*.06);g.lineTo(W*.9-r()*40,H*.12+i*H*.062);g.stroke();}
    for(let i=0;i<14;i++){g.fillStyle=a.color;g.fillRect(W*.1+r()*W*.78,H*.86,2+r()*5,r()*30);}
    g.textAlign='center';g.textBaseline='middle';a.lines.forEach((l,i)=>{let z=H*.33;g.font=sans(z,'italic 900');const m=g.measureText(l).width;if(m>W*.78)z*=W*.78/m;g.font=sans(z,'italic 900');g.fillStyle=i?GOLD:CREAM;g.fillText(l,W*.49,H*(.33+i*.33));});
  }
  }};
}
export const MUEBLES=['contenedor','coche','puesto','escombros','bici','obra','pales','papelera'];
export function mueble(k,burnt){
  const size={contenedor:[2.2,1.7],coche:[4.4,2],puesto:[3.6,2.7],escombros:[1.7,.9],bici:[2,1.4],obra:[1.9,1.45],pales:[1.7,1.15],papelera:[.8,1.2]}[k],W=size[0]*120,H=size[1]*120,f=x=>burnt?mix(x,'#1f1a19',.82):x;
  return {box:[(W+24)/120,(H+30)/120,(10+W/2)/120,(10+H)/120],draw:(g,R)=>{g.scale(R/120,R/120);g.translate(-W/2,-H+4);
  const wheel=(x,y,r)=>{const p=[];for(let i=0;i<11;i++)p.push([x+Math.cos(i*.571)*r,y+Math.sin(i*.571)*r]);cut(g,p,INK,{shadow:3});cut(g,p.map(([a,b])=>[x+(a-x)*.42,y+(b-y)*.42]),f(CREAM),{shadow:0});};
  if(k==='contenedor'){cut(g,[[8,40],[W-10,36],[W-24,H-14],[24,H-14]],f('#5c8067'),{print:papel('chapa'),printScale:.5,printA:.7});cut(g,[[0,24],[W*.5,6],[W,22],[W-4,44],[4,46]],f('#37523f'),{dots:.2});wheel(44,H-10,13);wheel(W-44,H-10,13);if(!burnt)label(g,tr('PAPEL'),W*.5,H*.55,96,34,{rot:-.05});}
  if(k==='coche'){cut(g,[[60,H*.45],[130,14],[330,12],[410,H*.45]],f('#c99b4e'),{text:.12});cut(g,[[104,H*.42],[146,34],[226,33],[226,H*.42]],f(CREAM),{dots:.3,shadow:1});cut(g,[[242,H*.42],[242,33],[318,33],[368,H*.42]],f(CREAM),{dots:.3,shadow:1});cut(g,[[4,H*.5],[60,H*.4],[430,H*.4],[W,H*.52],[W-6,H*.8],[6,H*.8]],f('#cf9545'),{print:papel('kraft'),printScale:.6});wheel(98,H*.8,38);wheel(W-110,H*.8,38);}
  if(k==='puesto'){const n=7;for(let i=0;i<n;i++)cut(g,[[14+i*(W-28)/n,16],[14+(i+1)*(W-28)/n,14],[8+(i+1)*(W-20)/n,74+i%2*6],[8+i*(W-20)/n,72+i%2*6]],f(i%2?CREAM:RED),{shadow:5,dots:i%2?0:.15});for(const x of [20,W-30])cut(g,rect(x,60,11,H-76,.5),f('#3c2c22'),{});
    for(let j=0;j<3;j++){cut(g,rect(16-j*4,H*.5+j*42,W-32+j*8,40,2),f('#8a6344'),{seed:j,print:papel('tabla'),printScale:.4});for(let i=0;i<13;i++){const x=34+i*(W-68)/12,y=H*.5+j*42-2,q=[];for(let a=0;a<6;a++)q.push([x+Math.cos(a*1.05)*14,y+Math.sin(a*1.05)*13]);cut(g,q,f([RED,GOLD,'#7d8b4d'][(i*5+j*3)%3===0?0:(i+j*2)%3]),{dots:.25,dotScale:.7,shadow:2});}}
    if(!burnt)label(g,tr('HOY'),W*.76,H*.44,84,34,{color:GOLD,rot:.07});}
  if(k==='obra'){for(const x of [20,W-36]){cut(g,rect(x,34,15,H-46,.5),f('#5d5a55'),{shadow:3});cut(g,rect(x-15,H-16,46,13,.6),f('#3b3634'),{shadow:3});}
    for(const [y,h] of [[40,42],[96,34]]){cut(g,rect(2,y,W-6,h,1.4),f(CREAM),{seed:y,text:.35,print:papel('carton'),printScale:.4,printA:.25});for(let i=0;i<4;i++){const x=12+i*(W-26)/4;cut(g,[[x+16,y+3],[x+42,y+2],[x+26,y+h-3],[x,y+h-2]],f(RED),{seed:i+y,shadow:1,dots:.16});}}
    if(!burnt){cut(g,[[W-46,34],[W-42,12],[W-30,5],[W-18,12],[W-14,34]],GOLD,{shadow:3,dots:.3});cut(g,rect(W-48,31,36,8,.5),INK,{shadow:1});label(g,tr('OBRAS'),W*.42,112,78,24,{color:GOLD,rot:-.03});}}
  if(k==='pales'){for(let i=0;i<4;i++){const y=H-34-i*27,d=[0,7,-5,4][i];for(const x of [16,W*.46,W-34])cut(g,rect(x+d,y+9,20,15,.6),f('#5f4630'),{seed:i,shadow:2});cut(g,rect(8+d,y,W-18,11,1),f(['#a9814f','#b98f5c','#9a7345','#b1885a'][i]),{seed:i+3,shadow:3,print:papel('tabla'),printScale:.4});cut(g,rect(10+d,y+22,W-22,6,.8),f('#8a6540'),{seed:i+9,shadow:2});}}
  if(k==='papelera'){cut(g,rect(W*.5-5,H*.3,10,H*.62,.5),f('#3b3634'),{shadow:2});cut(g,[[14,34],[W-14,32],[W-22,H*.72],[22,H*.72]],f('#4d6a75'),{shadow:4,print:papel('chapa'),printScale:.4,printA:.6});cut(g,rect(10,26,W-20,11,.8),f('#33474f'),{shadow:2});if(!burnt){cut(g,[[26,28],[36,6],[52,10],[56,28]],CREAM,{shadow:2,text:.4,textScale:.4});cut(g,[[50,28],[60,14],[72,20],[70,29]],GOLD,{shadow:1,dots:.2});}}
  if(k==='escombros'){const r=seeded(4);for(let i=0;i<13;i++){const x=20+r()*(W-50),y=H-12-r()*(H*.62)*(1-Math.abs(x/W-.5)*1.7),s=14+r()*18;cut(g,[[x-s,y],[x-s*.3,y-s],[x+s*.8,y-s*.6],[x+s,y+s*.2],[x,y+s*.5]],f(['#8b8577','#a3907a','#8a5a48'][i%3]),{seed:i,dots:.3});}}
  }};
}
export const arbol=seed=>({box:[4,6,1.9,5.85],draw:(g,R)=>{const r=seeded(seed);g.scale(R/BR,R/BR);g.translate(-1.9*BR,-5.85*BR);cut(g,[[128,200],[152,200],[162,412],[116,412]],'#5a4438',{print:papel('carton'),printScale:.6});for(let i=0;i<8;i++){const x=70+r()*140,y=50+r()*150,p=[];for(let a=0;a<8;a++)p.push([x+Math.cos(a*.785)*(40+r()*26),y+Math.sin(a*.785)*(34+r()*20)]);cut(g,p,shade('#46543f',(r()-.5)*.3),{seed:i,dots:.12,print:papel('mapa'),printScale:.55,printA:.5});}}});
