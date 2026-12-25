import {INK,CREAM,RED,GOLD,BLUE,sans} from './paper.js';
import {TIPOS,print} from './vestuario.js';
import {tr} from './idioma.js';
const CORTE={cabeza:[1.14,1.04],batucada:[.96,1.22],familias:[.96,1.12],vecindario:[1,1.04],artistas:[.94,1.24],sindicato:[1.12,.94],instituto:[1.04,1.06],maestros:[1.1,1.14],tapados:[.9,1.3],seguidores:[.98,.98],cola:[1.02,1.08],prensa:[1.06,1],calle:[.92,.96],policia:[1.16,.98],antidisturbios:[1.42,1.2]};
const POLI=['policia','antidisturbios'],TELA='#24354a',PLACA='#55636f',LUZ='#8797a3',HONDO='#39454f';
const LARGO={abrigo:.24,bata:.2,delantal:.17,vestido:.3,capa:.27,chubasquero:.16,mono:.1,camiseta:.03,marea:.1,sudadera:.05,petoorden:.06,reflectante:.04,uniforme:.03,armadura:.07};
export const CORTAS=['camiseta','vestido','chaleco','peto'];
const base=(top,[s,h])=>{
  const e=LARGO[top]??.06,w=.25*h;
  if(top==='vestido')return [[-.16*s,-.58],[.14*s,-.59],[.17*s,-.38],[.13,-.16],[.3*h,e-.03],[.05,e+.02],[-.3*h,e],[-.15,-.16],[-.19*s,-.38]];
  if(top==='capa')return [[-.12,-.62],[.1,-.63],[.24*s,-.36],[.32*h,e-.04],[.12,e+.03],[-.1,e-.02],[-.36*h,e+.02],[-.26*s,-.34]];
  if(top==='chubasquero')return [[-.13,-.62],[.11,-.63],[.24,-.3],[.27*h,e],[-.29*h,e+.02],[-.26,-.3]];
  if(top==='mono'||top==='reflectante'||top==='uniforme'||top==='armadura')return [[-.2*s,-.58],[.19*s,-.59],[.23*s,-.4],[w+.01,-.06],[w,e],[-w,e+.01],[-w-.01,-.06],[-.22*s,-.4]];
  if(top==='sudadera')return [[-.18*s,-.59],[.16*s,-.6],[.24*s,-.36],[w+.04,-.08],[w,e],[-w,e+.01],[-w-.05,-.08],[-.25*s,-.36]];
  return [[-.18*s,-.585],[.16*s,-.6],[.23*s,-.4],[w+.01,-.08],[w+.03,e],[-w-.03,e+.02],[-w,-.1],[-.23*s,-.38]];
};
export function torso(tipo,top){
  const T=TIPOS[tipo],c=CORTE[tipo],limpio=POLI.includes(tipo)||tipo==='sindicato',b=base(top,c),e=LARGO[top]??.06;
  return (g,R,put)=>{
    const k=T.k*R/170,o={clean:POLI.includes(tipo),amp:tipo==='familias'?.5:tipo==='tapados'?1.5:.9,seed:7};
    put(g,b,top==='armadura'?TELA:'#ffffff',{...o,print:print(T.print),printScale:k,printA:.78});
    if(top==='armadura')return;g.save();g.globalAlpha=.42;put(g,[[-.23*c[0],-.36],[-.1,-.5],[-.06,-.1],[-.1,e-.01],[-.24*c[1],e]],'#8f8a92',{seed:4,shadow:0,dots:.5,dotScale:.6});g.restore();
    if(top==='capa')for(const x of [-.14,.08])put(g,[[x*.3,-.52],[x+.05,.2],[x-.02,.22]],'#a49c9c',{shadow:0});
  };
}
export function adorno(tipo,top){
  const T=TIPOS[tipo],[s,h]=CORTE[tipo],e=LARGO[top]??.06,w=.25*h;
  return (g,R,put)=>{
    const p=(pts,c,o={})=>put(g,pts,c,{shadow:1.2,...o}),ribete=T.trim,linea=(x,y,u,v,c,l)=>{g.strokeStyle=c;g.lineWidth=l*R;g.lineCap='round';g.beginPath();g.moveTo(x*R,y*R);g.lineTo(u*R,v*R);g.stroke();};
    if(['abrigo','chaqueta','bata'].includes(top)){p([[-.03,-.6],[.1,-.6],[.07,-.4],[.02,-.3],[-.02,-.42]],CREAM,{text:.3,textScale:.35});linea(.035,-.32,.05,e-.02,'rgba(37,32,31,.7)',.01);for(let y=-.24;y<e-.04;y+=.12){g.fillStyle=ribete===INK?CREAM:ribete;g.fillRect(.06*R,y*R,.026*R,.026*R);}p([[-.17,-.12],[-.05,-.13],[-.05,-.03],[-.16,-.02]],'#3b3634',{shadow:0,amp:.5});}
    if(top==='camisa'){p([[-.12,-.61],[.02,-.55],[.13,-.62],[.15,-.53],[.02,-.47],[-.13,-.52]],CREAM);linea(.03,-.46,.05,e-.02,CREAM,.014);}
    if(top==='jersey'){p([[-.14,-.61],[.02,-.65],[.14,-.62],[.15,-.55],[.02,-.52],[-.14,-.53]],ribete);for(const y of [-.33,-.26])p([[-.2*s,y],[.21*s,y-.01],[.22*s,y+.035],[-.2*s,y+.045]],ribete,{shadow:0});}
    if(top==='camiseta')p([[-.1,-.6],[.12,-.61],[.03,-.53]],ribete,{shadow:0});
    if(top==='marea'){p([[-.13,-.6],[.0,-.55],[.14,-.61],[.15,-.53],[.01,-.47],[-.14,-.52]],'#54484f',{text:.2,textScale:.3});p([[-w-.02,e-.04],[w+.02,e-.05],[w+.01,e+.05],[-w-.01,e+.06]],'#54484f',{shadow:0});}
    if(tipo==='maestros'){linea(-.12,-.57,.2,-.13,'#c9a878',.032);p([[.07,-.17],[.3,-.18],[.31,.1],[.06,.11]],CREAM,{text:.18,textScale:.4});p([[.1,-.22],[.25,-.23],[.26,-.15],[.1,-.14]],'#fffaf0',{text:.5,textScale:.3,shadow:.8});g.fillStyle=RED;g.font='900 '+.15*R+'px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('10',.185*R,-.03*R);}
    if(top==='vestido'){p([[-.11,-.6],[.12,-.61],[.04,-.48]],ribete,{shadow:0});p([[-.16,-.19],[.14,-.2],[.14,-.14],[-.16,-.13]],ribete);p([[-.3*h,e-.05],[.3*h,e-.08],[.3*h,e-.03],[-.3*h,e]],ribete,{shadow:0});}
    if(top==='chaleco'){for(const m of [[[-.19*s,-.57],[-.04,-.59],[-.06,e],[-w,e]],[[.09,-.59],[.17*s,-.58],[w+.02,e],[.09,e]]])p(m,'#5a4a48',{text:.3,textScale:.4});}
    if(top==='peto'){p([[-.15,-.37],[.13,-.38],[.17,e],[-.2,e+.01]],'#6f8794',{text:.2});p([[-.13,-.57],[-.08,-.58],[-.07,-.35],[-.12,-.35]],'#6f8794',{shadow:0});p([[.07,-.58],[.12,-.58],[.12,-.35],[.07,-.35]],'#6f8794',{shadow:0});p([[-.06,-.29],[.07,-.3],[.07,-.19],[-.06,-.18]],GOLD);}
    if(top==='delantal'){p([[-.09,-.45],[.12,-.46],[.15,-.2],[.23,.13],[-.17,.15],[-.13,-.2]],CREAM,{text:.45,textScale:.4});p([[-.07,-.08],[.12,-.09],[.13,.03],[-.07,.04]],ribete,{print:print(T.print),printScale:.4*R/170});}
    if(top==='capa'){p([[-.18,-.62],[-.04,-.56],[.0,-.66],[.06,-.55],[.18,-.63],[.17,-.52],[.03,-.45],[-.17,-.51]],CREAM,{dots:.3});p([[-.02,-.5],[.07,-.51],[.07,-.43],[-.02,-.42]],GOLD);}
    if(top==='mono'){p([[-.13,-.6],[.0,-.53],[.13,-.61],[.12,-.51],[.0,-.46],[-.12,-.51]],ribete);p([[-.13,-.38],[.0,-.39],[.0,-.27],[-.13,-.26]],CREAM,{text:.5,textScale:.3});linea(.05,-.46,.05,e,'rgba(37,32,31,.7)',.012);p([[-w,-.12],[w,-.13],[w,-.08],[-w,-.07]],INK,{shadow:0});}
    if(top==='reflectante')for(const y of [-.33,-.16])p([[-.23*s,y],[.23*s,y-.01],[.23*s,y+.06],[-.23*s,y+.07]],'#f2efcf',{shadow:0,dots:.25,dotScale:.35});
    if(top==='sudadera'){p([[-.2,-.5],[-.17,-.64],[.02,-.68],[.16,-.62],[.17,-.52],[.02,-.47]],tapon(tipo),{seed:3});linea(.0,-.5,.0,-.36,CREAM,.013);linea(.07,-.5,.08,-.38,CREAM,.013);p([[-.12,-.17],[.13,-.18],[.17,-.03],[-.16,-.02]],tapon(tipo),{shadow:.8});}
    if(top==='chubasquero'){p([[-.19,-.5],[-.16,-.65],[.02,-.69],[.15,-.63],[.17,-.5],[.0,-.44]],'#2d2a2d');linea(.02,-.45,.03,.14,'#8a8488',.014);}
    if(top==='petoorden'){p([[-.18,-.56],[-.06,-.58],[-.03,-.38],[.05,-.38],[.08,-.59],[.17,-.57],[.2,-.02],[-.2,-.01]],'#f1e9c9',{text:.12});p([[-.03,-.33],[.05,-.33],[.05,-.08],[-.03,-.08]],RED,{shadow:0});p([[-.115,-.245],[.135,-.25],[.135,-.17],[-.115,-.165]],RED,{shadow:0});}
    if(top==='uniforme'){p([[-.2*s,-.48],[.2*s,-.49],[.22*s,-.16],[-.21*s,-.15]],'#254c70',{clean:true,text:.14});p([[-.13,-.43],[.13,-.44],[.13,-.34],[-.13,-.33]],'#dfe3cf',{clean:true,shadow:0});g.fillStyle='#1d3d5b';g.font=sans(.058*R);g.textAlign='center';g.textBaseline='middle';g.fillText(tr('POLICÍA'),0,-.385*R);p([[-w-.01,-.11],[w+.01,-.11],[w+.01,-.04],[-w-.01,-.04]],INK,{clean:true,shadow:0});for(const x of [-.17,.09])p([[x,-.12],[x+.08,-.12],[x+.08,.0],[x,.0]],'#1b2f42',{clean:true});p([[-.13,-.6],[.12,-.61],[.13,-.52],[-.14,-.51]],'#1d3d5b',{clean:true});}
    if(top==='armadura'){
      const c={clean:true};p([[-.29,-.56],[.28,-.57],[.3,-.36],[.22,-.24],[-.23,-.23],[-.31,-.35]],PLACA,c);p([[-.27,-.54],[-.02,-.55],[-.02,-.3],[-.2,-.27],[-.28,-.36]],LUZ,{...c,shadow:0});p([[.02,-.55],[.26,-.55],[.28,-.37],[.2,-.27],[.02,-.3]],'#71818d',{...c,shadow:0});
      for(let i=0;i<3;i++){const y=-.215+i*.075;p([[-.2+i*.012,y],[.2-i*.012,y-.005],[.19-i*.012,y+.062],[-.19+i*.012,y+.066]],i%2?HONDO:PLACA,c);}
      p([[-.17,-.48],[.17,-.485],[.17,-.4],[-.17,-.395]],'#dfe3cf',{...c,shadow:0});g.fillStyle='#1d3d5b';g.font=sans(.066*R);g.textAlign='center';g.textBaseline='middle';g.fillText(tr('POLICÍA'),0,-.438*R);
      p([[-w-.02,.0],[w+.02,-.005],[w+.02,.07],[-w-.02,.075]],INK,{...c,shadow:0});for(const x of [-.25,-.04,.15])p([[x,-.01],[x+.1,-.01],[x+.1,.11],[x,.11]],HONDO,c);p([[-.17,-.64],[.16,-.65],[.19,-.54],[-.2,-.53]],HONDO,c);}
    if(T.sash)p([[-.2*s,-.55],[-.09,-.59],[.24,-.12],[.2,-.03]],RED,{text:.3,textScale:.4});
    if(tipo==='prensa'){p([[-.16,-.24],[-.03,-.25],[-.03,-.11],[-.16,-.1]],'#8f713a');p([[.07,-.25],[.19,-.26],[.2,-.12],[.07,-.11]],'#8f713a');linea(-.13,-.56,.14,-.2,INK,.03);}
  };
}
const tapon=t=>t==='tapados'?'#2d2a2d':TIPOS[t].pal[1];
const REC={
  cabeza:[tr('HUELGA'),tr('¡BASTA!'),tr('HOY')],vecindario:[tr('SE VENDE'),tr('SE ALQUILA'),tr('TRASPASO')],calle:[tr('SOL'),'−3,2',tr('PÁG. 4')]
};
export function recorte(tipo,n){
  return (g,R,put)=>{
    const p=(pts,c,o={})=>put(g,pts,c,{shadow:1.6,seed:n+20,...o}),q=(x,y,w,h,c,o)=>p([[x,y+.006],[x+w,y-.004],[x+w-.004,y+h],[x+.004,y+h+.005]],c,o);
    const txt=(t,x,y,s,c=INK,f='900',fam='Georgia,serif')=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font=f+' '+s*R+'px '+fam;g.fillText(t,x*R,y*R);};
    const disco=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x*R,y*R,r*R,0,7);g.fill();};
    if(tipo==='cabeza'){q(-.15,-.055,.3,.11,n===1?RED:'#fff6de');txt(REC.cabeza[n],0,.002,n===2?.095:.066,n===1?CREAM:INK);}
    if(tipo==='batucada'){if(n===2){q(-.1,-.07,.2,.14,CREAM);g.fillStyle=INK;for(let i=0;i<5;i++)g.fillRect(-.085*R,(-.05+i*.022)*R,.17*R,1);for(let i=0;i<3;i++){disco(-.05+i*.05,.01-i*.022,.014,INK);g.fillRect((-.038+i*.05)*R,(-.045-i*.022)*R,1.6,.055*R);}}else {disco(0,0,.095,INK);g.strokeStyle='#8a8078';g.lineWidth=1;for(const r of [.05,.065,.08]){g.beginPath();g.arc(0,0,r*R,0,7);g.stroke();}disco(0,0,.035,n?RED:GOLD);disco(0,0,.008,CREAM);}}
    if(tipo==='familias'){const c=['#f0cc6a','#e88a6a','#7fb0c0'][n],l=[];if(n===2){p([[-.09,.02],[-.09,-.03],[0,-.1],[.09,-.03],[.09,.07],[-.09,.07]],c);q(-.02,.0,.045,.07,CREAM,{shadow:0});}else {for(let i=0;i<16;i++){const m=i%2?(n?.045:.065):.105;l.push([Math.cos(i*.393)*m,Math.sin(i*.393)*m]);}p(l,c);disco(-.018,-.008,.009,INK);disco(.022,-.008,.009,INK);g.strokeStyle=INK;g.lineWidth=.009*R;g.beginPath();g.arc(0,.005*R,.025*R,.3,2.8);g.stroke();}}
    if(tipo==='vecindario'){q(-.125,-.06,.25,.13,['#fff6de','#f0dca0','#e8cfc0'][n]);txt(REC.vecindario[n],0,-.022,.044);g.fillStyle='#5a4a40';for(let i=0;i<2;i++)g.fillRect(-.1*R,(.012+i*.022)*R,(.2-i*.06)*R,.008*R);g.strokeStyle=RED;g.lineWidth=.018*R;g.beginPath();g.moveTo(-.12*R,.06*R);g.lineTo(.12*R,-.055*R);g.stroke();}
    if(tipo==='artistas'){if(n===0){p([[0,-.1],[.08,0],[0,.1],[-.08,0]],GOLD);disco(0,0,.025,RED);}else if(n===1){p([[-.11,-.02],[-.05,-.055],[.05,-.055],[.11,-.01],[.05,.05],[-.05,.05]],'#f6e6cf',{dots:.3,dotScale:.35});disco(.005,0,.035,'#4f949c');disco(.01,0,.017,INK);}else {p([[-.1,-.02],[-.04,-.06],[0,-.035],[.04,-.06],[.1,-.02],[.03,.055],[-.03,.055]],RED);g.fillStyle='#fff';g.fillRect(-.05*R,-.02*R,.1*R,.022*R);}}
    if(tipo==='sindicato'){if(n===2){q(-.11,-.05,.22,.1,'#dbe4e6');txt('Ø 42 mm',0,0,.045,'#2f3f4c','700','Arial');}else {const l=[];for(let i=0;i<32;i++){const m=i%4<2?.072:.1;l.push([Math.cos(i*.1963)*m,Math.sin(i*.1963)*m]);}p(l,n?GOLD:'#cfd6d4',{amp:.3});disco(0,0,.036,'#2d3f50');}}
    if(tipo==='instituto'){const l=[];for(let i=0;i<18;i++){const m=i%2?.085:.145;l.push([Math.cos(i*.349)*m,Math.sin(i*.349)*m*.78]);}p(l,[GOLD,'#fffaf0','#d9553d'][n],{edge:INK,edgeW:2});g.save();g.rotate(-.14);txt([tr('¡PUM!'),tr('¡EH!'),tr('¡YA!')][n],0,.004,n?.075:.06,n===2?CREAM:RED,'900','Arial');g.restore();}
    if(tipo==='maestros'){if(n===0){q(-.125,-.075,.25,.15,'#8a5a34');q(-.108,-.06,.216,.12,'#2b4a3e',{shadow:0});txt('2+2=4',0,.002,.062,CREAM,'700');}else if(n===1){q(-.1,-.075,.2,.15,'#fffaf0');g.fillStyle='#a9bcc4';for(let i=0;i<5;i++)g.fillRect(-.09*R,(-.05+i*.025)*R,.18*R,.005*R);g.strokeStyle=RED;g.lineWidth=.02*R;g.beginPath();g.moveTo(-.045*R,0);g.lineTo(-.01*R,.04*R);g.lineTo(.06*R,-.045*R);g.stroke();}else {p([[-.12,-.03],[.07,-.035],[.07,.03],[-.12,.035]],GOLD);p([[.07,-.035],[.13,-.002],[.07,.03]],'#f0d2a8',{shadow:0});p([[.108,-.012],[.13,-.002],[.108,.01]],INK,{shadow:0});p([[-.15,-.03],[-.115,-.03],[-.115,.034],[-.15,.033]],'#d98a8a',{shadow:0});}}
    if(tipo==='tapados')[...[tr('NO'),tr('EH'),'30'][n]].forEach((c,i)=>{g.save();g.translate((i?.045:-.045)*R,(i?.012:-.01)*R);g.rotate(i?.15:-.12);q(-.042,-.05,.084,.1,i?'#e8c9b8':'#f3f0ea');txt(c,0,.004,.085,INK,i?'italic 700':'900',i?'Georgia':'Arial');g.restore();});
    if(tipo==='seguidores'){p([[-.12,-.07],[.12,-.075],[.12,.045],[-.02,.05],[-.06,.085],[-.06,.05],[-.12,.05]],['#d9455a','#4f7fae',CREAM][n]);if(n<2){const s=.014*R;g.fillStyle='#fff';['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((l,j)=>[...l].forEach((q,i)=>+q&&g.fillRect((-.085*R)+i*s,(-.055*R)+j*s,s,s)));txt(n?'9':'1K',.065,-.01,.05,'#fff','900','Arial');}else for(const x of [-.05,.0,.05])disco(x,-.012,.015,INK);}
    if(tipo==='cola'){q(-.09,-.07,.18,.14,'#f4efdc');if(n===1){g.strokeStyle=RED;g.lineWidth=.012*R;g.setLineDash([4,3]);g.beginPath();g.moveTo(-.07*R,.045*R);g.lineTo(-.02*R,0);g.lineTo(.06*R,-.04*R);g.stroke();g.setLineDash([]);disco(.06,-.04,.014,RED);}else {g.fillStyle=n?'#5f8a6c':RED;g.fillRect(-.016*R,-.05*R,.032*R,.1*R);g.fillRect(-.05*R,-.016*R,.1*R,.032*R);}}
    if(tipo==='prensa'){q(-.13,-.05,.26,.1,INK);for(let i=0;i<3;i++){g.fillStyle=['#e8dcc0','#cdbb94','#b7a27c'][(i+n)%3];g.fillRect((-.118+i*.082)*R,-.03*R,.07*R,.058*R);g.fillStyle='#5a4a40';g.fillRect((-.1+i*.082)*R,(-.008+(i+n)%2*.01)*R,.03*R,.036*R);}}
    if(tipo==='calle'){q(-.1,-.06,.2,.12,'#dcd8c4');if(n===1){g.strokeStyle='#8a4a40';g.lineWidth=.011*R;g.beginPath();[-.08,-.04,-.01,.03,.08].forEach((x,i)=>g.lineTo(x*R,[-.04,-.015,-.025,.015,.04][i]*R));g.stroke();}else txt(REC.calle[n],0,0,.052);}
    if(POLI.includes(tipo)){q(-.05,-.032,.1,.064,'#dfe3cf',{clean:true});g.fillStyle='#8a3a36';g.beginPath();g.arc(.022*R,.005*R,.018*R,0,7);g.stroke();g.fillStyle='#5a6a74';for(let i=0;i<3;i++)g.fillRect(-.042*R,(-.02+i*.016)*R,(.05-i*.008)*R,.006*R);}
  };
}
export function manga(tipo,corta){if(tipo==='antidisturbios')return (g,R,put)=>{const c={clean:true};put(g,[[-.12,-.02],[.12,-.03],[.105,.31],[-.1,.31]],TELA,c);put(g,[[-.17,.02],[-.15,-.11],[-.02,-.16],[.13,-.12],[.17,.0],[.15,.13],[-.15,.14]],PLACA,c);put(g,[[-.13,-.0],[-.11,-.08],[-.01,-.12],[.08,-.09],[.05,.0]],LUZ,{...c,shadow:0});put(g,[[-.12,.16],[.12,.155],[.11,.25],[-.11,.255]],HONDO,c);};const T=TIPOS[tipo],a=CORTE[tipo][0],o={print:print(T.print),printScale:T.k*.8,printA:.62,clean:tipo==='policia'};return (g,R,put)=>{const q={...o,printScale:o.printScale*R/170};if(corta){put(g,[[-.06,.05],[.06,.05],[.055,.31],[-.05,.31]],'#d8d0ca',{shadow:0});put(g,[[-.095*a,-.04],[.09*a,-.05],[.1,.13],[-.1,.14]],'#ffffff',q);}else put(g,[[-.095*a,-.04],[.09*a,-.05],[.085,.31],[-.08,.31]],'#ffffff',q);};}
export function antebrazo(tipo){if(tipo==='antidisturbios')return (g,R,put)=>{const c={clean:true};put(g,[[-.095,-.02],[.095,-.02],[.09,.25],[-.09,.26]],TELA,c);put(g,[[-.12,-.05],[.11,-.055],[.12,.05],[-.11,.055]],PLACA,c);put(g,[[-.11,.07],[.11,.065],[.095,.23],[-.1,.235]],HONDO,c);put(g,[[-.08,.09],[.0,.09],[-.01,.21],[-.075,.21]],LUZ,{...c,shadow:0});};const T=TIPOS[tipo];return (g,R,put)=>{const w=tipo==='instituto'||tipo==='artistas'?.098:.08;put(g,[[-.078,-.02],[.082,-.02],[w,.25],[-w,.26]],'#ffffff',{print:print(T.print),printScale:T.k*.8*R/170,printA:.62,clean:tipo==='policia'});if(tipo==='instituto'||tipo==='artistas')put(g,[[-w,.2],[w,.19],[w,.25],[-w,.26]],'#b8b4b4',{shadow:0});};}
export function muslo(tipo){if(tipo==='antidisturbios')return (g,R,put)=>{const c={clean:true};put(g,[[-.16,-.04],[.17,-.04],[.125,.43],[-.115,.43]],TELA,c);put(g,[[-.08,.03],[.165,.02],[.14,.29],[-.04,.3]],PLACA,c);put(g,[[.0,.05],[.1,.045],[.09,.26],[.02,.265]],LUZ,{...c,shadow:0});};const T=TIPOS[tipo],w=tipo==='policia'?.14:tipo==='artistas'||tipo==='sindicato'?.135:.12;return (g,R,put)=>put(g,[[-w,-.04],[w+.01,-.04],[.1,.43],[-.09,.43]],'#ffffff',{print:print(T.print),printScale:T.k*.7*R/170,printA:.4,clean:tipo==='policia'});}
export function espinilla(tipo){if(tipo==='antidisturbios')return (g,R,put)=>{const c={clean:true};put(g,[[-.11,-.02],[.12,-.02],[.095,.39],[-.095,.39]],TELA,c);put(g,[[-.04,.09],[.125,.09],[.11,.36],[-.02,.36]],HONDO,c);put(g,[[.01,.12],[.08,.12],[.075,.33],[.02,.33]],LUZ,{...c,shadow:0});put(g,[[-.06,-.08],[.13,-.09],[.16,.02],[.12,.1],[-.05,.1]],PLACA,c);};const T=TIPOS[tipo],w=tipo==='artistas'||tipo==='instituto'?.095:.074;return (g,R,put)=>{put(g,[[-.088,-.02],[.098,-.02],[w,.39],[-w,.39]],'#ffffff',{print:print(T.print),printScale:T.k*.7*R/170,printA:.4,clean:tipo==='policia'});if(tipo==='sindicato')put(g,[[-.085,.22],[.09,.22],[.088,.28],[-.083,.28]],'#fffbe0',{shadow:0});};}
export const ZAPATOS={
  zapato:(g,R,put)=>put(g,[[-.08,.35],[.07,.34],[.23,.405],[.22,.43],[-.09,.435]],'#ffffff'),
  bota:(g,R,put)=>{put(g,[[-.085,.25],[.085,.25],[.09,.34],[.22,.39],[.22,.435],[-.09,.435]],'#ffffff');put(g,[[-.09,.415],[.225,.41],[.225,.44],[-.09,.44]],'#6a6060',{shadow:0});},
  zapatilla:(g,R,put)=>{put(g,[[-.08,.33],[.06,.32],[.21,.39],[.23,.425],[-.09,.43]],'#ffffff');put(g,[[-.095,.415],[.24,.41],[.235,.445],[-.09,.445]],CREAM,{shadow:0});g.strokeStyle=INK;g.lineWidth=1.4;for(const x of [.05,.09,.13]){g.beginPath();g.moveTo(x*R,.345*R);g.lineTo((x+.03)*R,.375*R);g.stroke();}}
};
export const CALZADO={cabeza:'zapato',batucada:'zapatilla',familias:'zapatilla',vecindario:'zapato',artistas:'zapato',sindicato:'bota',instituto:'zapatilla',maestros:'zapatilla',tapados:'bota',seguidores:'zapatilla',cola:'zapatilla',prensa:'bota',calle:'zapato',policia:'bota',antidisturbios:'bota'};
export const mochila=(g,R,put)=>{put(g,[[-.42,-.5],[-.2,-.54],[-.18,-.12],[-.43,-.1]],'#ffffff',{text:.25,textScale:.4});put(g,[[-.4,-.3],[-.23,-.31],[-.22,-.16],[-.41,-.15]],'#c4bcb8',{shadow:1});};
export const panuelo=(g,R,put)=>{put(g,[[-.16,-.6],[.0,-.64],[.15,-.61],[.13,-.52],[.02,-.42],[-.13,-.52]],'#ffffff',{dots:.35,dotScale:.4});put(g,[[-.15,-.56],[-.24,-.47],[-.19,-.44],[-.12,-.52]],'#d8d2ce',{shadow:1});};
export const brazalete=(g,R,put)=>put(g,[[-.1,.09],[.1,.08],[.098,.17],[-.097,.18]],'#ffffff',{shadow:1.4});
export const mano=(g,R,put)=>put(g,[[-.05,.22],[.05,.21],[.075,.3],[.06,.35],[.0,.37],[-.06,.31]],'#ffffff',{dots:.3,dotScale:.45});
export const gigantes=[
  {name:tr('El alcalde de cartón'),draw(g,R,put){
    put(g,[[-.34,-2.1],[.32,-2.14],[.5,-1.3],[.62,-.42],[-.64,-.4],[-.52,-1.3]],'#3f3a44',{print:print('bolsa'),printScale:.8*R/170,printA:.35});put(g,[[-.09,-2.1],[.16,-2.12],[.13,-1.2],[.04,-1.1],[-.04,-1.2]],CREAM,{text:.4,textScale:.5});put(g,[[.0,-2.06],[.09,-2.06],[.12,-1.4],[.05,-1.28],[-.02,-1.4]],RED);put(g,[[-.42,-1.86],[-.32,-1.95],[.42,-1.18],[.34,-1.05]],GOLD,{text:.3});
    put(g,[[-.28,-2.12],[-.33,-2.75],[.24,-2.8],[.3,-2.56],[.46,-2.42],[.32,-2.34],[.26,-2.1],[.0,-2.02]],'#e0b48f',{dots:.4,dotScale:.8});put(g,[[-.34,-2.6],[-.36,-2.9],[-.1,-3.02],[.22,-2.94],[.24,-2.8],[-.18,-2.74],[-.24,-2.5]],'#a49b8b',{text:.3});put(g,[[-.04,-2.66],[.26,-2.68],[.26,-2.53],[-.03,-2.51]],'#fffaf0');g.fillStyle=INK;for(const x of [.04,.19]){g.beginPath();g.arc(x*R,-2.59*R,.04*R,0,7);g.fill();}put(g,[[.04,-2.3],[.3,-2.33],[.27,-2.2],[.08,-2.18]],'#8a2f2a');g.fillStyle='#fff';g.fillRect(.08*R,-2.3*R,.18*R,.035*R);
    for(const [x,y] of [[-.4,-.9],[.28,-.8]])put(g,[[x-.02,y],[x+.18,y-.02],[x+.18,y+.14],[x-.01,y+.15]],'#9db08a',{text:.5,textScale:.3});}},
  {name:tr('La tipógrafa'),draw(g,R,put){
    put(g,[[-.3,-2.1],[.28,-2.14],[.42,-1.5],[.36,-1.25],[.66,-.42],[-.66,-.4],[-.38,-1.25],[-.44,-1.5]],'#b7392f',{print:print('titular'),printScale:1.2*R/170,printA:.5});put(g,[[-.16,-1.8],[.26,-1.82],[.4,-.6],[-.24,-.58]],CREAM,{text:.6,textScale:.7});
    tr('TIPO').split('').forEach((l,i)=>{const x=[-.06,.16,-.02,.2][i],y=[-1.55,-1.4,-1.12,-.95][i];put(g,[[x-.1,y-.12],[x+.1,y-.12],[x+.1,y+.1],[x-.1,y+.1]],i%2?GOLD:INK);g.fillStyle=i%2?INK:CREAM;g.font='900 '+.17*R+'px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(l,x*R,y*R);});
    put(g,[[-.26,-2.12],[-.3,-2.72],[.22,-2.76],[.26,-2.55],[.4,-2.44],[.28,-2.36],[.24,-2.12],[.0,-2.04]],'#a06b45',{dots:.4,dotScale:.8});put(g,[[-.4,-2.2],[-.46,-2.7],[-.24,-3.0],[.14,-3.02],[.32,-2.8],[.2,-2.7],[-.1,-2.7],[-.2,-2.3]],INK,{text:.2});put(g,[[-.42,-2.78],[-.24,-2.98],[.2,-2.98],[.34,-2.78],[-.02,-2.72]],GOLD,{dots:.3});put(g,[[-.06,-2.62],[.24,-2.64],[.24,-2.5],[-.05,-2.48]],'#fffaf0');g.fillStyle=INK;for(const x of [.03,.18]){g.beginPath();g.arc(x*R,-2.56*R,.038*R,0,7);g.fill();}put(g,[[.06,-2.3],[.24,-2.32],[.2,-2.22],[.1,-2.21]],RED);}},
  {name:tr('La vecina del cuarto'),draw(g,R,put){
    put(g,[[-.32,-2.1],[.3,-2.14],[.5,-1.4],[.68,-.42],[-.68,-.4],[-.52,-1.4]],'#6f8f96',{print:print('anuncios'),printScale:1*R/170,printA:.6});put(g,[[-.36,-2.06],[.0,-2.16],[.36,-2.08],[.42,-1.7],[.02,-1.36],[-.44,-1.68]],'#59405f',{dots:.4});
    for(let j=0;j<2;j++)for(let i=0;i<3;i++){const x=-.36+i*.27,y=-1.15+j*.36;put(g,[[x,y],[x+.17,y],[x+.17,y+.24],[x,y+.24]],(i+j)%2?GOLD:'#3b3634');}
    put(g,[[-.26,-2.12],[-.3,-2.7],[.22,-2.74],[.25,-2.52],[.38,-2.42],[.27,-2.35],[.23,-2.12],[.0,-2.04]],'#c08a63',{dots:.4,dotScale:.8});put(g,[[-.3,-2.35],[-.38,-2.7],[-.16,-2.92],[.16,-2.92],[.27,-2.74],[-.1,-2.68],[-.2,-2.3]],'#d8d0bf',{text:.25});put(g,[[-.32,-2.84],[-.3,-3.1],[-.04,-3.14],[.06,-2.94],[-.08,-2.82]],'#d8d0bf',{text:.25});g.strokeStyle=INK;g.lineWidth=.03*R;for(const x of [-.0,.18]){g.beginPath();g.arc(x*R,-2.54*R,.08*R,0,7);g.fillStyle='#fffaf0';g.fill();g.stroke();g.fillStyle=INK;g.beginPath();g.arc((x+.02)*R,-2.54*R,.03*R,0,7);g.fill();}put(g,[[.04,-2.28],[.24,-2.31],[.22,-2.24],[.1,-2.2]],'#a8433a');}}
];
