import {INK,CREAM,RED,GOLD,BLUE,canvas,seeded,hash,textures,cut,rect,sans} from './paper.js';
import {MUROS,CARTELES as REALES,REVISTA,ANUNCIOS} from './recortes.js';
import {tr} from './idioma.js';
const L=512,TAU=Math.PI*2;
const serif=(z,b='bold')=>b+' '+z+'px Georgia, "Times New Roman", serif';
const maquina=z=>z+'px "Courier New", monospace';
const vuelta=(c,f)=>{for(const x of [0,-L])for(const y of [0,-L]){c.save();c.translate(x,y);f();c.restore();}};
const gris=v=>'rgb('+[v,v,v].map(Math.round).join()+')';
const linea=(c,pts)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();};
const mancha=(c,x,y,a,b,r,n=11)=>{c.beginPath();for(let i=0;i<n;i++){const q=.72+r()*.5,t=i/n*TAU;c.lineTo(x+Math.cos(t)*a*q,y+Math.sin(t)*b*q);}c.closePath();c.fill();};
const parrafo=(c,x,y,w,h,z,r,l)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.font=serif(z,'');c.textBaseline='top';let i=Math.floor(r()*l.length);for(let q=y;q<y+h;q+=z*1.18)c.fillText(l[i++%l.length]+' '+l[(i*3)%l.length],x-r()*20,q);c.restore();};
const BARRIO=tr(['Se arreglan persianas','Piso con luz y vecinos','La fuente vuelve a tener agua','Reunión en el portal, trae silla','Se traspasa por jubilación','Doña Lola riega a las ocho','Nadie se va de la calle Tinta','El patio huele a sofrito']);
const OFICIAL=tr(['Expediente en trámite','Vuelva usted mañana','A los efectos oportunos','Copia para el interesado','Artículo 14, apartado b','No consta firma','Registro de entrada','Silencio administrativo']);
const VENTA=tr(['Vistas inmejorables','Acabados de lujo','Últimas viviendas','Tu barrio, reinventado','Consulte condiciones','Desde 499.000','Zona en revalorización','Llave en mano']);
const HACER={
  ladrillo(c,r){
    c.fillStyle='#a79c94';c.fillRect(0,0,L,L);const T=textures();
    for(let y=0;y<16;y++)for(let x=0;x<8;x++){const X=x*64+(y%2)*32,Y=y*32,v=196+r()*58,p=[[X+2+r()*2,Y+2+r()*3],[X+61-r()*3,Y+2+r()*3],[X+61-r()*3,Y+29-r()*3],[X+2+r()*3,Y+29-r()*3]],letra=r()>.62;
      vuelta(c,()=>{c.beginPath();p.forEach(q=>c.lineTo(...q));c.closePath();c.fillStyle=gris(v);c.fill();if(letra){c.save();c.clip();c.globalAlpha=.4;c.drawImage(T.news,(x*83)%500,(y*47)%440,110,56,X,Y,64,32);c.restore();}});}
  },
  sillar(c,r){
    c.fillStyle='#8f877c';c.fillRect(0,0,L,L);for(let y=0;y<8;y++)for(let x=0;x<4;x++){const X=x*128+(y%2)*64,Y=y*64,v=206+r()*44,s=Math.floor(r()*1e6);vuelta(c,()=>{const q=seeded(s);c.fillStyle=gris(v);c.beginPath();c.moveTo(X+3+q()*3,Y+3);c.lineTo(X+124-q()*4,Y+3+q()*3);c.lineTo(X+125,Y+60-q()*3);c.lineTo(X+3,Y+61-q()*2);c.closePath();c.fill();c.fillStyle='rgba(60,50,44,.22)';for(let i=0;i<34;i++)c.fillRect(X+8+q()*110,Y+8+q()*46,2+q()*4,1.5+q()*2);});}
  },
  retales(c,r){
    const l=['ladrillo','empapelado','cuaderno','barrio','azulejo','mapa','carton','billete','entradas'];for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.save();c.beginPath();c.rect(x*128,y*128,128,128);c.clip();c.drawImage(papel(l[(x*2+y*5+Math.floor(r()*2))%9]),x*61,y*53,256,256,x*128,y*128,128,128);c.fillStyle='rgba(90,70,54,'+r()*.22+')';c.fillRect(x*128,y*128,128,128);c.strokeStyle='#6d5a4c';c.lineWidth=2.5;c.setLineDash([9,7]);c.strokeRect(x*128+4,y*128+4,120,120);c.restore();}
  },
  revoco(c,r){
    c.fillStyle='#f4f1ea';c.fillRect(0,0,L,L);
    for(let i=0;i<26;i++){const x=r()*L,y=r()*L,a=20+r()*70,v=208+r()*40,s=Math.floor(r()*1e6);vuelta(c,()=>{c.fillStyle=gris(v);c.globalAlpha=.5;mancha(c,x,y,a,a*.7,seeded(s));});}
    for(let i=0;i<5;i++){const x=r()*L,y=r()*L,a=26+r()*34,s=Math.floor(r()*1e6);vuelta(c,()=>{c.globalAlpha=1;c.fillStyle='#8d8178';mancha(c,x+3,y+4,a,a*.7,seeded(s));c.fillStyle='#c0ab98';mancha(c,x,y,a,a*.7,seeded(s));c.save();c.clip();c.fillStyle='#8f7a68';for(let j=-3;j<4;j++)for(let k=-3;k<4;k++)c.fillRect(x+k*30+(j&1)*15,y+j*15,27,2),c.fillRect(x+k*30+(j&1)*15,y+j*15,2,15);c.restore();});}
    c.strokeStyle='#6f665e';c.lineWidth=1.6;for(let i=0;i<7;i++){let x=r()*L,y=r()*L;const p=[[x,y]];for(let k=0;k<9;k++)p.push([x+=(r()-.5)*34,y+=10+r()*18]);vuelta(c,()=>linea(c,p));}
  },
  azulejo(c){
    c.fillStyle='#faf6ea';c.fillRect(0,0,L,L);
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.save();c.translate(x*128+64,y*128+64);c.strokeStyle='#9d978b';c.lineWidth=2;c.strokeRect(-64,-64,128,128);
      c.fillStyle='#8f9aa0';for(let k=0;k<4;k++){c.rotate(TAU/4);c.beginPath();c.moveTo(64,64);c.arc(64,64,34,Math.PI,Math.PI*1.5);c.closePath();c.fill();c.fillStyle=k%2?'#8f9aa0':'#c3b48c';c.beginPath();c.ellipse(0,-26,11,24,0,0,TAU);c.fill();}
      c.fillStyle='#6b6b70';c.beginPath();c.arc(0,0,10,0,TAU);c.fill();c.restore();}
  },
  empapelado(c,r){
    c.fillStyle='#f6efdf';c.fillRect(0,0,L,L);c.fillStyle='#e0d6c1';for(let x=0;x<L;x+=64)c.fillRect(x,0,30,L);
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){const X=x*128+(y%2)*64+15,Y=y*128+40,g=r()*.6;vuelta(c,()=>{c.save();c.translate(X,Y);c.rotate(g-.3);c.strokeStyle='#8b8f78';c.lineWidth=4;linea(c,[[0,8],[5,34],[0,60]]);c.fillStyle='#9aa088';for(const s of [-1,1]){c.beginPath();c.ellipse(s*13,38,13,6,s*.6,0,TAU);c.fill();}c.fillStyle='#b98f86';for(let k=0;k<6;k++){c.beginPath();c.arc(Math.cos(k*1.047)*13,Math.sin(k*1.047)*13,9,0,TAU);c.fill();}c.fillStyle='#8a6a4c';c.beginPath();c.arc(0,0,7,0,TAU);c.fill();c.restore();});}
  },
  carton(c,r){
    c.fillStyle='#f0e8da';c.fillRect(0,0,L,L);for(let x=0;x<L;x+=16){c.fillStyle='rgba(90,66,40,.22)';c.fillRect(x,0,5,L);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x+8,0,4,L);}
    c.fillStyle='rgba(90,66,40,.25)';for(let i=0;i<160;i++)c.fillRect(r()*L,r()*L,3+r()*16,1);
    const s=(x,y,t,z,a)=>vuelta(c,()=>{c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=.42;c.strokeStyle=c.fillStyle=INK;c.lineWidth=4;c.font=sans(z);c.textAlign='center';c.textBaseline='middle';const w=c.measureText(t).width+26;c.strokeRect(-w/2,-z*.8,w,z*1.6);c.fillText(t,0,2);c.restore();});
    s(140,120,tr('FRÁGIL'),40,-.05);s(390,330,tr('ESTE LADO ARRIBA'),22,.03);s(130,430,tr('MUDANZA'),30,.02);
  },
  kraft(c,r){
    c.fillStyle='#f2eadb';c.fillRect(0,0,L,L);for(let i=0;i<900;i++){c.fillStyle=r()>.5?'rgba(80,58,34,.2)':'rgba(255,255,255,.45)';c.save();c.translate(r()*L,r()*L);c.rotate(r()*3);c.fillRect(0,0,4+r()*12,1.2);c.restore();}
    c.strokeStyle='rgba(80,58,34,.28)';c.lineWidth=2;for(const x of [128,384])linea(c,[[x,0],[x,L]]);linea(c,[[0,256],[L,256]]);
  },
  cuaderno(c){
    c.fillStyle='#fbf8ee';c.fillRect(0,0,L,L);c.strokeStyle='#9fb0b8';c.lineWidth=1.4;for(let i=0;i<=L;i+=16){linea(c,[[i,0],[i,L]]);linea(c,[[0,i],[L,i]]);}
    c.strokeStyle='#b4655c';c.lineWidth=3;linea(c,[[64,0],[64,L]]);c.fillStyle='#59606e';c.globalAlpha=.75;c.font='italic 32px Georgia, serif';for(const [t,x,y] of [['3 × 7 = 21',90,60],[tr('el barrio, los barrios'),90,156],['a² + b² = c²',250,252],[tr('yo protesto, tú protestas'),90,348],[tr('¿y mañana?'),290,444]])c.fillText(t,x,y);
    c.lineWidth=3;c.strokeStyle='#59606e';c.beginPath();c.moveTo(90,420);c.lineTo(190,420);c.lineTo(90,300+80);c.closePath();c.stroke();
  },
  folleto(c,r){
    c.fillStyle='#f5f6f4';c.fillRect(0,0,L,L);const T=textures();
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){const X=x*128,Y=y*128,k=(x*3+y*5)%7;c.save();c.beginPath();c.rect(X+4,Y+4,120,120);c.clip();const q=c.createLinearGradient(X,Y,X+128,Y+128);q.addColorStop(0,gris(226+r()*24));q.addColorStop(1,gris(150+r()*50));c.fillStyle=q;c.fillRect(X,Y,128,128);
      if(k<3){c.globalAlpha=.25;c.fillStyle=c.createPattern(T.dots,'repeat');c.fillRect(X,Y,128,128);c.globalAlpha=1;}
      if(k===1){c.fillStyle='#fff';c.fillRect(X+14,Y+70,90,42);c.fillStyle='#5a6468';c.font=sans(13);c.fillText(tr('DESDE'),X+22,Y+88);c.fillText('499.000',X+22,Y+104);}
      if(k===4){c.strokeStyle='#6d787c';c.lineWidth=3;c.strokeRect(X+18,Y+18,92,92);linea(c,[[X+64,Y+18],[X+64,Y+70],[X+110,Y+70]]);linea(c,[[X+18,Y+84],[X+46,Y+84]]);}
      if(k===5){c.fillStyle='#737e82';parrafo(c,X+10,Y+14,106,100,13,r,VENTA);}
      c.restore();}
  },
  expediente(c,r){
    c.fillStyle='#e9dfc8';c.fillRect(0,0,L,L);
    for(let y=0;y<2;y++)for(let x=0;x<2;x++){const X=x*256+8,Y=y*256+8;c.fillStyle=gris(238+r()*14);c.fillRect(X,Y,240,240);c.fillStyle='rgba(60,45,30,.35)';c.fillRect(X,Y+238,240,4);c.fillStyle='#6b6258';c.font=maquina(14);for(let i=0;i<12;i++)if(i%5!==4)c.fillText(OFICIAL[Math.floor(r()*8)],X+34,Y+28+i*18);for(const q of [70,170]){c.beginPath();c.arc(X+14,Y+q,6,0,TAU);c.fill();}
      c.save();c.translate(X+168,Y+190);c.rotate(-.3+r()*.5);c.globalAlpha=.55;c.strokeStyle=c.fillStyle='#7d4a3c';c.lineWidth=3;c.beginPath();c.arc(0,0,36,0,TAU);c.stroke();c.beginPath();c.arc(0,0,27,0,TAU);c.stroke();c.font=sans(11);c.textAlign='center';c.fillText([tr('VISTO'),tr('NEGADO'),tr('RECIBIDO'),tr('URGENTE')][x+y*2],0,4);c.restore();}
  },
  billete(c){
    c.fillStyle='#f8f3e2';c.fillRect(0,0,L,L);c.lineWidth=1.3;
    for(let i=0;i<32;i++){c.strokeStyle=i%2?'#9c9a78':'#b08f68';c.beginPath();for(let x=0;x<=L;x+=6){const y=i*16+Math.sin(x/L*TAU*4+i*.6)*9+Math.sin(x/L*TAU*9)*3;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
    for(const [x,y] of [[128,128],[384,384]]){c.fillStyle='#f8f3e2';c.beginPath();c.arc(x,y,86,0,TAU);c.fill();for(let k=0;k<18;k++){c.strokeStyle='#7d7a5c';c.save();c.translate(x,y);c.rotate(k*TAU/18);c.beginPath();c.ellipse(34,0,46,20,0,0,TAU);c.stroke();c.restore();}}
    c.fillStyle='#6d6848';c.textAlign='center';c.font=serif(54);c.fillText('100',384,150);c.fillText('100',128,406);c.font=serif(15);c.fillText(tr('EL TESORERO MUNICIPAL'),384,178);c.fillText(tr('PAGARÁ AL PORTADOR'),128,434);
  },
  tipos(c,r){
    c.fillStyle='#f3e9d6';c.fillRect(0,0,L,L);const A='AÑBCQRSG&TMOPE¡!?278';for(let y=0;y<4;y++)for(let x=0;x<4;x++){const X=x*128,Y=y*128,t=A[Math.floor(r()*A.length)],o=r()>.55;c.fillStyle=o?'#7a5f55':gris(222+r()*26);c.fillRect(X+3,Y+3,122,122);c.fillStyle=o?'#f3e9d6':'#6c554d';c.textAlign='center';c.textBaseline='middle';c.save();c.translate(X+64,Y+68);if(r()>.6)c.scale(-1,1);c.font=r()>.5?serif(112):sans(94,'900');c.fillText(t,0,0);c.restore();}
  },
  entradas(c,r){
    c.fillStyle='#e4dccf';c.fillRect(0,0,L,L);for(let y=0;y<8;y++)for(let x=0;x<4;x++){const X=x*128+(y%2)*64,Y=y*64,v=gris(215+r()*38),n=1000+Math.floor(r()*8999);vuelta(c,()=>{c.fillStyle=v;c.fillRect(X+4,Y+4,120,56);c.fillStyle='#e4dccf';for(let k=0;k<5;k++)for(const q of [4,124]){c.beginPath();c.arc(X+q,Y+10+k*11,4,0,TAU);c.fill();}c.fillStyle='#665a63';c.textAlign='center';c.font=sans(14);c.fillText(tr('SESIÓN DOBLE'),X+64,Y+28);c.font=maquina(14);c.fillText('Nº '+n,X+64,Y+47);});}
  },
  chapa(c,r){
    for(let x=0;x<L;x+=32){const q=c.createLinearGradient(x,0,x+32,0);q.addColorStop(0,'#8f8f8c');q.addColorStop(.45,'#ffffff');q.addColorStop(.75,'#dcdad4');q.addColorStop(1,'#8f8f8c');c.fillStyle=q;c.fillRect(x,0,32,L);}
    for(let i=0;i<22;i++){const x=r()*L,y=r()*L,h=30+r()*120;c.fillStyle='rgba(150,88,52,'+(.2+r()*.3)+')';vuelta(c,()=>c.fillRect(x,y,3+h*.05,h));}c.fillStyle='#6f6a64';for(const y of [40,296])for(let x=14;x<L;x+=64){c.beginPath();c.arc(x,y,4,0,TAU);c.fill();}
  },
  tabla(c,r){
    for(let i=0;i<8;i++){const x=i*64;c.fillStyle=gris(205+r()*45);c.fillRect(x,0,64,L);c.strokeStyle='rgba(80,55,38,.35)';c.lineWidth=1.5;for(let k=0;k<6;k++){const q=x+8+k*9;c.beginPath();for(let y=0;y<=L;y+=16)c.lineTo(q+Math.sin(y/L*TAU*(1+i%3)+k)*3,y);c.stroke();}c.fillStyle='#6a5344';c.fillRect(x,0,3,L);for(const y of [30,290]){c.beginPath();c.arc(x+32,y,3.5,0,TAU);c.fill();}}
  },
  mapa(c,r){
    c.fillStyle='#ece8dc';c.fillRect(0,0,L,L);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=r(),X=x*64,Y=y*64;c.fillStyle=v>.86?'#b9c4a6':gris(196+r()*36);c.beginPath();c.moveTo(X+14,Y+6);c.lineTo(X+50,Y+6);c.lineTo(X+58,Y+14);c.lineTo(X+58,Y+50);c.lineTo(X+50,Y+58);c.lineTo(X+14,Y+58);c.lineTo(X+6,Y+50);c.lineTo(X+6,Y+14);c.closePath();c.fill();}
    c.strokeStyle='#f8f5ec';c.lineWidth=16;linea(c,[[0,0],[L,L]]);c.strokeStyle='#a89a86';c.lineWidth=2;linea(c,[[0,11],[L-11,L]]);linea(c,[[11,0],[L,L-11]]);c.fillStyle='#6d675c';c.font='italic 15px Georgia, serif';for(const [t,x,y] of [[tr('C. de la Tinta'),66,3+64],[tr('Pg. San Telmo'),260,195],['C. del Cajista',20,387],[tr('Pl. de la Vila'),330,451]])c.fillText(t,x,y);
  },
  lija(c,r){
    c.fillStyle='#e6e3dd';c.fillRect(0,0,L,L);for(let i=0;i<5200;i++){c.fillStyle=r()>.45?'rgba(40,34,34,.3)':'rgba(255,255,255,.55)';const q=1+r()*2.6;c.fillRect(r()*L,r()*L,q,q);}
    c.strokeStyle='rgba(40,34,34,.4)';c.lineWidth=2;for(let i=0;i<4;i++){let x=r()*L,y=r()*L;const p=[[x,y]];for(let k=0;k<12;k++)p.push([x+=12+r()*20,y+=(r()-.5)*26]);vuelta(c,()=>linea(c,p));}
  },
  panot(c){
    c.fillStyle='#efeade';c.fillRect(0,0,L,L);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.save();c.translate(x*128+64,y*128+64);c.strokeStyle='#8f887c';c.lineWidth=4;c.strokeRect(-64,-64,128,128);c.lineWidth=5;c.strokeStyle='#aaa294';c.beginPath();c.arc(0,0,48,0,TAU);c.stroke();for(let k=0;k<4;k++){c.rotate(TAU/4);c.beginPath();c.arc(19,19,15,0,TAU);c.stroke();}c.beginPath();c.arc(0,0,7,0,TAU);c.fillStyle='#aaa294';c.fill();c.restore();}
  },
  seda(c,r){
    c.fillStyle='#ffffff';c.fillRect(0,0,L,L);for(let i=0;i<26;i++){const x=r()*L,y=r()*L,a=r()*3,b=80+r()*170,v=r();vuelta(c,()=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=v>.5?'rgba(120,108,100,.1)':'rgba(120,108,100,.055)';c.beginPath();c.moveTo(-b,0);c.lineTo(0,-14-v*16);c.lineTo(b,4);c.lineTo(0,3);c.closePath();c.fill();c.restore();});}
  },
  barrio(c,r){
    c.fillStyle='#f5eedb';c.fillRect(0,0,L,L);c.fillStyle='#6d655c';for(let x=0;x<4;x++)for(let y=0;y<4;y++){const X=x*128,Y=y*128;if((x+y*2)%5===1){c.fillStyle='#a79c8c';c.fillRect(X+5,Y+8,116,110);c.globalAlpha=.4;c.fillStyle=c.createPattern(textures().dots,'repeat');c.fillRect(X+5,Y+8,116,110);c.globalAlpha=1;c.fillStyle='#6d655c';continue;}c.font=serif(17);c.fillText([tr('PORTAL'),tr('VECINAS'),tr('PATIO'),tr('ESCALERA')][(x+y)%4],X+6,Y+22);parrafo(c,X+6,Y+30,114,94,12,r,BARRIO);}
  }
};
export const PAPELES=Object.keys(HACER);
const hechos={};
export function papel(n){
  if(hechos[n])return hechos[n];const c=canvas(L,L),g=c.getContext('2d');HACER[n](g,seeded(hash(n)));return hechos[n]=c;
}
const fotos={};let faltan=0;
for(const [n,u] of typeof Image==='undefined'?[]:Object.entries({...MUROS,...REALES,...REVISTA,...ANUNCIOS})){
  const i=new Image();faltan++;i.onload=()=>{const c=canvas(i.width,i.height);c.getContext('2d').drawImage(i,0,0);fotos[n]=c;faltan--;};i.onerror=()=>faltan--;i.src=u;
}
export const recortesListos=()=>faltan===0;
export const foto=n=>fotos[n];
export function pegote(g,x,y,w,h,n,seed,color='#fff'){
  if(!fotos[n])return;const r=seeded(seed*11+7),m=9,p=Array.from({length:m},(_,i)=>{const a=i/m*TAU,q=.8+r()*.24,b=Math.cos(a),d=Math.sin(a),k=q/Math.max(Math.abs(b),Math.abs(d))**.7;return [x+w/2+b*k*w/2,y+h/2+d*k*h/2];});
  cut(g,p,color,{seed:seed+5,amp:3.4,step:9,shadow:2,print:fotos[n],printScale:.9});
}
export function pegado(g,n,x,y,w,h,seed=1,borde=2){
  const f=fotos[n];if(!f)return false;const k=Math.max(w/f.width,h/f.height),a=w/k,b=h/k;
  if(borde)cut(g,rect(x-borde,y-borde,w+borde*2,h+borde*2,1),'#efe6d0',{seed,amp:1.5,step:7,shadow:2});
  g.drawImage(f,(f.width-a)/2,(f.height-b)/2,a,b,x,y,w,h);return true;
}
export const ADS=Object.keys(ANUNCIOS);
const NOMBRES=[...Object.keys(REALES),...ADS];
function cartelReal(g,x,y,w,h,i,seed){
  const f=fotos[NOMBRES[i%NOMBRES.length]];if(!f)return cartel(g,x,y,w,h,i,seed);const r=seeded(seed*17+i),k=Math.min(w*1.5/f.width,h*1.1/f.height),a=f.width*k,b=f.height*k;
  g.save();g.translate(x+w/2,y+h/2);g.rotate((r()-.5)*.08);cut(g,rect(-a/2-2,-b/2-2,a+4,b+4,1),'#e9dfc6',{seed:seed+i,amp:1.6,step:7,shadow:2});g.drawImage(f,-a/2,-b/2,a,b);
  if(r()>.5){const s=r()>.5?1:-1;cut(g,[[s*a*.53,b*.53],[s*a*.12,b*.53],[s*a*.24,b*.34],[s*a*.53,b*.2]],CREAM,{seed:seed*3+i,amp:3,step:6,shadow:1,print:papel('revoco'),printScale:.4});}
  g.restore();
}
const CARTELES=[
  [tr('CIRCO'),tr('DE LA TINTA'),RED,CREAM],[tr('GRAN'),tr('BAILE'),GOLD,INK],[tr('HOY'),tr('ASAMBLEA'),CREAM,RED],[tr('SE BUSCA'),tr('GATO'),CREAM,INK],[tr('BOXEO'),tr('A LAS 9'),BLUE,CREAM],[tr('NI UN'),tr('DESAHUCIO'),INK,GOLD],[tr('CLASES'),tr('DE TANGO'),'#7d5a78',CREAM],[tr('CINE'),tr('AL FRESCO'),'#3f6a68',CREAM],[tr('COMPRO'),tr('TU PISO'),GOLD,RED],[tr('VERBENA'),tr('SAN TELMO'),'#a8553c',CREAM]
];
export function cartel(g,x,y,w,h,i,seed=1){
  const [a,b,f,t]=CARTELES[i%CARTELES.length],r=seeded(seed*13+i);g.save();g.translate(x+w/2,y+h/2);g.rotate((r()-.5)*.09);
  cut(g,rect(-w/2,-h/2,w,h,2),f,{seed:seed+i,amp:1.5,step:9,shadow:2,text:.12,textScale:.5});g.fillStyle=t;g.textAlign='center';g.textBaseline='middle';
  const pon=(s,q,z)=>{g.font=sans(z,'900');const m=g.measureText(s).width;if(m>w*.84){z*=w*.84/m;g.font=sans(z,'900');}g.fillText(s,0,q);};pon(a,-h*.3,h*.24);pon(b,h*.34,h*.17);
  const k=i%5;g.globalAlpha=.9;g.beginPath();if(k===0)for(let j=0;j<10;j++){const e=j%2?h*.07:h*.16;g.lineTo(Math.cos(j*.628)*e,h*.04+Math.sin(j*.628)*e);}else if(k===1)g.arc(0,h*.04,h*.13,0,7);else if(k===2)g.rect(-w*.32,-h*.05,w*.64,h*.16);else if(k===3){g.moveTo(-h*.14,h*.15);g.lineTo(-h*.12,-h*.1);g.lineTo(-h*.04,-h*.03);g.lineTo(h*.04,-h*.03);g.lineTo(h*.12,-h*.1);g.lineTo(h*.14,h*.15);}else {g.moveTo(-w*.3,h*.13);g.lineTo(0,-h*.12);g.lineTo(w*.3,h*.13);}g.closePath();g.fill();g.globalAlpha=1;
  if(r()>.45){const q=r()*.35+.2,s=r()>.5?1:-1;cut(g,[[s*w*.52,h*.52],[s*w*(.5-q),h*.52],[s*w*(.42-q*.4),h*(.5-q*.6)],[s*w*.52,h*(.4-q)]],CREAM,{seed:seed*3+i,amp:3,step:6,shadow:1,print:papel('revoco'),printScale:.4});}
  g.restore();
}
export function capas(g,x,y,w,h,seed){
  const r=seeded(seed*7+3),n=Math.max(2,Math.round(w/44));for(let k=0;k<2;k++)for(let i=0;i<n;i++){if(k&&r()>.6)continue;const a=w/n*(1+r()*.12),b=h*(k?.72+r()*.2:.95);const q=Math.floor(r()*10);(r()<.45?cartelReal:cartel)(g,x+i*w/n+(k?r()*10-5:-2),y+(h-b)*r(),a,b,Math.floor(r()*70)*10+q,seed+i+k*20);}
}
