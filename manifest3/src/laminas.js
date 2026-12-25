import {canvas,cut,rect,label,textures,sans,INK,CREAM,GOLD,RED} from './paper.js';
import {TIPOS} from './vestuario.js';
import {atlas,atlasPasos} from './atlas.js';
import {aspecto,figura,vehiculo,lienzo,retrato,icono} from './figura.js';
import {VEHICULOS} from './vehiculos.js';
import {gigantes} from './prendas.js';
import {OBJETOS} from './objetos.js';
import {register,crew,who,STREET} from './gente.js';
import {CARAS,EYES,MOUTHS,SHOUTS,HAIRS,combinaciones} from './cabezas.js';
const D={};
export const gentes=tipo=>{
  if(tipo==='policia'||tipo==='antidisturbios')return Array.from({length:12},(_,i)=>'m'+i*3);if(tipo==='calle')return STREET.flat().slice(0,24);
  if(!D[tipo]){const d={id:'lam'+tipo,kind:tipo==='prensa'?'vecindario':tipo,n:44};register([d]);D[tipo]=crew(d);}return tipo==='prensa'?['lidia',...D[tipo]]:tipo==='maestros'?['consuelo','nil',...D[tipo]]:tipo==='seguidores'?['vera',...D[tipo]]:D[tipo];
};
let ajeno=null;
function fondo(c,w,h,color,suelo){
  if(ajeno&&suelo){c.save();ajeno(c,w,h,color,suelo);c.restore();return;}
  c.fillStyle=color;c.fillRect(0,0,w,h);const T=textures();c.globalAlpha=.16;c.fillStyle=c.createPattern(T.news,'repeat');c.fillRect(0,0,w,h);c.globalAlpha=1;if(suelo){c.fillStyle='#75736a';c.fillRect(0,suelo,w,h);c.globalAlpha=.14;c.fillStyle=c.createPattern(T.dots,'repeat');c.fillRect(0,suelo,w,h);c.globalAlpha=1;}
}
const sombra=(c,x,y,k,w=1)=>{c.fillStyle='rgba(38,27,32,.6)';c.beginPath();c.ellipse(x+.1*k,y,.46*k*w,.07*k,0,0,7);c.fill();};
export function persona(c,id,tipo,x,y,k,o={},nivel=0){sombra(c,x,y,k*(o.gig?1.6:1));c.save();c.translate(x,y);c.scale(k,k);figura(lienzo(c),aspecto(id,tipo,o),o,nivel);c.restore();}
const MUESTRA={cabeza:['','pancarta','chant','megafono'],batucada:['tambor','tambor','bocina','dance'],familias:['','tiza','pancarta','dance'],vecindario:['cacerola','panfleto','cartel','chant'],artistas:['dance','ovni','poem','musica'],sindicato:['bandera','megafono','cartel','chant'],instituto:['chant','spray','bocina','movil'],maestros:['pancarta','tiza','poem','megafono','cacerola'],tapados:['spray','mechero','liquido','piedra'],seguidores:['movil','movil','flor','movil'],cola:['bocina','flor','alto','panfleto'],prensa:['camara','movil','',''],calle:['','','talk','doubt'],policia:['firme','','porra','firme'],antidisturbios:['escudo','pelotas','gas','porra','escudo']};
const POSES=['chant','dance','poem','talk','doubt','alto'];
const est=(m,i)=>POSES.includes(m)?{pose:m,t:.4+i*.31}:m==='tambor'?{pose:'tambor',item:m,t:i*.3}:m==='cacerola'?{pose:'cacerola',item:m,t:i*.3}:m==='movil'||m==='camara'?{pose:'record',item:m}:m==='megafono'?{pose:'speech',item:m,t:.5}:m==='bocina'?{pose:'grito',item:m}:m==='ovni'?{pose:'ufo',item:m}:m==='spray'?{pose:'paint',item:m}:m==='escudo'?{pose:'shield',item:m}:m==='firme'?{pose:m}:m==='pelotas'||m==='gas'?{pose:'apunta',item:m}:m==='porra'?{pose:'strike',item:m}:m==='pancarta'||m==='bandera'?{item:m,raised:true}:{item:m||null,walk:1.1+i,v:1.3};
function tipo(t){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d'),T=TIPOS[t],l=gentes(t).filter(i=>!who(i)||who(i).giant===undefined),kid=t==='familias'?l.filter(i=>who(i).kid):[],ad=t==='familias'?l.filter(i=>!who(i).kid):l;
  fondo(g,w,h,t==='policia'||t==='antidisturbios'||t==='tapados'?'#a9a796':'#c9b98d',560);
  for(let i=0;i<9;i++)persona(g,l[(i+6)%l.length],t,130+i*170,640,150,{walk:i*1.3,v:1.4,t:i},0);
  const f=kid.length?[ad[0],kid[0],ad[2],kid[1],kid[2]]:t==='antidisturbios'?l.slice(0,4):l.slice(0,5);
  f.forEach((id,i)=>persona(g,id,t,200+i*(t==='antidisturbios'?390:300),850,265,est((MUESTRA[t][i]??MUESTRA[t][0]),i)));
  label(g,T.name.toUpperCase(),250,58,420,58,{color:GOLD,rot:-.015});return c;
}
function cabezas(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#b9b59c');const ts=['vecindario','instituto','sindicato','batucada','familias','artistas','cola','seguidores'],n=[];
  for(let k=0;n.length<84;k++){const t=ts[k%ts.length],id=gentes(t)[2+Math.floor(k/ts.length)];if(id&&!who(id).look&&who(id).giant===undefined)n.push([id,t]);}
  n.forEach(([id,t],i)=>{const x=70+(i%14)*112,y=150+Math.floor(i/14)*142,r=lienzo(g);g.save();g.translate(x-6,y);g.scale(215,215);const a=aspecto(id,t);a.p.forEach((p,j)=>r(p,1,0,0,1,0,0,a.t[j]));g.restore();});return c;
}
function ojos(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#b9b59c');const P=atlas().piezas;
  for(let i=0;i<EYES;i++){const x=52+(i%19)*83,y=106+Math.floor(i/19)*96,r=lienzo(g);g.save();g.translate(x-6,y);g.scale(195,195);r(P['cara'+i%CARAS],1,0,0,1,0,0,[0xf0c9a4,0xc08a63,0x8a5838,0xe0b48f,0x6e4530][i%5]);r(P['ojos'+i],1,0,0,1,0,0,0xffffff);g.restore();}return c;
}
function bocas(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#b9b59c');const P=atlas().piezas;
  const l=[...Array.from({length:MOUTHS},(_,i)=>'boca'+i),...['grito','coro','risa','susto'].flatMap(k=>Array.from({length:SHOUTS},(_,i)=>k+i))];
  for(let i=0;i<l.length;i++){const x=62+(i%16)*98,y=112+Math.floor(i/16)*96,r=lienzo(g);g.save();g.translate(x-12,y);g.scale(235,235);r(P['cara'+i%CARAS],1,0,0,1,0,0,[0xf0c9a4,0xc08a63,0x8a5838,0xe0b48f,0x6e4530][i%5]);r(P[l[i]],1,0,0,1,0,0,0xffffff);g.restore();}return c;
}
function parpadeo(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#b9b59c');const ts=['vecindario','instituto','sindicato','batucada','familias','artistas','cola','tapados'];
  const l=[];for(let k=0;l.length<42;k++){const t=ts[k%8],a=aspecto(gentes(t).filter(q=>who(q).giant===undefined)[2+Math.floor(k/8)],t);if(!a.p.some(p=>/chistera|cucurucho/.test(p.nombre)))l.push(a);}
  l.forEach((a,i)=>{for(const z of [0,1]){const r=lienzo(g);g.save();g.translate(60+(i%14)*113,140+(Math.floor(i/14)*2+z)*146);g.scale(215,215);a.p.forEach((p,n)=>z&&a.c[n]?.cierra?r(a.c[n].cierra.p,1,0,0,1,0,0,a.c[n].cierra.t):r(p,1,0,0,1,0,0,a.t[n]));g.restore();}});return c;
}
const CARAS_DE=[['Normal',''],['Mira','mira'],['Contenta','contenta'],['Asustada','asustada'],['Canta','canta'],['Canta','coro']];
function expresiones(){
  const w=1600,h=1220,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#b9b59c');
  CARAS_DE.forEach(([n],j)=>[0,1].forEach(z=>label(g,n,90+j*128+z*800,38,116,30,{color:GOLD,rot:j%2?.012:-.012})));
  ['eli','monica','carmen','yara','angel','marcos','miguel','felipe','vera','francisco','lola','manuel','vicente','noa'].forEach((id,i)=>CARAS_DE.forEach(([,gesto],j)=>{const k=Math.floor(i/7);g.save();g.translate(76+j*128+k*800,58+i%7*165+375);g.scale(195,195);g.beginPath();g.rect(-.33,-1.92,.66,.8);g.clip();figura(lienzo(g),aspecto(id),{gesto,retrato:true});g.restore();}));return c;
}
function criaturas(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#c9b98d',560);const l=gentes('familias').filter(i=>who(i).giant===undefined),a=l.map(i=>[i,aspecto(i,'familias')]),con=f=>a.filter(([,q])=>f(q)).map(q=>q[0]),sube=con(q=>q.hombros),kid=j=>con(q=>q.juguete===j&&q.cabeza>1),suelto=con(q=>!q.hombros&&q.cabeza===1);
  [suelto[4],kid('globo')[0],sube[0],kid('molinillo')[2],sube[1],kid('peluche')[2],suelto[5],kid('globo')[1],sube[5]].filter(Boolean).forEach((id,i)=>persona(g,id,'familias',110+i*172,520,150,{walk:i*1.3,v:1.4,t:i,aire:i}));
  [[sube[0],{walk:1,v:1.3}],[kid('molinillo')[0],{}],[sube[1],{pose:'chant',t:.4}],[kid('peluche')[0],{walk:2,v:1.3}],[sube[1],{vista:'frente'}],[kid('peluche')[1]||kid('molinillo')[1],{vista:'frente'}],[sube[0],{vista:'espalda'}]].forEach(([id,o],i)=>id&&persona(g,id,'familias',130+i*222,870,205,{...o,aire:i}));return c;
}
function vehs(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#a9ad9c',430);
  [['patrulla',330,410,120],['furgon',1130,440,140],['camion',480,860,150]].forEach(([k,x,y,s])=>{sombra(g,x,y,s,5.4);g.save();g.translate(x,y);g.scale(s,s);vehiculo(lienzo(g),k);g.restore();label(g,VEHICULOS[k].name,x,y-s*(k==='patrulla'?2.05:2.85),VEHICULOS[k].name.length*17+30,38,{color:CREAM});});
  const s=gentes('sindicato');persona(g,s[2],'sindicato',1180,850,190,{item:'megafono',pose:'speech',t:.4});persona(g,'z1','antidisturbios',1370,850,190,{item:'escudo',pose:'shield'});persona(g,s[4],'sindicato',1520,850,190,{pose:'chant',t:.3});return c;
}
function gig(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#c9c08a',700);const l=gentes('artistas');
  gigantes.forEach((q,i)=>{persona(g,l.filter(i=>who(i).giant!==undefined)[i],'artistas',330+i*470,800,205,{t:i,v:1,walk:i,gig:1});label(g,q.name,330+i*470,48,q.name.length*17+30,40,{color:GOLD});});
  l.filter(i=>who(i).giant===undefined).slice(2,5).forEach((id,i)=>persona(g,id,'artistas',90+i*475,850,200,{pose:'dance',t:i*.7}));return c;
}
function objs(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#d8c79a');Object.keys(OBJETOS).forEach((k,i)=>{const x=165+(i%6)*255,y=120+Math.floor(i/6)*215;let q;try{q=icono(k,150);}catch(e){console.error('Sin dibujo: '+k);return;}g.drawImage(q,x-75,y-80);label(g,OBJETOS[k].name,x,y+92,Math.min(235,OBJETOS[k].name.length*13+26),28,{color:CREAM});});return c;
}
function retratos(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#8a7a68');const l=[['eli'],['monica'],['carmen'],['ferrer','policia'],['ruiz','policia'],['z3','policia'],['sira'],['vera'],...['familias','familias','batucada','instituto','cola','tapados','artistas','sindicato'].map((t,i)=>[gentes(t)[[1,4,5,6,7,8,1,9][i]],t]),...STREET.flat().slice(0,8).map(i=>[i,'calle'])];
  l.forEach(([id,t],i)=>g.drawImage(retrato(id,180,204,t),20+(i%8)*196,60+Math.floor(i/8)*270));return c;
}
function vuelta(v){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#c9b98d',560);const ts=['cabeza','batucada','familias','vecindario','artistas','sindicato','instituto','tapados','seguidores','cola','prensa','policia'],it=['pancarta','tambor','','cacerola','dance','bandera','chant','spray','movil','bocina','camara','escudo'];
  for(let i=0;i<9;i++)persona(g,gentes(ts[(i*5)%12])[7],ts[(i*5)%12],110+i*172,400,150,{vista:v,walk:i*1.3,v:1.4,t:i});
  ts.forEach((t,i)=>persona(g,gentes(t).filter(q=>!who(q)||who(q).giant===undefined)[t==='familias'?1:3],t,75+i*132,840,185,{...est(it[i],i),vista:v}));return c;
}
function cabezasV(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#b9b59c');const ts=['vecindario','instituto','sindicato','batucada','familias','artistas','cola','seguidores'];
  for(let i=0;i<42;i++){const t=ts[i%8],a=aspecto(gentes(t)[10+Math.floor(i/8)],t),r=lienzo(g);for(const V of [0,1]){g.save();g.translate(60+(i%14)*114,150+Math.floor(i/14)*142+V*430);g.scale(215,215);const q=V?a.E:a.F;q.p.forEach((p,j)=>r(p,1,0,0,1,q.x[j],0,q.t[j]));g.restore();}}return c;
}
function selfie(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#7f9796',480);['vecindario','batucada','cola','instituto'].forEach((t,i)=>persona(g,gentes(t)[5],t,170+i*300,860,310,{vista:i%2?'espalda':'frente',walk:i,v:1}));g.save();g.translate(1330,700);g.scale(330,330);const l=lienzo(g);l(atlas().piezas['mano.movil'],1,0,0,1,0,0,0xffffff);l(atlas().piezas['mano.dedos'],1,0,0,1,0,0,0xc08a63);g.restore();return c;
}
function mani(){
  const w=1600,h=900,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#7f9796',330);const ts=['cola','tapados','seguidores','instituto','sindicato','artistas','maestros','vecindario','familias','batucada','cabeza'],l=[];
  for(let r=0;r<9;r++)for(let i=0;i<26;i++){const x=20+i*62+(r%2)*30,t=ts[Math.min(10,Math.floor(x/1600*11))],p=gentes(t);l.push([p[(r*7+i*3)%p.length],t,x,400+r*56,r]);}
  l.forEach(([id,t,x,y,r],i)=>{const m=MUESTRA[t][i%4],gi=who(id).giant!==undefined;persona(g,id,t,x,y,78+r*7,i%3?{walk:i,v:1.3,t:i}:est(m,i));});return c;
}
function flota(){
  const w=1600,h=1240,c=canvas(w,h),g=c.getContext('2d');fondo(g,w,h,'#a9ad9c',300);
  [['moto',190,320,112],['patrulla',640,320,112],['furgon',1250,320,112],['antidisturbios',420,775,118],['celular',1210,775,118],['ambulancia',300,1165,98],['taxi',830,1165,98],['reparto',1320,1165,98]].forEach(([k,x,y,s])=>{sombra(g,x,y,s,k==='moto'?2.6:5.4);g.save();g.translate(x,y);g.scale(s,s);vehiculo(lienzo(g),k,{abierto:k==='celular'});g.restore();const n=VEHICULOS[k].name;label(g,n,x,y+34,n.length*14+34,34,{color:CREAM});});return c;
}
function hoja(p){const T=atlas(),c=canvas(2048,2048),g=c.getContext('2d');g.fillStyle='#8a8f8a';g.fillRect(0,0,2048,2048);g.drawImage(T.paginas[p],0,0);return c;}
const LISTA={...Object.fromEntries(Object.keys(TIPOS).map(t=>[t,()=>tipo(t)])),cabezas,vehiculos:vehs,flota,gigantes:gig,objetos:objs,mani,criaturas,ojos,bocas,parpadeo,expresiones,retratos,frente:()=>vuelta('frente'),espalda:()=>vuelta('espalda'),'cabezas-vistas':cabezasV,selfie,'atlas-0':()=>hoja(0),'atlas-1':()=>hoja(1),'atlas-4':()=>hoja(4)};
let ms=0;
export const nombres=()=>{if(!ms){const t=performance.now();atlas(128);ms=performance.now()-t;}return Object.keys(LISTA);};
export const medida=()=>{const T=atlas(),l=lienzo(canvas(9,9).getContext('2d'));let n=0,n1=0;const a=aspecto(gentes('instituto')[3],'instituto');figura(()=>n++,a,{});figura(()=>n1++,a,{},1);const q=Array.from({length:600},(_,i)=>aspecto(gentes('vecindario')[i%40],'vecindario')),t=performance.now();let z=0;for(let r=0;r<20;r++)for(const p of q)figura(()=>{z++;},p,{walk:r,v:1,t:r});return {atlasMs:Math.round(ms),piezas:T.lista.length,alto:T.paginas.map(p=>Math.round(p.usado)),piezasPorPersona:[n,n1],msPor600:+((performance.now()-t)/20).toFixed(2),cabezas:combinaciones()};};
export const mostrar=(n,f=null)=>{ajeno=f;let c;try{c=LISTA[n]();}finally{ajeno=null;}document.body.replaceChildren(c);return [c.width,c.height];};
