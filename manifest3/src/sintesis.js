export const SR=32000;
const TAU=Math.PI*2;
export const azar=n=>()=>{n=(n+0x6D2B79F5)|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const entre=(r,a,b)=>a+(b-a)*r();
export const lienzo=(dur,sr=SR)=>new Float32Array(Math.round(dur*sr));
export function filtro(tipo,f,q=.7,sr=SR){
  let b0,b1,b2,a1,a2,x1=0,x2=0,y1=0,y2=0;
  const pon=(f,q)=>{
    const w=TAU*Math.min(f,sr*.45)/sr,c=Math.cos(w),l=Math.sin(w)/(2*q),n=1/(1+l);
    if(tipo==='banda'){b0=l*n;b1=0;b2=-l*n;}else if(tipo==='agudos'){b0=b2=(1+c)/2*n;b1=-(1+c)*n;}else{b0=b2=(1-c)/2*n;b1=(1-c)*n;}
    a1=-2*c*n;a2=(1-l)*n;
  };
  pon(f,q);
  const pasa=x=>{const y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;return y;};
  pasa.pon=pon;return pasa;
}
const ONDAS={seno:p=>Math.sin(TAU*p),triangulo:p=>1-4*Math.abs(((p+.25)%1)-.5),sierra:p=>{let v=0;for(let k=1;k<8;k++)v+=Math.sin(TAU*p*k)/k;return v*.6;}};
export function tono(b,{t=0,dur=.3,f=440,hasta=f,a=.5,onda='seno',ataque=.004,caida=4}){
  const i0=Math.round(t*SR),n=Math.round(dur*SR),g=ONDAS[onda];let p=0;
  for(let i=0;i<n&&i0+i<b.length;i++){const u=i/n;p+=f*Math.pow(hasta/f,u)/SR;b[i0+i]+=a*g(p%1)*Math.min(1,i/(ataque*SR))*Math.exp(-caida*u)*Math.min(1,(1-u)*12);}
}
export function ruido(b,r,{t=0,dur=.2,a=.5,f=2000,hasta=f,q=.8,tipo='banda',ataque=.002,caida=5}){
  const i0=Math.round(t*SR),n=Math.round(dur*SR),h=filtro(tipo,f,q);
  for(let i=0;i<n&&i0+i<b.length;i++){const u=i/n;if(f!==hasta&&i%64===0)h.pon(f*Math.pow(hasta/f,u),q);b[i0+i]+=a*h(r()*2-1)*Math.min(1,i/(ataque*SR))*Math.exp(-caida*u)*Math.min(1,(1-u)*12);}
}
export function golpe(b,r,{t=0,modos,a=.5,suelto=.02}){for(const [f,v,d] of modos)tono(b,{t,dur:d,f:f*entre(r,1-suelto,1+suelto),a:a*v,caida:6,ataque:.0008});}
export function nivela(b,pico=.89){let m=0;for(let i=0;i<b.length;i++)m=Math.max(m,Math.abs(b[i]));if(m)for(let i=0;i<b.length;i++)b[i]*=pico/m;return b;}
export function iguala(b,db,n=b.length){let m=0,e=0;for(const v of b){m=Math.max(m,Math.abs(v));e+=v*v;}const g=m?Math.min(.95/m,Math.pow(10,db/20)/Math.sqrt(e/n)):0;for(let i=0;i<b.length;i++)b[i]*=g;return b;}
const pieza=(dur,f,variantes=1)=>({dur,variantes,hacer:r=>{const b=lienzo(dur);f(b,r);return nivela(b);}});
const notas=(l,paso,dur,onda='triangulo')=>b=>l.forEach((f,i)=>{tono(b,{t:i*paso,dur,f,a:.5,onda,caida:5});tono(b,{t:i*paso,dur:dur*.6,f:f*2.01,a:.12,caida:7});});
const tipo=(b,r,t,a=.6)=>{ruido(b,r,{t,dur:.03,a,f:2600,q:1.2});tono(b,{t,dur:.06,f:190,hasta:120,a:a*.7,caida:5});};
const hoja=(b,r,t,dur,a)=>{for(let i=0;i<9;i++)ruido(b,r,{t:t+r()*dur*.7,dur:entre(r,.02,.08),a:a*entre(r,.3,1),f:entre(r,1800,6500),q:1.1});ruido(b,r,{t,dur,a:a*.5,f:3000,hasta:5200,q:.6,ataque:dur*.3,caida:3});};
const lata=(b,r,t,f,a=.6)=>{golpe(b,r,{t,a,modos:[[f,1,.32],[f*1.83,.7,.22],[f*2.71,.5,.16],[f*4.13,.35,.1]]});ruido(b,r,{t,dur:.02,a:a*.6,f:4200,q:.8});};
const palma=(b,r,t,a=.6)=>{for(let i=0;i<3;i++)ruido(b,r,{t:t+i*.009,dur:i===2?.09:.014,a,f:entre(r,1150,1750),q:1.3,caida:6});};
export const RECETAS={
  papel:pieza(.28,(b,r)=>hoja(b,r,0,.24,.7),3),
  tecla:pieza(.09,(b,r)=>tipo(b,r,0),2),
  suma:pieza(.75,(b,r)=>{notas([392,523.3,659.3],.085,.5)(b);palma(b,r,.02,.18);palma(b,r,.19,.22);}),
  logro:pieza(1.25,(b,r)=>{for(let i=0;i<4;i++)tipo(b,r,i*.1,.3);notas([523.3,659.3,784,1046.5],.1,.75)(b);tono(b,{t:.42,dur:.8,f:2093,a:.16,caida:5});}),
  aviso:pieza(.6,notas([440,659.3],.12,.42)),
  malo:pieza(.7,(b,r)=>{tono(b,{dur:.6,f:138,hasta:62,a:.8,onda:'triangulo',caida:4});ruido(b,r,{dur:.18,a:.5,f:520,q:.8});tono(b,{t:.13,dur:.45,f:146,hasta:98,a:.35,onda:'sierra',caida:5});}),
  escudo:pieza(.36,(b,r)=>{tono(b,{dur:.26,f:96,hasta:58,a:.8});golpe(b,r,{a:.35,modos:[[310,1,.14],[705,.6,.09],[1180,.4,.06]],suelto:.06});ruido(b,r,{dur:.09,a:.8,f:900,q:.7});},3),
  silbato:pieza(.62,(b,r)=>{let p=0,h=filtro('banda',2700,2);for(let i=0;i<b.length;i++){const u=i/SR,e=Math.min(1,u/.02)*Math.min(1,(.6-u)/.05);p+=(2650+130*Math.sin(TAU*31*u))/SR;b[i]=Math.max(0,e)*(.6*Math.sin(TAU*p)*(.7+.3*Math.sin(TAU*31*u))+.35*h(r()*2-1));}},2),
  bocina:pieza(1,(b,r)=>{for(const [f,a] of [[392,.5],[466,.4]]){let p=0;const h=filtro('graves',2600,1.4);for(let i=0;i<b.length;i++){const u=i/SR,e=Math.min(1,u/.03)*Math.min(1,Math.max(0,(.9-u)/.08));p=(p+f*(1+.004*Math.sin(TAU*5.5*u))/SR)%1;b[i]+=a*e*h(p<.42?1:-1);}}ruido(b,r,{dur:.9,a:.05,f:3000,caida:1});}),
  claxon:pieza(.5,b=>{for(const f of [349,440])tono(b,{dur:.45,f,a:.4,onda:'sierra',caida:.6,ataque:.012});},1),
  bote:pieza(1.25,(b,r)=>{for(let i=0;i<4;i++)ruido(b,r,{t:i*.06,dur:.03,a:.5,f:1300,q:4});ruido(b,r,{t:.32,dur:.8,a:.7,f:5200,hasta:6400,q:.5,ataque:.05,caida:1});ruido(b,r,{t:.32,dur:.8,a:.3,f:9000,q:.7,ataque:.04,caida:1});},2),
  brocha:pieza(.95,(b,r)=>{for(const t of [0,.3,.58])ruido(b,r,{t,dur:.3,a:.6,f:900,hasta:2300,q:.6,ataque:.08,caida:2.4});hoja(b,r,.6,.25,.25);},2),
  tiza:pieza(1.1,(b,r)=>{let t=0;while(t<.95){const d=entre(r,.06,.17);ruido(b,r,{t,dur:d,a:entre(r,.3,.7),f:entre(r,2600,3900),q:3,ataque:.01,caida:1.6});t+=d+entre(r,.02,.07);}},2),
  camara:pieza(.26,(b,r)=>{tipo(b,r,0,.7);ruido(b,r,{t:.05,dur:.1,a:.25,f:5200,q:.7,caida:2});tipo(b,r,.13,.5);}),
  tela:pieza(.7,(b,r)=>{for(const t of [0,.17,.31])ruido(b,r,{t,dur:.26,a:.7,f:420,hasta:1300,q:.7,ataque:.05,caida:3});},2),
  cristal:pieza(1.5,(b,r)=>{ruido(b,r,{dur:.13,a:.9,f:3800,q:.4});tono(b,{dur:.12,f:160,hasta:70,a:.6});for(let i=0;i<34;i++){const t=.02+Math.pow(r(),1.7)*1.05;golpe(b,r,{t,a:entre(r,.06,.32)*(1-t*.6),modos:[[entre(r,2300,7200),1,entre(r,.05,.24)],[entre(r,5200,11000),.5,.06]]});}},2),
  contenedor:pieza(1.3,(b,r)=>{for(const [t,a] of [[0,.8],[.33,.5],[.52,.7]]){golpe(b,r,{t,a,modos:[[78,1,.5],[163,.7,.4],[291,.5,.3],[618,.3,.2],[1040,.2,.12]],suelto:.05});ruido(b,r,{t,dur:.14,a:a*.7,f:700,q:.6});}ruido(b,r,{t:.05,dur:.42,a:.35,f:480,hasta:900,q:1.5,ataque:.1,caida:1});}),
  llamarada:pieza(1.4,(b,r)=>{ruido(b,r,{dur:1.3,a:.9,f:260,hasta:900,q:.5,ataque:.14,caida:2.6});ruido(b,r,{t:.1,dur:1,a:.3,f:2200,q:.5,ataque:.2,caida:3});for(let i=0;i<16;i++)ruido(b,r,{t:.2+r(),dur:.02,a:entre(r,.2,.6),f:entre(r,1200,4200),q:1.5});}),
  lanzar:pieza(.42,(b,r)=>ruido(b,r,{dur:.38,a:.8,f:500,hasta:1900,q:1.6,ataque:.16,caida:2}),2),
  golpeSeco:pieza(.25,(b,r)=>{tono(b,{dur:.2,f:170,hasta:80,a:.8});ruido(b,r,{dur:.06,a:.7,f:1100,q:.7});},3),
  pelotazo:pieza(.5,(b,r)=>{ruido(b,r,{dur:.05,a:.9,f:1500,q:.6});tono(b,{dur:.22,f:150,hasta:54,a:.9,caida:5});ruido(b,r,{t:.03,dur:.4,a:.3,f:620,hasta:260,q:.6,caida:4});},3),
  gases:pieza(1.8,(b,r)=>{golpe(b,r,{a:.4,modos:[[620,1,.12],[1410,.5,.08]],suelto:.05});ruido(b,r,{t:.08,dur:1.7,a:.7,f:4200,hasta:3000,q:.5,ataque:.1,caida:1.6});},2),
  caida:pieza(.5,(b,r)=>{tono(b,{dur:.35,f:92,hasta:46,a:.9});ruido(b,r,{dur:.2,a:.5,f:340,q:.6});ruido(b,r,{t:.12,dur:.3,a:.25,f:1500,q:.6,ataque:.05});}),
  ovni:pieza(2.2,b=>{let p=0;for(let i=0;i<b.length;i++){const u=i/SR,f=620+230*Math.sin(TAU*.9*u)+24*Math.sin(TAU*6.5*u);p+=f/SR;b[i]=.6*Math.sin(TAU*p)*Math.min(1,u/.15)*Math.min(1,(2.2-u)/.5);}}),
  boton:pieza(.3,(b,r)=>{tipo(b,r,0,.8);ruido(b,r,{t:.03,dur:.25,a:.12,f:3000,q:.4,caida:3});}),
  acople:pieza(.55,(b,r)=>{ruido(b,r,{dur:.04,a:.4,f:1800});tono(b,{t:.03,dur:.5,f:1480,hasta:1530,a:.3,ataque:.12,caida:3});}),
  walkie:pieza(.34,(b,r)=>{ruido(b,r,{dur:.1,a:.55,f:2100,q:.9,caida:1});tono(b,{t:.09,dur:.05,f:1180,a:.35,caida:2});ruido(b,r,{t:.14,dur:.17,a:.32,f:1700,q:1.4,caida:3});},2),
  megafono:pieza(.55,(b,r)=>{ruido(b,r,{dur:.04,a:.4,f:1800});tono(b,{t:.03,dur:.45,f:940,hasta:965,a:.3,onda:'triangulo',ataque:.08,caida:3});}),
  flor:pieza(.9,b=>notas([659.3,784,987.8],.13,.6,'seno')(b)),
  aplauso:pieza(4.4,(b,r)=>{for(let i=0;i<420;i++){const t=Math.pow(r(),1.35)*4.1;palma(b,r,t,entre(r,.12,.5)*Math.min(1,t/.35+.2)*(1-t/4.6));}for(let i=0;i<4;i++){const t=entre(r,.3,2),f=entre(r,1900,2500);tono(b,{t,dur:.22,f,hasta:f*1.35,a:.22,ataque:.03,caida:1});tono(b,{t:t+.24,dur:.38,f:f*1.4,hasta:f*.85,a:.2,ataque:.03,caida:2});}}),
  palmas:pieza(.13,(b,r)=>palma(b,r,0),4),
  surdo:pieza(.75,(b,r)=>{tono(b,{dur:.7,f:84,hasta:56,a:.9,caida:3.6,ataque:.002});tono(b,{dur:.3,f:148,hasta:120,a:.25,caida:6});ruido(b,r,{dur:.03,a:.35,f:620,q:.7});},2),
  surdoAgudo:pieza(.6,(b,r)=>{tono(b,{dur:.55,f:112,hasta:78,a:.9,caida:4,ataque:.002});tono(b,{dur:.25,f:196,hasta:160,a:.25,caida:6});ruido(b,r,{dur:.03,a:.35,f:760,q:.7});},2),
  caja:pieza(.2,(b,r)=>{tono(b,{dur:.1,f:215,hasta:170,a:.4});ruido(b,r,{dur:.17,a:.8,f:3300,q:.4,caida:5});ruido(b,r,{dur:.1,a:.4,f:1500,q:.8});},4),
  tamborim:pieza(.1,(b,r)=>{golpe(b,r,{a:.7,modos:[[640,1,.07],[1130,.6,.05],[1790,.4,.04]]});ruido(b,r,{dur:.02,a:.7,f:3600});},3),
  ganza:pieza(.09,(b,r)=>ruido(b,r,{dur:.08,a:.8,f:7600,q:.7,ataque:.018,caida:3}),4),
  cacerola:pieza(.36,(b,r)=>lata(b,r,0,entre(r,640,1150)),6),
  berimbau:pieza(.55,(b,r)=>{const f=r()<.5?146.8:164.8;for(let k=1;k<9;k++)tono(b,{dur:.5/Math.sqrt(k),f:f*k*(1+.0006*k*k),a:.5/k,caida:4});ruido(b,r,{dur:.03,a:.25,f:2600});},4),
  chispa:pieza(.05,(b,r)=>ruido(b,r,{dur:.035,a:.8,f:entre(r,900,3800),q:1.4,caida:6}),5)
};
const bucle=(dur,f)=>({dur,bucle:true,variantes:1,hacer:r=>nivela(f(lienzo(dur),r))});
const cose=(b,sr,c=.5)=>{const n=b.length,m=Math.round(c*sr),s=b.slice(0,n-m);for(let i=0;i<m;i++){const u=i/m;s[i]=b[i]*Math.sqrt(u)+b[n-m+i]*Math.sqrt(1-u);}return s;};
Object.assign(RECETAS,{
  ciudad:bucle(4.5,(b,r)=>{const g=filtro('graves',170,.6),m=filtro('banda',420,.5);for(let i=0;i<b.length;i++){const n=r()*2-1,u=i/SR;b[i]=g(n)*(1+.35*Math.sin(TAU*u/4))*2.4+m(n)*.22*(1+.6*Math.sin(TAU*u/2+1));}return cose(b,SR);}),
  pasos:bucle(4.5,(b,r)=>{for(let i=0;i<150;i++){const t=r()*4.3,a=entre(r,.15,.6);ruido(b,r,{t,dur:entre(r,.04,.1),a,f:entre(r,260,900),q:.8,ataque:.008});if(r()<.3)ruido(b,r,{t:t+.02,dur:.07,a:a*.4,f:entre(r,2200,4200),q:.8,ataque:.02});}return cose(b,SR);}),
  sirena:bucle(4,b=>{let p=0;for(let i=0;i<b.length;i++){const u=i/SR,f=u%2<1?435:580;p=(p+f/SR)%1;b[i]=.6*ONDAS.sierra(p)*Math.min(1,(u%1)/.02,(1-u%1)/.02);}return b;}),
  brasa:bucle(3.5,(b,r)=>{const g=filtro('graves',380,.6);for(let i=0;i<b.length;i++)b[i]=g(r()*2-1)*.9;for(let i=0;i<70;i++)ruido(b,r,{t:r()*3.3,dur:entre(r,.008,.03),a:entre(r,.2,.9),f:entre(r,1100,4600),q:1.4});return cose(b,SR);})
});
export function aire(b,sr,cuanto,lado=0,dur=1.1){
  const n=b.length,peine=[.0297,.0371,.0411,.0437].map((s,i)=>{const d=Math.round((s+lado*.0007*(i+1))*sr);return {l:new Float32Array(d),d,g:Math.pow(10,-3*d/sr/dur),i:0,z:0};}),pasa=[.005,.0017].map(s=>{const d=Math.round((s+lado*.0003)*sr);return {l:new Float32Array(d),d,i:0};}),espera=Math.round(.018*sr),cerca=[[.023,.5],[.041,.36],[.067,.26]].map(([s,g])=>[Math.round((s+lado*.0011)*sr),g]),seco=Float32Array.from(b);
  for(let i=0;i<n;i++){
    const x=i<espera?0:seco[i-espera];let y=0;
    for(const p of peine){const s=p.l[p.i];p.z=s*.68+p.z*.32;p.l[p.i]=x+p.z*p.g;p.i=(p.i+1)%p.d;y+=s*.25;}
    for(const p of pasa){const s=p.l[p.i],v=y+s*.6;p.l[p.i]=v;y=s-v*.6;p.i=(p.i+1)%p.d;}
    for(const [d,g] of cerca)if(i>=d)y+=seco[i-d]*g;b[i]=seco[i]+y*cuanto;
  }
  const f=Math.round(.35*sr);for(let i=0;i<f;i++)b[n-1-i]*=Math.pow(i/f,1.5);return b;
}
export function calle(sr,dur=.85,r=azar(41)){
  const b=lienzo(dur,sr),g=filtro('graves',3400,.6,sr);for(let i=0;i<b.length;i++)b[i]=g(r()*2-1)*Math.pow(1-i/b.length,1.4)*Math.exp(-4.2*i/b.length);
  for(const [t,a] of [[.021,.7],[.037,.5],[.058,.42],[.083,.3]])b[Math.round(t*sr)]+=a;b[0]=0;return b;
}
