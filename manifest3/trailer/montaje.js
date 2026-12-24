import {INK,CREAM,RED,GOLD,BLUE,cut,rect,torn,path,sans,seeded,textures,canvas} from '/src/paper.js';
import {PLANOS,FICHAS,CUENTAS,FRASES,LLAMADA,DURA} from '/trailer/guion.mjs';
import {TOMAS} from '/trailer/tomas.mjs';
const W=1920,H=1080,cv=document.querySelector('canvas'),c=cv.getContext('2d');
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sale=u=>1-Math.pow(1-lim(u),3),mez=(a,b,u)=>a+(b-a)*u;
const golpe=t=>Math.floor(t*10);
const cache=new Map();
async function trae(k){for(let i=0;;i++)try{return await createImageBitmap(await (await fetch(k)).blob());}catch(e){if(i>5)throw e;await new Promise(r=>setTimeout(r,120*(i+1)));}}
async function cuadro(id,seg){
  const n=Math.round(TOMAS[id].dur*60),i=lim(Math.floor(seg*60),0,n-1),k='/cuadros/'+id+'/'+String(i).padStart(4,'0')+'.jpg';
  if(!cache.has(k)){if(cache.size>60){const v=cache.keys().next().value;cache.get(v).close();cache.delete(v);}cache.set(k,await trae(k));}
  return cache.get(k);
}
const punto=canvas(8,8);{const g=punto.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,8,8);g.fillStyle='#6b6560';for(const [x,y] of [[2,2],[6,6]]){g.beginPath();g.arc(x,y,1.55,0,7);g.fill();}}
const vineta=canvas(W,H);{const g=vineta.getContext('2d'),q=g.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*1.08);q.addColorStop(0,'rgba(20,12,12,0)');q.addColorStop(1,'rgba(20,12,12,.62)');g.fillStyle=q;g.fillRect(0,0,W,H);}
function letras(t,x,y,z,colores,semilla,o={}){
  const r=seeded(semilla),l=[...t],p=z*(o.paso||.86),anchos=l.map(a=>a===' '?p*.5:a==='.'?p*.42:a==='I'||a==='!'?p*.72:a==='M'?p*1.14:p),total=anchos.reduce((a,b)=>a+b,0);let u=x-total*(o.centro??.5);
  l.forEach((a,i)=>{
    const w=anchos[i],col=colores[i%colores.length],giro=(r()-.5)*.15,alto=z*(1.04+r()*.2),baja=(r()-.5)*z*.12,ini=(o.entra??-9)+i*(o.cada??0),v=(o.t??99)-ini;
    if(a!==' '&&v>=0){const e=v<.05?1.5:v<.1?1.16:v<.15?.95:1;c.save();c.translate(u+w/2,y+baja);c.rotate(giro+(o.vibra?Math.sin(golpe(o.t)*2.1+i*3)*.02:0));c.scale(e,e);
      cut(c,rect(-w*.48,-alto/2,w*.96,alto,z*.03),col,{seed:semilla+i,shadow:z*.05,blur:z*.08,amp:z*.012,step:z*.09,text:col===CREAM?.16:.1,textScale:1.1});
      c.fillStyle=col===CREAM||col===GOLD?INK:CREAM;c.textAlign='center';c.textBaseline='middle';c.font=(i%3===1?'bold '+z*.86+'px Georgia, serif':'900 '+z*.8+'px "Arial Black", Arial, sans-serif');c.fillText(a,0,z*.04);c.restore();}
    u+=w;
  });
  return total;
}
function tira(t,x,y,z,o={}){
  c.save();c.font=o.fuente||sans(z);const m=c.measureText(t).width,w=m+z*.9,h=z*1.62,cx=o.izq?x+w/2:o.der?x-w/2:x;c.translate(cx,y);c.rotate(o.rot||0);const e=o.v<.05?1.35:o.v<.1?.94:1;c.scale(e,e);
  cut(c,rect(-w/2,-h/2,w,h,z*.06),o.color||CREAM,{seed:o.semilla||7,shadow:z*.09,blur:z*.14,amp:z*.03,step:z*.22,text:o.text??.13,textScale:1.2});
  c.fillStyle=o.tinta||INK;c.textAlign='center';c.textBaseline='middle';c.fillText(t,0,z*.05);c.restore();return w;
}
function ficha(q,v,t){
  if(v<.12)return;const e=v<.17?1.12:v<.22?.97:1,s=v>1.88?(v-1.88)*4200:0;c.save();c.translate(560-s,610);c.rotate(-.03);c.scale(e,e);
  cut(c,rect(-430,-250,860,500,6),CREAM,{seed:q.edad,shadow:12,blur:18,amp:3,step:20,text:.14,textScale:1.3});
  cut(c,rect(-430,-250,860,30,2),RED,{seed:q.edad+1,shadow:0,amp:2});
  c.fillStyle=INK;c.textAlign='left';c.textBaseline='alphabetic';let z=112;c.font='900 '+z+'px "Arial Black", Arial, sans-serif';const m=c.measureText(q.nombre).width;if(m>770){z*=770/m;c.font='900 '+z+'px "Arial Black", Arial, sans-serif';}c.fillText(q.nombre,-386,-96);
  c.font='italic 46px Georgia, serif';c.fillText(q.oficio+', '+q.edad+' años',-382,-32);
  if(v>.32){c.fillStyle=RED;c.font='italic bold 58px Georgia, serif';c.fillText(q.cuando,-382,72);}
  if(v>.55){c.fillStyle=INK;let y=112;c.font='900 '+y+'px "Arial Black", Arial, sans-serif';c.fillText(q.que.toUpperCase(),-386,188);}
  c.restore();
}
function rasga(v,tipo){
  if(v<-.21||v>=.25)return;const col=tipo==='rojo'?RED:tipo==='negro'?INK:CREAM,e=Math.floor((v+.21)/.46*11),r=seeded(e+5),p=e<5?[[mez(W+300,-420,(e+1)/5),-60],[W+400,-60],[W+400,H+60],[mez(W+300,-420,(e+1)/5)+220,H+60]]:[[-400,-60],[mez(W+300,-420,(e-4)/6),-60],[mez(W+300,-420,(e-4)/6)+220,H+60],[-400,H+60]];
  c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=40;path(c,torn(p,26,70,r));c.fillStyle=col;c.fill();c.shadowColor='transparent';c.clip();c.globalAlpha=.16;c.fillStyle=c.createPattern(textures().news,'repeat');c.fillRect(0,0,W,H);c.restore();
}
function pinta(im,z=1,cx=.5,cy=.5,dx=0,dy=0){const w=W/z,h=H/z,x=lim(cx*W-w/2,0,W-w),y=lim(cy*H-h/2,0,H-h);c.drawImage(im,x,y,w,h,dx,dy,W,H);}
function grano(t){const g=textures().grain,r=seeded(Math.floor(t*12)+3);c.save();c.globalAlpha=.55;const p=c.createPattern(g,'repeat');p.setTransform(new DOMMatrix([1,0,0,1,Math.floor(r()*256),Math.floor(r()*256)]));c.fillStyle=p;c.fillRect(0,0,W,H);c.restore();}
const lienzo=canvas(W,H),lapiz=lienzo.getContext('2d',{willReadFrequently:true});
function soloRojo(im,k){
  lapiz.drawImage(im,0,0,W,H);const d=lapiz.getImageData(0,0,W,H),p=d.data;
  for(let i=0;i<p.length;i+=4){
    const a=p[i],b=p[i+1],e=p[i+2],g=Math.min(255,Math.max(0,(a*.3+b*.59+e*.11-128)*1.32+140)),m=Math.max(b,e),rojo=lim((a-m*1.9)/38)*lim((a-105)/40)*lim((34-Math.abs(b-e))/14),u=Math.max(rojo,k);
    p[i]=g+(a*1.06-g)*u;p[i+1]=g*.985+(b-g*.985)*u;p[i+2]=g*.93+(e-g*.93)*u;
  }
  lapiz.putImageData(d,0,0);return lienzo;
}
const PLOMO=['#8b8e92','#7d8185','#989b9e','#747a80'];
function tipo(t,x,y,w,h,col,tinta,s){
  c.save();c.translate(x,y);c.rotate((seeded(s)()-.5)*.09);cut(c,rect(-w/2,-h/2,w,h,4),col,{seed:s,shadow:w*.07,blur:w*.1,amp:1.4,step:14,text:.08,textScale:.8});
  c.fillStyle=tinta;c.textAlign='center';c.textBaseline='middle';c.font='900 '+w*.66+'px Georgia, serif';c.fillText(t,0,h*.03);c.restore();
}
function caja(t,o,a){
  const v=t-a,z=mez(1.02,1.2,lim(v/3.4)),r=seeded(41),L='ANRSTILMOUCDPBGVFHJQZXYKNRSAOT',ya=t>=o.letra;
  c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-H/2);
  cut(c,rect(-200,-200,W+400,H+400,2),'#3b2a22',{seed:3,shadow:0,text:.1,textScale:1.4});
  for(let f=0;f<5;f++)for(let k=0;k<9;k++){
    const x=W/2+(k-4)*228,y=H/2+(f-2)*234,medio=f===2&&k===4;cut(c,rect(x-104,y-107,208,214,3),'#241a17',{seed:f*9+k+5,shadow:0,amp:2,text:.05});
    if(medio)continue;const n=1+Math.floor(r()*3);for(let q=0;q<n;q++)tipo(L[Math.floor(r()*L.length)],x+(r()-.5)*84,y+(r()-.5)*70,88,112,PLOMO[Math.floor(r()*4)],'#23201f',f*90+k*10+q+7);
  }
  const g=c.createRadialGradient(W/2,H/2,120,W/2,H/2,900);g.addColorStop(0,'rgba(13,9,8,0)');g.addColorStop(1,'rgba(13,9,8,.82)');c.fillStyle=g;c.fillRect(-200,-200,W+400,H+400);
  const u=t-o.letra,e=o.coge?1.35+Math.floor(sale(v/1.3)*8)/8*1.5:!ya?1+.05*lim(v/2.4):u<.05?1.9:u<.1?1.55:1.7+.06*u,sube=o.coge?Math.floor(sale(v/1.3)*8)*5:0;c.translate(W/2,H/2-sube);c.scale(e,e);tipo('E',0,0,150,190,ya?RED:'#a9acae',ya?CREAM:'#1d1a19',900);c.restore();
}
async function diario(t,a){
  const v=t-a;if(v<0)return;const p=Math.min(5,Math.floor(v*24)),im=await cuadro('portada',1),e=[.25,.5,.8,1.12,.97,1][p],g=[-2.2,-1.4,-.7,.1,-.09,-.05][p];
  c.save();c.fillStyle='rgba(20,12,12,.45)';c.fillRect(0,0,W,H);c.translate(W/2,H/2+90+v*-40);c.rotate(g);c.scale(e*(1.12+v*.05),e*(1.12+v*.05));c.shadowColor='rgba(0,0,0,.65)';c.shadowBlur=50;c.shadowOffsetY=20;c.drawImage(im,456,16,1010,914,-505,-520,1010,914);c.restore();
}
const TIRAS=[[94,1],[96,2],[97,3],[98,4],[99,5],[100,6],[101,8],[102,10]];
async function tiras(t){
  const n=TIRAS.filter(q=>q[0]<=t).at(-1)[1];
  if(n===1){pinta(await cuadro('filas',t-94),1.12,.5,.66);return;}
  const alto=H/n,z=(alto+34)/454;
  for(let i=0;i<n;i++){
const q=((t-94)*(1+.06*i)+i*1.37)%8.8,ims=[await cuadro('filas',q),await cuadro('filas1',q),await cuadro('filas2',q)],dir=i%2?-1:1,sh=alto+34,cy=.675*H;
    const r=seeded(i*17+n),y=i*alto-14,p=torn([[-40,y],[W+40,y],[W+40,y+sh],[-40,y+sh]],7,26,r);
    c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=18;c.shadowOffsetY=-3;path(c,p);c.fillStyle=CREAM;c.fill();c.shadowColor='transparent';path(c,torn([[-40,y+6],[W+40,y+6],[W+40,y+sh],[-40,y+sh]],6,26,seeded(i*17+n+1)));c.clip();
    c.filter=['brightness(1.12) saturate(1.35)','brightness(1.14) sepia(.25) saturate(1.5)','brightness(1.12) saturate(1.35)','brightness(1.12) hue-rotate(-12deg) saturate(1.4)'][i%4];
    const w=W*z,d=(((t-94)*90*dir*z+i*731*z)%(3*w)+3*w)%(3*w);
    for(let k=0;k*w-d<W;k++){const x=k*w-d;if(x+w<0)continue;c.drawImage(ims[k%3],0,cy-227,W,454,x,y,w+1,sh);}
    c.restore();
  }
}
async function fin(t){
  const v=t-104;c.fillStyle='#8f2b24';c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.13;const p=c.createPattern(textures().news,'repeat');p.setTransform(new DOMMatrix([2.2,0,0,2.2,0,0]));c.fillStyle=p;c.fillRect(0,0,W,H);c.restore();
  c.save();c.translate(W/2,430);for(let i=0;i<22;i++){c.rotate(Math.PI/11);c.beginPath();c.moveTo(0,0);c.lineTo(1500,-105);c.lineTo(1500,105);c.closePath();c.fillStyle='rgba(227,183,92,.13)';c.fill();}c.restore();
  const im=await cuadro('filas',v%8.8),r=seeded(77),q=torn([[-40,760],[W+40,745],[W+40,H+40],[-40,H+40]],9,30,r);
  c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=30;c.shadowOffsetY=-6;path(c,q);c.fillStyle=CREAM;c.fill();c.shadowColor='transparent';path(c,torn([[-40,774],[W+40,759],[W+40,H+40],[-40,H+40]],8,30,seeded(78)));c.clip();c.drawImage(im,240,545,1440,340,0,752,W,453*.75);c.restore();
  letras('MANIFIEST!',W/2,365,212,[CREAM,GOLD,CREAM,INK,CREAM,'#2d5b80',CREAM,GOLD,CREAM,INK],19,{t,vibra:1});
  if(v>1)tira('LA IMPRENTA NO SE CIERRA',W/2,602,52,{v:v-1,rot:-.012,semilla:31});
  if(t>LLAMADA[0])tira(LLAMADA[1],W/2,722,62,{v:t-LLAMADA[0],rot:.008,semilla:44,color:GOLD});
}
window.dibuja=async t=>{
  const i=PLANOS.findLastIndex(q=>q[0]<=t+1e-6),[t0,id,o]=PLANOS[i],v=t-t0,hasta=PLANOS[i+1]?.[0]??DURA,u=lim(v/(hasta-t0));
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.fillStyle=INK;c.fillRect(0,0,W,H);
  if(id==='fin')await fin(t);
  else if(id==='caja'){caja(t,o,t-v);c.drawImage(vineta,0,0);}
  else{
    const largo=TOMAS[id].dur,k=o.k??Math.min(1,(largo-(o.de||0))/(hasta-t0));
    c.save();
    if(o.tiembla){const r=seeded(Math.floor(t*24)+9);c.translate((r()-.5)*26*o.tiembla,(r()-.5)*20*o.tiembla);}
    const ritmo=t>=32&&t<56||t>=80&&t<94,emp=ritmo&&!o.zoom?1+.035*Math.exp(-v*7)+.008*Math.exp(-((t%1))*9):1,q=o.zoom,uu=q&&(u*u*(3-2*u));
    const tinte=o.color?lim((t-o.color[0])/(o.color[1]-o.color[0])):0,base=o.rojo?'none':o.negro?'grayscale(1) contrast(1.32) brightness(1.1)':o.oscuro?`contrast(1.16) saturate(${1-.22*o.oscuro}) brightness(${1-.17*o.oscuro})`:'contrast(1.09) saturate(1.17) brightness(1.03)';
    if(o.tiras)await tiras(t);
    else{let im=await cuadro(id,(o.de||0)+v*k);if(o.rojo&&tinte<1)im=soloRojo(im,Math.floor(tinte*6)/6);c.filter=o.rojo&&tinte>=1?'contrast(1.09) saturate(1.17) brightness(1.03)':base;pinta(im,(q?mez(q[0],q[1],uu):emp)*(o.tiembla?1.03:1),q?q[2]:.5,q?q[3]:.5);}
    c.restore();c.filter='none';
    if(o.negro&&tinte<1){c.save();c.globalCompositeOperation='multiply';c.globalAlpha=(o.rojo?.28:.5)*(1-tinte);c.fillStyle=c.createPattern(punto,'repeat');c.fillRect(0,0,W,H);c.globalAlpha=1;if(!o.rojo){c.fillStyle='#efe2c6';c.fillRect(0,0,W,H);}c.restore();}
    if((!q||id==='taller')&&!(o.tiras&&t>=96))c.drawImage(vineta,0,0);
    if(id==='editor'){c.fillStyle=INK;c.globalAlpha=.8;c.fillRect(W-330,14,316,36);c.globalAlpha=1;c.fillStyle=CREAM;c.font='20px Arial, sans-serif';c.textAlign='right';c.textBaseline='middle';c.fillText('Mapa © OpenStreetMap',W-30,33);}
    if(o.ficha!==undefined)ficha(FICHAS[o.ficha],v,t);
    if(o.verbo&&v>.1){const y=o.verbo.length>12?985:905;letras(o.verbo,o.lado?W-150:o.verbo.length>12?W/2:150,y,o.verbo.length>12?92:158,[CREAM,GOLD,CREAM,RED,CREAM,INK],o.verbo.length*7+3,{centro:o.lado?1:o.verbo.length>12?.5:0,t,entra:t0+.1,cada:.035,vibra:1});}
    if(o.precio&&t>=o.precio)letras('3.000.000 €',W/2,190,190,[RED,CREAM,GOLD],88,{t,entra:o.precio,cada:.05,vibra:1});
    if(o.diario)await diario(t,o.diario);
  }
  for(const [a,b,n] of CUENTAS)if(t>=a&&t<b){const g=n==='10'||n==='100',z=g?300:170;c.save();const w=letras(n,g?W/2:W-120,g?300:170,z,[RED,CREAM,GOLD],n.length*5+2,{t,entra:a,cada:.07,centro:g?.5:1,vibra:1});if(t-a>.35)tira('personas',g?W/2:W-120,g?510:300,g?46:32,{v:t-a-.35,der:!g,rot:-.02,semilla:n.length+9});c.restore();}
  if(t>=80.5&&t<88){const u=sale((t-80.5)/3.6),n=t>=84?10000:Math.round((100+9900*Math.pow(u,1.6))/7)*7,s=n>=10000?'10.000':n>=1000?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0'):String(n),ya=t>=84;letras(s,W/2,250,ya?262:190,[RED,CREAM,GOLD],ya?41:Math.floor(t*15),{t,entra:ya?84:-9,vibra:ya});if(ya&&t>84.4)tira('personas en la calle',W/2,445,50,{v:t-84.4,rot:-.012,semilla:22});}
  for(const [a,b,x] of FRASES)if(t>=a&&t<b)letras(x,W/2,x.length>13&&a<98?880:H/2,x.length>13?118:172,[CREAM,GOLD,CREAM,RED,CREAM,INK],x.length*3+a,{t,entra:a,cada:.03,vibra:1});
  if(o.rasga)rasga(v,o.rasga);{const g=PLANOS[i+1];if(g?.[2].rasga)rasga(t-g[0],g[2].rasga);}
  if(id!=='fin'||1)grano(t);
  const negro=Math.max(o.entra?1-v/o.entra:0,o.sale?1-(hasta-t)/o.sale:0,(t-111.5)/.6);if(negro>0){c.globalAlpha=lim(negro);c.fillStyle='#0d0a0a';c.fillRect(0,0,W,H);c.globalAlpha=1;}
  if(t>=80&&t<80.12||t>=32&&t<32.08){c.globalAlpha=.55;c.fillStyle=CREAM;c.fillRect(0,0,W,H);c.globalAlpha=1;}
  return id;
};
window.lista=1;
