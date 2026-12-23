import {azar,entre,filtro,nivela,iguala,aire} from './sintesis.js';
export const SRV=16000;
export const PASO=.165;
export const LLANO={alto:1,largo:.86,llama:false,golpes:{pisoton:'x.......x.......',palmas:'....x.......x...'}};
const FORMANTES={a:[820,1280,2650],e:[520,1880,2600],i:[330,2280,3000],o:[520,960,2500],u:[360,780,2400]};
const LLANA={á:'a',é:'e',í:'i',ó:'o',ú:'u',ü:'u'},V='aeiouáéíóúü',FUERTE='aeoáéóíú';
export function silabas(texto){
  const out=[];
  for(const trozo of texto.toLowerCase().split(/[^a-záéíóúüñ ]+/)){
    let puestas=0;
    for(const palabra of trozo.split(' ')){
      const w=palabra.replace(/qu(?=[eiéí])/g,'k').replace(/gu(?=[eiéí])/g,'g').replace(/^h/,'').replace(/y$/,'i'),l=[];let antes='';
      for(let i=0;i<w.length;i++){
        if(!V.includes(w[i])){antes+=w[i];continue;}
        let n=w[i];while(i+1<w.length&&V.includes(w[i+1])&&!(FUERTE.includes(w[i])&&FUERTE.includes(w[i+1])))n+=w[++i];
        l.push({antes,n,acento:/[áéíóú]/.test(n)});antes='';
      }
      if(!l.length)continue;
      if(!l.some(q=>q.acento)){const k=l.length===1?(w.length>2||w==='no'?0:-1):/[aeiouns]$/.test(w)?l.length-2:l.length-1;if(l[k])l[k].acento=true;}
      for(const q of l){const v=[...q.n].map(c=>LLANA[c]||c),c=q.antes.slice(-1);out.push({de:v[0],a:v.at(-1),golpe:/[ptkbdgcvz]/.test(c),soplo:/[szjxf]|ch$/.test(q.antes),fuerte:q.acento,pausa:0});puestas++;}
    }
    if(puestas)out.at(-1).pausa=1;
  }
  return out;
}
export function compas(texto,paso=PASO){
  const l=[];let t=0;const s=silabas(texto);
  s.forEach((q,i)=>{const fin=i===s.length-1,n=fin?3:q.fuerte?2:1;l.push({...q,t:t*paso,d:n*paso,fin:q.pausa||fin});t+=n+(q.pausa&&!fin?1:0);});
  return {l,dur:Math.max(8,Math.ceil((t+1)/8)*8)*paso};
}
export function voz(b,l,{f0=200,garganta=1,desfase=0,a=.5,r=azar(1),salto=3.4,esfuerzo=1,largo=.86,apaga=0,ronca=1,lejos=0,sr=SRV}){
  const n=b.length,F=[0,1,2].map(k=>filtro('banda',FORMANTES.a[k]*garganta,[5,8,9][k],sr)),siseo=filtro('agudos',3000,.7,sr),tapa=filtro('graves',(1500+2600*esfuerzo)*(1-.6*lejos),.6,sr);
  const grito=entre(r,.4,2.2),aspero=Math.min(.6,entre(r,.05,.3)*esfuerzo*ronca),suelta=entre(r,1.5,5);let paseo=0,brillo=1;
  const vib=entre(r,4.6,6.2),fase=r()*6,deriva=entre(r,-.35,.35);let par=false,p=r(),amp=0,sop=0,tonoAhora=f0,G=[1,1,1].map((_,k)=>FORMANTES[l[0].de][k]);
  const ini=Math.round((l[0].t+desfase)*sr),fin=Math.round((l.at(-1).t+l.at(-1).d+desfase+.12+apaga)*sr);let k=0;
  for(let i=ini;i<fin;i++){
    if((i-ini)%32===0){
      const t=i/sr-desfase;while(k<l.length-1&&t>=l[k+1].t)k++;const q=l[k],u=(t-q.t)/q.d,dt=t-q.t;
      const va=u>.45?FORMANTES[q.a]:FORMANTES[q.de];for(let j=0;j<3;j++){G[j]+=(va[j]-G[j])*.09;F[j].pon(G[j]*garganta,[5,8,9][j]);}
      const baja=apaga&&q.fin?Math.min(1,Math.max(0,(dt-q.d*.45)/(q.d*.55+apaga))):0,fuera=dt<0||u>1&&!baja?0:baja?(q.fuerte?1:.74)*(.5+.5*Math.cos(Math.PI*baja))*(1-.35*baja):q.golpe&&dt<.028?0:u>largo?(q.fin||largo<.8?0:.45):q.fuerte?1:.74;amp+=(fuera*(q.vol??1)-amp)*(fuera>amp?.13:.08);
      sop+=((q.soplo&&dt>=-.02&&dt<.055?1:q.golpe&&dt>.02&&dt<.04?.8:0)-sop)*.4;
      paseo+=(r()-.5)*.24-paseo*.03;brillo+=((r()-.5)*.5+1-brillo)*.2;const sem=(q.fuerte?salto:0)+(q.sem||0)-grito*Math.exp(-Math.max(0,dt)/.05)-(q.fin?suelta*Math.max(0,Math.min(1.5,u)-.35):0)+deriva+paseo+.12*Math.sin(vib*6.283*t+fase);tonoAhora+=(f0*Math.pow(2,sem/12)-tonoAhora)*.12;
    }
    const d=tonoAhora/sr;p+=d*(1+(r()-.5)*.09);if(p>=1){p-=1;par=!par;}
    let s=2*p-1;if(p<d){const q=p/d;s-=q+q-q*q-1;}else if(p>1-d){const q=(p-1)/d;s-=q*q+q+q+1;}
    const x=tapa((s+(r()-.5)*(.2+aspero))*(par?1-aspero:1)*brillo),y=F[0](x)*1.3+F[1](x)*1.6*esfuerzo+F[2](x)*1.5*esfuerzo;
    const w=((i%n)+n)%n;b[w]+=a*(y*amp+siseo(r()*2-1)*sop*.16);
  }
}
const tandas=l=>{const s=[[]];for(const q of l){s.at(-1).push(q);if(q.fin)s.push([]);}return s.filter(q=>q.length);};
const REGISTROS=[[128,.98],[176,1.02],[236,1.14],[288,1.18],[150,1],[262,1.16]];
const garganta=(i,r,alto)=>{const [f,g]=REGISTROS[i%REGISTROS.length];return {f0:f*alto*entre(r,.95,1.06),garganta:g*entre(r,.96,1.05)};};
export const TALLAS={una:1,unas:3,pocas:5,grupo:12,multitud:24};
export const COLA=1.3;
export const AIRE={una:.42,unas:.36,pocas:.26,grupo:.24,multitud:.24};
export const SUELTO={una:.01,unas:.24,pocas:.25,grupo:.15,multitud:.19};
export function persona(i,azarBase,r,alto=1){
  const k=(i*.618+azarBase)%1,[f0,garganta]=k<.45?[entre(r,98,168),entre(r,.9,1.04)]:k<.86?[entre(r,172,268),entre(r,1.06,1.2)]:[entre(r,262,335),entre(r,1.18,1.3)],m=r();
  return {f0:f0*alto,garganta,esfuerzo:entre(r,.6,1.35),ronca:m<.3?entre(r,1.6,2.8):entre(r,.6,1.3),salto:entre(r,.6,5.4)};
}
export function aSuAire(l,r,retraso){
  const ritmo=entre(r,.97,1.035),t0=l[0].t;let va=0,sem=0;const o=l.map((q,i)=>{va=(va+(r()+r()-1)*.034)*.8;sem=(sem+(r()+r()-1)*1.5)*.7;return {...q,t:t0+(q.t-t0)*ritmo+retraso+(i?va:0),sem,vol:entre(r,.7,1.15)};});
  return o.map((q,i)=>({...q,d:l[i].fin?l[i].d*entre(r,.8,1.15):Math.max(.06,o[i+1].t-q.t)}));
}
export function cantico(texto,talla='grupo',semilla=1,estilo=LLANO,vuelta=0){
  const {l,dur}=compas(texto),n=TALLAS[talla],r=azar(semilla*31+7),base=r(),b=new Float32Array(Math.round((dur+COLA)*SRV)),frases=tandas(l),llama=estilo.llama&&n>1&&frases.length>1,partes=[];
  if(!l.length)return {sr:SRV,dur,datos:b,partes};
  for(let i=0;i<n;i++){
    const o=persona(i,base,r,1.1*estilo.alto),lejos=i<3?0:r()*r()*(n>TALLAS.pocas?1:.5),tarda=i?SUELTO[talla]*Math.pow(r(),1.4)+lejos*.05:SUELTO.una,alarga=entre(r,.16,.5),tarde=n>TALLAS.pocas&&r()<.16,a=entre(r,.5,1)*(1-.5*lejos);
    frases.forEach((q,k)=>{
      if(llama&&k===0&&i)return;const s=azar(semilla*97+i*7+k+vuelta*5003),va=aSuAire(tarde&&k===0&&q.length>4?q.slice(1+Math.floor(s()*2)):q,s,Math.max(.004,tarda+(s()-.5)*.05*(i?1:0)));
      partes.push(()=>voz(b,va,{...o,lejos,largo:estilo.largo,a:llama&&k===0?2.6:a,apaga:k<frases.length-1?Math.min(.16,alarga):alarga,r:s}));
    });
  }
  partes.push(()=>{aire(b,SRV,AIRE[talla]);iguala(b,-15.5,dur*SRV);});return {sr:SRV,dur,datos:b,partes};
}
export function habla(texto,semilla=1,alto=1){
  const {l}=compas(texto,.098),r=azar(semilla),g=garganta(semilla,r,alto*.92),b=new Float32Array(Math.round((l.length?l.at(-1).t+l.at(-1).d+.2:.1)*SRV));
  if(l.length)voz(b,l,{...g,r,salto:2.2,esfuerzo:.45,a:.7});return {sr:SRV,datos:nivela(b)};
}
export function murmullo(dur=9,voces=14,semilla=11){
  const r=azar(semilla),b=new Float32Array(Math.round(dur*SRV)),partes=[],vocales='aeoaeiu';
  for(let i=0;i<voces;i++){
    const l=[];let t=0;while(t<dur-1){const m=3+Math.floor(r()*8);for(let k=0;k<m;k++){const d=entre(r,.11,.2),v=vocales[Math.floor(r()*7)];l.push({de:v,a:r()<.2?vocales[Math.floor(r()*7)]:v,golpe:r()<.4,soplo:r()<.2,fuerte:r()<.35,t,d,fin:k===m-1});t+=d;}t+=entre(r,.25,1.3);}
    const o={...garganta(i,r,.86),desfase:r()*dur,a:entre(r,.25,1),salto:2,esfuerzo:.4};tandas(l).forEach((q,k)=>partes.push(()=>voz(b,q,{...o,r:azar(semilla*31+i*17+k)})));
  }
  partes.push(()=>nivela(b));return {sr:SRV,datos:b,partes};
}
export function ovacion(dur=4.2,voces=22,semilla=23){
  const r=azar(semilla),b=new Float32Array(Math.round((dur+.3)*SRV)),partes=[];
  for(let i=0;i<voces;i++){const v='eeoaa'[Math.floor(r()*5)],t=r()*r()*.7,d=entre(r,.9,dur-t-.5),l=[{de:v,a:'eoa'[Math.floor(r()*3)],golpe:false,soplo:false,fuerte:true,t,d,fin:true}];partes.push(()=>voz(b,l,{...garganta(i,r,entre(r,1.15,1.6)),a:entre(r,.4,1),salto:entre(r,2,6),esfuerzo:1.1,r:azar(semilla*13+i)}));}
  partes.push(()=>{for(let i=0;i<b.length;i++)b[i]*=Math.min(1,(1-i/b.length)*2.2);nivela(b);});return {sr:SRV,datos:b,partes};
}
const TRAMOS=u=>u<.3?'pocas':u<.65?'grupo':'multitud';
function actoGrabado(dur,d,cierra){
  const fin=dur-(cierra?4.2:1.4),n=Math.max(1,Math.floor(fin/d*1.02)),l=[];
  for(let i=0;i<n;i++){const u=n<2?1:i/(n-1);l.push({t:i*fin/n,que:i===0&&n>2?'una':TRAMOS(u),tono:1+.04*u,vol:.75+.25*u});}
  if(cierra)l.push({t:fin,que:'ovacion',tono:1,vol:1});l.push({t:fin+(cierra?.15:0),que:'aplauso',tono:1,vol:cierra?1:.8});return l;
}
export function acto(texto,dur,{estilo=LLANO,cierra=true,largo=0}={}){
  if(largo)return actoGrabado(dur,largo,cierra);const d=compas(texto).dur,fin=Math.max(d,dur-(cierra?4.2:1.4)),n=Math.max(1,Math.round(fin/d)),l=[],base=Array.from({length:n},(_,i)=>1+.09*i/Math.max(1,n-1)),k=base.reduce((s,v)=>s+d/v,0)/fin;let t=0;
  base.forEach((v,i)=>{
    const tono=v*k,u=n<2?1:i/(n-1),talla=i===0&&n>2?'una':TRAMOS(u),paso=PASO/tono;l.push({t,que:talla,tono,vol:.75+.25*u});
    if(i>=Math.min(2,n-1))for(let j=0;j<Math.round(d/PASO);j++)for(const [que,p] of Object.entries(estilo.golpes))if(p[j%16]==='x')l.push({t:t+j*paso,que,tono:1,vol:.6+.4*u});t+=d/tono;
  });
  if(cierra)l.push({t:fin,que:'ovacion',tono:1,vol:1});l.push({t:fin+(cierra?.15:0),que:'aplauso',tono:1,vol:cierra?1:.8});return l.sort((a,b)=>a.t-b.t);
}
