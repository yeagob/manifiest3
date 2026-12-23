import {seeded,hash,cut,rect} from './paper.js';
import {papel,pegote} from './papeles.js';
export const SALE=4;
export const ALTO=17.5;
const W=256,H=1024,FOTOS={ladrillo:['ladrillo','desconchado'],azulejo:['enlucido','grietas'],empapelado:['empapelado','enlucido'],carton:['hormigon','desconchado'],barrio:['grietas','ladrillo'],sillar:['desconchado','hormigon'],retales:['ladrillo','tablones'],lija:['hormigon','grietas'],tabla:['tablones'],chapa:['oxido'],revoco:['desconchado','ladrillo']};
export const costado=n=>({pw:W,ph:H,w:SALE,h:ALTO,ox:0,oy:ALTO,pasos:function*(g){
  const r=seeded(hash('costado'+n)),roto=[],tinta=[];
  for(let y=-6;y<=H+6;y+=9+r()*15){const x=W-30+(r()-.5)*24+Math.sin(y*.013+n.length)*13;roto.push([x+4+r()*7,y]);tinta.push([x-5-r()*13,y+(r()-.5)*7]);}
  tinta[0][1]=-6;tinta.at(-1)[1]=H+6;const p=papel(n);yield;
  g.fillStyle='#ffffff';g.beginPath();g.moveTo(-9,-6);roto.forEach(q=>g.lineTo(...q));g.lineTo(-9,H+6);g.closePath();g.fill();
  cut(g,[[-9,-6],...tinta,[-9,H+6]],'#d6d6d6',{seed:hash(n),amp:1.8,step:6,shadow:0,print:p,printScale:.55,printA:.7});yield;
  const f=FOTOS[n]||[];if(f.length)for(let i=0;i<6;i++){pegote(g,r()*W*.42-10,i*H/6+r()*70,60+r()*60,70+r()*80,f[i%f.length],i*9+n.length,'#dcdcdc');yield;}
  if(n!=='revoco')for(let i=0;i<7;i++){if(r()<.3)continue;const x=W*.3+r()*14,y=66+i*143;cut(g,rect(x-5,y-5,40,58,1),'#6e6e6e',{seed:i,shadow:0,amp:1});cut(g,rect(x,y,30,46,1),r()>.4?'#c9c9c9':'#4c4c4c',{seed:i+9,shadow:0,amp:.7,dots:.2});cut(g,rect(x-8,y+52,46,7,1),'#b4b4b4',{seed:i+19,shadow:0,amp:.7});}
  yield;cut(g,rect(-9,-6,W*.86,19,1),'#8a8a8a',{seed:7,shadow:0,amp:2});
  const q=g.createLinearGradient(0,0,34,0);q.addColorStop(0,'rgba(20,14,16,.34)');q.addColorStop(1,'rgba(20,14,16,0)');g.fillStyle=q;g.fillRect(0,0,34,H);
}});
