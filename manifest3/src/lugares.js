import {canvas,cut,rect,label,seeded,shade,mix,INK,CREAM,RED,GOLD,BLUE} from './paper.js';
import {papel,pegado,cartel} from './papeles.js';
import {fachada} from './fachadas.js';
import {imprenta} from './singulares.js';
import {THEMES} from './levels.js';
import {tr} from './idioma.js';
export const ANCHO=1600;
export const ALTO=1100;
const SUELO=600;
const muro=(g,p,color,k=.6,a=.8)=>cut(g,rect(-20,-20,ANCHO+40,SUELO+30),color,{seed:4,shadow:0,print:papel(p),printScale:k,printA:a});
const piso=(g,p,color,k=.7)=>cut(g,rect(-20,SUELO-6,ANCHO+40,ALTO-SUELO+40,4),color,{seed:9,shadow:-5,blur:10,amp:3,step:24,print:papel(p),printScale:k,printA:.75});
function casa(g,b,x,k){const c=canvas(b.pw,b.ph);for(const _ of b.pasos(c.getContext('2d')));g.drawImage(c,x-b.ox*70*k,SUELO+8-b.oy*70*k,b.pw*k,b.ph*k);}
function cielo(g,arriba,abajo,luna){
  g.fillStyle=arriba;g.fillRect(0,0,ANCHO,ALTO);cut(g,[[-20,330],[260,250],[620,310],[980,230],[1320,300],[ANCHO+20,240],[ANCHO+20,SUELO+20],[-20,SUELO+20]],abajo,{seed:3,shadow:4,amp:3,step:20,text:.1});
  if(luna)cut(g,Array.from({length:20},(_,i)=>[1330+Math.cos(i*.314)*52,120+Math.sin(i*.314)*52]),CREAM,{seed:6,shadow:4,dots:.2});
}
const farola=(g,x,luz)=>{if(luz){g.save();g.globalAlpha=.2;cut(g,[[x-24,232],[x+24,232],[x+190,SUELO+150],[x-190,SUELO+150]],GOLD,{seed:x,shadow:0});g.restore();}cut(g,rect(x-6,230,12,SUELO-200,1),INK,{seed:x,shadow:4});cut(g,[[x-28,232],[x+28,232],[x+15,184],[x-15,184]],luz?GOLD:'#8f8a76',{seed:x+1,shadow:3});};
const estante=(g,x,y,w,n,seed)=>{const r=seeded(seed);for(let q=x+8;q<x+w-24;){const a=15+r()*22,h=60+r()*42;cut(g,rect(q,y-h,a,h,1),[RED,GOLD,BLUE,'#7d8b4d',CREAM,'#8a4a56'][Math.floor(r()*6)],{seed:Math.floor(q)+n,shadow:2,text:.18,textScale:.5});q+=a+1+(r()>.86?20:0);}cut(g,rect(x,y,w,14,1),'#6d4a34',{seed:n,shadow:4,print:papel('tabla'),printScale:.5});};
const cilindro=(g,x,y,r,c,s)=>{cut(g,Array.from({length:18},(_,i)=>[x+Math.cos(i*.349)*r,y+Math.sin(i*.349)*r]),c,{seed:s,shadow:5,print:papel('chapa'),printScale:.4});cut(g,Array.from({length:10},(_,i)=>[x+Math.cos(i*.628)*r*.28,y+Math.sin(i*.628)*r*.28]),INK,{seed:s+1,shadow:1});};
function rotativa(g){
  cut(g,rect(30,250,400,SUELO-236,3),'#4f5f63',{seed:21,shadow:9,blur:10,amp:2,step:20,print:papel('chapa'),printScale:.8});cut(g,rect(10,214,440,46,3),shade('#4f5f63',-.35),{seed:22,shadow:5});
  cilindro(g,120,360,62,'#a9aca0',23);cilindro(g,250,330,50,'#8f938a',24);cilindro(g,350,420,58,'#a9aca0',25);cilindro(g,205,480,70,'#8f938a',26);
  cut(g,[[60,300],[250,275],[405,372],[470,540],[440,545],[380,400],[245,300],[70,325]],CREAM,{seed:27,shadow:4,text:.6,textScale:.45});
  label(g,tr('ROTATIVA Nº 1'),230,238,210,30,{color:GOLD});
  for(let i=0;i<5;i++)cut(g,rect(452-i*3,SUELO-26-i*15,120+i*2,16,1),i%2?CREAM:'#ddd0ab',{seed:i+60,shadow:2,text:.5,textScale:.3});
}
function cuerda(g){
  g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(470,60);g.quadraticCurveTo(1010,190,ANCHO,40);g.stroke();
  for(const i of [0,6]){const x=540+i*160,u=(x-470)/(ANCHO-470),y=60*(1-u)**2+380*u*(1-u)+40*u*u;g.save();g.translate(x,y);cartel(g,-46,8,92,124,i,i+3);cut(g,rect(-6,-10,12,26,1),'#8a5a34',{seed:i,shadow:2});g.restore();}
}
function taller(g){
  muro(g,'ladrillo','#8d5a48',.7);piso(g,'tabla','#8a6b4e');
  cut(g,rect(1290,150,250,220,2),'#4a3a35',{seed:31,shadow:6});for(let i=0;i<4;i++)cut(g,rect(1302+i%2*118,162+Math.floor(i/2)*102,108,92,1),'#3c3a4e',{seed:i+32,shadow:1,dots:.3});
  rotativa(g);cuerda(g);for(let j=0;j<3;j++)cut(g,rect(1330,420+j*62,210,54,1),['#7a5236','#8a5f3f','#6d4a34'][j],{seed:j+40,shadow:3,print:papel('tipos'),printScale:.34});
}
function piano(g,x,y){
  cut(g,rect(x,y-190,230,190,3),'#4a3a35',{seed:81,shadow:6,print:papel('tabla'),printScale:.5});cut(g,rect(x-8,y-104,246,26,2),shade('#4a3a35',-.3),{seed:82,shadow:4});cut(g,rect(x+4,y-112,222,18,1),CREAM,{seed:83,shadow:1});
  g.fillStyle=INK;for(let i=0;i<15;i++)if(![2,6,9,13].includes(i))g.fillRect(x+15+i*14,y-112,7,11);cut(g,rect(x+74,y-172,84,54,1),CREAM,{seed:84,shadow:2,text:.5,textScale:.35});
}
function sala(g,noche){
  muro(g,'empapelado','#cf9f62');piso(g,'tabla','#8f6d4c');cut(g,rect(-20,SUELO-120,ANCHO+40,122,2),'#8a5a40',{seed:80,shadow:4,print:papel('tabla'),printScale:.5});
  cut(g,rect(40,150,290,250,2),'#5a4436',{seed:85,shadow:6});for(let i=0;i<4;i++)cut(g,rect(54+i%2*136,164+Math.floor(i/2)*114,126,104,1),noche?'#2f3150':'#e9c886',{seed:i+86,shadow:1,dots:.2});
  label(g,tr('AQUÍ NO SE PREGUNTA'),510,196,300,40,{color:RED,ink:CREAM,rot:-.02});label(g,tr('CUÁNTO TIENES'),510,240,226,38,{color:RED,ink:CREAM,rot:.015});
  cut(g,rect(700,150,540,280,2),CREAM,{seed:91,shadow:6,print:papel('kraft'),printScale:.6,printA:.5});
  [[tr('LUNES'),tr('LETRAS'),RED],[tr('MARTES'),tr('COSTURA'),GOLD],[tr('MIÉRCOLES'),tr('CORO'),BLUE],[tr('JUEVES'),tr('MEMORIA'),'#7d8b4d'],[tr('VIERNES'),tr('BAILE'),'#8a4a56']].forEach(([d,q,c],i)=>{label(g,d,816,184+i*53,184,38,{color:c,ink:c===GOLD?INK:CREAM,rot:(i%2?1:-1)*.015});label(g,q,1070,184+i*53,250,38,{color:'#fff6dc',rot:(i%2?-1:1)*.012});});
  g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-10,40);g.quadraticCurveTo(800,140,ANCHO+10,34);g.stroke();for(let i=0;i<20;i++){const x=30+i*80,u=(x+10)/(ANCHO+20),y=40*(1-u)**2+280*u*(1-u)+34*u*u;cut(g,[[x-22,y],[x+22,y],[x,y+44]],[RED,GOLD,BLUE,'#7d8b4d',CREAM][i%5],{seed:i+100,shadow:2,text:i%5===4?.4:0,textScale:.3});}
  piano(g,70,SUELO+14);estante(g,1300,250,270,31,9);estante(g,1300,366,270,37,14);
  cut(g,rect(1290,SUELO-150,300,18,2),'#6d4a34',{seed:120,shadow:5});for(const x of [1306,1560])cut(g,rect(x,SUELO-134,14,140,1),'#5a3c2a',{seed:x,shadow:2});
  cut(g,[[1318,SUELO-150],[1326,SUELO-214],[1374,SUELO-214],[1382,SUELO-150]],'#a9aca0',{seed:121,shadow:4,print:papel('chapa'),printScale:.4});cut(g,rect(1334,SUELO-228,32,16,1),INK,{seed:122,shadow:2});for(let i=0;i<5;i++)cut(g,rect(1402+i*34,SUELO-176-(i%2)*4,24,26,1),[CREAM,RED,CREAM,BLUE,GOLD][i],{seed:i+123,shadow:2});
}
const LUGARES={
  taller,sala,
  portal(g){cielo(g,'#2f2d40','#454059',true);casa(g,fachada(48,6,9,THEMES.noche,{tipo:'medianera',shop:false}),30,.72);casa(g,fachada(122,5,8,THEMES.noche,{shop:false}),560,.72);casa(g,fachada(233,6,9,THEMES.noche,{shop:false}),1080,.72);piso(g,'panot','#5a5468');farola(g,820,true);},
  telefono(g){
    muro(g,'empapelado','#c59a72');piso(g,'tabla','#8a6b4e');for(let i=0;i<4;i++)estante(g,30,216+i*112,650,i*9+2,i*7+5);label(g,tr('PUNTO Y SEGUIDO'),350,92,360,48,{color:RED,ink:CREAM,rot:-.02});
    cut(g,[[822,-20],[ANCHO+20,-20],[ANCHO+20,ALTO+20],[762,ALTO+20],[806,520],[776,300]],'#7f95a0',{seed:12,shadow:-9,blur:12,amp:5,step:16,print:papel('azulejo'),printScale:.42,printA:.55});
    cut(g,[[790,SUELO],[ANCHO+20,SUELO-6],[ANCHO+20,ALTO+20],[764,ALTO+20]],'#6b5a54',{seed:13,shadow:0,amp:3,print:papel('tabla'),printScale:.7});cut(g,rect(1310,120,210,240,2),'#4a3a35',{seed:14,shadow:5});cut(g,rect(1324,134,182,212,1),'#3c3a4e',{seed:15,shadow:1,dots:.3});cut(g,rect(900,410,230,16,1),'#6d4a34',{seed:16,shadow:4});for(let i=0;i<3;i++)cut(g,rect(925+i*62,366,40,44,2),[CREAM,GOLD,RED][i],{seed:i+17,shadow:2,dots:.2});
  },
  imprenta(g){cielo(g,'#d9ab5b','#cfa050');casa(g,fachada(77,6,8,THEMES.manana,{}),-60,.7);casa(g,fachada(154,5,8,THEMES.manana,{}),1230,.7);casa(g,imprenta(THEMES.manana),420,.82);piso(g,'panot','#a38d68');},
  calle(g){cielo(g,'#c9c08a','#b9b382');[[31,-30],[86,530],[147,1060]].forEach(([n,x],i)=>casa(g,fachada(n,5+i%2,8,THEMES.escuelas,{}),x,.9));piso(g,'panot','#96926c');},
  solar(g){cielo(g,'#2f2d40','#514b66',true);casa(g,fachada(95,6,9,THEMES.solar,{tipo:'medianera',shop:false}),20,.7);casa(g,fachada(181,5,9,THEMES.solar,{shop:false}),1130,.7);const r=seeded(8);for(let i=0;i<9;i++)cut(g,rect(640+i*52,SUELO-104+r()*16,48,116,2),['#8a6b4e','#6d5a50','#7a5a48'][i%3],{seed:i+3,shadow:3,print:papel('tabla'),printScale:.4});piso(g,'lija','#666a52');farola(g,560,true);}
};
export const lugares=Object.keys(LUGARES);
export function pizarra(g,listas){
  const x=690,y=150,w=560,h=292;cut(g,rect(x-12,y-12,w+24,h+24,2),'#6d4a34',{seed:51,shadow:7,blur:9,print:papel('tabla'),printScale:.4});cut(g,rect(x,y,w,h,1),CREAM,{seed:52,shadow:1,print:papel('kraft'),printScale:.6,printA:.6});
  g.fillStyle=INK;g.fillRect(x+w/2-1,y+16,3,h-32);g.textBaseline='alphabetic';g.textAlign='left';
  listas.forEach((l,i)=>{const X=x+18+i*w/2;g.fillStyle=i?BLUE:RED;g.font='900 25px "Arial Black",Impact,Arial,sans-serif';g.fillText(l.titulo,X,y+42,w/2-34);g.fillStyle=INK;let Y=y+78;for(const t of l.notas){g.font='bold 21px Georgia, serif';const pal=t.split(' ');let q='';const pon=()=>{g.fillText(q,X,Y);Y+=25;q='';};for(const p of pal){if(q&&g.measureText(q+' '+p).width>w/2-36)pon();q=q?q+' '+p:p;}pon();Y+=10;}});
}
export function silla(g,x,y,k,vacia){
  g.save();g.translate(x,y);g.scale(k/170,k/170);const c=vacia?RED:'#7a5236';cut(g,rect(-58,-172,13,172,1),shade(c,-.2),{seed:71,shadow:2});cut(g,rect(-54,-172,18,72,1),c,{seed:72,shadow:3});cut(g,rect(34,-76,12,76,1),shade(c,-.2),{seed:73,shadow:2});cut(g,rect(-58,-86,106,16,1),c,{seed:74,shadow:3});g.restore();
}
export function pintarLugar(k,res=1,noche){const c=canvas(ANCHO*res,ALTO*res),g=c.getContext('2d');g.scale(res,res);LUGARES[k](g,noche);return c;}
