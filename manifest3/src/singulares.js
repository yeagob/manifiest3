import {INK,CREAM,RED,GOLD,seeded,shade,mix,cut,rect,label,sans} from './paper.js';
import {papel,cartel,capas} from './papeles.js';
import {PX} from './fachadas.js';
import {tr} from './idioma.js';
const pieza=(W,H,arriba,lado,pasos,o={})=>({ancho:W/PX,...o,pw:W+lado*2,ph:H+arriba+10,w:(W+lado*2)/PX,h:(H+arriba+10)/PX,ox:lado/PX,oy:(arriba+H)/PX,pasos:function*(g){g.translate(lado,arriba);yield* pasos(g);}});
const hueco=(g,x,y,w,h,col,tint,seed,n=2)=>{cut(g,rect(x-5,y-5,w+10,h+10,1),shade(col,-.5),{seed,shadow:3});for(let i=0;i<n;i++)cut(g,rect(x+i*w/n+2,y+2,w/n-4,h-4,1),tint,{seed:seed+i,shadow:1,dots:.28});};
const letras=(g,t,x,y,w,z,colores,seed)=>{const r=seeded(seed),n=t.length,p=w/n;[...t].forEach((l,i)=>{if(l===' ')return;const q=z*(.92+r()*.16);g.save();g.translate(x+(i+.5)*p,y+(r()-.5)*7);g.rotate((r()-.5)*.13);const c=colores[i%colores.length];cut(g,rect(-p*.46,-q*.62,p*.92,q*1.24,2),c,{seed:seed+i,shadow:3,amp:1});g.fillStyle=c===CREAM||c===GOLD?INK:CREAM;g.textAlign='center';g.textBaseline='middle';g.font=i%3===1?'bold '+q+'px Georgia, serif':sans(q*.86,'900');const m=g.measureText(l).width;g.scale(Math.min(1,p*.8/m),1);g.fillText(l,0,2);g.restore();});};
export function imprenta(th,venta=true){
  const W=13*PX,H=9.5*PX,col='#a9563f',tint=th.tint;return pieza(W,H,150,16,function*(g){
    cut(g,rect(W*.79,-138,52,150,2),shade(col,-.2),{seed:3,shadow:5,print:papel('ladrillo'),printScale:.4});cut(g,rect(W*.79-7,-146,66,16,1),INK,{shadow:2});for(let i=0;i<3;i++)cut(g,rect(W*.79+66+i*42,-140+i*7,36,26,3),CREAM,{seed:i,shadow:2,text:.5,textScale:.35});
    const d=[[4,0]];for(let i=0;i<4;i++)d.push([W*i/4+6,-66],[W*(i+.86)/4,-6]);d.push([W-4,0],[W,H+8],[0,H+8]);yield;
    cut(g,d,col,{seed:77,shadow:6,blur:9,amp:2,step:26,print:papel('tipos'),printScale:.62,printA:.62});yield;
    for(let i=0;i<4;i++)cut(g,[[W*i/4+18,-40],[W*(i+.62)/4,-4],[W*i/4+18,-4]],mix(tint,col,.25),{seed:i+4,shadow:1,dots:.3});
    for(let j=0;j<2;j++)for(let i=0;i<6;i++){hueco(g,34+i*(W-68)/6,34+j*138,84,86,col,(i*3+j)%4?tint:mix(tint,col,.5),i+j*9,3);if(i%2)yield;}
    letras(g,tr('IMPRENTA SAN TELMO'),24,H-3.35*PX,W-48,44,[CREAM,GOLD,CREAM,RED,INK],19);yield;
    cut(g,rect(W*.05,H-2.85*PX,W*.42,2.85*PX+6,2),shade(col,-.55),{seed:8,print:papel('tabla'),printScale:.6});cut(g,rect(W*.08,H-2.6*PX,W*.36,1.7*PX,1),mix(tint,'#7f9796',.35),{seed:9,dots:.2,shadow:1});
    for(let i=0;i<4;i++)cut(g,rect(W*.1+i*68,H-1.5*PX-(i%2)*10,54,40+(i%2)*10,2),CREAM,{seed:i+20,shadow:2,text:.55,textScale:.4});
    cut(g,rect(W*.56,H-2.85*PX,W*.36,2.85*PX+6,1),'#6d5a50',{seed:10,print:papel('chapa'),printScale:.5});yield;if(venta){label(g,tr('EN VENTA'),W*.74,H-1.9*PX,184,44,{color:RED,ink:CREAM,rot:-.07});label(g,tr('BANCO LADRILLO'),W*.74,H-1.3*PX,150,26,{color:CREAM,rot:-.04});}label(g,tr('CENTRO CULTURAL'),W*.27,H-2.3*PX,196,34,{color:GOLD,rot:.03});label(g,tr('CAFÉ A LAS CINCO'),W*.27,H-1.72*PX,160,28,{color:CREAM,rot:-.04});capas(g,W*.58,H-88,W*.32,82,5);
  },{color:col,papel:'tipos'});
}
export function ministerio(){
  const W=17*PX,H=11*PX,col='#cfa445';return pieza(W,H,66,28,function*(g){
    cut(g,rect(0,0,W,H+8,4),col,{seed:5,shadow:8,blur:10,amp:1.4,step:30,print:papel('expediente'),printScale:.72,printA:.75});yield;cut(g,rect(-16,-28,W+32,34,3),'#7c5a2a',{seed:6,dots:.2});
    for(let i=0;i<9;i++){cut(g,rect(46+i*(W-100)/8.6-14,94,9,H-150,.5),shade(col,-.22),{seed:i,shadow:3,amp:.5});}
    for(let j=0;j<3;j++)for(let i=0;i<9;i++){const x=50+i*(W-100)/8.6,y=112+j*150;cut(g,rect(x-5,y-5,72,100,1),'#6d5128',{seed:i*3+j,shadow:3,amp:.5});const l=(i*7+j*5)%4;cut(g,rect(x+3,y+3,56,84,1),l?'#efdba0':'#8d7440',{seed:i+j,dots:.3,shadow:1,amp:.5});if((i*5+j*3)%7===2)for(let k=0;k<4;k++)cut(g,rect(x+9+k%2*3,y+74-k*13,42,11,1.5),CREAM,{seed:k,shadow:1,text:.5,textScale:.25});if(i%3===2)yield;}
    cut(g,rect(W*.36,H-222,W*.28,36,2),'#7c5a2a',{seed:10});for(const d of [.375,.605])cut(g,rect(W*d,H-190,24,198,1),shade(col,.3),{seed:11,shadow:4,print:papel('billete'),printScale:.3});cut(g,rect(W*.41,H-190,W*.18,200,1),INK,{seed:9});cut(g,rect(W*.42,H-120,W*.16,34,1),CREAM,{seed:12,shadow:2});g.fillStyle=INK;g.font=sans(15);g.textAlign='center';g.textBaseline='middle';g.fillText(tr('VUELVA MAÑANA'),W*.5,H-103);yield;
    cut(g,rect(W*.12,20,W*.76,66,2),CREAM,{seed:13,shadow:5,amp:1});g.fillStyle=INK;g.font='bold 50px "Courier New", monospace';let m=g.measureText(tr('MINISTERIO DE TRABAJO')).width;if(m>W*.7)g.font='bold '+50*W*.7/m+'px "Courier New", monospace';g.fillText(tr('MINISTERIO DE TRABAJO'),W*.5,55);
    g.save();g.translate(W*.87,H*.3);g.rotate(-.24);g.globalAlpha=.72;g.strokeStyle=g.fillStyle=RED;g.lineWidth=7;g.beginPath();g.arc(0,0,72,0,7);g.stroke();g.lineWidth=3;g.beginPath();g.arc(0,0,58,0,7);g.stroke();g.font=sans(25,'900');g.fillText(tr('DENEGADO'),0,2);g.restore();
  },{color:col,papel:'expediente'});
}
export function villa(o={}){
  const W=26*PX,H=10*PX,top=4.2*PX,col='#e8d49c';return pieza(W,H,top+96,80,function*(g){
    cut(g,rect(W*.5-3,-top-86,6,96,.4),INK,{shadow:2});cut(g,[[W*.5+3,-top-84],[W*.5+82,-top-76],[W*.5+74,-top-54],[W*.5+84,-top-34],[W*.5+3,-top-36]],RED,{seed:3,shadow:4,text:.2});
    cut(g,rect(20,0,W-40,H+8,5),col,{seed:15,shadow:10,blur:12,amp:2.5,step:32,print:papel('billete'),printScale:.95,printA:.55});yield;
    cut(g,[[-60,18],[W*.47,-top],[W+62,-24],[W+20,26],[W*.5,-top+108],[10,62]],'#2b2625',{seed:16,dots:.3,amp:3,step:30,shadow:9,blur:10});
    cut(g,[[90,54],[W*.5,-top+128],[W-90,30],[W-100,64],[100,70]],'#dcc58a',{seed:21,shadow:2,print:papel('billete'),printScale:.6,printA:.7});yield;
    const cx=W*.5,cy=-48;for(let i=0;i<2;i++)cut(g,Array.from({length:22},(_,k)=>[cx+Math.cos(k*.2856)*(62-i*12),cy+Math.sin(k*.2856)*(62-i*12)]),i?CREAM:'#6b4b3f',{seed:i,shadow:i?0:4});g.strokeStyle=INK;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(cx,cy-32);g.lineTo(cx,cy);g.lineTo(cx+24,cy+10);g.stroke();
    const n=9;for(let i=0;i<n;i++){if(i===4)continue;const x=W*.075+i*W*.85/(n-.4);cut(g,[[x+44,150],[x+66,160],[x+64,H-96],[x+48,H-92]],'#a06b3e',{seed:i,dots:.5,shadow:1});cut(g,[[x,166],[x+50,146],[x+50,H-92],[x+4,H-96]],'#f1e4bd',{seed:i+40,amp:2,shadow:5,print:papel(i%2?'expediente':'billete'),printScale:.36,printA:.75});cut(g,rect(x-8,142,66,18,2),'#dcc58a',{seed:i,shadow:3});yield;}
    cut(g,rect(W*.44,H-330,W*.12,240,2),'#4a3a35',{seed:31,shadow:3,print:papel('tabla'),printScale:.6});
    cut(g,rect(W*.05,62,W*.88,76,3),'#6b4b3f',{seed:17,text:.12});g.fillStyle=CREAM;g.font=sans(48);g.textAlign='center';g.textBaseline='middle';g.fillText((o.name||tr('CASA DE LA VILA')).toUpperCase(),W*.5,102,W*.8);
    for(let i=0;i<3;i++)cut(g,rect(W*.04-i*20,H-88+i*32,W*.92+i*40,36,2),['#cfae66','#c29f5a','#b08f51'][i],{seed:50+i,shadow:4,print:papel('kraft'),printScale:.8});
  },{color:col,papel:'billete',borde:[9.6,9.6],mete:.32});
}
export function cine(th,o={}){
  const W=11*PX,H=9.5*PX,col='#6d5a78';return pieza(W,H,64,18,function*(g){
    cut(g,[[2,30],[W*.2,20],[W*.22,-44],[W*.78,-48],[W*.8,18],[W-2,30],[W,H+8],[0,H+8]],col,{seed:31,shadow:6,blur:9,amp:2,step:26,print:papel('entradas'),printScale:.66,printA:.7});yield;
    for(let i=0;i<5;i++)cut(g,rect(W*.27+i*W*.1,-30,W*.06,H*.4,1),i%2?shade(col,-.3):mix(col,GOLD,.45),{seed:i,shadow:3});yield;
    for(const [i,x] of [W*.05,W*.81].entries()){cartel(g,x,64,W*.14,140,[7,0][i],31+i);cartel(g,x,224,W*.14,130,[4,9][i],41+i);}yield;
    cut(g,rect(W*.42,-56,W*.16,H*.58,2),RED,{seed:36,shadow:7,amp:1.4});tr('CINE').split('').forEach((l,i)=>{g.fillStyle=CREAM;g.font=sans(74,'900');g.textAlign='center';g.textBaseline='middle';g.fillText(l,W*.5,-6+i*86);});for(let i=0;i<9;i++)for(const x of [W*.432,W*.568]){g.fillStyle=i%2?GOLD:CREAM;g.beginPath();g.arc(x,-42+i*43,5,0,7);g.fill();}yield;
    cut(g,[[W*.02,H-268],[W*.98,H-272],[W*1.01,H-196],[-W*.01,H-192]],GOLD,{seed:37,shadow:8,amp:1.4});cut(g,rect(W*.05,H-258,W*.9,50,1),CREAM,{seed:38,shadow:1});g.fillStyle=INK;g.font=sans(27,'900');g.fillText((o.name||tr('SAN TELMO')).toUpperCase()+' · '+tr('HOY: LA CALLE ES NUESTRA'),W*.5,H-232,W*.84);for(let i=0;i<17;i++){g.fillStyle=i%2?RED:CREAM;g.beginPath();g.arc(14+i*(W-28)/16,H-200,5.5,0,7);g.fill();}yield;
    cut(g,rect(W*.06,H-184,W*.88,192,1),shade(col,-.6),{seed:39,shadow:1});for(let i=0;i<4;i++)cut(g,rect(W*.1+i*W*.2,H-166,W*.17,172,1),i%3?mix(th.tint,col,.35):'#7c2f2b',{seed:40+i,shadow:2,dots:.2});cut(g,rect(W*.42,H-96,W*.16,104,1),RED,{seed:45,shadow:4});label(g,tr('TAQUILLA'),W*.5,H-110,112,28,{color:CREAM});
  },{color:col,papel:'entradas',borde:[9,9]});
}
export function instituto(th,o={}){
  const W=13.6*PX,H=8.6*PX,col='#b98a3a';return pieza(W,H,104,16,function*(g){
    cut(g,rect(W*.42,-86,W*.16,100,2),shade(col,-.12),{seed:51,shadow:5,print:papel('cuaderno'),printScale:.5});cut(g,[[W*.4,-80],[W*.5,-102],[W*.6,-80]],shade(col,-.5),{seed:52});cut(g,Array.from({length:14},(_,i)=>[W*.5+Math.cos(i*.449)*27,-42+Math.sin(i*.449)*27]),CREAM,{shadow:2});g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(W*.5,-58);g.lineTo(W*.5,-42);g.lineTo(W*.5+13,-36);g.stroke();
    cut(g,rect(0,0,W,H+8,4),col,{seed:53,shadow:6,blur:9,amp:1.6,step:26,print:papel('cuaderno'),printScale:.85,printA:.7});cut(g,rect(-9,-12,W+18,24,2),shade(col,-.42),{seed:54,dots:.15});yield;
    for(let j=0;j<2;j++)for(let i=0;i<7;i++){const x=30+i*(W-60)/7;hueco(g,x+8,52+j*142,88,88,col,(i*3+j)%5?th.tint:'#9fb0a0',i+j*9,2);if((i+j*2)%3===0)cut(g,Array.from({length:10},(_,k)=>[x+38+Math.cos(k*.628)*(k%2?8:18),92+j*142+Math.sin(k*.628)*(k%2?8:18)]),[RED,GOLD,'#5d7045'][i%3],{seed:i,shadow:1});if(i%3===2)yield;}
    for(let i=0;i<4;i++)cut(g,[[W*.08+i*W*.23,H-204],[W*.08+i*W*.23+130,H-210],[W*.08+i*W*.23+138,H-196],[W*.08+i*W*.23+4,H-190]],['#d9b13c','#b7392f','#5e8a86','#7d5a78'][i],{seed:i,shadow:3});
    letras(g,(o.name||tr('INSTITUTO SAN TELMO')).toUpperCase(),W*.1,H-2.35*PX,W*.8,38,[CREAM,GOLD,CREAM,'#5e8a86',RED],57);yield;
    cut(g,rect(W*.4,H-1.9*PX,W*.2,1.9*PX+6,1),shade(col,-.6),{seed:58,print:papel('tabla'),printScale:.4});for(const x of [W*.06,W*.66]){cut(g,rect(x,H-1.6*PX,W*.28,1.2*PX,1),'#4f6a5a',{seed:x,shadow:2});g.strokeStyle='#e8e0c8';g.lineWidth=3;g.beginPath();for(let i=0;i<8;i++)g.lineTo(x+18+i*28,H-1.1*PX+(i%2?12:-12));g.stroke();}label(g,tr('HOY NO HAY CLASE'),W*.5,H-1.2*PX,170,32,{color:CREAM,rot:-.05,ink:RED});
  },{color:col,papel:'cuaderno'});
}
export function solaria(th){
  const W=13.6*PX,H=12.4*PX,col='#5f7f8a';return pieza(W,H,104,16,function*(g){
    for(const x of [.08,.88])cut(g,rect(W*x,-60,8,70,.5),INK,{shadow:1});cut(g,rect(W*.03,-98,W*.94,84,1),CREAM,{seed:61,shadow:6,amp:.8,print:papel('folleto'),printScale:.6,printA:.35});g.fillStyle='#38545e';g.textAlign='center';g.textBaseline='middle';g.font=sans(52,'900');g.fillText(tr('SOLARIA'),W*.4,-55);cut(g,Array.from({length:16},(_,i)=>[W*.77+Math.cos(i*.3927)*(i%2?20:34),-56+Math.sin(i*.3927)*(i%2?20:34)]),GOLD,{seed:62,shadow:2});
    cut(g,rect(0,0,W,H+8,2),shade(col,-.3),{seed:63,shadow:7,blur:10,amp:.8,step:40});yield;
    const nx=8,ny=6,a=(W-30)/nx,b=(H-250)/ny,r=seeded(64);for(let j=0;j<ny;j++){for(let i=0;i<nx;i++){const k=r();cut(g,rect(15+i*a,20+j*b,a-7,b-7,.5),k>.86?GOLD:mix('#a9bfc3',col,k*.8),{seed:i+j*9,shadow:1,amp:.5,print:papel(k>.6?'folleto':'seda'),printScale:.55,printA:.8});if(k>.4&&k<.5)label(g,tr('VENDIDO'),15+i*a+a/2-4,20+j*b+b/2,a*.84,25,{color:RED,ink:CREAM,rot:-.2});}yield;}
    letras(g,tr('INVERSIONES'),W*.16,H-198,W*.68,32,['#38545e','#4f6a70'],66);cut(g,rect(W*.04,H-162,W*.92,170,1),'#2f434b',{seed:67,shadow:2});for(let i=0;i<5;i++)cut(g,rect(W*.07+i*W*.175,H-146,W*.155,152,.5),mix('#a9bfc3',col,.3),{seed:68+i,shadow:1,amp:.5,print:papel('seda'),printScale:.5});yield;label(g,tr('COMPRAMOS SU CASA'),W*.3,H-94,218,38,{color:GOLD});label(g,tr('AUNQUE NO LA VENDA'),W*.68,H-72,226,34,{color:CREAM,rot:.03});
  },{color:shade(col,-.3),papel:'lija'});
}
export function mercado(th,o={}){
  const W=16*PX,H=8*PX,col='#7f9a7e';return pieza(W,H,150,18,function*(g){
    const arco=(e,y)=>Array.from({length:17},(_,i)=>[W*.5-Math.cos(i/16*Math.PI)*(W*.5-e),y-Math.sin(i/16*Math.PI)*(H*.52-e*.7)]);
    cut(g,[...arco(0,H*.36),[W,H+8],[0,H+8]],col,{seed:81,shadow:7,blur:10,amp:1.8,step:26,print:papel('kraft'),printScale:.7});yield;
    const v=arco(38,H*.36);for(let i=1;i<15;i++){const a=v[i],b=v[i+1];cut(g,[a,b,[W*.5+(b[0]-W*.5)*.36,H*.36+(b[1]-H*.36)*.36],[W*.5+(a[0]-W*.5)*.36,H*.36+(a[1]-H*.36)*.36]],['#d9b13c',th.tint,'#b7392f','#6e9394'][i%4],{seed:i+82,shadow:2,print:papel('seda'),printScale:.4,amp:.8});}yield;
    cut(g,Array.from({length:14},(_,i)=>[W*.5+Math.cos(i*.449)*48,H*.3+Math.sin(i*.449)*48]),CREAM,{seed:83,shadow:4});for(let i=0;i<3;i++)cut(g,Array.from({length:9},(_,k)=>[W*.5-20+i*20+Math.cos(k*.698)*13,H*.3-(i%2)*14+6+Math.sin(k*.698)*13]),['#d9702f','#d9b13c','#b7392f'][i],{seed:i,shadow:1,dots:.3,dotScale:.5});
    letras(g,(o.name||tr('MERCADO')).toUpperCase(),W*.08,H*.45,W*.84,54,[CREAM,GOLD,RED,CREAM,'#4f6a5a'],84);yield;
    for(let i=0;i<5;i++){const x=W*.05+i*W*.185;cut(g,[[x,H+6],[x,H*.66],[x+W*.08,H*.56],[x+W*.16,H*.66],[x+W*.16,H+6]],i===2?INK:mix(th.tint,'#7f9796',.35),{seed:85+i,shadow:3,print:papel(i===2?'tabla':'azulejo'),printScale:.4,printA:.6});if(i!==2)for(let k=0;k<4;k++)cut(g,rect(x+10+k*40,H-38-(k%2)*12,34,40,1),['#b57236','#7d8b4d','#b7392f'][(i+k)%3],{seed:i*4+k,shadow:2,text:.3,textScale:.4});}
  },{color:col,papel:'kraft',borde:[5,5]});
}
export function estacion(th,o={}){
  const W=17*PX,H=8.4*PX,col='#b0785a';return pieza(W,H,150,18,function*(g){
    cut(g,rect(0,30,W,H-22,3),col,{seed:91,shadow:7,blur:10,amp:1.6,step:28,print:papel('entradas'),printScale:.8,printA:.6});yield;for(const x of [0,W*.8])cut(g,rect(x,-70,W*.2,H+78,2),shade(col,-.14),{seed:92+x,shadow:5,print:papel('ladrillo'),printScale:.6}),cut(g,[[x-10,-66],[x+W*.1,-130],[x+W*.2+10,-66]],'#4f5d5c',{seed:93,shadow:4,print:papel('chapa'),printScale:.4});yield;
    cut(g,[[W*.2,40],[W*.3,-30],[W*.5,-64],[W*.7,-30],[W*.8,40]],'#7f9796',{seed:94,shadow:4,print:papel('mapa'),printScale:.6,printA:.8});cut(g,Array.from({length:18},(_,i)=>[W*.5+Math.cos(i*.349)*54,60+Math.sin(i*.349)*54]),CREAM,{seed:95,shadow:5});g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(W*.5,26);g.lineTo(W*.5,60);g.lineTo(W*.5+24,74);g.stroke();yield;
    letras(g,(o.name||tr('ESTACIÓN')).toUpperCase(),W*.22,164,W*.56,48,[INK,INK,RED],96);for(const x of [.045,.845])for(let j=0;j<3;j++)hueco(g,W*x,-20+j*140,W*.1,88,col,th.tint,j+97);yield;
    for(let i=0;i<5;i++){const x=W*.23+i*W*.11;cut(g,[[x,H+6],[x,H*.58],[x+W*.047,H*.47],[x+W*.094,H*.58],[x+W*.094,H+6]],shade(col,-.6),{seed:98+i,shadow:3});cut(g,rect(x+10,H*.6,W*.094-20,70,1),mix(th.tint,col,.3),{seed:i,shadow:1,dots:.2});}label(g,tr('TODOS LOS TRENES LLEGAN TARDE'),W*.5,H*.42,W*.5,32,{color:GOLD});
  },{color:shade(col,-.14),papel:'ladrillo',borde:[9.3,9.3]});
}
export function iglesia(th,o={}){
  const W=12*PX,H=9*PX,col='#b3a184';return pieza(W,H,330,18,function*(g){
    cut(g,rect(W*.66,-190,W*.3,H+198,2),shade(col,-.1),{seed:101,shadow:6,print:papel('sillar'),printScale:.6});cut(g,[[W*.63,-184],[W*.81,-320],[W*.99,-184]],'#2d5b80',{seed:102,shadow:5,print:papel('azulejo'),printScale:.4});yield;
    cut(g,[[0,H+8],[0,H*.24],[W*.1,H*.1],[W*.22,H*.06],[W*.35,-70],[W*.48,H*.06],[W*.6,H*.1],[W*.7,H*.24],[W*.7,H+8]],col,{seed:103,shadow:7,blur:10,amp:2.2,step:24,print:papel('sillar'),printScale:.85,printA:.75});yield;
    for(const y of [-150,20])cut(g,[[W*.74,y+118],[W*.74,y+40],[W*.81,y],[W*.88,y+40],[W*.88,y+118]],INK,{seed:104+y,shadow:2});cut(g,[[W*.775,-66],[W*.79,-104],[W*.83,-104],[W*.845,-66]],GOLD,{seed:105,shadow:2});
    const c=[W*.35,H*.3];for(let i=0;i<12;i++){const a=i*.5236;cut(g,[c,[c[0]+Math.cos(a)*78,c[1]+Math.sin(a)*78],[c[0]+Math.cos(a+.5)*78,c[1]+Math.sin(a+.5)*78]],[RED,GOLD,'#2d5b80','#5d7045'][i%4],{seed:106+i,shadow:1,print:papel('seda'),printScale:.4});}cut(g,Array.from({length:10},(_,i)=>[c[0]+Math.cos(i*.628)*19,c[1]+Math.sin(i*.628)*19]),CREAM,{seed:107,shadow:2});yield;
    for(let i=0;i<3;i++)cut(g,[[W*(.17+i*.03),H+6],[W*(.17+i*.03),H*.66],[W*.35,H*(.5+i*.035)],[W*(.53-i*.03),H*.66],[W*(.53-i*.03),H+6]],i===2?'#5a4034':shade(col,-.12-i*.16),{seed:108+i,shadow:3,print:papel(i===2?'tabla':'expediente'),printScale:.5});label(g,(o.name||tr('SAN TELMO')).toUpperCase(),W*.35,H*.475,Math.min(W*.5,40+(o.name||tr('SAN TELMO')).length*17),34,{color:CREAM});
  },{color:col,papel:'sillar',borde:[6.7,11.6],mete:.1});
}
export function travesia(seed,w,h,th,o={}){
  const W=w*PX,H=h*PX;return pieza(W,H,20,4,function*(g){
    const r=seeded(seed),v=[W*(o.fuga??.5),H*.74],fx=(x,t)=>x+(v[0]-x)*t,fy=(y,t)=>y+(v[1]-y)*t,n=5,q=i=>1-Math.pow(.62,i);
    if(o.cielo)cut(g,rect(0,0,W,H*.8,0),th.sky2,{seed,shadow:0,clean:1,print:papel('seda'),printScale:.8});cut(g,[[fx(0,q(n)),fy(H*.3,q(n)-.1)],[fx(W,q(n)),fy(H*.22,q(n)-.1)],[fx(W,q(n)),v[1]+20],[fx(0,q(n)),v[1]+20]],th.far,{seed:seed+1,shadow:0,print:papel('mapa'),printScale:.4});yield;
    for(let i=n-1;i>=0;i--){for(const s of [0,1]){const X=s*W,a=q(i),b=q(i+1),alto=r()*H*.16,l=mix(th.walls[Math.floor(r()*th.walls.length)],th.far,i*.17),y=s?alto:H*.1-alto*.4;
      cut(g,[[fx(X,a),fy(y,a)],[fx(X,b),fy(y,b)],[fx(X,b),fy(H+6,b)],[fx(X,a),fy(H+6,a)]],l,{seed:seed+i*3+s,shadow:3,amp:1.2,print:papel(['ladrillo','empapelado','barrio','revoco'][Math.floor(r()*4)]),printScale:.5*(1-a*.6),printA:.6});
      for(let j=0;j<3;j++){const u=a+(b-a)*.3,z=a+(b-a)*.68,y0=H*(.16+j*.2),y1=y0+H*.11;cut(g,[[fx(X,u),fy(y0,u)],[fx(X,z),fy(y0,z)],[fx(X,z),fy(y1,z)],[fx(X,u),fy(y1,u)]],r()>.4?mix(th.tint,l,i*.15):shade(l,-.45),{seed:seed+i+j,shadow:0,amp:.6,dots:.2});}
      if(i<3){const u=a+(b-a)*.2,z=a+(b-a)*.75;cut(g,[[fx(X,u),fy(H*.8,u)],[fx(X,z),fy(H*.8,z)],[fx(X,z),fy(H+4,z)],[fx(X,u),fy(H+4,u)]],shade(l,-.55),{seed:seed+i,shadow:0,amp:.6});}}yield;}
    cut(g,[[0,H+8],[fx(0,q(n)),fy(H,q(n))],[fx(W,q(n)),fy(H,q(n))],[W,H+8]],mix(th.ground,'#3a3432',.15),{seed:seed+9,shadow:0,print:papel('lija'),printScale:.5});for(let i=0;i<4;i++){const a=q(i)+.06,b=a+.09*Math.pow(.62,i);cut(g,[[fx(W*.48,a),fy(H,a)],[fx(W*.52,a),fy(H,a)],[fx(W*.52,b),fy(H,b)],[fx(W*.48,b),fy(H,b)]],CREAM,{shadow:0,amp:.4});}
    g.strokeStyle=INK;g.lineWidth=1.5;for(let i=0;i<2;i++){const a=q(i)+.12,y=H*(.3+i*.03);g.beginPath();g.moveTo(fx(0,a),fy(y,a));g.quadraticCurveTo(W*.5,fy(y+46,a),fx(W,a),fy(y-8,a));g.stroke();for(let k=1;k<6;k++){const t=k/6,x=fx(0,a)+(fx(W,a)-fx(0,a))*t,z=fy(y,a)+Math.sin(t*Math.PI)*21*(1-a);cut(g,[[x-7,z],[x+7,z],[x,z+17]],[RED,GOLD,CREAM,'#5e8a86'][k%4],{shadow:1,seed:k,amp:.5});}}
  });
}
export const HITOS={mercado:{w:16,h:8,haz:mercado},instituto:{w:13.6,h:8.6,haz:instituto},estacion:{w:17,h:8.4,haz:estacion},ayuntamiento:{w:26,h:10,haz:(th,o)=>villa(o)},iglesia:{w:12,h:9,haz:iglesia},teatro:{w:11,h:9.5,haz:cine}};
