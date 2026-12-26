import {seeded,textures,torn,path,cut,shade,CREAM,INK,GOLD} from './paper.js';
const ROJO='#a3201f',AZUL='#17305f',LUZ='#e9b84f';
const casas=(g,r,x0,x1,suelo,alto,color,{luces=0,limpio=false}={})=>{
  for(let x=x0-20;x<x1;){
    const w=54+r()*70,h=alto*(.55+r()*.45),y=suelo-h,pico=!limpio&&r()<.35;
    const forma=pico?[[x,y],[x+w/2,y-w*.3],[x+w,y],[x+w,suelo+30],[x,suelo+30]]:[[x,y],[x+w,y],[x+w,suelo+30],[x,suelo+30]];
    cut(g,forma,shade(color,(r()-.5)*.16),{amp:limpio?.4:1.6,step:14,text:.07,shadow:3,blur:6,seed:x|0});
    if(r()<.5){g.fillStyle=shade(color,-.2);g.fillRect(x+w*.2,y-13,10,15);}
    for(let v=y+16;v<suelo-18;v+=27)for(let u=x+10;u<x+w-16;u+=19){g.fillStyle=r()<luces?LUZ:shade(color,-.28);g.globalAlpha=.9;g.fillRect(u,v,9,13);}
    g.globalAlpha=1;x+=w-3;
  }
};
const rayos=(g,x,y,R,color)=>{g.fillStyle=color;for(let i=0;i<18;i++){const a=i*Math.PI/9,b=a+Math.PI/18;path(g,[[x,y],[x+Math.cos(a)*R,y+Math.sin(a)*R],[x+Math.cos(b)*R,y+Math.sin(b)*R]]);g.fill();}};
const cabeza=(x,y,q,n=9)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return [x+Math.cos(a)*q,y+Math.sin(a)*q*1.16];});
const TELAS=['#6f2a2b','#833a2c','#5b2433','#3f2530','#94502e','#2f4a4c'],PELOS=['#2a1a1c','#4a2620','#1f1619','#7b4a2a'],PIELES=['#e0a07a','#c47e58','#8f5638','#edb994'];
function persona(g,r,x,y,k,atras){
  const de=l=>l[Math.floor(r()*l.length)],tela=shade(de(TELAS),atras?-.35:0),piel=shade(de(PIELES),atras?-.35:0),o={amp:.8*k,step:9*k,shadow:3,blur:5,edge:atras?0:'#efe2bd',edgeW:1.6,seed:(x*7)|0};
  const gesto=r();
  if(gesto<.34){
    const u=x+(r()-.5)*18*k,h=(26+r()*20)*k,w=(54+r()*22)*k,color=de([CREAM,GOLD,CREAM,ROJO]);
    g.strokeStyle='#3b2420';g.lineWidth=4*k;g.beginPath();g.moveTo(u+4*k,y+20*k);g.lineTo(u,y-h);g.stroke();
    cut(g,[[u-w/2,y-h-30*k],[u+w/2,y-h-33*k],[u+w/2+2,y-h+8*k],[u-w/2+3,y-h+10*k]],color,{amp:1.4,step:10,text:.16,shadow:3,seed:(x*3)|0});
    g.fillStyle=color===ROJO?CREAM:INK;g.globalAlpha=.8;g.fillRect(u-w*.32,y-h-20*k,w*.62,5*k);g.fillRect(u-w*.32,y-h-9*k,w*.42,5*k);g.globalAlpha=1;
  }else if(gesto<.62){
    const m=r()<.5?-1:1,u=x+m*24*k;cut(g,[[u-7*k,y+34*k],[u-6*k+m*5*k,y-34*k],[u+7*k+m*5*k,y-34*k],[u+8*k,y+34*k]],tela,o);cut(g,cabeza(u+m*6*k,y-40*k,9*k,7),piel,o);
  }
  cut(g,[[x-29*k,y+110*k],[x-26*k,y+26*k],[x-10*k,y+15*k],[x+10*k,y+15*k],[x+26*k,y+26*k],[x+29*k,y+110*k]],tela,{...o,text:.08});
  cut(g,[[x-7*k,y+8*k],[x+7*k,y+8*k],[x+9*k,y+22*k],[x-9*k,y+22*k]],piel,{...o,edge:0});
  const pelo=shade(de(PELOS),atras?-.25:0),toca=r();
  if(toca<.25)cut(g,[[x-19*k,y+30*k],[x-19*k,y-4*k],[x-10*k,y-19*k],[x+10*k,y-19*k],[x+19*k,y-4*k],[x+18*k,y+30*k]],pelo,o);
  else if(toca<.4){cut(g,cabeza(x+4*k,y-20*k,8*k,7),pelo,o);cut(g,cabeza(x,y,16*k),pelo,o);}
  else cut(g,cabeza(x,y,16*k),pelo,o);
  if(toca>.8)cut(g,[[x-18*k,y+1*k],[x-15*k,y-15*k],[x,y-22*k],[x+16*k,y-15*k],[x+18*k,y+2*k]],shade(toca>.9?ROJO:'#c08f2c',atras?-.3:0),o);
  else if(toca>.62)cut(g,[[x-19*k,y+13*k],[x+19*k,y+12*k],[x+22*k,y+27*k],[x-22*k,y+28*k]],shade(toca>.7?'#c08f2c':'#7d3b5c',atras?-.3:0),o);
}
function agente(g,x,y,k,atras){
  const c=atras?'#13234a':'#22396f',o={clean:true,shadow:3,blur:5,edge:atras?0:'#dfe3ea',edgeW:1.6,seed:x|0};
  cut(g,[[x-32*k,y+110*k],[x-32*k,y+28*k],[x-12*k,y+15*k],[x+12*k,y+15*k],[x+32*k,y+28*k],[x+32*k,y+110*k]],c,{...o,text:.08});
  cut(g,[[x-10*k,y+6*k],[x+10*k,y+6*k],[x+11*k,y+20*k],[x-11*k,y+20*k]],shade(c,-.45),{...o,edge:0,shadow:0});
  cut(g,[[x-20*k,y+9*k],[x-20*k,y-8*k],[x-10*k,y-21*k],[x+10*k,y-21*k],[x+20*k,y-8*k],[x+20*k,y+9*k],[x+14*k,y+15*k],[x-14*k,y+15*k]],shade(c,-.12),o);
  g.fillStyle=atras?'#3b5688':'#c9d6e6';g.fillRect(x-20*k,y-2*k,40*k,4*k);g.fillRect(x-22*k,y+46*k,44*k,7*k);
}
function mani(g,W,H,{suelo,techo,x0,x1}){
  const r=seeded(11),sx=(x0+x1)/2,sy=techo+Math.min(180,(suelo-techo)*.42);
  g.fillStyle='#8c1b1b';g.fillRect(0,0,W,H);rayos(g,sx,sy,Math.hypot(W,H),'#a52422');
  cut(g,cabeza(sx,sy,Math.min(190,(x1-x0)*.3),26),LUZ,{amp:2,step:12,text:.1,shadow:4,blur:8,seed:3});
  casas(g,r,x0,x1,suelo,suelo-techo,'#7a2430',{luces:.16});casas(g,r,x0,x1,suelo,(suelo-techo)*.62,'#54202c',{luces:.3});
}
function policia(g,W,H,{suelo,techo,x0,x1}){
  const r=seeded(23),alto=suelo-techo;
  g.fillStyle='#13264d';g.fillRect(0,0,W,H);
  g.fillStyle='#c9d6ea1f';for(const [u,a,b] of [[.24,-.34,-.16],[.72,.1,.3]]){const x=x0+(x1-x0)*u;path(g,[[x,suelo],[x+a*alto*2,techo-alto],[x+b*alto*2,techo-alto]]);g.fill();}
  casas(g,r,x0,x1,suelo,alto,'#1d3768',{luces:.12,limpio:true});casas(g,r,x0,x1,suelo,alto*.62,'#142850',{luces:.2,limpio:true});
}
function lluvia(g,W,H,x0,y0){
  const r=seeded(5);g.strokeStyle='#dfe8f4';g.lineWidth=2;g.globalAlpha=.42;g.beginPath();
  for(let i=0,n=(W-x0)*(H-y0)/5200;i<n;i++){const x=x0+r()*(W-x0),y=y0+r()*(H-y0),l=13+r()*17;g.moveTo(x,y);g.lineTo(x-l*.32,y+l);}
  g.stroke();g.globalAlpha=1;
}
function pintar(c,W,H,a,b){
  const K=Math.min(2,devicePixelRatio||1);c.width=W*K;c.height=H*K;const g=c.getContext('2d');g.scale(K,K);
  const pila=b.top>a.bottom-4,k=Math.max(.72,Math.min(1.25,Math.min(W/1150,H/700)*(pila?1.6:1))),r=seeded(31),fila=(n,y,x0,x1,q,quien)=>{for(let x=x0+((n%2)*.5+.2)*q;x<x1+q*.4;x+=q)quien(x,y);};
  const m=pila?(a.bottom+b.top)/2:(a.right+b.left)/2,pie=Math.min(H-34*k,Math.max(b.bottom+52*k,H-96*k)),cerca=pie+30*k;
  const corte=pila?[[-60,m+9],[W+60,m-9],[W+60,H+60],[-60,H+60]]:[[m+W*.035,-60],[W+60,-60],[W+60,H+60],[m-W*.035,H+60]];
  mani(g,W,H,pila?{suelo:m,techo:Math.max(24,a.top-170),x0:0,x1:W}:{suelo:H,techo:Math.max(10,a.top-70),x0:0,x1:m+40});
  if(!pila){fila(0,pie-14*k,0,m+40,50*k,(x,y)=>persona(g,r,x,y+(r()-.5)*16*k,k*.84,true));fila(1,cerca,0,m+40,62*k,(x,y)=>persona(g,r,x+(r()-.5)*12,y+(r()-.5)*18*k,k,false));}
  const filo=torn(corte,7,16,seeded(77)),dentro=filo.map(([x,y])=>pila?[x,y+9]:[x+10,y]);
  cut(g,filo,CREAM,{amp:1.6,step:6,shadow:5,blur:14,text:.12});
  g.save();path(g,torn(dentro,1.8,7,seeded(78)));g.clip();
  policia(g,W,H,pila?{suelo:H,techo:Math.min(H-120,b.bottom-10),x0:0,x1:W}:{suelo:H,techo:Math.max(10,b.top-70),x0:m-40,x1:W});
  if(!pila)fila(0,pie-18*k,m-40,W,50*k,(x,y)=>agente(g,x,y,k*.84,true));
  fila(1,cerca,pila?0:m-40,W,66*k,(x,y)=>agente(g,x,y,k,false));
  lluvia(g,W,H,pila?0:m-60,pila?m:0);g.restore();
  g.globalAlpha=.6;g.fillStyle=g.createPattern(textures().grain,'repeat');g.fillRect(0,0,W,H);g.globalAlpha=1;
}
const M=12;
function papel(c,forma,color){
  const e=c.parentElement,w=e.offsetWidth,h=e.offsetHeight,K=Math.min(2,devicePixelRatio||1);c.width=(w+2*M)*K;c.height=(h+2*M)*K;c.style.width=w+2*M+'px';c.style.height=h+2*M+'px';
  const g=c.getContext('2d');g.scale(K,K);g.translate(M,M);
  cut(g,torn(forma(w,h),3,13,seeded(17)),shade(color,.35),{amp:1.2,step:4,shadow:4,blur:7});
  g.save();g.translate(w/2,h/2);g.scale((w-7)/w,(h-7)/h);g.translate(-w/2,-h/2);cut(g,torn(forma(w,h),1.6,9,seeded(18)),color,{amp:.8,step:4,shadow:0,text:.09});g.restore();return {g,w,h};
}
function titular(c){
  const {g,w,h}=papel(c,(w,h)=>[[0,3],[w*.5,0],[w,4],[w-3,h-2],[w*.45,h],[3,h-4]],CREAM),f=parseFloat(getComputedStyle(c.parentElement).fontSize),q=Math.max(3,f*.11),y=f*.19;
  for(const [v,s] of [[y,1],[h-y-q,2]]){cut(g,[[w*.045,v],[w*.5,v],[w*.5,v+q],[w*.045,v+q]],ROJO,{amp:.7,step:9,shadow:0,seed:s});cut(g,[[w*.5,v],[w*.955,v],[w*.955,v+q],[w*.5,v+q]],AZUL,{clean:true,shadow:0});}
}
function flecha(c){
  const {g,w,h}=papel(c,(w,h)=>[[0,h*.5],[h*.56,0],[h*.56,h*.13],[w,h*.11],[w-7,h*.5],[w-1,h*.9],[h*.56,h*.87],[h*.56,h]],GOLD),q=3;
  g.fillStyle=INK;g.fillRect(h*.68,h*.22,w-h*.68-15,q);g.fillRect(h*.68,h*.78-q,w-h*.68-15,q);
}
export function vestirBandos(raiz){
  const fondo=raiz.querySelector('.bn-fondo'),[a,b]=raiz.querySelectorAll('.bando');let antes='';
  const todo=()=>{
    if(!fondo.isConnected)return;const W=innerWidth,H=innerHeight,p=a.getBoundingClientRect(),q=b.getBoundingClientRect(),t=[W,H,p.top,p.bottom,q.top,q.bottom,p.right].map(Math.round).join();if(t===antes)return;antes=t;
    pintar(fondo,W,H,p,q);titular(raiz.querySelector('h2 canvas'));flecha(raiz.querySelector('.bn-volver canvas'));
  };
  todo();document.fonts?.load('20px Rotulo').then(()=>{antes='';todo();}).catch(()=>{});
  new ResizeObserver(todo).observe(fondo);
}
