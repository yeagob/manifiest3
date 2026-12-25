import {INK,CREAM,RED,GOLD,BLUE,canvas,seeded,cut,rect,label,sans,path} from './paper.js';
import {MUEBLES,mueble,arbol} from './edificios.js';
import {tr} from './idioma.js';
const PINTADAS=[[tr('SE NOS OYE'),RED],[tr('BARRIO SÍ'),BLUE],[tr('NO NOS VAMOS'),'#1f4f52'],[tr('TINTA VIVA'),INK],[tr('AQUÍ VIVO'),'#59405f'],[tr('VECINA, BAJA'),'#a8452f']];
const CARTELES=[[tr('HOY'),tr('A LA CALLE'),RED],[tr('NO SE'),tr('CIERRA'),GOLD],[tr('BARRIO'),tr('EN PIE'),CREAM],[tr('ASAMBLEA'),tr('A LAS 7'),GOLD]];
const poly=(n,f)=>{const p=[];for(let i=0;i<n;i++)p.push(f(i,i/n*Math.PI*2));return p;};
function lista(){
  const l=[],add=(nombre,box,draw,k=1)=>l.push({nombre,box,draw,k}),esc=(g,R,p)=>p.map(([x,y])=>[x*R,y*R]);
  const llena=(g,R,p,c)=>{path(g,esc(g,R,p));g.fillStyle=c;g.fill();};
  add('blanco',[.2,.2,.1,.1],(g,R)=>{g.fillStyle='#fff';g.fillRect(-R,-R,2*R,2*R);});
  add('sombra',[1.5,.2,.62,.09],(g,R)=>llena(g,R,[[-.55,0],[-.24,-.055],[.2,-.05],[.78,.015],[.22,.06],[-.3,.055]],'#fff'));
  for(let i=0;i<4;i++){const r=seeded(i*13+4);add('llama'+i,[.7,1.5,.35,1.4],(g,R)=>{const w=.2+r()*.1;cut(g,esc(g,R,[[-w,0],[-w*.8,-.5],[(r()-.5)*.2,-1.3],[w*.7,-.6],[w,0]]),'#ffffff',{shadow:0,amp:2,step:12,seed:i,dots:.18});});}
  for(let i=0;i<3;i++)add('humo'+i,[1.3,1,.65,.5],(g,R)=>cut(g,esc(g,R,poly(9,(k,a)=>{const m=.45+.12*Math.sin(k*2.4+i*2);return [Math.cos(a)*m,Math.sin(a)*m*.72];})),'#ffffff',{shadow:0,amp:3,step:12,seed:i+7,text:.28,dots:.14}),.8);
  add('halo',[1,1,.5,.5],(g,R)=>{for(let i=0;i<5;i++){g.globalAlpha=.2;g.fillStyle='#fff';g.beginPath();g.arc(0,0,(.48-i*.09)*R,0,7);g.fill();}});
  add('rayo',[1.3,1.3,.65,.65],(g,R)=>cut(g,esc(g,R,poly(20,(k,a)=>{const m=k%2?.2:k%4?.42:.58;return [Math.cos(a)*m,Math.sin(a)*m];})),'#ffffff',{shadow:0,amp:.8,seed:31}),.8);
  add('destello',[1.2,.8,.16,.4],(g,R)=>cut(g,esc(g,R,[[-.08,-.06],[.2,-.14],[.16,-.32],[.42,-.16],[.94,0],[.42,.16],[.18,.3],[.2,.12],[-.08,.06]]),'#ffffff',{shadow:0,amp:1,seed:32}));
  add('chispa',[.24,.08,.12,.04],(g,R)=>llena(g,R,[[-.1,0],[0,-.025],[.1,0],[0,.025]],'#fff'));
  for(let i=0;i<3;i++)add('trozo'+i,[.3,.26,.15,.13],(g,R)=>cut(g,esc(g,R,[[[-.1,-.06],[.09,-.09],[.05,.08]],[[-.1,-.02],[0,-.1],[.11,.0],[-.02,.09]],[[-.11,-.05],[.1,-.03],[.08,.04],[-.09,.06]]][i]),'#ffffff',{shadow:1,clean:true}));
  add('pelota',[.16,.16,.08,.08],(g,R)=>{llena(g,R,poly(14,(k,a)=>[Math.cos(a)*.065,Math.sin(a)*.065]),'#1c1a1c');llena(g,R,poly(8,(k,a)=>[-.02+Math.cos(a)*.018,-.022+Math.sin(a)*.018]),'#8a8486');});
  add('bote',[.34,.2,.17,.1],(g,R)=>{cut(g,rect(-.12*R,-.05*R,.24*R,.1*R),'#8b98a3',{shadow:1,clean:true});cut(g,rect(-.05*R,-.052*R,.09*R,.104*R),'#b7392f',{shadow:0,clean:true});cut(g,rect(.11*R,-.03*R,.03*R,.06*R),'#25201f',{shadow:0,clean:true});});
  add('piedra',[.24,.22,.12,.11],(g,R)=>cut(g,esc(g,R,[[-.07,-.02],[-.02,-.07],[.06,-.05],[.08,.02],[.02,.07],[-.06,.05]]),'#8b8577',{shadow:1,dots:.4,dotScale:.5}));
  add('papel',[.34,.16,.17,.08],(g,R)=>cut(g,esc(g,R,[[-.13,-.05],[.12,-.06],[.13,.04],[-.12,.05]]),CREAM,{shadow:1,text:.5,textScale:.3,amp:.6}));
  for(let i=0;i<2;i++)add('valla'+i,[.9,1.2,.16,1.1],(g,R)=>{for(const x of [-.05,.5])cut(g,rect(x*R,-1.02*R,.06*R,1.02*R),BLUE,{shadow:2,amp:.5});cut(g,rect(-.09*R,-.95*R,.72*R,.2*R,1),i?CREAM:RED,{shadow:2,dots:.1});cut(g,rect(-.09*R,-.62*R,.72*R,.18*R,1),i?RED:CREAM,{shadow:2,dots:.1});});
  const PELO=[['#b5834a','#e8d9b5'],['#3b3230','#8a5a3c'],['#e6dcc4','#a8764a']];
  PELO.forEach(([c,d],i)=>{for(const q of [0,1])add('perro'+i+(q?'!':''),[1.1,.86,.55,.78],(g,R)=>{
    const L=i===1?.05:0,pata=(x,z)=>cut(g,esc(g,R,[[x-.035,-.3],[x+.04,-.3],[x+.035+z,0],[x-.045+z,0]]),i===2?d:c,{shadow:1,amp:.4});for(const [x,z] of q?[[-.27,-.07],[-.17,.08],[.13,-.08],[.21,.07]]:[[-.27,0],[-.18,.02],[.13,0],[.21,.02]])pata(x,z);
    cut(g,esc(g,R,[[-.3,-.44],[-.44,-.62-L],[-.39,-.65-L],[-.24,-.47]]),c,{shadow:1,amp:.4});cut(g,esc(g,R,[[-.33,-.45],[.2,-.49],[.27,-.36],[.2,-.24],[-.3,-.25]]),c,{shadow:2,dots:.12,text:.12});cut(g,esc(g,R,[[-.12,-.47],[.08,-.48],[.05,-.33],[-.1,-.32]]),d,{shadow:0,amp:.6});
    cut(g,esc(g,R,[[.15,-.5],[.2,-.7],[.36,-.71],[.5,-.58],[.48,-.5],[.3,-.46]]),c,{shadow:2});cut(g,esc(g,R,i===1?[[.2,-.68],[.21,-.8],[.29,-.7]]:[[.19,-.7],[.27,-.7],[.24,-.5],[.17,-.53]]),i===2?d:'#59402f',{shadow:1,amp:.4});cut(g,esc(g,R,[[.46,-.6],[.52,-.59],[.5,-.54],[.46,-.55]]),INK,{shadow:0,amp:.2});cut(g,esc(g,R,[[.33,-.65],[.37,-.65],[.37,-.61],[.33,-.61]]),INK,{shadow:0,clean:true});cut(g,esc(g,R,[[.14,-.52],[.24,-.45],[.21,-.41],[.12,-.48]]),RED,{shadow:0,amp:.2});},.9);});
  add('cono',[.5,.66,.25,.6],(g,R)=>{cut(g,esc(g,R,[[-.2,-.04],[.2,-.04],[.2,.02],[-.2,.02]]),'#3b3634',{shadow:2,amp:.3});cut(g,esc(g,R,[[-.13,-.03],[-.035,-.54],[.035,-.54],[.13,-.03]]),'#d9702f',{shadow:2,amp:.4,dots:.1});cut(g,esc(g,R,[[-.095,-.2],[-.065,-.34],[.065,-.34],[.095,-.2]]),CREAM,{shadow:0,amp:.3});});
  add('aviso',[1,1.3,.5,1.24],(g,R)=>{for(const s of [-1,1])cut(g,esc(g,R,[[s*.1-.03,-.6],[s*.1+.03,-.6],[s*.28+.03,0],[s*.28-.03,0]]),'#3b3634',{shadow:2,amp:.3});cut(g,esc(g,R,[[0,-1.18],[.46,-.42],[-.46,-.42]]),RED,{shadow:3,amp:.6});cut(g,esc(g,R,[[0,-1.0],[.31,-.5],[-.31,-.5]]),GOLD,{shadow:0,amp:.4,dots:.15});cut(g,esc(g,R,[[-.16,-.53],[-.03,-.66],[.17,-.53]]),INK,{shadow:0,amp:.4});cut(g,esc(g,R,[[-.02,-.68],[.05,-.86],[.09,-.84],[.02,-.66]]),INK,{shadow:0,amp:.2});});
  add('arena',[1.7,.8,.85,.72],(g,R)=>{cut(g,esc(g,R,[[-.76,0],[-.4,-.34],[-.05,-.62],[.3,-.4],[.74,0]]),'#c9a566',{shadow:3,dots:.35,text:.15});cut(g,esc(g,R,[[-.05,-.62],[.3,-.4],[.74,0],[.12,0]]),'#a98448',{shadow:0,dots:.3});cut(g,esc(g,R,[[.12,-.5],[.17,-.52],[.36,-.05],[.3,-.03]]),'#6d4a34',{shadow:1,amp:.3});});
  add('farola',[1.5,4.9,.36,4.75],(g,R)=>{const c='#33474f';cut(g,esc(g,R,[[-.16,0],[-.13,-.5],[.13,-.5],[.16,0]]),c,{shadow:3});cut(g,esc(g,R,[[-.055,-.45],[-.04,-4.5],[.05,-4.5],[.06,-.45]]),c,{shadow:3,dots:.12});cut(g,esc(g,R,[[-.03,-4.52],[.62,-4.66],[.62,-4.56],[-.01,-4.4]]),c,{shadow:2});cut(g,esc(g,R,[[.42,-4.6],[.98,-4.62],[1.04,-4.42],[.36,-4.4]]),c,{shadow:3});cut(g,esc(g,R,[[.42,-4.41],[.98,-4.43],[.9,-4.3],[.5,-4.29]]),GOLD,{shadow:0,dots:.25});},.55);
  add('indicador',[.52,.6,.26,.54],(g,R)=>{
    cut(g,esc(g,R,[[-.2,-.37],[-.01,-.49],[.2,-.38],[.01,.02]]),CREAM,{shadow:4,amp:1,step:14,seed:21,text:.3,textScale:.4});
    cut(g,esc(g,R,[[-.145,-.355],[-.004,-.435],[0,-.065]]),RED,{shadow:0,amp:.6,seed:22,dots:.12});cut(g,esc(g,R,[[-.004,-.435],[.145,-.36],[0,-.065]]),'#8a2b27',{shadow:0,amp:.6,seed:23,text:.2,textScale:.4});
    cut(g,esc(g,R,[[-.145,-.355],[-.004,-.435],[.145,-.36],[0,-.29]]),'#d65a48',{shadow:0,amp:.5,seed:24});
  },1.2);
  add('duda',[.4,.4,.2,.3],(g,R)=>{cut(g,esc(g,R,[[-.15,.05],[.01,-.25],[.16,.06]]),RED,{shadow:2,amp:.8});g.fillStyle=CREAM;g.font='bold '+.18*R+'px Arial';g.textAlign='center';g.fillText('?',.005*R,.02*R);});
  add('marca',[1,.36,.5,.18],(g,R)=>{g.strokeStyle='#fff';g.lineWidth=.045*R;g.beginPath();g.ellipse(0,0,.44*R,.13*R,0,0,7);g.stroke();});
  for(const k of MUEBLES)if(k!=='coche'&&k!=='contenedor')for(const q of [0,1]){const m=mueble(k,!!q);add(k+(q?'!':''),m.box,m.draw,k==='coche'||k==='puesto'?.85:.8);}
  for(let i=0;i<4;i++){const a=arbol(i+3);add('arbol'+i,a.box,a.draw,.45);}
  PINTADAS.forEach(([t,c],i)=>add('pintada'+i,[2.3,.95,1.15,.5],(g,R)=>{const r=seeded(i*31+5);g.rotate((r()-.5)*.09);g.textAlign='center';g.textBaseline='middle';let z=.5*R;g.font=sans(z,'italic 900');const w=g.measureText(t).width;if(w>2.05*R){z*=2.05*R/w;g.font=sans(z,'italic 900');}g.globalAlpha=.9;g.fillStyle=c;g.fillText(t,0,0);g.globalAlpha=.75;for(let k=0;k<9;k++)g.fillRect((r()*1.8-.9)*R,z*.24,(.008+r()*.014)*R,r()*.22*R);},.8));
  CARTELES.forEach(([a,b,c],i)=>add('cartel'+i,[.8,1,.4,.5],(g,R)=>{cut(g,rect(-.31*R,-.42*R,.6*R,.84*R,3),c,{text:.18,textScale:.5,shadow:3,seed:i+40});g.fillStyle=c===RED?CREAM:INK;g.textAlign='center';g.textBaseline='middle';for(const [t,y] of [[a,-.18],[b,.12]]){let z=.2*R;g.font=sans(z,'900');const w=g.measureText(t).width;if(w>.52*R){z*=.52*R/w;g.font=sans(z,'900');}g.fillText(t,0,y*R);}g.fillRect(-.24*R,-.02*R,.48*R,.014*R);}));
  for(let i=0;i<4;i++)add('tiza'+i,[1.5,1.2,.75,.6],(g,R)=>{g.strokeStyle=['#f6ecd0','#f0cc8a','#f3c9bd','#cfe0dc'][i];g.lineWidth=.055*R;g.lineCap='round';g.lineJoin='round';g.globalAlpha=.85;const L=(...p)=>{g.beginPath();p.forEach(([x,y],k)=>k?g.lineTo(x*R,y*R):g.moveTo(x*R,y*R));g.stroke();};
    if(i===0){g.beginPath();g.arc(0,0,.24*R,0,7);g.stroke();for(let k=0;k<8;k++)L([Math.cos(k*.785)*.32,Math.sin(k*.785)*.32],[Math.cos(k*.785)*.5,Math.sin(k*.785)*.5]);}
    if(i===1){L([-.4,.42],[-.4,-.08],[0,-.45],[.4,-.08],[.4,.42],[-.4,.42]);L([-.1,.42],[-.1,.1],[.12,.1],[.12,.42]);}
    if(i===2){for(let k=0;k<5;k++){g.beginPath();g.arc(Math.cos(k*1.257)*.2*R,(-.15+Math.sin(k*1.257)*.2)*R,.11*R,0,7);g.stroke();}L([0,.05],[0,.5]);}
    if(i===3)for(let k=0;k<3;k++){L([-.6+k*.4,-.2],[-.2+k*.4,-.2],[-.2+k*.4,.2],[-.6+k*.4,.2],[-.6+k*.4,-.2]);}},.7);
  return l;
}
export function hoja(res,pag,lado=2048){
  const l=lista().map(q=>({...q,R:res*q.k,w:Math.ceil(q.box[0]*res*q.k),h:Math.ceil(q.box[1]*res*q.k)})).sort((a,b)=>b.h-a.h),c=canvas(lado,lado),g=c.getContext('2d'),piezas={};let x=4,y=4,alto=0;
  for(const q of l){
    if(x+q.w+6>lado){x=4;y+=alto+6;alto=0;}if(y+q.h+6>lado)throw Error('La hoja de la calle no cabe');
    g.save();g.beginPath();g.rect(x,y,q.w,q.h);g.clip();g.translate(x+q.box[2]*q.R,y+q.box[3]*q.R);q.draw(g,q.R);g.restore();
    piezas[q.nombre]={nombre:q.nombre,pag,u0:x/lado,v0:y/lado,u1:(x+q.w)/lado,v1:(y+q.h)/lado,w:q.w/q.R,h:q.h/q.R,ox:q.box[2],oy:q.box[3]};x+=q.w+6;alto=Math.max(alto,q.h);
  }
  return {canvas:c,piezas,lado,alto:y+alto};
}
export function rotulos(G,pag,lado){
  const tex=G.textura(lado,lado,{mip:false}),m=new Map();let x=2,y=2,alto=0;
  const vaciar=()=>{G.volcar();m.clear();x=y=2;alto=0;};
  return {tex,vaciar,pieza(clave,w,h,ox,oy,D,draw){
    let p=m.get(clave);if(p)return p;const W=Math.min(lado-4,Math.ceil(w*D)),H=Math.min(lado-4,Math.ceil(h*D));
    if(x+W+2>lado){x=2;y+=alto+2;alto=0;}if(y+H+2>lado)vaciar();
    const c=canvas(W,H),g=c.getContext('2d');g.scale(D,D);g.translate(ox,oy);draw(g);G.subir(tex,c,x,y);
    p={pag,u0:x/lado,v0:y/lado,u1:(x+W)/lado,v1:(y+H)/lado,w:W/D,h:H/D,ox,oy};m.set(clave,p);x+=W+2;alto=Math.max(alto,H);return p;
  }};
}
export function bocadillo(R,D,texto,max=230){
  const clave='b'+max+texto,F='600 14px Georgia, serif';let l=medido.get(clave);
  if(!l){const g=regla();g.font=F;const lines=[];let q='';for(const w of texto.split(' ')){if(g.measureText(q+w).width>max){lines.push(q.trim());q='';}q+=w+' ';}lines.push(q.trim());l={lines,w:Math.max(...lines.map(t=>g.measureText(t).width))+24};if(medido.size>300)medido.clear();medido.set(clave,l);}
  const {lines,w}=l,h=lines.length*18+16;
  return R.pieza(clave,w+18,h+26,w/2+7,h+7,D,g=>{
    g.shadowColor='rgba(20,14,16,.5)';g.shadowBlur=5*D;g.shadowOffsetX=g.shadowOffsetY=3*D;g.fillStyle=CREAM;path(g,[[-w/2,-h+2],[w/2-2,-h],[w/2,-3],[9,0],[0,11],[-7,1],[-w/2+3,0]]);g.fill();g.shadowColor='transparent';
    g.fillStyle=INK;g.font=F;g.textAlign='center';g.textBaseline='middle';lines.forEach((t,i)=>g.fillText(t,0,-h+17+i*18));
  });
}
const medido=new Map();let reg=null;const regla=()=>reg||(reg=canvas(4,4).getContext('2d'));
export function cinta(R,D,texto,f=13,color=GOLD,tinta=INK){
  const F=(f>13?'900 ':'bold ')+f+'px '+(f>13?'Verdana, "DejaVu Sans", ':'')+'Arial, sans-serif',clave='c'+f+color+texto;let w=medido.get(clave);if(!w){const g=regla();g.font=F;w=g.measureText(texto).width+f*1.7;medido.set(clave,w);}
  const h=f*2.1;return R.pieza(clave,w+14,h+14,w/2+5,h/2+5,D,g=>{
    g.shadowColor='rgba(20,14,16,.45)';g.shadowBlur=4*D;g.shadowOffsetY=3*D;g.fillStyle=color;path(g,[[-w/2,-h/2],[w/2-3,-h/2-1],[w/2,-h*.2],[w/2-3,0],[w/2,h*.3],[w/2-2,h/2],[-w/2+2,h/2+1],[-w/2-1,h*.2],[-w/2+2,-h*.1]]);g.fill();g.shadowColor='transparent';
    g.fillStyle=tinta;g.font=F;g.textAlign='center';g.textBaseline='middle';g.fillText(texto,0,1);
  });
}
export function lona(R,texto,D){
  const W=640,H=150;return R.pieza('lona'+texto,W,H,0,0,D,g=>{
    cut(g,rect(4,5,W-12,H-14,3),CREAM,{text:.1,shadow:3,amp:2.4,step:18,seed:12});g.fillStyle=RED;g.fillRect(14,H-34,W-34,9);
    g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';let z=78;g.font=sans(z,'900');const w=g.measureText(texto).width;if(w>W-50)z*=(W-50)/w;g.save();g.translate(W/2,H*.43);g.scale(1,Math.min(1.7,78/z));g.font=sans(z,'900');g.fillText(texto,0,0);g.restore();
  });
}
