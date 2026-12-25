import {INK,CREAM,hash} from './paper.js';
import {TIPOS} from './vestuario.js';
export const PIELES=['#f0c9a4','#e0b48f','#d3a27c','#c08a63','#a06b45','#8a5838','#6e4530','#543526'];
export const PELOS=['#25201f','#3b2f2b','#5a3a28','#8a5a34','#b98a4a','#8f3b26','#a49b8b','#d8d0bf'];
const FANTASIA=['#4f8f86','#b7392f','#8a4a92','#e3b75c'];
const FACE=[
  [[-.15,-.03],[-.17,-.3],[.12,-.33],[.14,-.24],[.215,-.165],[.15,-.13],[.13,-.02],[.02,.02]],
  [[-.14,-.05],[-.18,-.2],[-.15,-.33],[.05,-.37],[.15,-.28],[.21,-.16],[.16,-.12],[.12,.0],[.0,.03]],
  [[-.13,-.0],[-.16,-.32],[.1,-.38],[.13,-.24],[.2,-.17],[.13,-.13],[.12,.04],[.04,.07]],
  [[-.17,-.04],[-.18,-.31],[.13,-.32],[.16,-.22],[.23,-.15],[.17,-.12],[.17,-.0],[-.02,.03]],
  [[-.12,-.07],[-.17,-.31],[.13,-.34],[.15,-.22],[.24,-.18],[.14,-.12],[.09,.03],[.03,.05]],
  [[-.16,-.02],[-.17,-.26],[-.09,-.35],[.09,-.35],[.17,-.25],[.2,-.16],[.18,-.06],[.09,.02],[-.06,.03]],
  [[-.15,.0],[-.18,-.28],[.0,-.36],[.14,-.31],[.13,-.22],[.25,-.14],[.14,-.11],[.15,-.03],[.06,.04]],
  [[-.16,-.04],[-.19,-.19],[-.14,-.32],[.04,-.36],[.17,-.29],[.2,-.17],[.15,-.05],[.02,.01]]
];
const HAIR={
  melena:[[-.23,.03],[-.26,-.25],[-.15,-.43],[.05,-.45],[.18,-.34],[.13,-.26],[-.06,-.27],[-.08,-.1],[-.07,.06]],
  larga:[[-.27,.2],[-.25,-.25],[-.14,-.43],[.07,-.45],[.18,-.32],[.08,-.29],[-.05,-.25],[-.09,-.05],[-.12,.22]],
  suelta:[[-.27,.21],[-.3,.05],[-.25,-.1],[-.265,-.27],[-.15,-.43],[.07,-.45],[.17,-.33],[.08,-.29],[-.05,-.25],[-.08,-.13],[-.055,-.01],[-.1,.09],[-.065,.21],[-.14,.27],[-.19,.21]],
  ondas:[[-.2,.13],[-.27,.09],[-.31,-.02],[-.265,-.12],[-.32,-.24],[-.24,-.37],[-.1,-.47],[.07,-.47],[.2,-.36],[.14,-.27],[-.03,-.27],[-.075,-.18],[-.03,-.08],[-.09,.01],[-.05,.1],[-.13,.14]],
  fleca:[[-.26,.17],[-.255,-.3],[-.12,-.455],[.1,-.45],[.205,-.33],[.195,-.27],[-.04,-.265],[-.07,-.05],[-.08,.18]],
  pixie:[[-.16,-.08],[-.19,-.2],[-.21,-.35],[-.06,-.465],[.14,-.44],[.225,-.31],[.1,-.27],[.03,-.32],[-.05,-.255],[-.075,-.13],[-.115,-.07]],
  cortina:[[-.2,-.05],[-.235,-.2],[-.22,-.35],[-.06,-.47],[.11,-.46],[.215,-.33],[.18,-.25],[.09,-.33],[-.03,-.265],[-.05,-.08],[-.12,-.03]],
  media:[[-.21,-.04],[-.22,-.33],[-.08,-.44],[.12,-.42],[.19,-.3],[.12,-.26],[-.04,-.27],[-.07,-.05]],
  bob:[[-.23,-.02],[-.24,-.3],[-.1,-.44],[.12,-.42],[.2,-.27],[.03,-.28],[-.02,-.1],[-.03,-.0]],
  flequillo:[[-.21,-.06],[-.23,-.32],[-.08,-.45],[.13,-.43],[.21,-.3],[.18,-.25],[-.04,-.25],[-.08,-.06]],
  corto:[[-.18,-.16],[-.21,-.35],[-.06,-.46],[.14,-.42],[.2,-.3],[.08,-.28],[-.05,-.27],[-.1,-.16]],
  lado:[[-.18,-.17],[-.2,-.36],[-.02,-.47],[.17,-.45],[.23,-.33],[.05,-.31],[-.06,-.27],[-.1,-.17]],
  rapado:[[-.18,-.18],[-.19,-.34],[-.05,-.41],[.12,-.38],[.15,-.29],[-.06,-.28],[-.11,-.18]],
  tupe:[[-.18,-.17],[-.19,-.35],[-.05,-.44],[.1,-.55],[.25,-.45],[.17,-.31],[-.05,-.28],[-.1,-.17]],
  cresta:[[-.2,-.22],[-.23,-.42],[-.15,-.4],[-.13,-.52],[-.05,-.44],[.01,-.57],[.07,-.45],[.14,-.52],[.15,-.33],[-.06,-.3],[-.13,-.2]],
  punta:[[-.2,-.12],[-.29,-.25],[-.21,-.29],[-.25,-.43],[-.12,-.41],[-.07,-.53],[.03,-.43],[.14,-.49],[.17,-.34],[.24,-.29],[-.03,-.28],[-.1,-.12]],
  calva:[[-.18,-.1],[-.21,-.24],[-.17,-.31],[-.11,-.25],[-.1,-.11]],
  entradas:[[-.18,-.13],[-.21,-.32],[-.09,-.42],[.02,-.39],[-.03,-.31],[-.1,-.26],[-.11,-.13]],
  casquete:[[-.24,-.12],[-.25,-.34],[-.1,-.46],[.13,-.45],[.24,-.31],[.21,-.24],[-.02,-.26],[-.09,-.13]]
};
const BUN=[[-.2,-.36],[-.25,-.46],[-.13,-.55],[-.02,-.48],[-.05,-.38]],TAIL=[[-.18,-.32],[-.34,-.26],[-.38,.0],[-.28,.04],[-.26,-.14],[-.16,-.22]];
const CURLS={amp:3.4,step:6};
export const HAIRS=['melena','larga','media','bob','flequillo','corto','lado','rapado','tupe','cresta','punta','calva','entradas','casquete','rizos','afro','moño','coleta','trenzas','coletas','suelta','ondas','fleca','trenza','pixie','cortina'];
const HATS={
  gorra:[[-.21,-.24],[-.2,-.38],[-.07,-.47],[.12,-.45],[.3,-.33],[.29,-.29],[-.08,-.29]],boina:[[-.25,-.3],[-.2,-.42],[.02,-.47],[.2,-.4],[.22,-.32],[.0,-.29],[-.16,-.26]],
  casco:[[-.21,-.27],[-.19,-.42],[-.05,-.5],[.1,-.48],[.2,-.38],[.29,-.27]],sombrero:[[-.31,-.28],[-.17,-.32],[-.15,-.52],[.12,-.55],[.15,-.33],[.32,-.31],[.27,-.25],[-.27,-.23]],
  chistera:[[-.28,-.31],[-.16,-.33],[-.2,-.78],[.14,-.8],[.13,-.35],[.28,-.33],[.26,-.28],[-.26,-.26]],cucurucho:[[-.18,-.3],[.05,-.88],[.18,-.31],[.02,-.27]],
  banda:[[-.19,-.29],[-.18,-.36],[.16,-.37],[.17,-.3]],pañuelo:[[-.22,-.1],[-.21,-.35],[-.05,-.45],[.13,-.41],[.18,-.29],[-.05,-.26],[-.12,-.12],[-.3,-.02]],
  velo:[[-.25,.06],[-.26,-.27],[-.12,-.44],[.08,-.43],[.18,-.31],[.1,-.27],[-.04,-.26],[-.07,-.05],[.14,.0],[.15,.08],[-.05,.13]],capucha:[[-.27,.05],[-.28,-.28],[-.13,-.46],[.09,-.44],[.21,-.29],[.1,-.25],[-.04,-.27],[-.08,-.08],[-.06,.07]]
};
export const GORROS=Object.keys(HATS);
export const CARAS=FACE.length;
export const FINA=[
  {lado:[[-.13,-.05],[-.16,-.27],[-.03,-.35],[.12,-.32],[.135,-.23],[.185,-.165],[.14,-.125],[.125,-.04],[.065,.025],[-.03,-.005]],frente:[[0,-.37],[.12,-.34],[.155,-.21],[.125,-.07],[.05,.03],[0,.04]]},
  {lado:[[-.14,-.06],[-.165,-.2],[-.12,-.32],[.03,-.355],[.135,-.29],[.14,-.22],[.18,-.16],[.145,-.12],[.135,-.05],[.07,.0],[-.05,-.0]],frente:[[0,-.37],[.13,-.33],[.165,-.2],[.145,-.07],[.075,.01],[0,.022]]},
  {lado:[[-.12,-.06],[-.155,-.26],[-.05,-.35],[.12,-.33],[.13,-.24],[.2,-.17],[.135,-.13],[.115,-.02],[.075,.045],[.01,.02]],frente:[[0,-.375],[.115,-.35],[.15,-.22],[.115,-.06],[.04,.045],[0,.055]]},
  {lado:[[-.15,-.04],[-.165,-.28],[-.02,-.355],[.125,-.31],[.14,-.22],[.19,-.15],[.145,-.12],[.14,-.03],[.04,.01],[-.06,.0]]}
];
const PROPIAS={eli:{cara:'.fina0',ojos:65,boca:44,pelo:'suelta',peloC:'#5a3a28',gorroC:'#25201f'},rosa:{pelo:'ondas'},alexis:{pelo:'trenza',peloC:'#25201f'},lola:{pelo:'fleca'},noa:{pelo:'cortina'},ferrer:{pelo:'coleta',peloC:'#3b2f2b'}};
const VIEJOS=26,VERSIONES=5;
export const MOUTHS=48;
export const NOSES=7;
export const PAPELES=['#fffaf0','#f2dcc0','#dfe6e2','#f3cfc4','#e8dcae','#ded6e4','#f7d23e','#8fd0c8','#f29a8e','#a9c7ea','#c4dc7c','#f4a94e','#d3a8dc','#f5b8cf','#7fb3b8','#e9e2d0','#c9a27a','#e86f5c','#9fb0e0','#b8d8b0'];
export const IRIS=['#4a3426','#4f7f9c','#8a6a34','#25201f','#4f7a5a','#7a8a90','#c47a1c','#6a4a3a','#1f8fc4','#2fa06a','#8a5ab0','#d9a520','#0f6f86','#a5432a','#5fb8c8','#8fae2a','#3a4fa8','#c4577a','#7a6a1f','#3fb0a0','#b0bcc4','#5a2f6a','#d96a1c','#2c5a3a'];
export const LABIOS=['#7a3a30','#c4283a','#c9736a','#8a2f5a','#e0567f','#5a3028','#d9502a','#a8324a','#f08a7a','#6a2a7a','#25201f','#b0603a','#e8369a','#3a6fb0','#8f1f2a','#d98a5a','#2f8f86','#c45ab8','#f0a020','#7a5a4a','#4f8a3a','#e87a9c','#5a4fb0','#b3202a'];
const BASE=VIEJOS+100;
export const EYES=BASE+40;
export const SHOUTS=LABIOS.length;
export const labio=n=>(n*7+Math.floor(n/24)*3)%LABIOS.length;
const canales=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lejos=(a,b)=>{const x=canales(a),y=canales(b);return Math.hypot(...x.map((v,i)=>v-y[i]));};
const FONDOS=LABIOS.map((l,c)=>{for(let i=0;i<PAPELES.length;i++){const p=PAPELES[(c*7+3+i)%PAPELES.length];if(lejos(l,p)>150)return p;}return PAPELES[0];}),papelBoca=c=>FONDOS[c],papelOjos=n=>n<VIEJOS?PAPELES[(n*3)%PAPELES.length]:PAPELES[((n-VIEJOS)*3+Math.floor((n-VIEJOS)/20)*7+1)%PAPELES.length];
const COLOR_PIEL=new Set(['#c9a27a','#f2dcc0','#f3cfc4']),VISTOSOS=new Set(['#c4283a','#8a2f5a','#e0567f','#a8324a','#f08a7a','#6a2a7a','#e8369a','#8f1f2a','#c45ab8','#e87a9c','#b3202a','#c9736a']);
const serie=(a,b)=>Array.from({length:b-a},(_,i)=>a+i),distinto=n=>!COLOR_PIEL.has(papelOjos(n));
const CON_PESTANAS=serie(VIEJOS,EYES).filter(n=>distinto(n)&&(n>=BASE||[14,19].includes((n-VIEJOS)%20))),SIN_PESTANAS=serie(0,BASE).filter(distinto),PINTADAS=serie(0,MOUTHS).filter(n=>VISTOSOS.has(LABIOS[labio(n)]));
export const cierreDe=n=>n<VIEJOS?20+n%12:(n-VIEJOS)%20;
export const CIERRES=32;
const MIRADAS=[
  {h:1,ir:.6,cj:[.034,.034,.008]},{h:.95,ir:.42,cj:[.05,.044,.009]},{h:.5,gi:-.35,cj:[.02,.036,.011]},{h:.42,gi:-.2,cj:[.026,.03,.006]},{h:.62,gi:.42,cj:[.036,.012,.01]},
  {h:.62,pa:.45,oj:1,cj:[.024,.02,.01]},{h:.6,pa:.62,cj:[.034,.036,.009]},{h:.55,rie:1,cj:[.03,.036,.01]},{h:.5,pa:.5,oj:1,cj:[.026,.02,.009]},{h:.72,gui:1,cj:[.03,.034,.011]},
  {h:.85,dy:-.5,cj:[.044,.036,.009]},{h:.6,dy:.5,pa:.3,cj:[.03,.03,.009]},{h:.62,dx:.55,cj:[.028,.04,.01]},{h:.62,dx:-.6,cj:[.036,.028,.01]},{h:.7,ps:1,gi:-.15,cj:[.03,.044,.008]},
  {h:.6,cj:[.018,.024,.024]},{h:.7,alta:1,cj:[.018,.022,.012]},{h:.58,pa:.25,cj:[.002,.04,.016]},{h:.85,la:1,gi:.25,cj:[.046,.022,.009]},{h:.75,so:1,ps:1,gi:-.2,cj:[.032,.046,.007]}
];
export const GESTOS=['mira','contenta','asustada'];
const gesticula=(m,g,n)=>{
  if(g==='mira')return {...m,h:Math.max(.62,m.h||.7),dx:(m.dx||0)>0||!m.dx&&n%2?-.62:.62,dy:(m.dy||0)<0?.35:-.15,pa:0,rie:0,gui:0,cj:[m.cj[0]+.004,m.cj[1]+.014,m.cj[2]]};
  if(g==='contenta')return {...m,h:.86,ir:.6,dx:.08,dy:-.1,gi:0,pa:0,gui:0,oj:0,la:0,alta:0,rie:1,ale:1,cj:[.03,.034,m.cj[2]]};
  if(g==='asustada')return {...m,h:1.12,ir:.36,dx:.05,dy:0,gi:0,pa:0,rie:0,gui:0,oj:0,alta:0,cj:[.05,.018,m.cj[2]]};
  return m;
};
export function ojoTapado(g,R,x,l,cie,ceja){
  const u=cie==='contenta'?-1:1,sus=cie==='asustada',raya=(p,w)=>{g.strokeStyle=INK;g.lineWidth=w*R;g.lineCap='round';g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a*R,b*R):g.moveTo(a*R,b*R));g.stroke();};
  if(cie==='C'||u<0)raya([[x-.026,-.231-u*.005],[x,-.231+u*.006],[x+.026,-.231-u*.005]],.012);
  else {if(sus){g.fillStyle='#fffdf4';g.beginPath();g.arc(x*R,-.236*R,.03*R,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=.006*R;g.stroke();}g.fillStyle=INK;g.beginPath();g.arc((x+(cie==='mira'?-.014:0))*R,-.236*R,(sus?.012:.02)*R,0,7);g.fill();}
  if(sus)raya([[x-l*.036,-.288],[x+l*.036,-.27]],.012);else if(u<0)raya([[x-.036,-.262],[x,-.272],[x+.036,-.262]],.01);else if(cie==='mira'&&l>0)raya([[x-.036,-.276],[x+.036,-.272]],.012);else ceja();
}
const SOMBRAS=['#8a4a92','#4f949c','#c4577a','#5f8f3a','#d98a2a'];
export function partes(put){
  const line=(g,R,p,w,col=INK)=>{g.strokeStyle=col;g.lineWidth=w*R;g.lineCap='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*R,y*R):g.moveTo(x*R,y*R));g.stroke();};
  const eye=(g,R,x,y,w,n,r)=>{
    const h=w*[.62,.5,.8,.34][n%4],iris=IRIS[(n*5+1)%IRIS.length];
    g.fillStyle='#fffdf4';g.beginPath();g.ellipse(x*R,y*R,w*R,h*R,0,0,7);g.fill();g.save();g.clip();g.fillStyle=iris;g.beginPath();g.arc((x+w*.18)*R,y*R,w*.62*R,0,7);g.fill();g.fillStyle='#17120f';g.beginPath();g.arc((x+w*.22)*R,y*R,w*.32*R,0,7);g.fill();g.fillStyle='#fff';g.fillRect((x+w*.3)*R,(y-h*.4)*R,w*.2*R,w*.2*R);g.restore();
    line(g,R,[[x-w*1.05,y-h*.2],[x-w*.3,y-h*1.05],[x+w*.6,y-h*.9],[x+w*1.1,y]],.009);line(g,R,[[x-w,y-h-.022-r*.012],[x+w*1.05,y-h-.03+r*.026]],.012+n%3*.004);
  };
  const mirada=(g,R,x,y,w,m,l,col,s,cie)=>{
    const L=(p,a,c)=>line(g,R,p.map(([u,v])=>[x+l*u,y+v]),a,c),h=w*(m.h||.7),gi=(m.gi||0)*w,a=[x-l*w,y-gi*.4],b=[x+l*w,y+gi];
    if(m.so){g.fillStyle=s;g.beginPath();g.ellipse(x*R,(y-h*.5)*R,w*1.15*R,h*1.05*R,0,0,7);g.fill();}
    if(cie){const k=(m.rie||m.gui?1:-1)*w*.62;if(!m.rie){g.fillStyle=m.so?'#8f8590':'#cfc4bd';g.beginPath();g.ellipse(x*R,y*R,w*R,w*.62*R,0,0,7);g.fill();}L([[-w,k*.5],[-w*.5,-k*.4],[0,-k*.7],[w*.5,-k*.4],[w,k*.5]],.013);if(k<0)for(const u of [-.5,0,.5])L([[w*u,w*.4],[w*u*1.25,w*.75]],.006);}
    else {
      const via=()=>{g.beginPath();g.moveTo(a[0]*R,a[1]*R);g.quadraticCurveTo(x*R,(y-h*1.75)*R,b[0]*R,b[1]*R);g.quadraticCurveTo(x*R,(y+h*(m.ale?.25:1.6))*R,a[0]*R,a[1]*R);};
      const r=w*(m.ir||.56),u=x+(m.dx||.1)*w,v=y+(m.dy||0)*h;g.fillStyle='#fffdf4';via();g.fill();g.save();g.clip();g.fillStyle=col;g.beginPath();g.arc(u*R,v*R,r*R,0,7);g.fill();g.fillStyle='#17120f';g.beginPath();g.arc(u*R,v*R,r*.46*R,0,7);g.fill();g.fillStyle='#fff';g.fillRect((u+r*.15)*R,(v-r*.6)*R,r*.4*R,r*.4*R);
      if(m.pa){g.fillStyle='#c99a7c';g.fillRect((x-w*1.2)*R,(y-h*1.2)*R,w*2.4*R,h*(.35+m.pa)*R);}g.restore();
      const t=m.pa?y-h*(.85-m.pa):y-h*.88;line(g,R,[a,[x-l*w*.45,m.pa?t:y-h*.7],[x,t],[x+l*w*.45,m.pa?t:y-h*.66+gi*.4],b],.011);
      if(m.ps)for(const [p,q] of [[.35,.75],[.7,.45],[1,0]])L([[w*p,-h*q+gi*p],[w*(p+.32),-h*q-.018+gi*p]],.007);
      if(m.ale)L([[-w,0],[0,h*.13],[w,0]],.008);if(m.oj||m.rie)L(m.ale?[[-w*.75,h*.72],[0,h*.52],[w*.8,h*.7]]:[[-w*.8,h*1.15],[0,h*1.55],[w*.85,h*1.05]],.007,'#8a6a78');
      if(m.la){g.fillStyle='#6fa8c4';g.beginPath();g.ellipse((x+l*w*.5)*R,(y+h*1.25)*R,.0085*R,.015*R,0,0,7);g.fill();}
    }
    const al=m.alta&&l>0?.028:0,[i,e,gr]=m.cj,cy=-Math.max(h,.018);L([[-w*1.05,cy-i-al*.6+.012],[w*.1,cy-(i+e)/2-al],[w*1.2,cy-e-al*.7+.012]],gr);
  };
  return {
    cara:(n,p)=>({box:[.52,.5,.24,.4],draw:(g,R)=>{put(g,[[-.07,.08],[-.06,-.06],[.07,-.06],[.08,.08]],'#c9c4be',{shadow:0});put(g,FACE[n],'#ffffff',{seed:n+3,dots:.3,dotScale:.55+n%3*.18});put(g,[[-.16,-.2],[-.115,-.235],[-.095,-.18],[-.13,-.13]],'#e6dcd4',{shadow:1,seed:n});}}),
    fina:n=>({box:[.52,.5,.24,.4],draw:g=>{put(g,[[-.055,.08],[-.05,-.06],[.055,-.06],[.065,.08]],'#c9c4be',{shadow:0});put(g,FINA[n].lado,'#ffffff',{seed:n+3,dots:.1,dotScale:.4});}}),
    ojos:(n,ges='')=>({box:[.42,.2,.19,.34],draw:(g,R)=>{
      if(n>=VIEJOS){const k=n-VIEJOS,q=Math.floor(k/MIRADAS.length),v=q%2,b=MIRADAS[k%MIRADAS.length],m=q>4?{...b,ps:1,so:b.so||(k*3+q)%4===0}:q>1&&(k*3+q)%4===0?{...b,so:1}:b,w=.036+(k*7%5)*.0022+(m.ir===.42?.004:0),col=IRIS[(k*7+q*5)%IRIS.length],d=k%13===6?IRIS[(k*7+q*5+9)%IRIS.length]:col,s=SOMBRAS[q%SOMBRAS.length];put(g,[[-.108-v*.012,-.318+v*.01],[.158,-.312-v*.012],[.162+v*.012,-.172],[-.098,-.176+v*.008]],papelOjos(n),{seed:n+60,shadow:1.8,amp:1.1,step:7,dots:.14,dotScale:.4});const e=gesticula(m,ges,n);mirada(g,R,.087,-.232,w,e,1,col,s,ges==='contenta'&&n%3===0);mirada(g,R,-.024,-.232,w*.94,e,-1,d,s,ges==='contenta'&&n%3===0);return;}
      const w=.03+n%3*.006,y=-.232,q=((n*37)%11)/11;
      put(g,[[-.105-q*.03,-.3+q*.02],[.15+q*.03,-.305],[.155+q*.02,-.185],[-.09,-.18+q*.012]],papelOjos(n),{seed:n+60,shadow:1.8,amp:1.1,step:7,dots:.16,dotScale:.4});
      if(ges){const e=gesticula({h:.8,cj:[.024,.03,.012+n%3*.002]},ges,n),i=IRIS[(n*5+1)%IRIS.length],k=n+(n%4===3?1:0),z=ges==='contenta'&&n%3===0;mirada(g,R,.085,y,w+.003,e,1,i,'',z);mirada(g,R,-.022,y,w,e,-1,IRIS[(k*5+1)%IRIS.length],'',z);return;}
      eye(g,R,.085,y,w,n,q);eye(g,R,-.022,y+(q-.5)*.012,w*(.86+q*.4),n+(n%4===3?1:0),q);if(n%7===3)line(g,R,[[-.05,-.195],[.12,-.193]],.005,'#a4746a');}}),
    cierre:n=>({box:[.42,.2,.19,.34],draw:(g,R)=>{
      const j=n-20,m=n<20?MIRADAS[n]:{cj:[.022+j%2*.004,.028,.012+j%3*.004]},w=n<20?.041:.036,gui=!!m.gui;put(g,[[-.114,-.313],[.158,-.316],[.166,-.174],[-.096,-.174]],'#ffffff',{seed:n+160,shadow:1.8,amp:1.1,step:7,dots:.14,dotScale:.4});
      mirada(g,R,n<20?.087:.085,-.232,w,m,1,'#4a3426','#8f8590',!gui);mirada(g,R,-.023,-.232,w*.94,m,-1,'#4a3426','#8f8590',true);}}),
    boca:n=>({box:[.32,.2,.08,.15],draw:(g,R)=>{
      const k=n%6,i=labio(n),c=LABIOS[i];put(g,[[-.02,-.115],[.15,-.12],[.155,-.045],[-.01,-.04]],papelBoca(i),{seed:n+90,shadow:1.4,amp:1,step:7,dots:.18,dotScale:.4});
      if(k===0)line(g,R,[[.02,-.08],[.07,-.074],[.13,-.085]],.017,c);if(k===1){g.fillStyle=c;g.beginPath();g.ellipse(.075*R,-.08*R,.052*R,.024*R,0,0,7);g.fill();line(g,R,[[.025,-.08],[.125,-.08]],.005);}
      if(k===2){g.fillStyle='#7a2a26';g.beginPath();g.moveTo(.015*R,-.1*R);g.lineTo(.14*R,-.103*R);g.lineTo(.08*R,-.05*R);g.fill();g.fillStyle='#fff';g.fillRect(.03*R,-.1*R,.095*R,.017*R);line(g,R,[[.015,-.1],[.14,-.103],[.08,-.05],[.015,-.1]],.012,c);}
      if(k===3)line(g,R,[[.02,-.068],[.07,-.085],[.13,-.07]],.017,c);if(k===4){g.fillStyle=c;g.beginPath();g.ellipse(.075*R,-.08*R,.034*R,.022*R,0,0,7);g.fill();line(g,R,[[.043,-.08],[.107,-.08]],.004);}if(k===5)line(g,R,[[.015,-.09],[.05,-.07],[.1,-.068],[.14,-.095]],.018,c);}}),
    grito:n=>({box:[.34,.26,.09,.18],draw:(g,R)=>{put(g,[[-.03,-.135],[.155,-.14],[.16,-.02],[-.01,-.012]],papelBoca(n),{seed:n+120,shadow:1.6,amp:1.1,step:7,dots:.16,dotScale:.4});g.fillStyle='#5a1f1d';g.strokeStyle=LABIOS[n];g.lineWidth=.014*R;g.beginPath();g.ellipse(.072*R,-.077*R,(.05+n%2*.012)*R,(.042-n%3*.005)*R,0,0,7);g.fill();g.stroke();g.fillStyle='#fffaf0';g.fillRect(.038*R,-.112*R,.07*R,.018*R);g.fillStyle='#c9574c';g.beginPath();g.ellipse(.075*R,-.052*R,.028*R,.012*R,0,0,7);g.fill();}}),
    coro:n=>({box:[.34,.26,.09,.18],draw:(g,R)=>{put(g,[[-.02,-.125],[.15,-.13],[.155,-.03],[-.005,-.025]],papelBoca(n),{seed:n+150,shadow:1.5,amp:1,step:7,dots:.17,dotScale:.4});g.fillStyle='#5a1f1d';g.strokeStyle=LABIOS[n];g.lineWidth=.016*R;g.beginPath();g.ellipse(.078*R,-.077*R,(.024+n%2*.006)*R,(.025+n%3*.004)*R,0,0,7);g.fill();g.stroke();}}),
    risa:n=>({box:[.34,.26,.09,.18],draw:(g,R)=>{put(g,[[-.03,-.13],[.165,-.137],[.165,-.022],[-.012,-.015]],papelBoca(n),{seed:n+180,shadow:1.6,amp:1.1,step:7,dots:.16,dotScale:.4});const y=n%2*.006;g.fillStyle='#5a1f1d';g.strokeStyle=LABIOS[n];g.lineWidth=.014*R;g.lineJoin='round';const boca=()=>{g.beginPath();g.moveTo(-.002*R,-.108*R);g.quadraticCurveTo(.073*R,-.088*R,.146*R,-.112*R);g.quadraticCurveTo(.128*R,(-.026-y)*R,.075*R,(-.028-y)*R);g.quadraticCurveTo(.02*R,(-.028-y)*R,-.002*R,-.108*R);};boca();g.fill();g.save();g.clip();g.fillStyle='#fffaf0';g.fillRect(-.01*R,-.12*R,.17*R,(.04+n%3*.004)*R);g.fillStyle='#c9574c';g.beginPath();g.ellipse(.078*R,(-.032-y)*R,.034*R,.014*R,0,0,7);g.fill();g.restore();boca();g.stroke();}}),
    susto:n=>({box:[.34,.26,.09,.18],draw:(g,R)=>{put(g,[[-.022,-.125],[.155,-.128],[.158,-.028],[-.012,-.022]],papelBoca(n),{seed:n+210,shadow:1.5,amp:1,step:7,dots:.17,dotScale:.4});g.strokeStyle=LABIOS[n];g.lineWidth=.014*R;g.lineJoin='round';g.beginPath();g.moveTo(.014*R,-.05*R);g.quadraticCurveTo(.03*R,-.108*R,.075*R,-.106*R);g.quadraticCurveTo(.12*R,-.108*R,.136*R,-.052*R);g.quadraticCurveTo(.106*R,-.066*R,.075*R,-.056*R);g.quadraticCurveTo(.044*R,-.066*R,.014*R,-.05*R);g.fillStyle=n%2?'#fffaf0':'#5a1f1d';g.fill();g.stroke();if(n%2){line(g,R,[[.03,-.078],[.055,-.084],[.075,-.077],[.097,-.084],[.12,-.078]],.005);for(const x of [.052,.075,.098])line(g,R,[[x,-.1],[x,-.064]],.004);}}}),
    nariz:n=>({box:[.24,.2,.0,.24],draw:g=>put(g,[[[.09,-.21],[.2,-.14],[.1,-.125]],[[.1,-.22],[.23,-.15],[.21,-.12],[.1,-.13]],[[.1,-.2],[.17,-.165],[.18,-.125],[.09,-.13]],[[.09,-.22],[.22,-.17],[.13,-.125]],[[.11,-.2],[.2,-.13],[.11,-.115]],[[.1,-.21],[.16,-.2],[.21,-.13],[.1,-.12]],[[.1,-.19],[.155,-.15],[.1,-.135]]][n],'#f1e7de',{seed:n,shadow:1.6,dots:.3,dotScale:.4})}),
    pelo:k=>({box:[.72,.95,.42,.64],draw:g=>{
      const o={text:.16,textScale:.5,seed:hash(k)};
      if(k==='rizos')put(g,[[-.22,-.08],[-.28,-.2],[-.24,-.3],[-.27,-.4],[-.14,-.43],[-.1,-.52],[.02,-.47],[.12,-.51],[.17,-.41],[.25,-.36],[.16,-.27],[-.04,-.27],[-.09,-.1]],'#ffffff',{...o,...CURLS});
      else if(k==='afro')put(g,[[-.24,-.06],[-.35,-.2],[-.34,-.4],[-.2,-.56],[.02,-.6],[.2,-.53],[.29,-.37],[.2,-.27],[-.03,-.27],[-.1,-.08]],'#ffffff',{...o,...CURLS});
      else if(k==='coleta'){put(g,TAIL,'#d8d8d8',o);put(g,HAIR.corto,'#ffffff',o);}else if(k==='moño'){put(g,BUN,'#e0e0e0',o);put(g,HAIR.corto,'#ffffff',o);}
      else if(k==='trenzas'){put(g,HAIR.corto,'#ffffff',o);for(let i=0;i<3;i++)put(g,[[-.24+i*.07,-.2],[-.19+i*.07,-.2],[-.18+i*.05,.16-i*.05],[-.25+i*.05,.15-i*.05]],['#e8e8e8','#ffffff','#d0d0d0'][i],o);}
      else if(k==='trenza'){put(g,HAIR.pixie,'#ffffff',o);for(let i=0;i<5;i++)put(g,[[-.17+i*.022,-.14+i*.085],[-.075+i*.022,-.14+i*.085],[-.085+i*.022,-.045+i*.085],[-.155+i*.022,-.045+i*.085]],i%2?'#ffffff':'#d4d4d4',o);}
      else if(k==='coletas'){for(const x of [-.3,.0])put(g,[[x+.06,-.4],[x-.05,-.42],[x-.09,-.28],[x+.01,-.24],[x+.08,-.33]],'#dedede',o);put(g,HAIR.flequillo,'#ffffff',o);}
      else put(g,HAIR[k]||HAIR.corto,'#ffffff',k==='rapado'?{...o,dots:.4}:o);}}),
    barba:n=>({box:[.44,.34,.2,.18],draw:g=>{const o={text:.12,seed:n};if(n===0)put(g,[[-.15,-.12],[-.02,-.1],[.14,-.045],[.14,.02],[.04,.08],[-.1,.03]],'#ffffff',o);if(n===1)put(g,[[-.15,-.14],[-.05,-.06],[.13,-.04],[.12,.05],[.05,.17],[-.08,.08]],'#ffffff',o);if(n===2)put(g,[[.02,-.135],[.17,-.14],[.195,-.095],[.1,-.11],[.02,-.09]],'#ffffff',{shadow:1});if(n===3)put(g,[[.02,-.045],[.13,-.05],[.1,.05],[.05,.05]],'#ffffff',o);}}),
    gorro:k=>({box:[.8,1.15,.42,.95],draw:g=>{put(g,HATS[k],'#ffffff',{seed:hash(k),text:.2,textScale:.5,dots:k==='pañuelo'||k==='cucurucho'?.35:0});if(k==='casco')put(g,[[-.03,-.5],[.04,-.51],[.06,-.3],[-.02,-.3]],'#dcdcdc',{shadow:0});if(k==='sombrero'||k==='chistera')put(g,[[-.165,-.36],[.145,-.38],[.145,-.32],[-.165,-.3]],'#8a8078',{shadow:0});}}),
    auriculares:()=>({box:[.5,.4,.24,.5],draw:(g,R)=>{g.strokeStyle=INK;g.lineWidth=.028*R;g.beginPath();g.arc(-.02*R,-.26*R,.185*R,Math.PI*1.02,Math.PI*1.8);g.stroke();put(g,[[-.17,-.28],[-.08,-.29],[-.07,-.15],[-.16,-.14]],'#c9473b',{shadow:1.5});}}),
    gafas:n=>({box:[.42,.2,.2,.33],draw:(g,R)=>{g.strokeStyle=INK;g.lineWidth=.016*R;if(n===0){g.strokeRect(.035*R,-.275*R,.105*R,.082*R);g.strokeRect(-.075*R,-.275*R,.095*R,.082*R);}else if(n===1){for(const x of [-.028,.09]){g.beginPath();g.arc(x*R,-.232*R,.05*R,0,7);g.stroke();}}else {put(g,[[-.08,-.275],[.15,-.28],[.13,-.195],[.045,-.2],[.03,-.23],[.01,-.2],[-.07,-.198]],INK,{shadow:1});}line(g,R,[[-.075,-.24],[-.155,-.25]],.012);}}),
    antifaz:(cie='')=>({box:[.42,.24,.18,.35],draw:(g,R)=>{put(g,[[-.12,-.3],[.02,-.28],[.17,-.33],[.16,-.2],[.05,-.185],[.02,-.205],[-.06,-.18],[-.12,-.21]],'#ffffff',{shadow:2,dots:.25});for(const x of [-.03,.09]){const u=cie==='contenta'?-1:1,sus=cie==='asustada';if(cie==='C'||u<0){line(g,R,[[x-.03,-.236-u*.005],[x,-.236+u*.006],[x+.03,-.236-u*.005]],.012);continue;}g.fillStyle='#fffdf4';g.beginPath();g.ellipse(x*R,-.238*R,.03*R,(sus?.029:.017)*R,0,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc((x+(cie==='mira'?-.014:.006))*R,-.238*R,(sus?.009:.012)*R,0,7);g.fill();}}}),
    tapado:(cie='')=>({box:[.66,.78,.34,.54],draw:(g,R)=>{put(g,[[-.27,.12],[-.29,-.26],[-.15,-.46],[.07,-.47],[.2,-.33],[.23,-.18],[.16,.02],[.06,.12]],'#ffffff',{text:.18,seed:5});put(g,[[-.13,-.3],[.17,-.31],[.19,-.17],[-.1,-.165]],'#8a8488',{shadow:0,seed:6});put(g,[[-.1,-.275],[.165,-.28],[.17,-.2],[-.09,-.195]],CREAM,{shadow:0,seed:7});for(const x of [-.02,.095]){g.fillStyle=INK;ojoTapado(g,R,x,x<.03?-1:1,cie,()=>line(g,R,[[x-.04,-.268],[x+.035,-.255]],.012));}}}),
    antidisturbios:()=>({box:[.86,.9,.42,.66],draw:(g,R)=>{const c={clean:true};put(g,[[-.12,.06],[-.13,-.3],[.12,-.32],[.17,-.2],[.14,.05]],'#2a3038',c);put(g,[[-.29,.1],[-.3,-.3],[-.21,-.49],[.04,-.55],[.23,-.45],[.29,-.31],[.04,-.31],[-.05,-.1],[-.02,.1]],'#2f4157',{...c,text:.1});put(g,[[-.25,-.28],[-.18,-.44],[.02,-.49],[.1,-.45],[-.08,-.38],[-.17,-.24]],'#55636f',{...c,shadow:0});put(g,[[-.02,-.33],[.29,-.32],[.3,-.05],[.22,.03],[.05,.02]],'#171d25',{...c,shadow:1});put(g,[[.07,-.29],[.17,-.29],[.11,-.07],[.05,-.08]],'#6f8a9c',{...c,shadow:0});put(g,[[-.26,-.41],[.25,-.42],[.27,-.36],[-.28,-.35]],'#dfe3cf',{...c,shadow:0});put(g,[[.03,.0],[.24,-.0],[.2,.11],[.04,.12]],'#55636f',c);}})
  };
}
const DE_PUNTA=new Set(['punta','cresta']),CLAROS=new Set(['#b98a4a','#e3b75c','#a49b8b','#d8d0bf']);
const HAIRMAP={pelo:'corto',gorra:'corto',boina:'entradas',casco:'corto',sombrero:'corto',pañuelo:'melena',velo:'corto',capucha:'corto'};
export function cabeza(id,tipo,c={}){
  const T=TIPOS[tipo]||TIPOS.vecindario,h=hash('h'+id),n=(k,m)=>Math.floor((((h>>>k)^(h*2654435761>>>(k%13)))>>>0)%m),f=k=>n(k,1000)/1000,L=c.look||{},age=c.age||35;
  if(T.covered||(L.extra||'').includes('tapado'))return {fijo:'tapado',tint:T.pal[n(3,T.pal.length)]};
  const hat0={gorra:1,boina:1,casco:1,sombrero:1,pañuelo:1,velo:1,capucha:1}[L.hair]?L.hair:'',named=!!L.hair&&!c.extra;
  const aire=c.aire||(c.kid?'peque':f(24)<.24?'andro':c.fem===true?'fem':c.fem===false?'masc':''),suave=aire&&aire!=='masc',barbudo=c.fem===false&&aire!=='andro';
  const pool=aire==='andro'&&!named?['bob','media','pixie','cortina','lado','rapado','rizos','afro','flequillo','tupe','casquete','punta','coleta','cortina','pixie']:c.kid?['flequillo','coletas','rizos','corto','punta','casquete','trenzas']:c.fem===true?['melena','larga','suelta','ondas','fleca','trenza','suelta','ondas','bob','coleta','trenzas','moño','rizos','afro','flequillo']:c.fem===false?['corto','lado','rapado','tupe','cresta','punta','calva','entradas','casquete','rizos','afro','media']:HAIRS;
  let hat='';const r=f(5);let q=0;for(const [k,v] of Object.entries(T.hats)){q+=v;if(!hat&&r<q)hat=k;}
  if(id==='ferrer'||tipo==='policia')hat='gorra';else if(named)hat=hat0;else if(!hat&&c.fem&&!c.kid&&n(17,14)===0)hat='velo';
  const old=age>60,hair=named?HAIRMAP[L.hair]||(L.hair==='calva'?'calva':L.hair):old&&c.fem===false&&f(9)<.5?['calva','entradas'][n(4,2)]:pool[n(7,pool.length)];
  const mira=n(6,BASE),gesto=mira<VIEJOS?-1:(mira-VIEJOS)%20,elige=(l,k)=>l[n(k,l.length)],mismas=l=>{const q=l.filter(o=>o>=BASE&&gesto===(o-VIEJOS)%20);return q.length?q:l;};
  const ojos=aire==='fem'?elige(mismas(CON_PESTANAS),6):suave&&!distinto(mira)?elige(SIN_PESTANAS,6):mira,boca=aire==='fem'?elige(PINTADAS,8):n(8,MOUTHS);
  const cab={cara:suave?'.fina'+n(2,FINA.length):n(2,FACE.length),piel:L.hair&&named?L.skin:PIELES[n(1,PIELES.length)],ojos,cierre:cierreDe(ojos),papel:papelOjos(ojos),boca,grito:labio(boca),nariz:c.kid?6:n(11,NOSES),pelo:hat==='velo'||hat==='capucha'||hat==='pañuelo'?'':hair,peloC:named?L.hairC:old?PELOS[6+n(12,2)]:!c.kid&&age<34&&f(13)<.14?FANTASIA[n(14,4)]:PELOS[n(12,6)],
    barba:named?((L.extra||'').includes('barba')?0:(L.extra||'').includes('bigote')?2:-1):barbudo&&age>21&&f(15)<.42?n(16,4):-1,gafas:named?((L.extra||'').includes('gafas')?0:-1):f(18)<.2?n(19,3):-1,gorro:hat==='auriculares'?'':hat,gorroC:hat==='velo'||hat==='pañuelo'?['#8a9a78','#c9a04a','#a86a72','#7f98a8'][n(20,4)]:tipo==='policia'&&id!=='ferrer'?'#1d3d5b':named?L.hairC:T.pal[n(21,T.pal.length)],antifaz:!named&&!!T.mask&&f(22)<T.mask,antifazC:T.pal[n(23,T.pal.length)],cascos:hat==='auriculares'};
  if(!named&&DE_PUNTA.has(cab.pelo)&&(tipo==='policia'||CLAROS.has(cab.peloC)))cab.pelo='corto';
  Object.assign(cab,PROPIAS[id]);cab.cierre=cierreDe(cab.ojos);cab.papel=papelOjos(cab.ojos);cab.grito=labio(cab.boca);return cab;
}
export const combinaciones=()=>FACE.length*PIELES.length*EYES*MOUTHS*NOSES*HAIRS.length*PELOS.length;
