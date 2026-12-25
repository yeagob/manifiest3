import {INK,CREAM,RED,GOLD,sans,shade,mix} from './paper.js';
import {print} from './vestuario.js';
import {papel} from './papeles.js';
import {tr} from './idioma.js';
const VIDRIO='#a9c3c6',VIDRIO2='#c7d6cf',AZUL='#2b557a',MARINO='#1b2f42',CLARO='#e8e4d4',GRIS='#54585a',LUZ='#4f9fc4';
const cartel=(g,R,t,x,y,s,c)=>{g.fillStyle=c;g.font=sans(s*R,'900');g.textAlign='center';g.textBaseline='middle';g.fillText(t,x*R,y*R);};
export const rotulo=(g,R,a,t,x,y,s,c)=>{g.save();if(a.espejo){g.translate(x*2*R,0);g.scale(-1,1);}cartel(g,R,t,x,y,s,c);g.restore();};
const disco=(x,y,r,n=14)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*Math.PI*2)*r,y+Math.sin(i/n*Math.PI*2)*r]);
export const impreso=(n,s=.6,k=.5)=>R=>({print:print(n),printScale:s*R/170,printA:k});
export const papelde=(n,s=.5,k=.6)=>R=>({print:papel(n),printScale:s*R/170,printA:k});
const CARAS_RUEDA=10;
export const rueda=(x,s,semi,r)=>({perfil:Array.from({length:CARAS_RUEDA},(_,i)=>{const a=-i/CARAS_RUEDA*Math.PI*2+Math.PI/CARAS_RUEDA;return [x+Math.cos(a)*r,r+Math.sin(a)*r];}),ancho:.12,centro:s*(semi+.02),lado:'rueda',caras:Array(CARAS_RUEDA).fill('goma'),caja:[x-r,x+r,s>0?semi:-semi-.2,s>0?semi+.2:-semi,0,r*2]});
export const ruedas=(xs,semi,r)=>xs.flatMap(x=>[1,-1].map(s=>rueda(x,s,semi,r)));
export const caja=(x0,x1,h0,h1,ancho,mas={})=>({perfil:[[x0,h0],[x0,h1],[x1,h1],[x1,h0]],ancho,...mas});
const comunes={
  rueda(g,R,put,{h}){const c=h/2;put(g,[[-3,-3],[3,-3],[3,3],[-3,3]],INK,{shadow:0,text:.1});put(g,disco(0,-c,c*.6),'#8f8f86');put(g,disco(0,-c,c*.24),INK,{shadow:0});for(let i=0;i<5;i++)put(g,disco(Math.cos(i*1.257)*c*.42,-c+Math.sin(i*1.257)*c*.42,c*.07,6),INK,{shadow:0});},
  goma(g,R,put,{w,h,caja}){put(g,caja(-w,-h*2,w*2,h*3),'#352c2d',{shadow:0});put(g,caja(-w,-h*.6,w*2,h*.12),'#5a4c46',{shadow:0});}
};
const luna=(g,R,put,p,c=VIDRIO2)=>{put(g,p,INK,{shadow:0});const x=p.reduce((n,q)=>n+q[0],0)/p.length,y=p.reduce((n,q)=>n+q[1],0)/p.length;put(g,p.map(([a,b])=>[x+(a-x)*.93,y+(b-y)*.88]),c,{dots:.3,shadow:0});};
const lunaEntera=(m,c)=>(g,R,put,{w,h})=>luna(g,R,put,[[-w/2+m,-h+m],[w/2-m,-h+m],[w/2-m*.6,-m*.5],[-w/2+m*.6,-m*.5]],c);
const faros=(c,y=.55)=>(g,R,put,{w,h,caja})=>{for(const s of [-1,1])put(g,caja(s*(w/2-.24)-.15,-h*y-.1,.3,.2),c);put(g,caja(-.28,-h*.32,.56,.13),CREAM,{text:.3,textScale:.3});};
const parrilla=(luces,y=.62)=>(g,R,put,a)=>{put(g,a.caja(-a.w*.24,-a.h*.82,a.w*.48,a.h*.34),INK);for(let i=0;i<4;i++)put(g,a.caja(-a.w*.21,-a.h*(.78-i*.08),a.w*.42,.022),'#9a968a',{shadow:0});faros(luces,y)(g,R,put,a);};
const COLORES=['#c99b4e','#a8452f','#6f8f8a','#d9ceb0','#5d6f8c','#7d8b4d'];
const coche=(color,mas={})=>{
  const oscuro=shade(color,-.22);return {color,res:112,papel:papelde('kraft',.6,.7),...mas,
    partes:[
      {perfil:[[-2.02,.3],[-2.05,.82],[-1.3,.97],[.95,.97],[1.98,.8],[2.05,.3]],ancho:[1.56,1.5],lado:'lado',caras:['cola','maletero','liso','capo','frente'],caja:[-2.05,2.05,-.78,.78,.3,.95]},
      {perfil:[[-1.38,.94],[-.92,1.46],[.42,1.48],[1.04,.94]],ancho:[1.46,1.18],lado:'lado',caras:['trasera','techo','luna']},...(mas.partes||[]),...ruedas([-1.25,1.25],.76,.36)],
    arte:{...comunes,
      lado(g,R,put,a){
        const o={shadow:1.4};luna(g,R,put,[[-1.17,-.99],[-.84,-1.37],[-.24,-1.38],[-.24,-.99]],VIDRIO);luna(g,R,put,[[-.13,-.99],[-.13,-1.38],[.36,-1.38],[.83,-.99]]);
        put(g,a.caja(-2.2,-.42,4.4,.14),oscuro,{shadow:0});g.strokeStyle='rgba(37,32,31,.55)';g.lineWidth=.02*R;for(const l of [[[-1.02,-.94],[-.98,-.44],[-.2,-.44],[-.18,-.94]],[[-.18,-.94],[-.2,-.44],[.82,-.44],[.9,-.94]]]){g.beginPath();l.forEach(([x,y],i)=>i?g.lineTo(x*R,y*R):g.moveTo(x*R,y*R));g.stroke();}
        for(const x of [-.42,.58])put(g,a.caja(x,-.82,.17,.05),INK,{shadow:0});put(g,a.caja(1.84,-.78,.24,.15),GOLD,o);put(g,a.caja(-2.08,-.8,.17,.16),RED,o);mas.lado?.(g,R,put,a);
        for(const x of [-1.25,1.25])put(g,disco(x,-.36,.44).map(([q,y])=>[q,Math.min(-.28,y)]),'#2b2425',{shadow:0});
      },
      frente:parrilla(GOLD),cola(g,R,put,a){faros(RED,.72)(g,R,put,a);put(g,a.caja(-a.w,-.12,a.w*2,.2),oscuro,{shadow:0});},capo(g,R,put,{w,h}){g.strokeStyle='rgba(37,32,31,.35)';g.lineWidth=.02*R;for(const s of [-1,1]){g.beginPath();g.moveTo(-w/2*R,(-h/2+s*h*.36)*R);g.lineTo(w/2*R,(-h/2+s*h*.28)*R);g.stroke();}},
      luna:lunaEntera(.07),trasera:lunaEntera(.09,VIDRIO),...mas.arte}
  };
};
const barraLuz=(x,h,ancho,largo=.26)=>({...caja(x-largo/2,x+largo/2,h,h+.17,ancho,{lado:'faro',caras:['faro','faro','faro'],luz:true}),caja:[x-largo/2,x+largo/2,-ancho/2,ancho/2,h+.02,h+.17]});
const faro=(g,R,put,{w,h,caja})=>{put(g,caja(-w,-h*2,w*2,h*3),LUZ,{shadow:0,dots:.25});if(w>.6)put(g,caja(-.09,-h*2,.18,h*3),CREAM,{shadow:0});};
const reja=(g,R,put,x,y,w,h)=>{luna(g,R,put,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],VIDRIO);g.strokeStyle='#1d3d5b';g.lineWidth=.022*R;for(let k=1;k<6;k++){g.beginPath();g.moveTo((x+k*w/6)*R,y*R);g.lineTo((x+k*w/6)*R,(y+h)*R);g.stroke();}};
const todo=c=>(g,R,put)=>put(g,[[-4,-4],[4,-4],[4,4],[-4,4]],c,{shadow:0,text:.1});
const arcos=(g,R,put,xs,r,c)=>{for(const x of xs)put(g,disco(x,-r,r+.09).map(([q,y])=>[q,Math.min(-.3,y)]),c,{shadow:0});};
const barrotes=(g,R,put,x,y,w,h,n,c='#2d3338',l='#b9c0c0')=>{put(g,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c,{shadow:0});g.strokeStyle=l;g.lineWidth=.026*R;for(let k=1;k<n;k++){g.beginPath();g.moveTo((x+k*w/n)*R,y*R);g.lineTo((x+k*w/n)*R,(y+h)*R);g.stroke();}};
const techado=(x0,x1,h,alto,ancho,mas)=>({...caja(x0,x1,h-.02,h+alto,ancho,mas),caja:[x0,x1,-ancho/2,ancho/2,h,h+alto]});
const furgoneta=({x0,x1,xm,xf,alto,cabina,cinta,ancho=1.86,eje,r,cristal=VIDRIO2,partes=[],arte={},cab,...mas})=>({res:112,...mas,
  partes:[caja(x0,x1,.42,alto,ancho,{lado:'lado',caras:['puertas','techo','testero']}),
    {perfil:[[x1,.42],[x1,cabina],[x1+(xm-x1)*.55,cabina+.02],[xm,cinta],[xm,.42]],ancho:[ancho-.08,ancho-.2],lado:'lado',caras:['liso','sobre','luna']},
    {perfil:[[xm,.42],[xm,cinta],[xf-.03,cinta-.14],[xf,.42]],ancho:[ancho-.1,ancho-.16],lado:'lado',caras:['liso','sobre','frente']},...partes,...ruedas(eje,ancho/2-.02,r)],
  arte:{...comunes,faro,testero:todo(mas.color),sobre:todo(cab),
    lado(g,R,put,a){put(g,a.caja(x1,-3,3,4),cab,{shadow:0,text:.1});const m=x1+(xm-x1)*.55;luna(g,R,put,[[x1+.12,-cabina+.14],[m-.06,-cabina+.13],[xm-.18,-cinta-.02],[x1+.12,-cinta-.02]],cristal);g.strokeStyle='rgba(37,32,31,.5)';g.lineWidth=.02*R;g.strokeRect((x1+.07)*R,-(cinta+.02)*R,(xm-x1-.14)*R,(cinta-.6)*R);put(g,a.caja(x1+.16,-cinta+.14,.18,.05),INK,{shadow:0});arte.franja?.(g,R,put,a);put(g,a.caja(xf-.22,-cinta+.22,.24,.2),GOLD);arte.cajon(g,R,put,a);arcos(g,R,put,eje,r,'#2b2425');},
    frente(g,R,put,a){todo(cab)(g,R,put);parrilla(GOLD,.6)(g,R,put,a);},luna:lunaEntera(.1,cristal),techo:todo(mas.color),...arte}});
const plancha='#54616b',NOCHE='#1f3a56',HUESO='#dfe3cf';
export const MAQUETAS={
  coche:i=>coche(COLORES[i%COLORES.length]),
  patrulla:()=>coche(CLARO,{luces:[[-.25,.36,1.58],[-.25,-.36,1.58]],papel:impreso('expediente',.6,.5),partes:[barraLuz(-.25,1.47,1.0)],
    lado(g,R,put,a){put(g,a.caja(-2.2,-.86,4.4,.34),AZUL,{shadow:1});rotulo(g,R,a,tr('POLICÍA'),-.1,-.68,.27,'#dfe3cf');},
    arte:{faro,capo(g,R,put,{w,h,caja}){put(g,caja(-w/2,-h*.62,w,h*.24),AZUL,{shadow:0});},techo(g,R,put,{h}){cartel(g,R,'07',.36,-h/2,.5,AZUL);},maletero(g,R,put,{w,h,caja}){put(g,caja(-w/2,-h*.62,w,h*.24),AZUL,{shadow:0});}}}),
  furgon:()=>({color:AZUL,luces:[[.75,.5,2.42],[.75,-.5,2.42]],res:112,papel:impreso('expediente',.7,.4),
    partes:[{perfil:[[-2.45,.34],[-2.45,2.28],[1.42,2.32],[2.02,1.3],[2.02,.34]],ancho:[1.84,1.72],lado:'lado',caras:['cola','techo','luna']},
      {perfil:[[2.02,.34],[2.02,1.3],[2.5,1.12],[2.54,.34]],ancho:[1.8,1.74],lado:'lado',caras:['liso','liso','frente']},barraLuz(.75,2.3,1.35,.3),...ruedas([-1.55,1.6],.9,.42)],
    arte:{...comunes,faro,
      lado(g,R,put,a){
        put(g,a.caja(-2.6,-1.16,5.3,.3),'#dfe3cf',{shadow:1});put(g,a.caja(-2.6,-.56,5.3,.3),MARINO,{shadow:0});luna(g,R,put,[[.98,-2.1],[1.36,-2.12],[1.86,-1.34],[.98,-1.34]]);
        for(let i=0;i<3;i++)reja(g,R,put,-2.24+i*1.02,-2.1,.84,.62);rotulo(g,R,a,tr('POLICÍA'),-.75,-1.31,.27,'#dfe3cf');rotulo(g,R,a,tr('UNIDAD 07')+' · '+tr('EXP. 1962'),-.75,-1.005,.15,'#1d3d5b');
        g.strokeStyle='#1d3d5b';g.lineWidth=.022*R;g.strokeRect(.9*R,-2.18*R,1.08*R,1.62*R);put(g,a.caja(1.04,-.98,.18,.05),INK,{shadow:0});put(g,a.caja(2.36,-1.0,.22,.2),GOLD);
        for(const x of [-1.55,1.6])put(g,disco(x,-.42,.52).map(([q,y])=>[q,Math.min(-.3,y)]),'#14202c',{shadow:0});
      },
      cola(g,R,put,a){g.strokeStyle='#1d3d5b';g.lineWidth=.03*R;g.beginPath();g.moveTo(0,0);g.lineTo(0,-a.h*R);g.stroke();for(const x of [-.72,.08])reja(g,R,put,x,-1.74,.64,.56);put(g,a.caja(-1,-.82,2,.24),'#dfe3cf',{shadow:1});cartel(g,R,tr('POLICÍA'),0,-.7,.2,AZUL);for(const s of [-1,1])put(g,a.caja(s*.8-.09,-.5,.18,.3),RED);},
      frente:parrilla(GOLD,.6),luna:lunaEntera(.1),techo(g,R,put,{h}){cartel(g,R,'07',-.6,-h/2,1,'#dfe3cf');}}}),
  antidisturbios:()=>({color:NOCHE,luces:[[1.15,.5,3],[1.15,-.5,3],[-2.7,0,3]],res:112,papel:impreso('expediente',.7,.35),
    partes:[{perfil:[[-2.85,.4],[-2.85,2.82],[1.6,2.86],[2.3,1.7],[2.3,.4]],ancho:[1.96,1.84],lado:'lado',caras:['cola','techo','luna']},
      {perfil:[[2.3,.4],[2.3,1.7],[2.78,1.5],[2.82,.4]],ancho:[1.92,1.84],lado:'lado',caras:['liso','liso','frente']},
      caja(2.82,3,.3,1.4,1.7,{lado:'plancha',caras:['plancha','plancha','empuje']}),techado(-2.5,.6,2.86,.12,1.4,{lado:'plancha',caras:['plancha','baca','plancha']}),
      barraLuz(1.15,2.86,1.5,.3),barraLuz(-2.7,2.86,.9,.22),...ruedas([-1.75,1.7],.95,.5)],
    arte:{...comunes,faro,plancha:todo(plancha),
      lado(g,R,put,a){
        put(g,a.caja(-3,-1.36,6,.32),HUESO,{shadow:1});put(g,a.caja(-3,-1.04,6,.1),'#a53a32',{shadow:0});put(g,a.caja(-3,-.72,6,.34),'#14202c',{shadow:0});
        for(let i=0;i<4;i++){const x=-2.62+i*.88;luna(g,R,put,[[x,-2.52],[x+.72,-2.52],[x+.72,-1.8],[x,-1.8]],VIDRIO);g.strokeStyle='#0f1b27';g.lineWidth=.022*R;g.beginPath();for(let k=1;k<5;k++){g.moveTo((x+k*.144)*R,-2.52*R);g.lineTo((x+k*.144)*R,-1.8*R);}for(let k=1;k<4;k++){g.moveTo(x*R,(-2.52+k*.18)*R);g.lineTo((x+.72)*R,(-2.52+k*.18)*R);}g.stroke();}
        luna(g,R,put,[[1.04,-2.58],[1.52,-2.6],[2.04,-1.74],[1.04,-1.74]]);g.strokeStyle='#0f1b27';g.lineWidth=.022*R;g.beginPath();for(let k=1;k<6;k++){const x=1.04+k*.16;g.moveTo(x*R,Math.min(-1.74,-2.6+Math.max(0,x-1.52)*1.66)*R);g.lineTo(x*R,-1.74*R);}g.stroke();g.strokeRect(.96*R,-2.68*R,1.14*R,2.02*R);
        rotulo(g,R,a,tr('POLICÍA'),-.95,-1.19,.27,NOCHE);rotulo(g,R,a,tr('ANTIDISTURBIOS'),-.02,-.55,.2,HUESO);put(g,a.caja(2.58,-1.3,.24,.22),GOLD);arcos(g,R,put,[-1.75,1.7],.5,'#0f1822');
      },
      cola(g,R,put,a){put(g,a.caja(-2,-1.36,4,.32),HUESO,{shadow:1});g.strokeStyle='#0f1b27';g.lineWidth=.03*R;g.beginPath();g.moveTo(0,0);g.lineTo(0,-a.h*R);g.stroke();for(const x of [-.76,.1])reja(g,R,put,x,-2.2,.66,.62);cartel(g,R,tr('POLICÍA'),0,-.8,.25,NOCHE);for(const q of [-1,1])put(g,a.caja(q*.82-.09,-.5,.18,.3),RED);},
      frente:parrilla(GOLD,.7),empuje(g,R,put,a){todo(plancha)(g,R,put);for(let i=0;i<4;i++)put(g,a.caja(-a.w/2,-a.h+.12+i*.25,a.w,.09),'#14202c',{shadow:0});},
      baca(g,R,put,a){todo('#8b98a3')(g,R,put);for(let i=0;i<8;i++)put(g,a.caja(-a.w/2+.2+i*.38,-a.h,.07,a.h),plancha,{shadow:0});},
      luna(g,R,put,a){lunaEntera(.1)(g,R,put,a);g.strokeStyle='#0f1b27';g.lineWidth=.022*R;g.beginPath();for(let k=1;k<9;k++){g.moveTo((-a.w/2+k*a.w/9)*R,-a.h*R);g.lineTo((-a.w/2+k*a.w/9)*R,0);}g.stroke();},techo(g,R,put,a){cartel(g,R,'07',a.w*.36,-a.h/2,.9,HUESO);}}}),
  celular:()=>furgoneta({color:'#e4e1d0',cab:AZUL,luces:[[1.3,.4,2.56],[1.3,-.4,2.56],[-2.45,0,2.9]],papel:impreso('expediente',.8,.45),x0:-2.62,x1:1.05,xm:2.2,xf:2.6,alto:2.76,cabina:2.38,cinta:1.5,eje:[-1.5,1.62],r:.44,
    partes:[barraLuz(1.3,2.4,1.2),barraLuz(-2.45,2.76,.9,.24),{...caja(-2.68,-2.63,.5,2.66,1.7,{lado:'hueco',caras:['hueco','hueco','hueco']}),abre:'abierto'},...[1,-1].map(q=>({...caja(-3.46,-2.69,.5,2.66,.06,{lado:'hoja',caras:['hoja','hoja','hoja'],centro:q*.86}),caja:[-3.46,-2.69,q*.86-.03,q*.86+.03,.5,2.66],abre:'abierto'}))],
    arte:{franja(g,R,put,a){put(g,a.caja(1,-.68,2,.26),MARINO,{shadow:0});},
      cajon(g,R,put,a){put(g,a.caja(-3,-1.38,4.05,.38),AZUL,{shadow:0});put(g,a.caja(-3,-.68,4.05,.3),MARINO,{shadow:0});for(let i=0;i<5;i++)barrotes(g,R,put,-2.36+i*.68,-2.34,.46,.38,4);rotulo(g,R,a,tr('POLICÍA'),-.78,-1.185,.29,HUESO);rotulo(g,R,a,tr('TRASLADOS'),-.3,-.84,.18,'#1d3d5b');},
      puertas(g,R,put,a){put(g,a.caja(-2,-.96,4,.38),AZUL,{shadow:0});g.strokeStyle='#8a8f86';g.lineWidth=.03*R;g.beginPath();g.moveTo(0,0);g.lineTo(0,-a.h*R);g.stroke();for(const x of [-.68,.2])barrotes(g,R,put,x,-1.94,.48,.4,4);cartel(g,R,tr('POLICÍA'),0,-.765,.25,HUESO);for(const q of [-1,1])put(g,a.caja(q*.8-.08,-.4,.16,.28),RED);},
      hueco(g,R,put,a){todo('#14181c')(g,R,put);for(const y of [.5,.7])put(g,a.caja(-.7,-y,1.4,.08),plancha,{shadow:0});},
      hoja(g,R,put,a){todo('#cfccb9')(g,R,put);if(a.w<.2)return;put(g,a.caja(-1,-.88,2,.38),AZUL,{shadow:0});barrotes(g,R,put,-.22,-1.84,.44,.38,4);}}}),
  ambulancia:()=>furgoneta({color:'#f4ecd0',cab:'#f1e6b0',luces:[[1.3,.4,2.54],[1.3,-.4,2.54],[-2.4,0,2.84]],papel:papelde('kraft',.6,.25),x0:-2.55,x1:1,xm:2.2,xf:2.62,alto:2.68,cabina:2.34,cinta:1.48,eje:[-1.5,1.62],r:.43,
    partes:[barraLuz(1.3,2.36,1.2),barraLuz(-2.4,2.68,.9,.24)],
    arte:{franja(g,R,put,a){put(g,a.caja(.9,-1.1,2,.3),'#d8803a',{shadow:0});},
      cajon(g,R,put,a){put(g,a.caja(-3,-1.3,4,.36),'#d8803a',{shadow:0});for(let i=0;i<7;i++)put(g,[[-2.4+i*.5,-1.3],[-2.18+i*.5,-1.3],[-2.34+i*.5,-.94],[-2.56+i*.5,-.94]],'#f4ecd0',{shadow:0});put(g,a.caja(-2.12,-2.44,.26,.86),RED);put(g,a.caja(-2.42,-2.14,.86,.26),RED);luna(g,R,put,[[-.7,-2.42],[.6,-2.42],[.6,-1.86],[-.7,-1.86]],VIDRIO);rotulo(g,R,a,tr('AMBULANCIA'),-.3,-1.58,.27,RED);},
      puertas(g,R,put,a){put(g,a.caja(-2,-.88,4,.36),'#d8803a',{shadow:0});g.strokeStyle='rgba(37,32,31,.5)';g.lineWidth=.03*R;g.beginPath();g.moveTo(0,0);g.lineTo(0,-a.h*R);g.stroke();for(const x of [-.74,.12])luna(g,R,put,[[x,-2.0],[x+.62,-2.0],[x+.62,-1.5],[x,-1.5]],VIDRIO);cartel(g,R,tr('AMBULANCIA'),0,-1.18,.24,RED);for(const q of [-1,1])put(g,a.caja(q*.8-.08,-.42,.16,.28),RED);},
      techo(g,R,put,a){todo('#f4ecd0')(g,R,put);put(g,a.caja(-.13,-a.h/2-.5,.26,1),RED);put(g,a.caja(-.5,-a.h/2-.13,1,.26),RED);}}}),
  taxi:()=>coche('#2d2829',{partes:[caja(-.45,-.12,1.485,1.68,.6,{lado:'letrero',caras:['aviso','letrero','aviso']})],
    lado(g,R,put,a){for(const x of [-.98,-.14])put(g,a.caja(x,-.93,.8,.55),GOLD,{shadow:0,text:.12});rotulo(g,R,a,tr('TAXI'),.26,-.64,.22,INK);},
    arte:{letrero:todo(CREAM),aviso(g,R,put,a){todo(CREAM)(g,R,put);cartel(g,R,tr('TAXI'),0,-a.h/2,.16,INK);}}}),
  reparto:()=>furgoneta({color:'#c9a878',cab:'#6f8f96',papel:papelde('kraft',.6,.6),x0:-2.25,x1:.8,xm:1.86,xf:2.24,alto:2.3,cabina:1.98,cinta:1.28,ancho:1.7,eje:[-1.4,1.42],r:.38,cristal:'#dbe4e0',
    arte:{cajon(g,R,put,a){put(g,a.caja(-.98,-2.4,.3,2.4),'#a8804e',{shadow:0});put(g,[[-2.05,-1.68],[.6,-1.72],[.6,-1.12],[-2.05,-1.08]],CREAM,{amp:1.4});rotulo(g,R,a,tr('LLEGO TARDE'),-.72,-1.4,.33,RED);},
      puertas(g,R,put,a){put(g,a.caja(-.15,-a.h,.3,a.h),'#a8804e',{shadow:0});g.strokeStyle='rgba(37,32,31,.6)';g.lineWidth=.03*R;g.beginPath();g.moveTo(0,0);g.lineTo(0,-a.h*R);g.stroke();for(const q of [-1,1])put(g,a.caja(q*.72-.08,-.36,.16,.26),RED);},
      techo(g,R,put,a){put(g,a.caja(-.3,-a.h,.3,a.h),'#a8804e',{shadow:0});}}}),
  moto:()=>({color:CLARO,luces:[[-.98,0,1.6]],res:112,papel:impreso('expediente',.6,.35),
    partes:[...[-.74,.78].map(x=>({...rueda(x,1,0,.36),centro:0,ancho:.14,caja:[x-.36,x+.36,-.07,.07,0,.72]})),caja(-.36,.4,.24,.74,.3,{lado:'negro',caras:['negro','negro','negro']}),caja(-.95,.6,.74,.96,.36,{lado:'chasis',caras:['liso','negro','liso']}),
      {perfil:[[.6,.74],[.6,1.3],[.7,1.3],[.9,.74]],ancho:[.2,.3],lado:'gris',caras:['gris','gris','faros']},{perfil:[[.6,1.3],[.52,1.64],[.6,1.64],[.72,1.3]],ancho:[.56,.44],lado:'luna',caras:['luna','luna','luna']},
      caja(-1.06,-.46,.96,1.26,.56,{lado:'maleta',caras:['maleta','liso','maleta']}),{perfil:[[-.4,.96],[-.36,1.48],[-.14,1.62],[.12,1.55],[.16,.96]],ancho:[.42,.5],lado:'cuerpo',caras:['cuerpo','cuerpo','cuerpo','cuerpo']},
      ...[1,-1].flatMap(q=>[{perfil:[[.1,.26],[-.3,.88],[.2,.95],[.42,.6],[.36,.26]],ancho:[.13,.13],centro:q*.27,lado:'pierna',caras:['pierna','pierna','pierna','pierna'],caja:[-.3,.42,q>0?.2:-.34,q>0?.34:-.2,.26,.95]},{perfil:[[-.12,1.28],[-.12,1.46],[.58,1.22],[.56,1.1]],ancho:[.1,.1],centro:q*.31,lado:'brazo',caras:['brazo','brazo','negro'],caja:[-.12,.58,q>0?.255:-.37,q>0?.37:-.255,1.1,1.46]}]),
      {perfil:[[-.16,1.63],[-.22,1.86],[-.06,2.03],[.14,2.03],[.25,1.86],[.2,1.63]],ancho:[.34,.3],lado:'casco',caras:['liso','franja','franja','visera','visera']},{...caja(-1,-.96,1.26,1.48,.04,{lado:'gris',caras:['gris','gris','gris']}),caja:[-1,-.96,-.02,.02,1.26,1.48]},barraLuz(-.98,1.48,.16,.16)],
    arte:{...comunes,faro,negro:todo('#2d2829'),gris:todo('#8b98a3'),pierna:todo(MARINO),brazo:todo('#35628a'),luna:todo(VIDRIO2),visera:todo('#2d3338'),franja:todo(AZUL),
      faros(g,R,put,a){todo('#8b98a3')(g,R,put);put(g,disco(0,-a.h*.5,.1),GOLD);},chasis(g,R,put,a){put(g,a.caja(-2,-.16,4,.09),AZUL,{shadow:0});},maleta(g,R,put,a){put(g,a.caja(-2,-.18,4,.08),AZUL,{shadow:0});},
      cuerpo(g,R,put,a){todo('#35628a')(g,R,put);put(g,a.caja(-2,-.36,4,.12),'#e3d95c',{shadow:0});},casco(g,R,put,a){put(g,a.caja(-.4,-.3,.8,.07),AZUL,{shadow:0});put(g,a.caja(.02,-.24,.4,.17),'#2d3338',{shadow:0});}}}),
  camion:()=>({color:'#d8803a',res:112,papel:papelde('kraft',.6,.6),
    partes:[caja(-2.1,.98,.42,1.0,1.7,{lado:'lado',caras:['tablas','tablas','tablas']}),
      {...caja(-2.05,.95,1.0,1.46,1.62,{lado:'lona',caras:['tablas','tablas','tablas']})},
      {perfil:[[1.02,.42],[1.02,2.02],[1.64,2.03],[2.08,1.24],[2.08,.42]],ancho:[1.66,1.5],lado:'lado',caras:['cabina','liso','luna']},
      {perfil:[[2.08,.42],[2.08,1.22],[2.42,1.12],[2.46,.42]],ancho:[1.62,1.56],lado:'lado',caras:['liso','liso','frente']},
      ...[-1.55,-.72].map(x=>caja(x-.36,x+.36,1.46,2.32,.7,{lado:'altavoz',caras:['negro','negro','negro']})),
      {perfil:[[.1,1.86],[.1,2.04],[.62,2.28],[.62,1.62]],ancho:[.34,.34],lado:'bocina',caras:['bocina','bocina','boca'],suelo:true,caja:[.1,.62,-.2,.2,1.6,2.3]},caja(.2,.34,1.46,1.8,.14,{lado:'negro',caras:['negro','negro','negro'],caja:[.2,.34,-.07,.07,1.46,1.62]}),
      ...ruedas([-1.35,1.65],.84,.38)],
    arte:{...comunes,
      lado(g,R,put,a){
        put(g,a.caja(-2.2,-1.02,3.2,.7),'#8a4a36',{text:.35,shadow:0});put(g,a.caja(1.02,-.6,1.6,.22),'#a85a2a',{shadow:0});luna(g,R,put,[[1.12,-1.86],[1.55,-1.87],[1.88,-1.26],[1.12,-1.26]],'#efe4c2');g.strokeStyle='rgba(37,32,31,.5)';g.lineWidth=.02*R;g.strokeRect(1.1*R,-1.18*R,.8*R,.66*R);put(g,a.caja(1.16,-1.08,.17,.05),INK,{shadow:0});put(g,a.caja(2.24,-1.0,.24,.2),GOLD);
        for(const x of [-1.35,1.65])put(g,disco(x,-.38,.47).map(([q,y])=>[q,Math.min(-.34,y)]),'#33201a',{shadow:0});
      },
      lona(g,R,put,a){put(g,a.caja(-3,-1,6,2),'#8a4a36',{shadow:0});put(g,[[-1.42,-.44],[1.42,-.46],[1.4,-.03],[-1.4,-.05]],CREAM,{print:print('plano'),printScale:.8*R/170,printA:.35,clean:false,amp:1.6});rotulo(g,R,a,tr('NI UN DESPIDO MÁS'),0,-.24,.23,RED);},
      tablas(g,R,put,{w,h,caja}){for(let i=0;i<Math.ceil(h/.2);i++)put(g,caja(-w/2-.1,-h+i*.2,w+.2,.19),i%2?'#a87548':'#96663d',{print:papel('tabla'),printScale:.4*R/170,shadow:1});},
      altavoz(g,R,put,{w,h}){put(g,[[-1,-1],[1,-1],[1,1],[-1,1]],'#3b3634',{shadow:0,text:.2});for(const [y,r] of [[-.3,.25],[-.7,.14]]){put(g,disco(0,y,r),'#a99b7d',{dots:.6,dotScale:.6});put(g,disco(0,y,r*.42),INK,{shadow:0});}},
      negro(g,R,put){put(g,[[-2,-2],[2,-2],[2,2],[-2,2]],'#3b3634',{shadow:0,text:.12});},bocina(g,R,put){put(g,[[-2,-2],[2,-2],[2,2],[-2,2]],CREAM,{shadow:0,text:.4,textScale:.5});},boca(g,R,put,{w,h}){put(g,[[-2,-2],[2,-2],[2,2],[-2,2]],RED,{shadow:0});put(g,disco(0,-h/2,.13),INK,{shadow:0});},
      cabina:lunaEntera(.12,'#efe4c2'),frente:parrilla(GOLD,.6),luna:lunaEntera(.1,'#efe4c2')}}),
  banco:()=>({color:'#8a6344',res:90,papel:papelde('tabla',.4,.5),
    partes:[...[-.72,.72].map(x=>caja(x-.05,x+.05,0,.4,.42,{lado:'hierro',caras:['hierro','hierro','hierro']})),caja(-.95,.95,.4,.47,.5,{lado:'liston',caras:['liston','liston','liston']}),{...caja(-.95,.95,.56,.9,.07,{lado:'respaldo',caras:['liston','liston','liston']}),centro:-.26}],
    arte:{hierro(g,R,put,a){put(g,a.caja(-2,-2,4,4),'#33474f',{shadow:0});},liston(g,R,put,{w,h,caja}){for(let i=1;i<3;i++)put(g,caja(-w/2,-h*i/3,w,.02),'#5a4030',{shadow:0});},respaldo(g,R,put,a){put(g,a.caja(-1,-.74,2,.03),'#5a4030',{shadow:0});}}}),
  boca:()=>({color:'#b7392f',res:110,papel:papelde('chapa',.4,.5),
    partes:[caja(-.17,.17,0,.09,.34,{lado:'liso',caras:['liso','liso','liso']}),{perfil:[[-.12,.09],[-.12,.56],[.12,.56],[.12,.09]],ancho:.24,lado:'cuerpo',caras:['cuerpo','liso','cuerpo']},{perfil:[[-.15,.56],[-.09,.72],[.09,.72],[.15,.56]],ancho:[.3,.16],lado:'liso',caras:['liso','tapon','liso']},...[1,-1].map(s=>({...caja(-.06,.06,.36,.48,.1,{lado:'tapon',caras:['tapon','tapon','tapon']}),centro:s*.17}))],
    arte:{cuerpo(g,R,put,{w,h,caja}){put(g,caja(-w/2,-h+.03,w,.05),'#8a2b27',{shadow:0});put(g,caja(-w/2,-h*.36,w,.05),CREAM,{shadow:0});},tapon(g,R,put,{w,h,caja}){put(g,caja(-w,-h*2,w*2,h*3),GOLD,{shadow:0});}}}),
  contenedor:i=>contenedor(c=>c,true,RESIDUOS()[i%5]),
  'contenedor!':()=>contenedor(c=>mix(c,'#1f1a19',.82),false)
};
const RESIDUOS=()=>[[tr('PAPEL'),'#3f6a8c','#27465f'],[tr('RESTO'),'#6b706c','#454a48'],[tr('VIDRIO'),'#5c8067','#37523f'],[tr('ENVASES'),'#cfa23a','#93701f'],[tr('ORGÁNICA'),'#8a6344','#5c3f2a']];
function contenedor(f,vivo,[nombre,uno,dos]=['','#5c8067','#37523f']){
  const cuerpo=f(uno),tapa=f(dos),chapa=papelde('chapa',.5,.7),nervios=(g,R,put,{w,h,caja})=>{for(let x=-w/2+.22;x<w/2-.1;x+=.36)put(g,caja(x,-h+.14,.05,h-.2),shade(cuerpo,-.2),{shadow:1});};
  return {color:cuerpo,papel:chapa,res:120,
    partes:[{perfil:[[-.8,.2],[-.98,1.2],[.98,1.2],[.8,.2]],ancho:[.84,1.04],lado:'cuerpo',caras:['costado','fondo','costado']},
      {perfil:vivo?[[-1.05,1.18],[-1.05,1.29],[-.86,1.46],[.86,1.46],[1.05,1.29],[1.05,1.18]]:[[-1.05,1.18],[-1.05,1.24],[-.5,1.3],[.7,1.44],[1.05,1.26],[1.05,1.18]],ancho:[1.16,.94],lado:'tapa',caras:['tapa','tapa','cubierta','tapa','tapa']},
      ...[-.58,.58].flatMap(x=>[1,-1].map(s=>({...rueda(x,s,.3,.14)}))),...[-1,1].map(s=>({...caja(s>0?.9:-1.1,s>0?1.1:-.9,.92,1.0,.3,{lado:'tapa',caras:['tapa','tapa','tapa']}),caja:[s>0?.98:-1.1,s>0?1.1:-.98,-.15,.15,.9,1]}))],
    arte:{...comunes,
      cuerpo(g,R,put,a){nervios(g,R,put,a);if(vivo){put(g,[[-.44,-.68],[.44,-.71],[.45,-.38],[-.43,-.35]],CREAM,{text:.12});rotulo(g,R,a,nombre,0,-.53,Math.min(.21,1.08/nombre.length),INK);}},
      costado(g,R,put,a){nervios(g,R,put,a);if(vivo)put(g,disco(0,-.52,.17),CREAM);},
      tapa(g,R,put,{w,h}){put(g,[[-3,-3],[3,-3],[3,3],[-3,3]],tapa,{shadow:0,dots:.2});},
      cubierta(g,R,put,{w,h,caja}){put(g,[[-3,-3],[3,-3],[3,3],[-3,3]],tapa,{shadow:0,dots:.2});if(vivo)for(const x of [-.42,.42])put(g,disco(x,-h/2,.18),'#1f2f25');for(const y of [-h+.05,-.1])put(g,caja(-w/2,y,w,.05),shade(tapa,.12),{shadow:0});}}};
}
