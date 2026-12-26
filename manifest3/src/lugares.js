import {canvas,cut,rect,label,seeded,shade,mix,INK,CREAM,RED,GOLD,BLUE} from './paper.js';
import {papel,pegado,cartel} from './papeles.js';
import {fachada} from './fachadas.js';
import {imprenta} from './singulares.js';
import {THEMES} from './levels.js';
import {vehiculo,lienzo} from './figura.js';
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
  label(g,tr('PASA Y APRENDE ALGO'),510,196,300,40,{color:RED,ink:CREAM,rot:-.02});label(g,tr('O ENSÉÑALO'),510,240,226,38,{color:RED,ink:CREAM,rot:.015});
  cut(g,rect(700,150,540,280,2),CREAM,{seed:91,shadow:6,print:papel('kraft'),printScale:.6,printA:.5});
  [[tr('LUNES'),tr('TEATRO'),RED],[tr('MARTES'),tr('PINTURA'),GOLD],[tr('MIÉRCOLES'),tr('MÚSICA'),BLUE],[tr('JUEVES'),tr('GRABADO'),'#7d8b4d'],[tr('VIERNES'),tr('BAILE'),'#8a4a56']].forEach(([d,q,c],i)=>{label(g,d,816,184+i*53,184,38,{color:c,ink:c===GOLD?INK:CREAM,rot:(i%2?1:-1)*.015});label(g,q,1070,184+i*53,250,38,{color:'#fff6dc',rot:(i%2?-1:1)*.012});});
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
Object.assign(LUGARES,{
  despacho(g,noche){
    muro(g,'empapelado','#4d5f70');piso(g,'tabla','#5d4636');cut(g,rect(-20,SUELO-130,ANCHO+40,132,2),'#3a2f30',{seed:80,shadow:4,print:papel('tabla'),printScale:.5});
    cut(g,rect(620,90,520,340,2),'#25201f',{seed:201,shadow:7});for(let i=0;i<3;i++){cut(g,rect(636+i*166,106,156,308,1),noche?'#22304a':'#c9c08a',{seed:202+i,shadow:1,dots:.2});for(let j=0;j<4;j++){const h=70+(i*53+j*37)%110;cut(g,rect(640+i*166+j*36,412-h,34,h,1),noche?'#141d33':'#8f8a76',{seed:210+i*4+j,shadow:0});if(noche||j%2)cut(g,rect(650+i*166+j*36,424-h,12,14,1),GOLD,{seed:230+i*4+j,shadow:0});}}
    cut(g,rect(180,120,10,SUELO-110,1),GOLD,{seed:240,shadow:3});cut(g,[[190,126],[330,150],[316,330],[190,372]],BLUE,{seed:241,shadow:5});cut(g,[[190,372],[316,330],[312,392],[190,440]],CREAM,{seed:242,shadow:3});
    cut(g,rect(1270,140,220,150,2),CREAM,{seed:243,shadow:5,text:.5,textScale:.6});label(g,tr('DELEGACIÓN'),1380,120,250,40,{color:BLUE,ink:CREAM});
    cut(g,rect(120,SUELO-96,420,120,2),'#4a342a',{seed:250,shadow:9,print:papel('tabla'),printScale:.5});cut(g,rect(100,SUELO-112,460,24,2),'#6d4a34',{seed:251,shadow:4});cut(g,rect(170,SUELO-134,90,22,1),CREAM,{seed:252,shadow:2,text:.5});cut(g,[[380,SUELO-112],[390,SUELO-160],[450,SUELO-164],[462,SUELO-112]],RED,{seed:253,shadow:3});
  },
  comisaria(g,noche){
    muro(g,'azulejo',noche?'#45566c':'#7f95a6',.6,.4);piso(g,'panot','#5b626a');cut(g,rect(-20,SUELO-170,ANCHO+40,172,2),'#1f3c5a',{seed:80,shadow:4});cut(g,rect(-20,SUELO-182,ANCHO+40,14,1),CREAM,{seed:81,shadow:1});
    for(let i=0;i<5;i++){const x=40+i*76;cut(g,rect(x,170,72,SUELO-160,2),i%2?'#4f6a80':'#5d7a90',{seed:300+i,shadow:4,print:papel('chapa'),printScale:.4});for(let j=0;j<3;j++)cut(g,rect(x+16,196+j*16,40,6,1),INK,{seed:310+i*3+j,shadow:0});cut(g,rect(x+52,340,8,30,1),GOLD,{seed:330+i,shadow:1});}
    cut(g,rect(600,110,620,330,2),'#3a2f30',{seed:340,shadow:7});cut(g,rect(616,126,588,298,1),CREAM,{seed:341,shadow:1,print:papel('mapa'),printScale:.7,printA:.9});cut(g,[[660,360],[800,300],[930,320],[1080,210],[1140,214],[1140,232],[1084,230],[934,340],[802,320],[668,378]],RED,{seed:342,shadow:2});for(const [x,y] of [[640,372],[1000,250],[1150,222]])cut(g,rect(x,y-14,26,26,1),BLUE,{seed:x,shadow:3});
    label(g,tr('TURNO DE HOY'),910,100,300,44,{color:BLUE,ink:CREAM,rot:-.01});cut(g,rect(1300,130,220,280,2),CREAM,{seed:350,shadow:5,text:.6,textScale:.6});cut(g,rect(1330,100,60,60,1),RED,{seed:351,shadow:3});cut(g,rect(1430,240,60,76,1),'#c9b98d',{seed:352,shadow:2,dots:.3});
  },
  garaje(g,noche){
    muro(g,'ladrillo',noche?'#3b4356':'#75808a',.8,.5);piso(g,'lija','#4e545c');cut(g,rect(470,60,700,SUELO-40,2),INK,{seed:400,shadow:6});cut(g,rect(490,80,660,SUELO-66,1),noche?'#1c2742':'#a9b9c4',{seed:401,shadow:0,dots:.15});
    for(let i=0;i<6;i++){const h=110+(i*71)%130;cut(g,rect(496+i*110,SUELO-20-h,104,h,1),noche?'#131b30':'#7f8f9a',{seed:410+i,shadow:0});cut(g,rect(520+i*110,SUELO-h,18,22,1),noche?GOLD:'#5d6a76',{seed:420+i,shadow:0});}for(let i=0;i<3;i++)cut(g,rect(484,84+i*24,672,20,1),'#5d7a90',{seed:430+i,shadow:2});
    const pinta=(t,x,k)=>{g.save();g.translate(x,SUELO+26);g.scale(k,k);vehiculo(lienzo(g),t,{t:0});g.restore();};pinta('antidisturbios',250,92);pinta('patrulla',1370,88);
    for(let i=0;i<4;i++)cut(g,[[60+i*420,SUELO+96],[96+i*420,SUELO+96],[10+i*420,ALTO+20],[-50+i*420,ALTO+20]],CREAM,{seed:440+i,shadow:0,amp:4});
  },
  central(g){
    muro(g,'chapa','#22344e',.8,.35);piso(g,'tabla','#2c2f3a');cut(g,rect(180,80,1240,330,2),'#0f1830',{seed:500,shadow:7});cut(g,rect(196,96,760,298,1),'#b8c4b0',{seed:501,shadow:0,print:papel('mapa'),printScale:.9,printA:.8});
    cut(g,[[240,340],[420,250],[600,280],[760,170],[900,180],[900,200],[768,192],[606,300],[424,272],[250,358]],RED,{seed:502,shadow:2});for(const [x,y] of [[300,300],[560,262],[820,160]])cut(g,rect(x,y,30,30,1),BLUE,{seed:x+500,shadow:3});
    for(let i=0;i<4;i++)cut(g,rect(980+i%2*216,100+Math.floor(i/2)*150,204,138,1),['#5f7f8a','#7f6a5a','#6a7a5a','#4f5a7a'][i],{seed:510+i,shadow:2,dots:.4});
    for(const x of [160,1010]){cut(g,rect(x,SUELO-120,430,150,2),'#3b4a60',{seed:x,shadow:8,print:papel('chapa'),printScale:.5});for(let i=0;i<8;i++)cut(g,rect(x+26+i*48,SUELO-92,30,22,1),[RED,GOLD,CREAM,'#7d8b4d'][i%4],{seed:x+i,shadow:1});cut(g,rect(x+40,SUELO-190,90,72,2),INK,{seed:x+20,shadow:4});for(let i=0;i<4;i++)cut(g,rect(x+52,SUELO-180+i*14,66,6,1),'#8f8a76',{seed:x+30+i,shadow:0});cut(g,[[x+300,SUELO-120],[x+306,SUELO-190],[x+314,SUELO-190],[x+318,SUELO-120]],INK,{seed:x+40,shadow:2});cut(g,rect(x+292,SUELO-206,36,22,2),INK,{seed:x+41,shadow:2});}
  }
});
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
