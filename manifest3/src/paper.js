import {tr} from './idioma.js';
export const INK='#25201f';
export const CREAM='#efe2bd';
export const RED='#b7392f';
export const GOLD='#e3b75c';
export const BLUE='#2d5b80';
export const KRAFT='#d8c79a';
export const canvas = (w,h) => {const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c;};
export const seeded = n => {let a=(n*2654435761)>>>0||1;return ()=>{a^=a<<13;a>>>=0;a^=a>>>17;a^=a<<5;a>>>=0;return a/4294967296;};};
export const hash = t => {let h=7;for(const c of String(t))h=(h*31+c.charCodeAt(0))>>>0;return h;};
export function shade(hex,k){
  const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));
  return '#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('');
}
export function mix(a,b,t){
  const p=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255];},x=p(a),y=p(b);
  return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');
}
const LINES=tr(['Las vecinas se encuentran en el portal','EL BARRIO / CUADERNO VECINAL','La avenida cambia de nombre otra vez','Edición de la tarde','Un día en las calles de San Telmo','Los puestos abren antes del alba','RECORTES / Pequeños anuncios','Las puertas del mercado, cerradas','Se busca local con luz natural','La imprenta tira su último número','Cartas al director','Hoy, asamblea en el patio','Nadie firma los planos','Se arreglan paraguas y relojes']);
let tiles=null;
export function textures(){
  if(tiles)return tiles;
  const news=canvas(640,520),c=news.getContext('2d'),r=seeded(41);
  c.fillStyle=INK;c.textBaseline='top';
  for(let col=0;col<5;col++){
    let y=2,i=Math.floor(r()*LINES.length);
    c.save();c.beginPath();c.rect(col*128,0,122,520);c.clip();
    while(y<520){const big=r()>.9,h=big?25:15;if(y+h>520)break;c.font=(big?'bold 19px':'13.5px')+' Georgia, "Times New Roman", serif';c.fillText(LINES[i++%LINES.length],col*128+4-Math.floor(r()*30),y);y+=h+1;}
    c.restore();c.fillRect(col*128+125,0,.8,520);
  }
  const dots=canvas(72,72),d=dots.getContext('2d');d.fillStyle=INK;
  for(let y=0;y<12;y++)for(let x=0;x<6;x++){const q=1.35+.75*Math.sin((x*1.7+y*.9));d.beginPath();d.arc(x*12+(y%2)*6+3,y*6+3,q,0,7);d.fill();}
  const grain=canvas(256,256),g=grain.getContext('2d'),im=g.createImageData(256,256),q=seeded(9);
  for(let i=0;i<im.data.length;i+=4){const v=q()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=q()<.5?15:4;}
  g.putImageData(im,0,0);g.fillStyle='rgba(37,32,31,.045)';for(let y=0;y<256;y+=3)g.fillRect(0,y,256,1);
  return tiles={news,dots,grain};
}
export function torn(pts,amp,step,r){
  const out=[];
  for(let i=0;i<pts.length;i++){
    const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length],d=Math.hypot(u-x,v-y),n=Math.max(1,Math.round(d/step));
    for(let k=0;k<n;k++){const t=k/n,j=k?(r()-.5)*2*amp:(r()-.5)*amp;out.push([x+(u-x)*t-(v-y)/d*j,y+(v-y)*t+(u-x)/d*j]);}
  }
  return out;
}
export function path(c,pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();}
export function cut(c,pts,color,o={}){
  const t=textures(),r=seeded(o.seed||hash(pts.join())),shape=o.clean?pts:torn(pts,o.amp??1.2,o.step??9,r);
  c.save();
  if(o.shadow!==0){c.shadowColor='rgba(24,17,18,.5)';c.shadowBlur=o.blur??4;c.shadowOffsetX=o.shadow??3;c.shadowOffsetY=(o.shadow??3)*1.1;}
  path(c,shape);c.fillStyle=color;c.fill();c.shadowColor='transparent';
  if(o.edge){c.strokeStyle=o.edge;c.lineWidth=o.edgeW||2;c.stroke();}
  c.clip();
  if(o.text){const k=o.textScale||1,p=c.createPattern(t.news,'repeat');p.setTransform(new DOMMatrix([k,0,0,k,r()*400,r()*300]));c.globalAlpha=o.text;c.fillStyle=p;path(c,shape);c.fill();}
  if(o.print){const k=o.printScale||1,p=c.createPattern(o.print,'repeat');p.setTransform(new DOMMatrix([k,0,0,k,r()*300,r()*300]));c.globalAlpha=o.printA??1;c.globalCompositeOperation='multiply';c.fillStyle=p;path(c,shape);c.fill();c.globalCompositeOperation='source-over';}
  if(o.dots){const k=o.dotScale||1,p=c.createPattern(t.dots,'repeat');p.setTransform(new DOMMatrix([k,0,0,k,r()*50,0]));c.globalAlpha=o.dots;c.fillStyle=p;path(c,o.dotArea||shape);c.fill();}
  c.globalAlpha=.8;c.fillStyle=c.createPattern(t.grain,'repeat');path(c,shape);c.fill();
  c.restore();return shape;
}
export const rect = (x,y,w,h,k=0) => [[x,y+k],[x+w,y-k],[x+w-k*.4,y+h],[x+k*.5,y+h+k*.5]];
export function label(c,text,x,y,w,h,o={}){
  c.save();c.translate(x,y);c.rotate(o.rot||0);
  cut(c,rect(-w/2,-h/2,w,h,o.skew??1.5),o.color||CREAM,{amp:1,step:12,shadow:o.shadow??3,text:o.text||0,seed:hash(text)});
  c.fillStyle=o.ink||INK;c.textAlign='center';c.textBaseline='middle';
  let s=h*.62;c.font='bold '+s+'px Verdana, "DejaVu Sans", Arial, sans-serif';const m=c.measureText(text).width;if(m>w*.9){s*=w*.9/m;c.font='bold '+s+'px Verdana, "DejaVu Sans", Arial, sans-serif';}
  c.fillText(text,0,h*.03);c.restore();
}
export const sans = (s,b='bold') => b+' '+s+'px Verdana, "DejaVu Sans", Arial, sans-serif';
