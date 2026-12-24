import {INK,CREAM,RED,GOLD,BLUE,seeded,shade,mix,cut,rect,label,sans} from './paper.js';
import {THEMES} from './levels.js';
import {papel,cartel,capas,foto,pegote,pegado,ADS} from './papeles.js';
import {tr} from './idioma.js';
export const PX=70;
const AZOTEA=128,TAU=Math.PI*2;
export const FACHADAS={
  vecinal:{papel:'ladrillo',fotos:['ladrillo','desconchado'],fuerza:.62,escala:.62,ventana:'persiana',remate:'alero',arriba:['tendedero','antena','chimenea'],vida:['ropa','aire','maceta','pancarta']},
  ensanche:{papel:'azulejo',fotos:['enlucido','grietas'],fuerza:.5,escala:.52,ventana:'balcon',remate:'cornisa',arriba:['palomar','chimenea'],vida:['maceta','pancarta','ropa']},
  estrecha:{papel:'empapelado',fotos:['empapelado','enlucido'],fuerza:.62,escala:.8,ventana:'postigo',remate:'hastial',arriba:['chimenea'],vida:['maceta','ropa']},
  bloque:{papel:'carton',fotos:['hormigon','desconchado'],fuerza:.75,escala:.8,ventana:'toldo',remate:'peto',arriba:['antena','valla','deposito'],vida:['aire','ropa','pancarta']},
  oficina:{papel:'folleto',fuerza:.55,escala:.7,ventana:'cristal',remate:'peto',arriba:['deposito','valla'],vida:[]},
  tinta:{papel:'barrio',fotos:['grietas','ladrillo'],fuerza:.5,escala:.8,ventana:'postigo',remate:'cornisa',arriba:['tendedero','palomar'],vida:['maceta','pancarta','aire']},
  piedra:{papel:'sillar',fotos:['desconchado','hormigon'],fuerza:.7,escala:.8,ventana:'balcon',remate:'cornisa',arriba:['palomar'],vida:['maceta','pancarta'],colores:['#b3a184','#8f8a80','#a48a6e']},
  retales:{papel:'retales',fotos:['ladrillo','tablones','enlucido','oxido'],fuerza:.72,escala:.9,ventana:'persiana',remate:'alero',arriba:['tendedero','antena'],vida:['ropa','maceta','aire','pancarta'],colores:['#d0b88c','#c98f6c','#9fae92','#b9a0ac']},
  colmena:{papel:'lija',fotos:['hormigon','grietas'],fuerza:.6,escala:.7,ventana:'celda',remate:'peto',arriba:['antena','deposito','valla'],vida:['ropa','aire'],colores:['#8f8a82','#7c8286','#a09482']},
  madera:{papel:'tabla',fotos:['tablones'],fuerza:.65,escala:.75,ventana:'postigo',remate:'hastial',arriba:['chimenea'],vida:['maceta','ropa'],colores:['#9a6a48','#7d8a78','#b58a58','#6f7f8a']},
  medianera:{papel:'revoco',fotos:['desconchado','ladrillo','empapelado'],fuerza:.8,escala:.9,ventana:'huella',remate:'roto',arriba:['antena'],vida:[]},
  nave:{papel:'chapa',fotos:['oxido','persiana'],fuerza:.7,escala:.7,ventana:'alta',remate:'sierra',arriba:[],vida:[]}
};
const MEZCLA={
  solar:['medianera','nave','vecinal','madera','medianera'],noche:['tinta','vecinal','piedra','retales'],manana:['vecinal','tinta','ensanche','retales','madera','estrecha','piedra'],escuelas:['estrecha','tinta','bloque','madera','retales','ensanche'],
  avenida:['ensanche','bloque','piedra','oficina','colmena','tinta'],callejon:['estrecha','medianera','vecinal','retales','piedra','madera'],cristal:['oficina','colmena','bloque','oficina','medianera'],plaza:['piedra','ensanche','tinta','estrecha']
};
const TORRES=['bloque','colmena','oficina','vecinal','ensanche','retales'];
const NOMBRES=new Map(Object.entries(THEMES).map(([k,t])=>[t,k]));
export const tipoFachada=(th,seed,h=9)=>{const m=MEZCLA[NOMBRES.get(th)]||MEZCLA.manana,l=h>12?TORRES:m;return l[Math.floor(seeded(seed*7+19)()*l.length)];};
export const TIENDAS=[[tr('PAN'),GOLD,'pan'],[tr('BAZAR SAMIR'),'#5e8a86','bazar'],[tr('PUNTO Y SEGUIDO'),CREAM,'libro'],[tr('RELOJES'),GOLD,'reloj'],[tr('ZAPATERO'),'#c98a5a','zapato'],[tr('FARMACIA'),'#7fa06a','cruz'],[tr('TINTES'),'#9a7a9c','camisa'],[tr('CAFÉ BAR'),RED,'taza'],[tr('MERCERÍA'),'#d8a39a','boton'],[tr('SE ALQUILA'),CREAM,''],[tr('SE VENDE'),CREAM,''],[tr('LLAVES'),GOLD,'llave']];
export const circ=(x,y,a,b=a,n=12)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*a,y+Math.sin(i/n*TAU)*b]);
export const GENERO={
  pan:(g,x,y)=>{for(let i=0;i<4;i++)cut(g,circ(x+i*21,y-6-(i%2)*9,15,8),['#c98a4a','#b57236'][i%2],{shadow:1,seed:i,dots:.25,dotScale:.5});},
  bazar:(g,x,y)=>{cut(g,rect(x-8,y-34,22,34),RED,{shadow:1});cut(g,circ(x+30,y-12,13),GOLD,{shadow:1});cut(g,[[x+48,y],[x+58,y-38],[x+70,y]],BLUE,{shadow:1});},
  libro:(g,x,y)=>{for(let i=0;i<7;i++)cut(g,rect(x-8+i*12,y-28-(i*7)%13,10,28+(i*7)%13,.6),[RED,CREAM,BLUE,GOLD,'#5d7045'][i%5],{shadow:1,seed:i,text:.3,textScale:.3});},
  reloj:(g,x,y)=>{for(let i=0;i<3;i++){const q=x+4+i*28,z=y-16-(i%2)*16;cut(g,circ(q,z,13),CREAM,{shadow:1,seed:i});g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(q,z-8);g.lineTo(q,z);g.lineTo(q+6,z+3);g.stroke();}},
  zapato:(g,x,y)=>{for(let i=0;i<2;i++){const q=x+i*38;cut(g,[[q-6,y-22],[q+6,y-22],[q+9,y-10],[q+28,y-6],[q+28,y],[q-6,y]],i?INK:'#8a4a34',{shadow:1,seed:i});}},
  cruz:(g,x,y)=>{cut(g,[[x+18,y-48],[x+38,y-48],[x+38,y-34],[x+52,y-34],[x+52,y-16],[x+38,y-16],[x+38,y-2],[x+18,y-2],[x+18,y-16],[x+4,y-16],[x+4,y-34],[x+18,y-34]],'#55784a',{shadow:2,amp:.6});},
  camisa:(g,x,y)=>{for(let i=0;i<2;i++){const q=x+8+i*38;cut(g,[[q-15,y-42],[q-5,y-46],[q+5,y-46],[q+15,y-42],[q+17,y-28],[q+10,y-28],[q+10,y],[q-10,y],[q-10,y-28],[q-17,y-28]],i?'#7d5a78':'#6e9394',{shadow:1,seed:i,text:.15});}},
  taza:(g,x,y)=>{cut(g,[[x,y-26],[x+36,y-26],[x+30,y-3],[x+6,y-3]],CREAM,{shadow:1});cut(g,rect(x-6,y-4,48,5),CREAM,{shadow:1});for(let i=0;i<2;i++)cut(g,[[x+10+i*12,y-32],[x+15+i*12,y-46],[x+18+i*12,y-32]],'#c8bfae',{shadow:0});},
  boton:(g,x,y)=>{for(let i=0;i<5;i++)cut(g,circ(x+i*17,y-12-(i%2)*18,9),[RED,GOLD,BLUE,CREAM,'#7d5a78'][i],{shadow:1,seed:i,dots:.4,dotScale:.4});},
  llave:(g,x,y)=>{for(let i=0;i<2;i++){const q=x+8+i*36;cut(g,circ(q,y-38,11),GOLD,{shadow:1,seed:i});cut(g,[[q-3,y-28],[q+3,y-28],[q+3,y-2],[q+11,y-2],[q+11,y-8],[q-3,y-8]],GOLD,{shadow:1,amp:.4});}}
};
const HOGAR=['salon','cocina','gato'];
export const ESCAPARATE={pan:'panes',bazar:'radios',camisa:'telas',boton:'telas',taza:'botellas'};
function dentro(g,x,y,w,h,r,k,seed,tint){
  const p=r();
  if(p>.8&&w<80&&pegado(g,HOGAR[seed%3],x,y,w,h,seed,0)){cut(g,rect(x+w/2-2,y,4,h,.4),mix(tint,INK,.6),{seed,shadow:1,amp:.5});return;}
  if(p<.13){cut(g,circ(x+w*.5,y+h*.52,9,10,8),'#4a3a38',{shadow:0,seed});cut(g,[[x+w*.2,y+h],[x+w*.28,y+h*.7],[x+w*.72,y+h*.7],[x+w*.8,y+h]],['#8a5a50','#5a6a72','#7a6a44'][k%3],{shadow:0,seed,text:.2,textScale:.4});}
  else if(p<.2)cut(g,[[x+8,y+h],[x+10,y+h-17],[x+8,y+h-26],[x+14,y+h-21],[x+20,y+h-26],[x+20,y+h-15],[x+34,y+h-11],[x+38,y+h]],INK,{shadow:0,seed,amp:.6});
  else if(p<.42)cut(g,[[x,y],[x+w*.42,y],[x+w*.2,y+h*.5],[x+w*.1,y+h],[x,y+h]],mix(tint,'#b07a68',.5),{shadow:1,seed,print:papel('empapelado'),printScale:.3,printA:.8});
}
function cristales(g,x,y,w,h,c,r,k,seed){
  const {th,col}=c,lit=r()>.35,q=(w-10)/2;cut(g,rect(x-4,y-5,w+8,h+10,1.5),shade(col,-.45),{seed,amp:1,shadow:3,blur:3});
  for(const d of [0,q+4])cut(g,rect(x+3+d,y+3,q,h-6,1),lit?th.tint:mix(th.tint,col,.45),{seed:seed+d,amp:.7,shadow:1,dots:.3,dotScale:.8});
  if(lit)dentro(g,x+4,y+4,w-8,h-8,r,k,seed,th.tint);
}
const maceta=(g,x,y,s)=>{const r=seeded(s+5);cut(g,[[x-10,y-11],[x+10,y-11],[x+7,y],[x-7,y]],'#a3583a',{shadow:2,seed:s});for(let i=0;i<4;i++)cut(g,circ(x-9+i*6,y-17-r()*9,7,6,7),shade('#5d7045',(r()-.5)*.35),{shadow:1,seed:s+i});if(r()>.5)cut(g,circ(x+(r()-.5)*12,y-25,4,4,6),RED,{shadow:0,seed:s});};
const VENTANA={
  persiana(g,x,y,c,r,k,s){cristales(g,x,y,54,74,c,r,k,s);const b=r();if(b>.45){const h=16+r()*44;cut(g,rect(x-2,y-2,58,h,1),mix('#6f7a52',c.col,.35),{seed:s+2,shadow:3,print:papel('tabla'),printScale:.35});}cut(g,rect(x-9,y+77,72,8,1),shade(c.col,.25),{seed:s+3,shadow:2});},
  postigo(g,x,y,c,r,k,s){cristales(g,x,y,54,74,c,r,k,s);const t=mix(['#4f6a5a','#5d6f86','#8a5a3a'][c.seed%3],c.col,.2);for(const d of [-23,57])cut(g,rect(x+d,y-5,20,84,1),t,{seed:s+d,shadow:3,print:papel('tabla'),printScale:.3});cut(g,rect(x-9,y+77,72,7,1),shade(c.col,-.25),{seed:s+3,shadow:2});},
  balcon(g,x,y,c,r,k,s){cristales(g,x+2,y,50,98,c,r,k,s);cut(g,[[x-8,y-16],[x+27,y-27],[x+62,y-16],[x+60,y-8],[x-6,y-8]],shade(c.col,.32),{seed:s+4,shadow:3});
    cut(g,rect(x-17,y+99,88,8,1),shade(c.col,.2),{seed:s+3,shadow:4});g.strokeStyle=INK;g.lineWidth=2.6;g.beginPath();g.moveTo(x-14,y+58);g.lineTo(x+68,y+57);for(let i=0;i<=9;i++){g.moveTo(x-14+i*9.1,y+58);g.lineTo(x-14+i*9.1,y+99);}g.stroke();g.lineWidth=1.8;for(let i=0;i<4;i++){g.beginPath();g.arc(x-1+i*18.4,y+79,6,0,TAU);g.stroke();}},
  toldo(g,x,y,c,r,k,s){cristales(g,x-6,y,66,70,c,r,k,s);if(r()>.35){const t=c.seed%2?'#5c7a56':'#b9683c',h=26+r()*16;for(let i=0;i<4;i++)cut(g,[[x-10+i*18.5,y-7],[x+8.5+i*18.5,y-7],[x+11+i*20-4,y+h],[x-14+i*20,y+h]],i%2?mix(t,CREAM,.6):t,{seed:s+i,shadow:3,amp:.8});}cut(g,rect(x-14,y+50,82,30,1),shade(c.col,.16),{seed:s+8,shadow:3,print:papel('kraft'),printScale:.5});},
  cristal(g,x,y,c,r,k,s){cut(g,rect(x-22,y-12,100,122,1),mix(c.col,'#2c3a42',.42),{seed:s,shadow:2,amp:.6});for(let j=0;j<2;j++)for(let i=0;i<2;i++){const e=r();cut(g,rect(x-17+i*47,y-7+j*57,43,53,.5),e>.72?c.th.tint:mix('#9db4b8',c.col,e*.7),{seed:s+i+j*2,shadow:0,amp:.5,print:papel('folleto'),printScale:.34,printA:.75});}},
  celda(g,x,y,c,r,k,s){const w=c.W/c.nx-12;cut(g,rect(x+27-w/2,y-16,w,104,1),shade(c.col,-.38),{seed:s,shadow:0,amp:.7});cristales(g,x+4,y,46,62,c,r,k,s);cut(g,rect(x+24-w/2,y+52,w+6,36,1),[shade(c.col,.18),mix(c.col,'#b9683c',.5),mix(c.col,'#5e8a86',.5)][(k*5+c.seed)%7>4?1+k%2:0],{seed:s+4,shadow:4,amp:.8,print:papel('carton'),printScale:.4});},
  alta(g,x,y,c,r,k,s){if(k<c.nx)for(let i=0;i<2;i++)cut(g,rect(x-8+i*36,y+10,32,38,1),r()>.4?mix(c.th.tint,c.col,.35):shade(c.col,-.55),{seed:s+i,shadow:1,dots:.25});},
  huella(g,x,y,c,r,k,s){const w=c.W/c.nx,X=c.W*(k%c.nx)/c.nx;if(r()>.24){const l=['#b98f86','#8fa39a','#c4a869','#9c8aa3','#b5b09a'],P=['empapelado','azulejo','empapelado','cuaderno'];cut(g,rect(X+7,y-24,w-13,150,2),mix(l[Math.floor(r()*5)],c.col,.28),{seed:s,shadow:0,amp:3.5,step:14,print:papel(P[Math.floor(r()*4)]),printScale:.42,printA:.9});const q=r();if(q>.66){cut(g,rect(X+w*.3,y+30,46,96,1),shade(c.col,-.45),{seed:s+1,shadow:0});}else if(q>.4){g.strokeStyle='rgba(60,42,38,.55)';g.lineWidth=5;g.beginPath();for(let i=0;i<5;i++){g.lineTo(X+12+i*22,y+122-i*26);g.lineTo(X+34+i*22,y+122-i*26);}g.stroke();}else if(q>.22)cut(g,rect(X+w*.36,y+4,34,44,1),mix(c.th.tint,c.col,.3),{seed:s+2,shadow:1,text:.4,textScale:.4});}cut(g,rect(X,y+126,w+2,9,1),shade(c.col,-.4),{seed:s+3,shadow:1,amp:2});}
};
const VIDA={
  ropa(g,x,y,c,r){g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();g.moveTo(x-22,y+90);g.quadraticCurveTo(x+27,y+97,x+76,y+90);g.stroke();for(let i=0;i<4;i++){const q=x-18+i*23,t=[CREAM,RED,'#6e9394',GOLD,'#a87a94'][Math.floor(r()*5)],h=18+r()*14;if(i%2)cut(g,[[q,y+93],[q+17,y+93],[q+17,y+93+h],[q+11,y+93+h],[q+8,y+105],[q+5,y+93+h],[q,y+93+h]],t,{shadow:2,seed:i+c.seed});else cut(g,rect(q,y+93,18,h,1),t,{shadow:2,seed:i+c.seed,text:.2,textScale:.4});}},
  aire(g,x,y,c,r){cut(g,rect(x+16,y+52,42,28,1),'#d5cfc0',{shadow:4,seed:c.seed});cut(g,circ(x+30,y+66,10),'#8f8b84',{shadow:0});g.strokeStyle=INK;g.lineWidth=1.3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+44,y+58+i*5);g.lineTo(x+54,y+58+i*5);g.stroke();}},
  maceta(g,x,y,c,r){const b=c.F.ventana==='balcon'?99:77;for(let i=0;i<2+Math.floor(r()*2);i++)maceta(g,x+2+i*24,y+b,c.seed+i*9);},
  pancarta(g,x,y,c,r){const l=[tr('NO ME VOY'),tr('AQUÍ VIVIMOS'),tr('BARRIO SÍ'),tr('SOS VECINAS'),tr('NI UN PISO MÁS')];const b=c.F.ventana==='balcon'?74:92;label(g,l[Math.floor(r()*5)],x+27,y+b,98,31,{color:c.seed%2?CREAM:GOLD,ink:c.seed%2?RED:INK,rot:(r()-.5)*.08,skew:3});}
};
const ARRIBA={
  antena(g,x,c,r){g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(x,4);g.lineTo(x+2,-76);for(let i=0;i<4;i++){g.moveTo(x-22+i*4,-72+i*11);g.lineTo(x+24-i*4,-74+i*11);}g.stroke();},
  chimenea(g,x,c,r){cut(g,rect(x-17,-52,34,60,1),mix('#a3583a',c.col,.3),{shadow:4,seed:c.seed+61,print:papel('ladrillo'),printScale:.35});cut(g,rect(x-22,-60,44,10,1),INK,{shadow:2});},
  tendedero(g,x,c,r){const w=Math.min(190,c.W-x-20);g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(x,2);g.lineTo(x,-66);g.moveTo(x+w,2);g.lineTo(x+w,-64);g.stroke();g.lineWidth=1.5;g.beginPath();g.moveTo(x,-60);g.quadraticCurveTo(x+w/2,-50,x+w,-59);g.stroke();for(let i=0;i<4;i++)cut(g,rect(x+10+i*(w-16)/4,-56,w/4-13,32+r()*16,2),[CREAM,'#a8b8b0',GOLD,'#c08a80',RED][Math.floor(r()*5)],{shadow:3,seed:c.seed+i,text:.24,textScale:.5});},
  palomar(g,x,c,r){cut(g,rect(x-32,-46,64,54,1),mix(CREAM,c.col,.35),{shadow:4,seed:c.seed+71,print:papel('tabla'),printScale:.4});cut(g,[[x-42,-42],[x,-78],[x+42,-44]],shade(c.col,-.45),{shadow:4,dots:.2});for(let i=0;i<3;i++)cut(g,circ(x-17+i*17,-22,6,7,8),INK,{shadow:0,seed:i});},
  deposito(g,x,c,r){for(const d of [-22,16])cut(g,rect(x+d,-26,7,32,.5),INK,{shadow:1});cut(g,rect(x-32,-78,64,54,2),mix('#9aa3a0',c.col,.3),{shadow:5,seed:c.seed+81,print:papel('chapa'),printScale:.4});cut(g,[[x-37,-76],[x,-96],[x+37,-77]],shade(c.col,-.4),{shadow:3});},
  valla(g,x,c,r){const w=Math.min(230,c.W*.6),q=Math.min(x,c.W-w-8);for(const d of [20,w-28])cut(g,rect(q+d,-34,8,42,.5),INK,{shadow:1});cut(g,rect(q,-112,w,82,2),CREAM,{shadow:6,seed:c.seed+91,print:papel('folleto'),printScale:.6,printA:.6});const t=[[tr('SOLARIA'),tr('TU BARRIO, PRONTO MÁS CARO')],[tr('PISOS CON ALMA'),tr('(EL ALMA NO SE INCLUYE)')],[tr('¿VIVE AQUÍ?'),tr('PODEMOS SOLUCIONARLO')]][c.seed%3];const d=pegado(g,['torre','casita','llaves'][c.seed%3],q+5,-107,70,72,c.seed,1)?76:0,l=w-d;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';t.forEach((s,i)=>{let z=i?14:32;g.font=sans(z,'900');const m=g.measureText(s).width;if(m>l*.9)z*=l*.9/m;g.font=sans(z,'900');g.fillStyle=i?INK:RED;g.fillText(s,q+d+l/2,i?-48:-80);});}
};
function remate(g,c,k){
  const {W,col,seed:s,F}=c;
  if(F.remate==='cornisa'){cut(g,[[-9,k-14],[W+8,-k*.4-17],[W+12,-k*.4+5],[-4,k+8]],shade(col,.28),{seed:s+1,amp:1.6,shadow:5});for(let x=8;x<W-8;x+=26)cut(g,rect(x,k*(1-x/W)+5,12,13,.5),shade(col,-.25),{seed:s+x,shadow:2,amp:.6});return;}
  if(F.remate==='hastial'){cut(g,[[-14,k+10],[W*.5,-74],[W+15,-k*.4+8],[W+6,-k*.4+22],[W*.5,-52],[-5,k+24]],shade(col,-.45),{seed:s+1,dots:.14,amp:2,shadow:5});return;}
  if(F.remate==='sierra')return;
  if(F.remate==='peto'){cut(g,rect(-5,k-10,W+10,22,2),shade(col,-.24),{seed:s+1,amp:1.2,shadow:4,print:papel('carton'),printScale:.5});return;}
  if(F.remate==='roto'){const r=seeded(s+44);for(let i=0;i<Math.floor(W/36);i++)if(r()>.45)cut(g,rect(i*36+4,-9-r()*14,31,17,1),mix('#a3583a',col,.4),{seed:s+i,shadow:2});return;}
  cut(g,[[-9,k-16],[W+8,-k*.4-19],[W+12,-k*.4+3],[-4,k+6]],shade(col,-.42),{seed:s+1,dots:.14,amp:1.6,shadow:4});
}
function* tienda(g,c,o){
  const {W,H,col,th,seed,r,w}=c,y=H-3.05*PX,awn=o.awning??r()>.35,t=TIENDAS.find(q=>o.tienda&&q[2]===o.tienda)||TIENDAS[seed*5%TIENDAS.length],nombre=o.name||t[0],color=o.sign||t[1],cerrada=!o.name&&!t[2];
  cut(g,rect(W*.05,y+16,W*.9,3.05*PX-10,2),mix(shade(col,-.45),color,.12),{seed:seed+3,shadow:2,print:papel('tabla'),printScale:.5,printA:.7});yield;
  if(cerrada){cut(g,rect(W*.12,y+50,W*.4,2.2*PX,1),mix('#d8d2c4',col,.2),{seed:seed+4,shadow:1,print:foto(seed%2?'persiana':'oxido')||papel('chapa'),printScale:foto('persiana')?.7:.4});capas(g,W*.14,y+72,W*.36,104,seed);yield;}
  else {cut(g,rect(W*.12,y+56,W*.42,1.55*PX,1),mix(th.tint,'#7f9796',.35),{seed:seed+4,dots:.2,shadow:1});if(!o.name){if(ESCAPARATE[t[2]]&&foto(ESCAPARATE[t[2]]))pegado(g,ESCAPARATE[t[2]],W*.12+8,y+64,W*.42-16,1.55*PX-14,seed+8);else GENERO[t[2]](g,W*.12+18,y+56+1.5*PX);}else cartel(g,W*.2,y+74,54,70,seed,seed);cut(g,rect(W*.1,y+58+1.55*PX,W*.46,40,1),mix(shade(col,-.2),color,.3),{seed:seed+9,shadow:2,print:papel(F_BAJO[seed%F_BAJO.length]),printScale:.4});yield;}
  cut(g,rect(W*.61,y+50,W*.24,3.05*PX-46,1),shade(col,-.68),{seed:seed+5,shadow:1,print:papel('tabla'),printScale:.4});cut(g,rect(W*.64,y+62,W*.18,62,1),mix(th.tint,col,.4),{seed:seed+6,shadow:0,dots:.3});
  if(awn){const n=Math.max(4,Math.round(w*1.1)),a=cerrada?'#8a7f70':[RED,'#4f6a5a','#b9683c','#5d6f86'][seed%4];for(let i=0;i<n;i++){const x=W*.05+i*W*.9/n,b=W*.9/n;cut(g,[[x+4,y+6],[x+b+3,y+5],[x+b,y+52+(i%2)*4],[x,y+50+(i%2)*3]],i%2?CREAM:a,{seed:seed+i,shadow:4,dots:i%2?0:.16,amp:.8});}cut(g,rect(W*.03,y-7,W*.94,15,1),INK,{shadow:2});yield;}
  label(g,nombre,W*.5,y-(awn?22:-10),Math.min(W*.8,34+nombre.length*18),36,{rot:(r()-.5)*.05,color,ink:color===RED?CREAM:INK});
}
const F_BAJO=['azulejo','ladrillo','panot'];
function portal(g,c){
  const {W,H,col,seed,r}=c,y=H-2.7*PX;cut(g,rect(W*.38,y,W*.24,2.7*PX+6,1),shade(col,-.62),{seed:seed+5,shadow:2,print:papel('tabla'),printScale:.4});cut(g,rect(W*.36,y-12,W*.28,14,1),shade(col,.2),{seed:seed+6,shadow:3});capas(g,W*.08,H-150,W*.25,108,seed);if(r()>.4)capas(g,W*.68,H-140,W*.24,100,seed+7);
}
export function fachada(seed,w,h,th,o={}){
  const W=w*PX,H=h*PX,tipo=o.tipo||tipoFachada(th,seed,h),F=FACHADAS[tipo];
  const tinte=r=>{const muro=th.walls[Math.floor(r()*th.walls.length)],base=o.tono?mix(o.tono,muro,.2):o.color||(F.colores?mix(F.colores[Math.floor(r()*F.colores.length)],muro,.38):muro);return F.remate==='sierra'?mix(base,'#8a8f8a',.4):base;};
  return {tipo,ancho:w,papel:F.papel,color:tinte(seeded(seed)),pw:W+30,ph:H+AZOTEA+10,w:(W+30)/PX,h:(H+AZOTEA+10)/PX,ox:12/PX,oy:(AZOTEA+H)/PX,pasos:function*(g){
    const r=seeded(seed);g.translate(12,AZOTEA);
    const col=tinte(r),k=(r()-.5)*14,nx=Math.max(2,Math.floor((o.base||w)/1.75)),c={W,H,w,h,seed,col,th,F,nx,r};
    const p=papel(F.papel);yield;
    if(!o.sinAzotea&&F.arriba.length){const n=w>7?2:1;for(let i=0;i<n;i++){const q=F.arriba[(seed+i)%F.arriba.length];ARRIBA[q](g,F.remate==='hastial'?W*.74:W*(.14+i*.52+r()*.1),c,r);yield;}}
    const cuerpo=F.remate==='hastial'?[[4,k+8],[W*.5,-62],[W-6,-k*.4+8],[W-2+r()*5,H+8],[r()*5,H+8]]:F.remate==='sierra'?[[4,0],...Array.from({length:3},(_,i)=>[[W*(i+.02)/3+4,-56],[W*(i+1)/3-4,-4]]).flat(),[W-3,H+8],[2,H+8]]:[[4,k],[W-6,-k*.4],[W-2+r()*5,H+8],[r()*5,H+8]];
    cut(g,cuerpo,col,{seed,amp:F.remate==='roto'?5:2,step:26,shadow:5,blur:8,print:p,printScale:F.escala,printA:F.fuerza,text:F.papel==='ladrillo'?0:.07});yield;
    if(F.fotos){g.save();g.beginPath();cuerpo.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();const q=seeded(seed*3+61),n=1+Math.round(W*H/90000);for(let i=0;i<n;i++){const a=W*(.24+q()*.4),b=Math.min(H*.4,70+q()*170);pegote(g,q()*W-a*.4,q()*(H-b*.5)-b*.15,a,b,F.fotos[Math.floor(q()*F.fotos.length)],seed+i*9,mix(shade(col,.3),'#ffffff',.45));yield;}g.restore();}
    remate(g,c,k);yield;
    const top=o.shop===false?H-20:H-3.4*PX,ny=Math.max(1,Math.floor((top-20)/(F.ventana==='huella'?161:147))),paso=F.ventana==='huella'?161:Math.min(190,(top-20)/ny);
    if(!o.blank)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const x=W*(i+.5)/nx-27,y=(F.ventana==='balcon'?42:36)+j*paso+r()*4,n=i+j*nx;if(o.shop===false&&F.ventana!=='huella'&&y>H-3.6*PX)continue;
      VENTANA[F.ventana](g,x,y,c,r,n,seed+i*7+j*3);if(F.vida.length&&r()>.68){VIDA[F.vida[Math.floor(r()*F.vida.length)]](g,x,y,c,r);}yield;
    }
    if(o.bajo)yield* o.bajo(g,c,o);else if(o.shop!==false)yield* tienda(g,c,o);else if(F.ventana!=='huella')portal(g,c);else {const z=Math.min(W*.42,150);pegado(g,ADS[seed%ADS.length],W*.08,H-z-14,z,z,seed+3,5);capas(g,W*.1+z,H-132,W*.86-z,112,seed);}
    if(o.calle){const z=Math.min(W*.6,190,30+o.calle.length*9);label(g,o.calle,W-z/2-12,H-3.78*PX,z,32,{color:'#2d5b80',ink:CREAM,skew:.5});}
    if(o.extra)o.extra(g,W,H);
  }};
}
