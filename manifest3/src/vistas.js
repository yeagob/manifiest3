import {INK,CREAM,RED,GOLD,sans} from './paper.js';
import {print} from './vestuario.js';
import {FINA} from './cabezas.js';
const esp=l=>[...l,...l.slice().reverse().map(([x,y])=>[-x,y])];
const MASA={melena:[.22,-.45,.05],larga:[.23,-.45,.2],suelta:[.23,-.45,.2],ondas:[.26,-.47,.1],fleca:[.23,-.45,.17],trenza:[.18,-.45,-.1],pixie:[.185,-.46,-.12],cortina:[.215,-.47,-.05],media:[.2,-.44,-.04],bob:[.22,-.44,-.01],flequillo:[.2,-.45,-.06],corto:[.185,-.45,-.13],lado:[.19,-.47,-.14],rapado:[.17,-.41,-.16],tupe:[.18,-.5,-.14],casquete:[.23,-.46,-.12],coleta:[.18,-.44,-.12],trenzas:[.18,-.45,-.1],coletas:[.19,-.45,-.08],moño:[.18,-.43,-.12],entradas:[.18,-.38,-.12]};
const FLECO={melena:'centro',larga:'centro',suelta:'centro',ondas:'lado',fleca:'recto',trenza:'lado',pixie:'pico',cortina:'centro',media:'lado',bob:'recto',flequillo:'recto',corto:'lado',lado:'lado',rapado:'fino',tupe:'alto',cresta:'pico',punta:'pico',entradas:'fino',casquete:'recto',rizos:'rizo',afro:'rizo',moño:'centro',coleta:'lado',trenzas:'centro',coletas:'recto'};
export const flecoDe=k=>FLECO[k]||'';
export const MASAS=[...Object.keys(MASA),'cresta','punta','calva','rizos','afro'];
const nudo=(g,R,put,x,y,r,c)=>put(g,Array.from({length:9},(_,i)=>[x+Math.cos(i*.698)*r,y+Math.sin(i*.698)*r]),c,{text:.16,textScale:.4});
export const masa=k=>(g,R,put)=>{
  const o={text:.2,textScale:.4,seed:k.length+3};
  if(k==='calva'){for(const s of [-1,1])put(g,[[s*.19,-.28],[s*.13,-.3],[s*.12,-.1],[s*.17,-.09]],'#ffffff',o);return;}
  if(k==='afro'||k==='rizos'){const a=k==='afro',w=a?.33:.26,h=a?.27:.22,l=[];for(let i=0;i<18;i++){const m=i%2?1:.9;l.push([Math.cos(i*.349)*w*m,-.31+Math.sin(i*.349)*h*m]);}put(g,l,'#ffffff',{...o,amp:2.4,step:6});return;}
  if(k==='cresta'||k==='punta'){const l=[];for(let i=0;i<=12;i++){const a=Math.PI*(1+i/12),m=i%2?1.32:.98;l.push([Math.cos(a)*.18*m,-.26+Math.sin(a)*.2*m]);}put(g,[...l,[.17,-.12],[-.17,-.12]],'#ffffff',o);return;}
  const [w,t,b]=MASA[k];if(k==='coletas')for(const s of [-1,1])nudo(g,R,put,s*.25,-.34,.085,'#dedede');if(k==='moño')nudo(g,R,put,0,-.49,.095,'#e0e0e0');
  put(g,esp([[0,t],[w*.62,t+.03],[w,t+.13],[w,Math.min(b,-.12)],[w*.88,b],[0,b+(b>0?.02:.03)]]),'#ffffff',o);
  if(k==='coleta')put(g,[[-.05,-.34],[.05,-.34],[.075,-.05],[.03,.12],[-.05,.1],[-.07,-.08]],'#dcdcdc',o);
  if(k==='trenza')for(let i=0;i<5;i++)put(g,[[.1,-.15+i*.08],[.185,-.15+i*.08],[.175,-.06+i*.08],[.11,-.06+i*.08]],i%2?'#ffffff':'#dcdcdc',{shadow:1});
  if(k==='trenzas')for(const s of [-1,1])for(let i=0;i<4;i++)put(g,[[s*.19-.035,-.15+i*.085],[s*.19+.035,-.15+i*.085],[s*.19+.028,-.06+i*.085],[s*.19-.028,-.06+i*.085]],i%2?'#ffffff':'#dcdcdc',{shadow:1});
};
export const ABIERTAS=['melena','larga','suelta','ondas','fleca'];
export const abierta=k=>(g,R,put)=>{const [w,t,b]=MASA[k],x=w/.23,y=v=>v<-.12?v:-.12+(v+.12)*(b+.18)/.38;for(const s of [-1,1])put(g,[[0,t],[.15,t+.03],[.23,t+.15],[.215,-.12],[.245,.03],[.21,.12],[.225,.22],[.15,.26],[.095,.2],[.12,.09],[.085,-.02],[0,-.1]].map(([u,v])=>[s*u*x,y(v)]),'#ffffff',{text:.2,textScale:.4,seed:9});};
export const FLECOS=['centro','lado','recto','fino','alto','pico','rizo'];
export const fleco=k=>(g,R,put)=>{
  const o={text:.2,textScale:.4,shadow:1.4},p={
    centro:[[-.175,-.2],[-.185,-.33],[-.08,-.43],[.08,-.43],[.185,-.33],[.175,-.2],[.12,-.29],[.0,-.36],[-.12,-.29]],lado:[[-.17,-.24],[-.18,-.34],[-.07,-.43],[.09,-.43],[.18,-.33],[.17,-.21],[.13,-.29],[-.06,-.33],[-.14,-.28]],
    recto:[[-.18,-.2],[-.185,-.34],[-.08,-.43],[.08,-.43],[.185,-.34],[.18,-.2],[.15,-.285],[-.15,-.28]],fino:[[-.165,-.27],[-.16,-.34],[-.07,-.4],[.07,-.4],[.16,-.34],[.165,-.27],[.1,-.335],[-.1,-.335]],
    alto:[[-.17,-.25],[-.18,-.36],[-.1,-.5],[.07,-.53],[.17,-.42],[.17,-.25],[.12,-.31],[-.1,-.32]],pico:[[-.17,-.22],[-.19,-.36],[-.06,-.43],[.07,-.43],[.19,-.36],[.17,-.22],[.11,-.32],[.05,-.27],[0,-.33],[-.06,-.27],[-.11,-.32]],
    rizo:[[-.2,-.2],[-.22,-.34],[-.09,-.45],[.09,-.45],[.22,-.34],[.2,-.2],[.14,-.29],[.06,-.31],[-.03,-.3],[-.13,-.29]]}[k];put(g,p,'#ffffff',k==='rizo'?{...o,amp:2.2,step:6}:o);
};
const CARA=[[[.0,-.38],[.12,-.35],[.165,-.22],[.14,-.08],[.07,.02],[0,.035]],[[0,-.37],[.13,-.34],[.17,-.2],[.15,-.05],[.09,.015],[0,.02]],[[0,-.38],[.11,-.36],[.155,-.22],[.11,-.06],[.04,.05],[0,.055]]];
export const CARASF=CARA.length;
const rostro=(l,o,k=1)=>(g,R,put)=>{put(g,[[-.07*k,.09],[-.065*k,-.05],[.065*k,-.05],[.07*k,.09]],'#c9c4be',{shadow:0});for(const s of [-1,1])put(g,[[s*.14,-.26],[s*.2,-.25],[s*.19,-.15],[s*.14,-.14]],'#e6dcd4',{shadow:1});put(g,esp(l),'#ffffff',o);};
export const caraF=n=>rostro(CARA[n],{seed:n+3,dots:.3,dotScale:.6});
export const caraFina=n=>rostro(FINA[n].frente||FINA[1].frente,{seed:n+3,dots:.1,dotScale:.4},.8);
export const narizF=n=>(g,R,put)=>put(g,[[[-.015,-.215],[.018,-.215],[.045,-.125],[-.04,-.12]],[[-.02,-.2],[.02,-.2],[.032,-.13],[0,-.115],[-.032,-.13]],[[-.012,-.21],[.025,-.21],[.055,-.13],[-.02,-.125]]][n],'#e9ddd2',{shadow:1.6,dots:.25,dotScale:.4});
export const nucaE=(g,R,put)=>{put(g,[[-.075,.09],[-.07,-.08],[.07,-.08],[.075,.09]],'#c9c4be',{shadow:0});for(const s of [-1,1])put(g,[[s*.14,-.26],[s*.2,-.25],[s*.19,-.15],[s*.14,-.14]],'#e6dcd4',{shadow:1});put(g,esp([[0,-.38],[.13,-.35],[.17,-.22],[.14,-.08],[.08,-.02],[0,-.01]]),'#ffffff',{dots:.3,dotScale:.6});};
export const barbaF=n=>(g,R,put)=>{const o={text:.16,textScale:.4};if(n===2){put(g,[[-.085,-.095],[-.03,-.125],[.03,-.125],[.085,-.095],[.0,-.1]],'#ffffff',{shadow:1});return;}if(n===3){put(g,[[-.045,-.035],[.045,-.035],[.03,.075],[-.03,.075]],'#ffffff',o);return;}const b=n?.16:.07;put(g,[[-.165,-.17],[-.1,-.115],[0,-.12],[.1,-.115],[.165,-.17],[.135,-.02],[.06,b],[-.06,b],[-.135,-.02]],'#ffffff',o);};
export const gafasF=n=>(g,R,put)=>{g.strokeStyle=INK;g.lineWidth=.016*R;for(const s of [-1,1]){if(n===0)g.strokeRect((s*.062-.048)*R,-.275*R,.096*R,.08*R);else if(n===1){g.beginPath();g.arc(s*.062*R,-.235*R,.049*R,0,7);g.stroke();}else put(g,[[s*.012,-.275],[s*.125,-.28],[s*.105,-.195],[s*.03,-.2]],INK,{shadow:1});g.beginPath();g.moveTo(s*.108*R,-.245*R);g.lineTo(s*.165*R,-.25*R);g.stroke();}g.beginPath();g.moveTo(-.014*R,-.24*R);g.lineTo(.014*R,-.24*R);g.stroke();};
const COPA={gorra:[[0,-.47],[.13,-.44],[.19,-.35],[.18,-.27],[0,-.29]],boina:[[0,-.48],[.17,-.45],[.25,-.35],[.17,-.28],[0,-.3]],casco:[[0,-.51],[.13,-.48],[.2,-.38],[.235,-.27],[0,-.29]],sombrero:[[0,-.55],[.13,-.54],[.15,-.33],[.33,-.31],[.3,-.25],[0,-.28]],chistera:[[0,-.8],[.17,-.79],[.15,-.35],[.28,-.33],[.26,-.27],[0,-.29]],cucurucho:[[0,-.88],[.05,-.74],[.165,-.31],[0,-.28]],banda:[[0,-.375],[.175,-.35],[.18,-.28],[0,-.3]],velo:[[0,-.45],[.15,-.42],[.23,-.28],[.24,.02],[.15,.12],[0,.15]],capucha:[[0,-.47],[.15,-.43],[.23,-.29],[.22,.0],[.12,.08],[0,.09]],pañuelo:[[0,-.46],[.13,-.43],[.19,-.33],[.18,-.27],[0,-.3]]};
export const gorroV=(k,atras)=>(g,R,put)=>{
  const o={text:.22,textScale:.45,seed:k.length,dots:k==='pañuelo'||k==='cucurucho'?.35:0};
  if(!atras&&(k==='velo'||k==='capucha')){put(g,[...COPA[k],...COPA[k].slice().reverse().map(([x,y])=>[-x,y]),[0,COPA[k][0][1]],[0,-.36],[-.11,-.33],[-.145,-.2],[-.1,-.03],[0,.03],[.1,-.03],[.145,-.2],[.11,-.33],[0,-.36]],'#ffffff',{...o,amp:.3,shadow:0});return;}
  put(g,esp(COPA[k]),'#ffffff',o);
  if(k==='gorra'&&!atras)put(g,[[-.17,-.31],[0,-.34],[.17,-.31],[.19,-.25],[0,-.275],[-.19,-.25]],'#c8c4c0',{shadow:2});
  if(k==='casco')put(g,[[-.035,-.51],[.035,-.51],[.04,-.3],[-.04,-.3]],'#dcdcdc',{shadow:0});if(k==='sombrero'||k==='chistera')put(g,[[-.15,-.38],[.15,-.38],[.15,-.32],[-.15,-.32]],'#8a8078',{shadow:0});
  if(k==='pañuelo'&&atras)put(g,[[-.05,-.3],[.05,-.3],[.11,-.08],[0,-.14],[-.1,-.07]],'#e0e0e0');
};
export const tapadoV=(atras,cie=false)=>(g,R,put)=>{put(g,esp([[0,-.47],[.15,-.43],[.235,-.28],[.23,-.02],[.16,.13],[0,.15]]),'#ffffff',{text:.18,seed:5});if(atras)return;put(g,[[-.15,-.31],[.15,-.31],[.155,-.17],[-.155,-.17]],'#8a8488',{shadow:0});put(g,[[-.13,-.28],[.13,-.28],[.13,-.195],[-.13,-.195]],CREAM,{shadow:0});for(const x of [-.062,.062]){g.fillStyle=INK;g.strokeStyle=INK;g.lineWidth=.012*R;g.beginPath();if(cie){g.moveTo((x-.027)*R,-.236*R);g.lineTo(x*R,-.225*R);g.lineTo((x+.027)*R,-.236*R);g.stroke();}else {g.arc(x*R,-.236*R,.021*R,0,7);g.fill();}g.beginPath();g.moveTo((x-.04)*R,(-.262-(x>0?.0:.012))*R);g.lineTo((x+.04)*R,(-.262-(x>0?.012:.0))*R);g.stroke();}};
export const cascoV=atras=>(g,R,put)=>{const o={clean:true};if(!atras){put(g,esp([[0,-.36],[.14,-.33],[.14,-.06],[.06,.02],[0,.02]]),'#c08a63',{...o,dots:.4,dotScale:.6});g.fillStyle=INK;for(const x of [-.055,.055])g.fillRect((x-.022)*R,-.22*R,.044*R,.018*R);}
  if(atras)put(g,esp([[0,-.5],[.13,-.47],[.225,-.34],[.22,-.02],[.12,.05],[0,.06]]),'#35628a',{...o,text:.14});else {put(g,[[-.22,-.0],[-.225,-.34],[-.13,-.47],[0,-.5],[.13,-.47],[.225,-.34],[.22,0],[.15,.02],[.15,-.31],[-.15,-.31],[-.15,.02]],'#35628a',{...o,text:.14});g.save();g.globalAlpha=.72;put(g,[[-.17,-.33],[.17,-.33],[.18,-.09],[-.18,-.09]],'#bcd0d4',{...o,shadow:0,dots:.2});g.restore();}
  put(g,[[-.2,-.39],[.2,-.39],[.21,-.345],[-.21,-.345]],'#dfe3cf',{...o,shadow:0});};
export const auricularesV=(g,R,put)=>{g.strokeStyle=INK;g.lineWidth=.03*R;g.beginPath();g.arc(0,-.26*R,.2*R,Math.PI,Math.PI*2);g.stroke();for(const s of [-1,1])put(g,[[s*.175,-.3],[s*.24,-.29],[s*.235,-.15],[s*.175,-.14]],'#c9473b',{shadow:1.5});};
export const zapatoV=(g,R,put)=>{put(g,[[-.08,.33],[.08,.33],[.1,.4],[.095,.44],[-.095,.44],[-.1,.4]],'#ffffff');put(g,[[-.1,.42],[.1,.42],[.1,.45],[-.1,.45]],'#8a8280',{shadow:0});};
export const capuchaE=(g,R,put)=>put(g,[[-.18,-.61],[.18,-.61],[.19,-.47],[.08,-.33],[-.08,-.33],[-.19,-.47]],'#ffffff',{text:.2,textScale:.4});
export const cuelloE=(g,R,put)=>put(g,[[-.14,-.61],[.14,-.61],[.15,-.53],[0,-.51],[-.15,-.53]],'#ffffff',{shadow:1.2});
export const bandaE=(g,R,put)=>put(g,[[.2,-.55],[.09,-.59],[-.24,-.12],[-.2,-.03]],RED,{text:.3,textScale:.4});
export const mochilaE=(g,R,put)=>{put(g,[[-.17,-.54],[.17,-.55],[.2,-.1],[-.2,-.09]],'#ffffff',{text:.25,textScale:.4});put(g,[[-.13,-.32],[.13,-.33],[.14,-.14],[-.14,-.13]],'#c4bcb8');};
export const correaF=(g,R,put)=>{for(const s of [-1,1])put(g,[[s*.17,-.57],[s*.11,-.58],[s*.12,-.12],[s*.19,-.13]],'#d8d2ce',{shadow:1});};
export const pancartaE=(g,R,put)=>{put(g,[[-.5,-1.24],[.55,-1.17],[.52,-.74],[-.52,-.8]],'#b98a5a',{amp:1.4,text:.2,textScale:.6});put(g,[[-.02,-1.2],[.025,-1.2],[.022,.05],[-.018,.05]],'#5a3a28',{shadow:1.5});for(const y of [-1.12,-.9])put(g,[[-.08,y],[.09,y-.01],[.09,y+.05],[-.08,y+.06]],'#e6d8b0',{shadow:0});};
const EG=[['#3f3a44','bolsa','#a49b8b','#e0b48f'],['#b7392f','titular',INK,'#a06b45'],['#6f8f96','anuncios','#d8d0bf','#c08a63']];
export const giganteE=n=>(g,R,put)=>{const [c,p,pelo,piel]=EG[n];put(g,[[-.32,-2.12],[.32,-2.12],[.52,-1.35],[.64,-.41],[-.64,-.41],[-.52,-1.35]],c,{print:print(p),printScale:1*R/170,printA:.5});if(n===2)put(g,[[-.36,-2.1],[.36,-2.1],[.42,-1.7],[0,-1.36],[-.42,-1.7]],'#59405f',{dots:.4});if(n===0)put(g,[[.42,-1.86],[.32,-1.95],[-.42,-1.18],[-.34,-1.05]],GOLD,{text:.3});
  put(g,[[-.14,-2.04],[-.14,-2.3],[.14,-2.3],[.14,-2.04]],piel,{dots:.4});const b=n===1?-2.2:-2.36;put(g,[[-.3,b],[-.32,-2.75],[-.16,-3],[.16,-3],[.32,-2.75],[.3,b],[0,b+.06]],pelo,{text:.3});if(n===1)put(g,[[-.34,-2.74],[-.18,-3],[.18,-3],[.34,-2.74]],GOLD,{dots:.3});if(n===2)put(g,[[-.16,-2.9],[-.12,-3.14],[.12,-3.14],[.16,-2.9]],pelo,{text:.25});};
export const manoMovil=(g,R,put)=>{put(g,[[-.42,-1.62],[.42,-1.62],[.44,.0],[-.44,.0]],INK,{clean:true,shadow:5});put(g,[[-.37,-1.5],[.37,-1.5],[.38,-.14],[-.38,-.14]],'#9fc0c4',{clean:true,shadow:0,dots:.12});g.fillStyle='#d9455a';g.beginPath();g.arc(-.27*R,-1.4*R,.045*R,0,7);g.fill();g.strokeStyle=CREAM;g.lineWidth=.02*R;g.beginPath();g.arc(0,-.3*R,.08*R,0,7);g.stroke();};
export const manoDedos=(g,R,put)=>{put(g,[[-.42,-.34],[-.2,-.12],[.34,-.1],[.52,-.42],[.62,-.3],[.6,.25],[.42,.72],[-.34,.74],[-.56,.2]],'#ffffff',{dots:.3});for(let i=0;i<4;i++){const y=-.62+i*.2;put(g,[[.34,y],[.56,y-.03],[.64,y+.07],[.6,y+.17],[.36,y+.16]],i%2?'#ece4de':'#ffffff',{dots:.25,seed:i});}put(g,[[-.6,.1],[-.62,-.3],[-.5,-.72],[-.36,-.74],[-.34,-.5],[-.38,-.1],[-.3,.2]],'#f4ece6',{dots:.25});put(g,[[-.48,-.7],[-.38,-.71],[-.37,-.6],[-.48,-.58]],'#d8c8c0',{shadow:0});};
