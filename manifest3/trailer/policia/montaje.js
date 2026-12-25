import {INK,CREAM,RED,GOLD,BLUE,KRAFT,cut,rect,torn,path,sans,seeded,textures,canvas} from '/src/paper.js';
import {PLANOS,FICHAS,CUENTAS,CONTADOR,FRASES,TITULO,LEMA,MODO,LLAMADA,DURA} from '/trailer/policia/guion.mjs';
import {TOMAS} from '/trailer/policia/tomas.mjs';
const W=1920,H=1080,cv=document.querySelector('canvas'),c=cv.getContext('2d');
const NOCHE='#14233a',MARINO='#1e3a5a',CIELO='#7fa9c4',MARGEN=110,FIN='franja';
const cuenta=await (await fetch('/cuadros.json')).json();
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mez=(a,b,u)=>a+(b-a)*u;
const golpe=t=>Math.floor(t*10);
const cache=new Map();
async function trae(k){for(let i=0;;i++)try{const r=await fetch(k);if(!r.ok)throw Error('falta '+k);return await createImageBitmap(await r.blob());}catch(e){if(i>5)throw e;await new Promise(r=>setTimeout(r,120*(i+1)));}}
const cuantos=id=>Math.min(cuenta[id]||0,TOMAS[id]?Math.round(TOMAS[id].dur*60):Infinity);
async function cuadro(id,seg){
  const n=cuantos(id);if(!n)throw Error('no hay cuadros de '+id);
  const i=lim(Math.floor(seg*60+1e-6),0,n-1),k='/cuadros/'+id+'/'+String(i).padStart(4,'0')+'.jpg';
  if(!cache.has(k)){if(cache.size>60){const v=cache.keys().next().value;cache.get(v).close();cache.delete(v);}cache.set(k,await trae(k));}
  return cache.get(k);
}
const punto=canvas(8,8);{const g=punto.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,8,8);g.fillStyle='#5b6470';for(const [x,y] of [[2,2],[6,6]]){g.beginPath();g.arc(x,y,1.55,0,7);g.fill();}}
const vineta=canvas(W,H);{const g=vineta.getContext('2d'),q=g.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.08);q.addColorStop(0,'rgba(8,16,32,0)');q.addColorStop(1,'rgba(8,16,32,.68)');g.fillStyle=q;g.fillRect(0,0,W,H);}
const ancho=(a,p)=>a===' '?p*.62:a==='.'||a===','?p*.42:'IÍ!'.includes(a)?p*.72:a==='M'?p*1.14:p;
const mide=(t,z,paso=.86)=>[...t].reduce((s,a)=>s+ancho(a,z*paso),0);
const cabe=(t,z,max)=>Math.min(z,z*max/mide(t,z));
function letras(t,x,y,z,colores,semilla,o={}){
  const r=seeded(semilla),l=[...t],anchos=l.map(a=>ancho(a,z*.86)),total=anchos.reduce((a,b)=>a+b,0);let u=x-total*(o.centro??.5);
  l.forEach((a,i)=>{
    const w=anchos[i],col=colores[i%colores.length],giro=(r()-.5)*.13,alto=z*(1.06+r()*.18),baja=(r()-.5)*z*.1,v=(o.t??99)-(o.entra??-9)-i*(o.cada??0);
    if(a!==' '&&v>=0){const e=v<.05?1.5:v<.1?1.16:v<.15?.95:1;c.save();c.translate(u+w/2,y+baja);c.rotate(giro+(o.vibra?Math.sin(golpe(o.t)*2.1+i*3)*.018:0));c.scale(e,e);
      cut(c,rect(-w*.48,-alto/2,w*.96,alto,z*.03),col,{seed:semilla+i,shadow:z*.05,blur:z*.08,amp:z*.012,step:z*.09,text:col===CREAM?.16:.1,textScale:1.1});
      c.fillStyle=col===CREAM||col===GOLD||col===KRAFT?NOCHE:CREAM;c.textAlign='center';c.textBaseline='middle';const m='ÁÉÍÓÚ'.includes(a)?.86:1;c.font=(i%3===1&&!/\d/.test(a)?'bold '+z*.86*m+'px Georgia, serif':'900 '+z*.8*m+'px "Arial Black", Arial, sans-serif');const g=c.measureText(a).width,k=Math.min(1,w*.86/g);c.scale(k,1);c.fillText(a,0,z*(m<1?.09:.04));c.restore();}
    u+=w;
  });
  return total;
}
function tira(t,x,y,z,o={}){
  c.save();c.font=sans(z);const m=c.measureText(t).width,w=m+z*.9,h=z*1.62;c.translate(x,y);c.rotate(o.rot||0);const e=o.v<.05?1.35:o.v<.1?.94:1;c.scale(e,e);
  cut(c,rect(-w/2,-h/2,w,h,z*.06),o.color||CREAM,{seed:o.semilla||7,shadow:z*.09,blur:z*.14,amp:z*.03,step:z*.22,text:.13,textScale:1.2});
  c.fillStyle=o.tinta||NOCHE;c.textAlign='center';c.textBaseline='middle';c.fillText(t,0,z*.05);c.restore();
}
function parte(t,max){const l=[''];for(const p of t.split(' ')){const q=(l.at(-1)+' '+p).trim();if(c.measureText(q).width>max&&l.at(-1))l.push(p);else l[l.length-1]=q;}return l;}
function ficha(q,v,dura){
  if(v<.12)return;const e=v<.17?1.12:v<.22?.97:1,s=Math.max(0,v-(dura-.14))*7000;c.save();c.translate(545-s,650);c.rotate(-.025);c.scale(e,e);
  cut(c,rect(-460,-265,920,530,6),CREAM,{seed:q.edad,shadow:12,blur:20,amp:3,step:20,text:.12,textScale:1.3});
  cut(c,rect(-460,-265,920,84,3),MARINO,{seed:q.edad+1,shadow:0,amp:2.5,step:18,text:.12});
  cut(c,rect(-460,-183,920,11,1),GOLD,{seed:q.edad+2,shadow:0,amp:1.5});
  c.textAlign='left';c.textBaseline='middle';c.fillStyle=CREAM;c.font=sans(34);c.fillText('TARJETA DE SERVICIO',-420,-222);
  c.save();c.translate(-318,-22);c.rotate(-.02);
  cut(c,rect(-102,-122,204,244,3),CIELO,{seed:q.edad+3,shadow:4,blur:6,amp:1.6,text:.12,edge:CREAM,edgeW:9});
  c.beginPath();c.rect(-97,-117,194,234);c.clip();
  cut(c,[[-88,122],[-74,62],[-30,42],[30,42],[74,62],[88,122]],MARINO,{seed:q.edad+4,shadow:3,amp:1.5});
  cut(c,[[-34,-34],[34,-34],[32,24],[14,50],[-14,50],[-32,24]],KRAFT,{seed:q.edad+5,shadow:2,amp:1.2});
  cut(c,[[-46,-34],[-52,-62],[-24,-84],[30,-82],[52,-60],[44,-34]],MARINO,{seed:q.edad+6,shadow:2,amp:1.2});
  cut(c,rect(-48,-42,96,12,1),GOLD,{seed:q.edad+7,shadow:1,amp:1});c.restore();
  c.textBaseline='alphabetic';c.fillStyle=NOCHE;let z=92;const fu=n=>'900 '+n+'px "Arial Black", Arial, sans-serif';c.font=fu(z);const m=c.measureText(q.nombre).width;if(m>610){z*=610/m;c.font=fu(z);}c.fillText(q.nombre,-184,-50);
  c.fillStyle=BLUE;c.font='bold italic 56px Georgia, serif';c.fillText(q.edad+' años',-180,34);
  if(v>.35){c.fillStyle=NOCHE;c.font='bold 50px Georgia, serif';const l=parte(q.dato,c.measureText(q.dato).width>820?c.measureText(q.dato).width*.62:820);l.forEach((x,i)=>c.fillText(x,-420,(l.length>1?168:196)+i*60));}
  c.restore();
}
const COLOR={rojo:RED,negro:'#10151f',azul:MARINO,color:CREAM};
function rasga(v,tipo){
  if(v<-.21||v>=.25)return;const e=Math.floor((v+.21)/.46*11),r=seeded(e+5),hoja=d=>e<5?[[mez(W+300,-420,(e+1)/5)-d,-60],[W+400,-60],[W+400,H+60],[mez(W+300,-420,(e+1)/5)+220-d,H+60]]:[[-400,-60],[mez(W+300,-420,(e-4)/6)+d,-60],[mez(W+300,-420,(e-4)/6)+220+d,H+60],[-400,H+60]];
  c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=40;path(c,torn(hoja(26),20,60,seeded(e+90)));c.fillStyle=tipo==='color'?GOLD:CREAM;c.fill();
  c.shadowBlur=8;path(c,torn(hoja(0),26,70,r));c.fillStyle=COLOR[tipo];c.fill();c.shadowColor='transparent';c.clip();c.globalAlpha=.16;c.fillStyle=c.createPattern(textures().news,'repeat');c.fillRect(0,0,W,H);c.restore();
}
function pinta(im,z=1){const w=im.width/z,h=im.height/z;c.drawImage(im,(im.width-w)/2,(im.height-h)/2,w,h,0,0,W,H);}
function grano(t){const g=textures().grain,r=seeded(Math.floor(t*12)+3);c.save();c.globalAlpha=.55;const p=c.createPattern(g,'repeat');p.setTransform(new DOMMatrix([1,0,0,1,Math.floor(r()*256),Math.floor(r()*256)]));c.fillStyle=p;c.fillRect(0,0,W,H);c.restore();}
async function fin(t,t0){
  const v=t-t0;c.fillStyle=NOCHE;c.fillRect(0,0,W,H);
  c.save();c.translate(W/2,400);c.rotate(Math.floor(v*4)*.012);for(let i=0;i<11;i++){c.rotate(Math.PI*2/11);const r=seeded(i+200);path(c,torn([[0,0],[1500,-190],[1500,190]],5,46,r));c.fillStyle=i%2?MARINO:'#234a70';c.globalAlpha=.62;c.fill();}c.restore();
  c.save();c.globalAlpha=.2;const p=c.createPattern(textures().news,'repeat');p.setTransform(new DOMMatrix([2.2,0,0,2.2,0,0]));c.fillStyle=p;c.fillRect(0,0,W,H);c.restore();
  c.drawImage(vineta,0,0);
  const n=cuantos(FIN)/60,im=await cuadro(FIN,Math.min(1,n/(DURA-t0))*v),y=775,k=im.width/W,alto=H-y+20;
  c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=30;c.shadowOffsetY=-6;path(c,torn([[-40,y+6],[W+40,y-10],[W+40,H+40],[-40,H+40]],9,30,seeded(77)));c.fillStyle=GOLD;c.fill();c.shadowColor='transparent';path(c,torn([[-40,y+20],[W+40,y+4],[W+40,H+40],[-40,H+40]],8,30,seeded(78)));c.clip();
  c.filter='contrast(1.09) saturate(1.1)';{const u=lim(v/10.3),q=mez(.305,.19,u*u*(3-2*u));c.drawImage(im,0,H*q*k,W*k,alto*k,0,y-10,W,alto);};c.restore();
  letras(TITULO,W/2,245,cabe(TITULO,214,W-2*MARGEN),[CREAM,GOLD,CREAM,BLUE],19,{t,entra:t0+.1,cada:.035,vibra:1});
  if(v>=1)tira(LEMA,W/2,462,68,{v:v-1,rot:-.01,semilla:31,color:GOLD});
  if(v>=3.5)tira(MODO,W/2,578,40,{v:v-3.5,rot:.008,semilla:52,color:BLUE,tinta:CREAM});
  if(t>=LLAMADA[0])tira(LLAMADA[1],W/2,682,50,{v:t-LLAMADA[0],rot:-.004,semilla:44});
}
const tinta=new Map();
function plancha(t){
  if(tinta.has(t))return tinta.get(t);
  const h=canvas(1500,460),g=h.getContext('2d'),r=seeded(t.length*31+4);let z=230;const fu=()=>'900 '+z+'px "Arial Black", Arial, sans-serif';g.font=fu();z*=Math.min(1,1240/g.measureText(t).width);g.font=fu();
  const w=g.measureText(t).width+130,q=z*1.42;g.translate(750,230);g.fillStyle=g.strokeStyle='#d5301f';g.lineJoin='round';g.lineWidth=20;g.strokeRect(-w/2,-q/2,w,q);g.lineWidth=5;g.strokeRect(-w/2+22,-q/2+22,w-44,q-44);
  g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,z*.05);
  g.globalCompositeOperation='destination-out';for(let i=0;i<2600;i++){g.globalAlpha=.25+r()*.6;g.beginPath();g.arc((r()-.5)*1500,(r()-.5)*460,.6+Math.pow(r(),5)*7,0,7);g.fill();}
  g.globalAlpha=.3;g.fillStyle=g.createPattern(textures().news,'repeat');g.fillRect(-750,-230,1500,460);
  tinta.set(t,h);return h;
}
function sello(t,v){
  if(v<0)return;const n=Math.floor(v*24),e=[2.3,1.45,.93,1.03][n]??1;c.save();c.globalAlpha=[.45,.8][n]??.96;c.translate(W/2+([0,0,9,-6][n]??0),H*.5+([0,0,-8,5][n]??0));c.rotate(-.11);c.scale(e,e);c.shadowColor='rgba(6,10,20,.55)';c.shadowBlur=22;c.drawImage(plancha(t),-750,-230);c.restore();
}
function contador(t){
  const [a,b,de,hasta,nota]=CONTADOR;if(t<a||t>=FRASES[0][0])return;const ya=t>=b,u=1-Math.pow(1-lim((t-a)/(b-a)),3),n=ya?hasta:Math.round((de+(hasta-de)*Math.pow(u,1.6))/7)*7,s=String(n).replace(/\B(?=(\d{3})+$)/g,'.');
  letras(s,W/2,150,ya?200:mez(140,175,u),[CREAM,RED,CREAM,GOLD],ya?41:Math.floor(t*15),{t,entra:ya?b:-9,vibra:ya});if(ya)tira(nota.toUpperCase(),W/2,322,44,{v:t-b,rot:-.012,semilla:22});
}
window.dibuja=async t=>{
  const i=PLANOS.findLastIndex(q=>q[0]<=t+1e-6),[t0,id,o]=PLANOS[i],v=Math.max(0,t-t0),hasta=PLANOS[i+1]?.[0]??DURA;
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';c.fillStyle=INK;c.fillRect(0,0,W,H);
  if(id==='fin')await fin(t,t0);
  else{
    const im=await cuadro(id,v);
    c.save();
    if(o.tiembla){const r=seeded(Math.floor(t*24)+9);c.translate((r()-.5)*26*o.tiembla,(r()-.5)*20*o.tiembla);}
    c.filter=o.negro?'grayscale(1) contrast(1.32) brightness(1.1)':o.oscuro?`contrast(1.16) saturate(${1-.22*o.oscuro}) brightness(${1-.17*o.oscuro})`:'contrast(1.09) saturate(1.12) brightness(1.03)';
    pinta(im,(o.verbo?1+.035*Math.exp(-v*7):1)*(o.tiembla?1.03:1));c.restore();c.filter='none';
    if(o.negro){c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.5;c.fillStyle=c.createPattern(punto,'repeat');c.fillRect(0,0,W,H);c.globalAlpha=1;c.fillStyle='#bdd0e6';c.fillRect(0,0,W,H);c.restore();}
    if(o.oscuro){c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.45*o.oscuro;c.fillStyle='#8fa6cc';c.fillRect(0,0,W,H);c.restore();}
    c.drawImage(vineta,0,0);
    if(id==='quemar'){const r=seeded(Math.floor(t*12));c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=.14+.14*r();c.fillStyle='#ff7a2a';c.fillRect(0,0,W,H);c.restore();}
    if(o.sello)sello(o.sello,v-.4);
    if(o.ficha!==undefined)ficha(FICHAS[o.ficha],v,hasta-t0);
    if(o.verbo&&v>.1){const largo=o.verbo.length>11,z=cabe(o.verbo,largo?122:158,W-2*MARGEN),pel=o.verbo==='CARGA';letras(o.verbo,largo?W/2:MARGEN+20,largo?950:920,z,pel?[RED,CREAM]:[CREAM,GOLD,CREAM,BLUE],o.verbo.length*7+3,{centro:largo?.5:0,t,entra:t0+.1,cada:.03,vibra:1});}
  }
  CUENTAS.forEach(([a,b,n,x],j)=>{
    if(t<a||t>=b)return;const u=j/(CUENTAS.length-1),z=mez(150,350,u),y=60+z*.62;
    letras(n,W/2,y,z,u<1?[CREAM,GOLD]:[RED,CREAM,GOLD],n.length*5+j,{t,entra:a,cada:.06,vibra:1});
    if(t-a>.2)tira(x.toUpperCase(),W/2,y+z*.62+mez(38,52,u),mez(34,52,u),{v:t-a-.2,rot:-.015,semilla:j+9});
  });
  contador(t);
  for(const [a,b,x] of FRASES)if(t>=a&&t<b)letras(x,W/2,122,cabe(x,140,W-2*MARGEN),[CREAM,GOLD,CREAM,BLUE],x.length*3+Math.floor(a),{t,entra:a,cada:.03,vibra:1});
  if(o.rasga)rasga(v,o.rasga);{const g=PLANOS[i+1];if(g?.[2].rasga)rasga(t-g[0],g[2].rasga);}
  grano(t);
  const negro=Math.max(o.entra?1-v/o.entra:0,(t-(DURA-.75))/.65);if(negro>0){c.globalAlpha=lim(negro);c.fillStyle='#070b12';c.fillRect(0,0,W,H);c.globalAlpha=1;}
  if(o.verbo==='CARGA'&&v<.08||t>=CONTADOR[1]&&t<CONTADOR[1]+.08||id==='fin'&&v<.1){c.globalAlpha=.55;c.fillStyle=CREAM;c.fillRect(0,0,W,H);c.globalAlpha=1;}
  return id;
};
window.lista=1;
