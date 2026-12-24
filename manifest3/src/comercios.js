import {INK,CREAM,RED,GOLD,BLUE,seeded,shade,mix,cut,rect,label,sans} from './paper.js';
import {pegado,papel,cartel} from './papeles.js';
import {PX,GENERO,ESCAPARATE,circ} from './fachadas.js';
import {tr} from './idioma.js';
const letra=(g,t,x,y,z,color,ancho=1e4,peso='900')=>{g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font=sans(z,peso);const m=g.measureText(t).width;if(m>ancho)g.font=sans(z*ancho/m,peso);g.fillText(t,x,y);};
const LOGO={
  pera(g,x,y,s,f){const p=[[0,-1],[.24,-.9],[.34,-.6],[.4,-.25],[.66,.1],[.78,.5],[.62,.86],[.25,1],[-.25,1],[-.62,.86],[-.78,.5],[-.66,.1],[-.4,-.25],[-.34,-.6],[-.24,-.9]].map(([a,b])=>[x+a*s,y+b*s]);cut(g,p,'#3b3d42',{seed:3,amp:.5,shadow:2});cut(g,circ(x+s*.82,y+s*.12,s*.36),f,{seed:4,amp:.6,shadow:0});cut(g,[[x+s*.04,y-s*1.02],[x+s*.22,y-s*1.5],[x+s*.62,y-s*1.58],[x+s*.44,y-s*1.14]],'#6f8f56',{seed:5,amp:.4,shadow:1});},
  grasa(g,x,y,s){cut(g,[[x-s,y-s*.05],[x-s*.8,y-s*.5],[x,y-s*.68],[x+s*.8,y-s*.5],[x+s,y-s*.05]],'#c98440',{seed:6,shadow:2,dots:.3,dotScale:.5});cut(g,rect(x-s*1.05,y-s*.05,s*2.1,s*.2,1),'#6f8f46',{seed:7,shadow:1,amp:2,step:5});cut(g,rect(x-s*.95,y+s*.15,s*1.9,s*.28,1),'#5a3426',{seed:8,shadow:1});cut(g,[[x-s,y+s*.45],[x+s,y+s*.45],[x+s*.85,y+s*.8],[x-s*.85,y+s*.8]],'#c98440',{seed:9,shadow:1});cut(g,[[x-s*.6,y-s*.62],[x-s*.72,y-s*1.3],[x-s*.3,y-s*.95],[x,y-s*1.42],[x+s*.3,y-s*.95],[x+s*.72,y-s*1.3],[x+s*.6,y-s*.62]],GOLD,{seed:10,shadow:2,amp:.6});},
  trapo(g,x,y,s){cut(g,[[x-s*.95,y-s*.5],[x-s*.35,y-s*.85],[x+s*.35,y-s*.85],[x+s*.95,y-s*.5],[x+s*.75,y-s*.05],[x+s*.5,y-s*.18],[x+s*.5,y+s*.9],[x-s*.5,y+s*.9],[x-s*.5,y-s*.18],[x-s*.75,y-s*.05]],CREAM,{seed:11,shadow:2,text:.2,textScale:.4});g.save();g.translate(x,y+s*.2);g.rotate(-.2);letra(g,'0,99',0,0,s*.42,RED,s*.95);g.restore();},
  espuma(g,x,y,s){cut(g,circ(x,y,s,s,18),'#2f6b52',{seed:12,shadow:3});cut(g,circ(x,y-s*.02,s*.5,s*.58),CREAM,{seed:13,shadow:1});for(const d of [-1,1]){cut(g,[[x,y+s*.12],[x+d*s*.3,y+s*.02],[x+d*s*.62,y-s*.12],[x+d*s*.42,y+s*.3],[x+d*s*.1,y+s*.28]],INK,{seed:14+d,shadow:0,amp:.4});g.fillStyle=INK;g.beginPath();g.arc(x+d*s*.2,y-s*.14,s*.06,0,7);g.fill();cut(g,[[x+d*s*.5,y+s*.72],[x+d*s*.92,y+s*.2],[x+d*s*.98,y-s*.3],[x+d*s*.7,y-s*.1],[x+d*s*.62,y+s*.3]],'#8fb7a0',{seed:16+d,shadow:0,amp:.5});}for(let i=0;i<5;i++)cut(g,circ(x+(i-2)*s*.24,y-s*(.56+(i%2)*.12),s*.19),'#fff6e0',{seed:i+18,shadow:0});},
  ladrillo(g,x,y,s){cut(g,rect(x-s,y-s*.5,s*2,s,1),'#b5553a',{seed:20,shadow:3,print:papel('lija'),printScale:.4,printA:.6});for(let i=0;i<3;i++)cut(g,circ(x-s*.55+i*s*.55,y,s*.18),shade('#b5553a',-.5),{seed:i,shadow:0});cut(g,circ(x+s*.1,y-s*.72,s*.36),GOLD,{seed:22,shadow:2});letra(g,'€',x+s*.1,y-s*.7,s*.5,INK);},
  comision(g,x,y,s){cut(g,circ(x,y,s,s,9),GOLD,{seed:23,shadow:3});letra(g,'%',x,y+s*.06,s*1.4,'#244c48',s*1.6);},
  solaria(g,x,y,s){const p=[];for(let i=0;i<24;i++){const q=i%2?s*.68:s*1.12;p.push([x+Math.cos(i*.2618)*q,y+Math.sin(i*.2618)*q]);}cut(g,p,GOLD,{seed:24,shadow:3,amp:.6});cut(g,circ(x,y,s*.56),'#5f7f8a',{seed:25,shadow:1});letra(g,'€',x,y+s*.04,s*.8,CREAM);},
  llave(g,x,y,s){cut(g,circ(x-s*.55,y,s*.55),GOLD,{seed:26,shadow:2});cut(g,circ(x-s*.55,y,s*.24),'#8a3a4a',{seed:27,shadow:0});cut(g,[[x-s*.08,y-s*.15],[x+s*1.05,y-s*.15],[x+s*1.05,y+s*.45],[x+s*.8,y+s*.45],[x+s*.8,y+s*.15],[x+s*.6,y+s*.15],[x+s*.6,y+s*.38],[x+s*.36,y+s*.38],[x+s*.36,y+s*.15],[x-s*.08,y+s*.15]],GOLD,{seed:28,shadow:2,amp:.5});}
};
const fila=(n,f)=>{for(let i=0;i<n;i++)f(i);};
const folletos=(g,v,l,color)=>fila(l.length,i=>{const w=v.w/l.length-10,x=v.x+5+i*v.w/l.length,y=v.y+18+(i%2)*12;cut(g,rect(x,y,w,v.h-46,1),CREAM,{seed:i+40,shadow:2,print:papel('folleto'),printScale:.35,printA:.6});cut(g,rect(x+5,y+6,w-10,30,1),i%2?color:shade(color,.25),{seed:i+43,shadow:0,dots:.3,dotScale:.6});letra(g,l[i][0],x+w/2,y+50,17,RED,w-8);letra(g,l[i][1],x+w/2,y+68,10,INK,w-8);});
export const TIPOS_LOCAL={
  ladrillo:{rotulo:tr('BANCO LADRILLO'),fondo:'#b9a17c',color:'#7a3526',tinta:CREAM,papel:'billete',casa:'piedra',cajero:true,dentro:(g,v)=>folletos(g,v,[[tr('30 AÑOS'),tr('DE HIPOTECA')],[tr('Y 30 MÁS'),tr('POR SI ACASO')]],'#b5553a')},
  comision:{rotulo:tr('CAJA COMISIÓN'),fondo:'#7f9a90',color:'#244c48',tinta:GOLD,papel:'expediente',casa:'ensanche',cajero:true,dentro:(g,v)=>folletos(g,v,[['3 €',tr('POR ENTRAR')],['5 €',tr('POR SALIR')],['7 €',tr('POR MIRAR')]],'#3f7a70')},
  pera:{rotulo:tr('Pera'),fondo:'#c9ccca',color:'#e9e6dc',tinta:'#3b3d42',papel:'seda',casa:'oficina',lisa:true,dentro(g,v){LOGO.pera(g,v.x+v.w*.5,v.y+42,20,'#bccfc4');cut(g,rect(v.x+6,v.y+v.h-34,v.w-12,10,1),'#a98a62',{seed:4,shadow:2,print:papel('tabla'),printScale:.3});fila(5,i=>cut(g,rect(v.x+18+i*(v.w-34)/5,v.y+v.h-56,13,22,1),i%2?INK:'#e9e6dc',{seed:i,shadow:1}));}},
  grasa:{rotulo:tr('REY GRASA'),fondo:'#c1543a',color:GOLD,tinta:'#7a2620',papel:'carton',casa:'bloque',dentro(g,v){folletos(g,{...v,w:v.w*.62},[[tr('MENÚ XXL'),tr('SUELDO XS')]],'#b7392f');LOGO.grasa(g,v.x+v.w*.8,v.y+v.h*.62,20);}},
  trapo:{rotulo:tr('TRAPO&YA'),fondo:'#8d6f8a',color:INK,tinta:CREAM,papel:'retales',casa:'colmena',dentro(g,v){g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(v.x+4,v.y+18);g.lineTo(v.x+v.w-4,v.y+17);g.stroke();fila(5,i=>{const x=v.x+22+i*(v.w-40)/4.2,c=[RED,BLUE,GOLD,'#6e9394','#c98f6c'][i];cut(g,[[x-14,v.y+26],[x,v.y+19],[x+14,v.y+26],[x+11,v.y+74],[x-11,v.y+74]],c,{seed:i,shadow:2,text:.2,textScale:.4});});label(g,tr('TODO A MITAD DE SUELDO'),v.x+v.w/2,v.y+v.h-22,v.w-14,24,{color:RED,ink:CREAM,rot:-.03});}},
  espuma:{rotulo:tr('CAFÉ SIRENITO'),fondo:'#4f7a64',color:'#24513f',tinta:CREAM,papel:'kraft',casa:'tinta',dentro(g,v){fila(4,i=>{const x=v.x+16+i*(v.w-36)/3.6,y=v.y+v.h-24;cut(g,[[x-9,y-34],[x+11,y-34],[x+7,y],[x-5,y]],CREAM,{seed:i,shadow:2});cut(g,circ(x+1,y-18,6),'#2f6b52',{seed:i,shadow:0});cut(g,circ(x+1,y-38,12,7),'#fff6e0',{seed:i+5,shadow:1});});label(g,tr('AGUA CON CAFÉ')+' · 6,50',v.x+v.w/2,v.y+26,v.w-16,26,{color:CREAM});}},
  solaria:{rotulo:tr('SOLARIA PISOS'),fondo:'#7f9ca3',color:'#3f5f6a',tinta:GOLD,papel:'mapa',casa:'oficina',dentro:(g,v)=>folletos(g,v,[['1.400 €',tr('TRASTERO')],['2.100 €',tr('CON VENTANA')],[tr('HABLEMOS'),tr('CON AIRE')]],'#5f7f8a')},
  llave:{rotulo:tr('TU LLAVE FUERA'),fondo:'#a96a72',color:'#8a3a4a',tinta:CREAM,papel:'entradas',casa:'colmena',dentro:(g,v)=>folletos(g,v,[[tr('VENDA HOY'),tr('LLORE LUEGO')],[tr('SE FUE'),tr('LA VECINA')]],'#8a3a4a')},
  pan:{rotulo:tr('PANADERÍA LOLA'),fondo:'#c79a5a',color:GOLD,tinta:INK,papel:'tabla',toldo:'#b9683c',genero:'pan',nota:tr('HOY FIO')},
  libros:{rotulo:tr('LIBRERÍA EL MARGEN'),fondo:'#6f7f6a',color:CREAM,tinta:INK,papel:'cuaderno',toldo:'#4f6a5a',genero:'libro',nota:tr('ABIERTO')},
  bar:{rotulo:tr('BAR MANOLO'),fondo:'#a8553c',color:RED,tinta:CREAM,papel:'azulejo',toldo:RED,genero:'taza',nota:tr('HAY CALDO')},
  mercero:{rotulo:tr('MERCERÍA PURI'),fondo:'#b98a94',color:'#e3bdb2',tinta:INK,papel:'empapelado',toldo:'#7d5a78',genero:'boton',nota:tr('AGUJAS')}
};
export const ESTADOS_LOCAL=['intacto','pintado','roto','ardiendo','quemado'];
const PINTADAS=[tr('LADRONES'),tr('NO SE VENDE'),tr('FUERA'),tr('BASTA YA')];
function llama(g,x,y,s,seed){const r=seeded(seed*7+1);for(const [k,c] of [[1,RED],[.7,'#d9702f'],[.42,GOLD]]){const w=s*.42*k,h=s*k;cut(g,[[x-w,y],[x-w*1.1,y-h*.4],[x-w*.5,y-h*.3-r()*8],[x-w*.25,y-h*.95],[x+w*.2,y-h*.5],[x+w*.6,y-h*(.75+r()*.2)],[x+w,y-h*.3],[x+w*.85,y]],c,{seed:seed+k*10,amp:2,step:8,shadow:k===1?3:0,dots:.14});}}
function roto(g,v,seed,color){
  const r=seeded(seed*5+9),x=v.x+v.w*.52,y=v.y+v.h*.5,p=[];for(let i=0;i<18;i++){const a=i/18*Math.PI*2,q=i%2?.26+r()*.1:.42+r()*.12;p.push([x+Math.cos(a)*v.w*q,y+Math.sin(a)*v.h*q*1.05]);}
  cut(g,p,color,{seed,amp:.4,shadow:0});g.strokeStyle='rgba(255,250,235,.85)';g.lineWidth=1.8;p.forEach(([a,b],i)=>{if(i%2)return;g.beginPath();g.moveTo(a,b);g.lineTo(Math.max(v.x,Math.min(v.x+v.w,a+(a-x)*.6)),Math.max(v.y,Math.min(v.y+v.h,b+(b-y)*.6)));g.stroke();});
  for(let i=0;i<9;i++){const a=v.x+r()*v.w*1.1,b=v.y+v.h+34-r()*12,s=5+r()*9;cut(g,[[a,b],[a+s,b-s*1.4],[a+s*1.5,b]],'#cfdcd8',{seed:i+seed,shadow:1,amp:.3});}
}
function estropear(g,c,m,v,d,y,l,estado){
  const {W,H,seed}=c,r=seeded(seed+91);
  if(l.pintado&&estado!=='quemado'){const t=PINTADAS[seed%PINTADAS.length],z=54;g.save();g.translate(W*.47,v.y+v.h*.86);g.rotate(-.06);g.lineJoin='round';g.font=sans(z,'italic 900');const a=Math.min(1,W*.86/g.measureText(t).width);g.scale(a,1);g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.strokeStyle=INK;g.strokeText(t,0,0);g.fillStyle=seed%2?RED:GOLD;g.fillText(t,0,0);g.restore();for(let i=0;i<9;i++){g.fillStyle=seed%2?RED:GOLD;g.fillRect(W*(.12+r()*.7),v.y+v.h*.98,2.5,12+r()*26);}}
  if(estado==='roto')roto(g,v,seed,'#1f1a1c');
  if(estado==='ardiendo'){roto(g,v,seed,'#2a1512');for(let i=0;i<4;i++)cut(g,circ(v.x+v.w*(.15+i*.27),y-14-(i%2)*34,34+r()*20,26,9),'#2e2827',{seed:i+seed,shadow:2,amp:4,print:papel('lija'),printScale:.4});for(let i=0;i<5;i++)llama(g,v.x+v.w*(.08+i*.22),v.y+v.h+6,96+r()*56,seed+i);llama(g,d.x+d.w*.5,H,110,seed+9);}
  if(estado==='quemado'){
    cut(g,rect(v.x-6,v.y-6,v.w+12,v.h+12,3),'#1d1918',{seed,amp:4,shadow:1});cut(g,rect(d.x,d.y,d.w,d.h,2),'#1d1918',{seed:seed+1,amp:3,shadow:0});
    for(const [a,w] of [[v.x+v.w/2,v.w],[d.x+d.w/2,d.w]])cut(g,[[a-w*.5,y+60],[a-w*.42,y+20],[a-w*.16,y-22],[a+w*.05,y+4],[a+w*.24,y-46],[a+w*.46,y+26],[a+w*.52,y+60]],'#2a2423',{seed:seed+Math.round(a),amp:6,step:12,shadow:0,print:papel('lija'),printScale:.5});
    for(let i=0;i<3;i++){g.save();g.translate(v.x+v.w/2,v.y+24+i*40);g.rotate((r()-.5)*.24);cut(g,rect(-v.w*.56,-11,v.w*1.12,22,1),'#a07a50',{seed:seed+i,shadow:4,print:papel('tabla'),printScale:.4});g.restore();}
    label(g,l.tipo==='comercio'?tr('GRACIAS POR TANTO'):tr('VOLVEMOS EN BREVE'),W*.42,v.y+v.h*.56,W*.52,28,{color:CREAM,rot:.05});
  }
}
export const bajo=function*(g,c,o){
  const {W,H,seed}=c,l=o.local,m=TIPOS_LOCAL[l.marca]||{rotulo:(l.name||tr('TIENDA')).toUpperCase(),fondo:c.col,color:CREAM,tinta:INK,papel:'tabla',toldo:'#5d6f86',nota:tr('ABIERTO')},y=H-3.4*PX,v={x:W*.09,y:y+66,w:W*.5,h:124},d={x:W*.67,y:y+64,w:W*.23,h:H-y-60},q=l.estado==='quemado',f=x=>q?mix(x,'#2a2423',.62):x,cristal=mix(c.th.tint,'#8fb0b0',.45);
  cut(g,rect(W*.03,y,W*.94,H-y+6,1),f(m.fondo),{seed:seed+2,shadow:4,print:papel(m.papel),printScale:.5,printA:m.lisa?.4:.7});yield;
  cut(g,rect(v.x-6,v.y-6,v.w+12,v.h+12,1),f(shade(m.color,m.lisa?-.3:-.25)),{seed:seed+3,shadow:2});cut(g,rect(v.x,v.y,v.w,v.h,1),cristal,{seed:seed+4,shadow:0,dots:.12});if(!q){if(m.dentro)m.dentro(g,m.cajero?{...v,w:v.w-36}:v);else {if(m.genero&&!(ESCAPARATE[m.genero]&&pegado(g,ESCAPARATE[m.genero],v.x+6,v.y+6,v.w-12,v.h-12,seed+8)))GENERO[m.genero](g,v.x+18,v.y+v.h-8);cartel(g,v.x+v.w-58,v.y+34,48,66,seed%10,seed);}}yield;
  cut(g,rect(d.x-5,d.y-5,d.w+10,d.h+5,1),f(shade(m.color,-.3)),{seed:seed+5,shadow:2});cut(g,rect(d.x,d.y,d.w,d.h,1),m.toldo?f('#5a3f30'):f('#3f4a50'),{seed:seed+6,shadow:0,print:papel(m.toldo?'tabla':'folleto'),printScale:.35,printA:.6});cut(g,rect(d.x+7,d.y+10,d.w-14,m.toldo?66:110,1),mix(cristal,'#3f4a50',q?.8:.2),{seed:seed+7,shadow:0});
  if(m.nota&&!q)label(g,m.nota,d.x+d.w/2,d.y+44,d.w-16,24,{color:CREAM,rot:-.06});if(m.cajero&&!q){const x=v.x+v.w-34;cut(g,rect(x,v.y+40,32,84,1),m.color,{seed:seed+8,shadow:3});cut(g,rect(x+5,v.y+48,22,18,1),'#a9d0c4',{seed:seed+9,shadow:0});cut(g,rect(x+6,v.y+74,20,14,1),CREAM,{seed:seed+10,shadow:0,text:.6,textScale:.3});}yield;
  if(m.toldo){const n=8,b=W*.94/n;for(let i=0;i<n;i++)cut(g,[[W*.03+i*b+3,y+42],[W*.03+(i+1)*b+3,y+41],[W*.03+(i+1)*b,y+74+(i%2)*4],[W*.03+i*b,y+73+(i%2)*3]],f(i%2?CREAM:m.toldo),{seed:seed+i,shadow:4,amp:.8});}
  cut(g,rect(W*.02,y-4,W*.96,50,1),f(m.color),{seed:seed+11,shadow:5,print:m.lisa?undefined:papel(m.papel),printScale:.4,printA:.35});
  const L=LOGO[l.marca],x=W*(L?m.lisa?.5:.14:0),z=L?W*.7:W*.88;if(L&&!m.lisa){L(g,x,y+16,30,f(m.color));letra(g,m.rotulo,W*.61,y+22,30,f(m.tinta),z);}else if(L){const k=circ(x,y-26,58,58,20);cut(g,k,f(m.color),{seed:seed+12,shadow:5});L(g,x-3,y-20,31,f(m.color));letra(g,m.rotulo,W*.82,y+22,24,f(m.tinta),W*.3,'bold');}else letra(g,m.rotulo,W*.5,y+22,30,f(m.tinta),z);yield;
  estropear(g,c,m,v,d,y,l,l.estado);
};
