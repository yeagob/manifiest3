import {canvas,label,CREAM,GOLD} from './paper.js';
import {THEMES} from './levels.js';
import {PAPELES,papel} from './papeles.js';
import {FACHADAS,fachada} from './fachadas.js';
import {local} from './edificios.js';
import {TIPOS_LOCAL,ESTADOS_LOCAL} from './comercios.js';
import {imprenta,ministerio,villa,cine,instituto,solaria,travesia,mercado,estacion,iglesia} from './singulares.js';
const mesa=(w,h,color='#c9b98d')=>{const c=canvas(w,h),g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,w,h);g.globalAlpha=.4;g.fillStyle=g.createPattern(papel('kraft'),'repeat');g.fillRect(0,0,w,h);g.globalAlpha=1;return [c,g];};
export function poner(g,b,x,y,k){const c=canvas(b.pw,b.ph),q=c.getContext('2d'),t=performance.now();let n=0,m=0;const it=b.pasos(q);for(;;){const a=performance.now(),e=it.next();m=Math.max(m,performance.now()-a);n++;if(e.done)break;}tiempos.push([Math.round(performance.now()-t),n,Math.round(m)]);g.drawImage(c,x-b.ox*70*k,y-b.oy*70*k,b.pw*k,b.ph*k);}
export const tiempos=[];
function papeles(){const [c,g]=mesa(1600,1130);PAPELES.forEach((n,i)=>{const x=20+(i%6)*263,y=20+Math.floor(i/6)*275;g.save();g.shadowColor='rgba(24,17,18,.5)';g.shadowBlur=6;g.shadowOffsetY=4;g.fillStyle='#fff';g.fillRect(x,y,245,225);g.restore();g.drawImage(papel(n),0,0,512,470,x,y,245,225);label(g,n.toUpperCase(),x+122,y+235,200,32,{color:i%2?CREAM:GOLD});});return c;}
function fachadas(){const T=Object.keys(FACHADAS),[c,g]=mesa(2520,1540);T.forEach((t,i)=>{const th=THEMES[['manana','avenida','escuelas','avenida','cristal','manana','avenida','manana','avenida','escuelas','callejon','solar'][i]],b=t==='medianera'||t==='nave',x=30+(i%6)*415,y=700+Math.floor(i/6)*770;poner(g,fachada(37*i+11,8,b?6.4:10,th,{tipo:t,shop:b?false:undefined}),x,y,.68);label(g,t.toUpperCase(),x+190,y+24,190,34,{color:CREAM});});return c;}
function hitos(){const [c,g]=mesa(2300,850),o={};[[mercado(THEMES.manana,o),30],[estacion(THEMES.avenida,o),850],[iglesia(THEMES.manana,o),1700]].forEach(([b,x])=>poner(g,b,x,810,.68));return c;}
function lugares(){const [c,g]=mesa(2000,1500),l=[[imprenta(THEMES.manana),40,640,.7],[cine(THEMES.manana),720,640,.7],[instituto(THEMES.escuelas),1290,640,.7],[solaria(THEMES.cristal),40,1420,.7],[ministerio(),740,1420,.62],[villa(),1510,1420,.25]];for(const [b,x,y,k] of l)poner(g,b,x,y,k);return c;}
function vila(){const [c,g]=mesa(1700,1000);poner(g,villa(),70,960,.85);return c;}
function travesias(){const [c,g]=mesa(1700,760);[['manana',6],['avenida',9],['callejon',4]].forEach(([t,w],i)=>poner(g,travesia(i*7+3,w,9,THEMES[t],{fuga:.3+i*.2,cielo:true}),[40,560,1260][i],720,1));return c;}
const BANCOS=['ladrillo','comision'],PISOS=['solaria','llave'],TEMA=['manana','avenida','cristal','escuelas'];
const clase=m=>BANCOS.includes(m)?'banco':PISOS.includes(m)?'inmobiliaria':TIPOS_LOCAL[m].genero?'comercio':'multinacional';
function locales(){const [c,g]=mesa(2520,1560);Object.keys(TIPOS_LOCAL).forEach((m,i)=>poner(g,local(i*37+11,6.4,8.2,THEMES[TEMA[i%4]],{marca:m,tipo:clase(m),estado:'intacto'}),40+(i%6)*414,720+Math.floor(i/6)*790,.8));return c;}
function atacados(){const [c,g]=mesa(2520,1960);['pera','ladrillo','pan'].forEach((m,j)=>ESTADOS_LOCAL.forEach((e,i)=>{poner(g,local(j*37+48,6.4,6,THEMES[TEMA[j]],{marca:m,tipo:clase(m),estado:e,pintado:e==='pintado'||e==='roto'&&j===1}),40+i*496,580+j*640,.95);label(g,e.toUpperCase(),270+i*496,612+j*640,170,34,{color:i%2?CREAM:GOLD});}));return c;}
const LISTA={locales,atacados,papeles,fachadas,hitos,lugares,vila,travesias};
export const nombres=()=>Object.keys(LISTA);
export const mostrar=n=>{tiempos.length=0;const c=LISTA[n]();document.body.replaceChildren(c);return [c.width,c.height,JSON.stringify(tiempos)];};
