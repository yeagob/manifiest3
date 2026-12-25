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
  contenedor:()=>contenedor(c=>c,true),
  'contenedor!':()=>contenedor(c=>mix(c,'#1f1a19',.82),false)
};
function contenedor(f,vivo){
  const cuerpo=f('#5c8067'),tapa=f('#37523f'),chapa=papelde('chapa',.5,.7),nervios=(g,R,put,{w,h,caja})=>{for(let x=-w/2+.22;x<w/2-.1;x+=.36)put(g,caja(x,-h+.14,.05,h-.2),shade(cuerpo,-.2),{shadow:1});};
  return {color:cuerpo,papel:chapa,res:120,
    partes:[{perfil:[[-.8,.2],[-.98,1.2],[.98,1.2],[.8,.2]],ancho:[.84,1.04],lado:'cuerpo',caras:['costado','fondo','costado']},
      {perfil:vivo?[[-1.05,1.18],[-1.05,1.29],[-.86,1.46],[.86,1.46],[1.05,1.29],[1.05,1.18]]:[[-1.05,1.18],[-1.05,1.24],[-.5,1.3],[.7,1.44],[1.05,1.26],[1.05,1.18]],ancho:[1.16,.94],lado:'tapa',caras:['tapa','tapa','cubierta','tapa','tapa']},
      ...[-.58,.58].flatMap(x=>[1,-1].map(s=>({...rueda(x,s,.3,.14)}))),...[-1,1].map(s=>({...caja(s>0?.9:-1.1,s>0?1.1:-.9,.92,1.0,.3,{lado:'tapa',caras:['tapa','tapa','tapa']}),caja:[s>0?.98:-1.1,s>0?1.1:-.98,-.15,.15,.9,1]}))],
    arte:{...comunes,
      cuerpo(g,R,put,a){nervios(g,R,put,a);if(vivo){put(g,[[-.44,-.68],[.44,-.71],[.45,-.38],[-.43,-.35]],CREAM,{text:.12});rotulo(g,R,a,tr('PAPEL'),0,-.53,.21,INK);}},
      costado(g,R,put,a){nervios(g,R,put,a);if(vivo)put(g,disco(0,-.52,.17),CREAM);},
      tapa(g,R,put,{w,h}){put(g,[[-3,-3],[3,-3],[3,3],[-3,3]],tapa,{shadow:0,dots:.2});},
      cubierta(g,R,put,{w,h,caja}){put(g,[[-3,-3],[3,-3],[3,3],[-3,3]],tapa,{shadow:0,dots:.2});if(vivo)for(const x of [-.42,.42])put(g,disco(x,-h/2,.18),'#1f2f25');for(const y of [-h+.05,-.1])put(g,caja(-w/2,y,w,.05),shade(tapa,.12),{shadow:0});}}};
}
