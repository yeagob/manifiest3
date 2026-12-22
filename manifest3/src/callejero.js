import {CIUDADES} from './ciudades.js';
const abiertos=new Map();
export const TIPO_CALLE=['avenida','calle','peatonal','plaza'];
export function abrir(id){
  if(abiertos.has(id))return abiertos.get(id);const c=Object.hasOwn(CIUDADES,id)?CIUDADES[id]:null;if(!c)return null;
  const nodos=[];for(let i=0;i<c.nodos.length;i+=2)nodos.push({x:c.nodos[i],y:c.nodos[i+1],sal:[]});
  const calles=c.calles.map((e,i)=>{
    const [a,b,n,t,ancho,plantas]=e,p=[[nodos[a].x,nodos[a].y]];for(let k=6;k<e.length;k+=2)p.push([e[k],e[k+1]]);p.push([nodos[b].x,nodos[b].y]);
    let largo=0;for(let k=1;k<p.length;k++)largo+=Math.hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]);
    const q={i,a,b,name:c.nombres[n],tipo:TIPO_CALLE[t],ancho,plantas,p,largo};nodos[a].sal.push(q);nodos[b].sal.push(q);return q;
  });
  const par=l=>{const p=[];for(let i=0;i<l.length;i+=2)p.push([l[i],l[i+1]]);return p;};
  const g={id,c,nodos,calles,plazas:c.plazas.map(([n,...l])=>({name:c.nombres[n],p:par(l)})),verdes:c.verdes.map(par),hitos:c.hitos.map(([x,y,tipo,name])=>({x,y,tipo,name}))};
  abiertos.set(id,g);return g;
}
export const dentroDe=(p,x,y)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d;};
export const plazaEn=(g,x,y)=>g.plazas.find(p=>p.name&&dentroDe(p.p,x,y));
export function cruceCerca(g,x,y){let b=0,m=1e12;g.nodos.forEach((n,i)=>{const d=(n.x-x)**2+(n.y-y)**2;if(d<m&&n.sal.length){m=d;b=i;}});return b;}
export const otro=(e,n)=>e.a===n?e.b:e.a;
export const desde=(e,n)=>e.a===n?e.p:[...e.p].reverse();
export function rumbo(e,n,lejos=14){
  const p=desde(e,n);let d=0;for(let i=1;i<p.length;i++){const L=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);d+=L;if(d>=lejos||i===p.length-1){const x=p[i][0]-p[0][0],y=p[i][1]-p[0][1],m=Math.hypot(x,y)||1;return [x/m,y/m];}}
  return [1,0];
}
const coste=(e,evita)=>e.largo*(e.tipo==='avenida'?.85:e.tipo==='plaza'?1:e.ancho<8?1.3:1)*(evita&&evita.has(e.i)?40:1)+3;
export function camino(g,a,b,evita){
  const d=new Float64Array(g.nodos.length).fill(Infinity),de=new Array(g.nodos.length),fijo=new Uint8Array(g.nodos.length),cola=[[0,a]];d[a]=0;
  while(cola.length){
    const [q,n]=cola[0],u=cola.pop();if(cola.length){let i=0;for(;;){let k=2*i+1;if(k>=cola.length)break;if(k+1<cola.length&&cola[k+1][0]<cola[k][0])k++;if(cola[k][0]>=u[0])break;cola[i]=cola[k];i=k;}cola[i]=u;}
    if(fijo[n])continue;fijo[n]=1;if(n===b)break;
    for(const e of g.nodos[n].sal){const m=otro(e,n),w=q+coste(e,evita)+(de[n]&&de[n].name!==e.name?9:0);if(w<d[m]){d[m]=w;de[m]=e;let i=cola.push([w,m])-1;while(i&&cola[(i-1)>>1][0]>w){const k=(i-1)>>1;cola[i]=cola[k];i=k;}cola[i]=[w,m];}}
  }
  if(!isFinite(d[b]))return null;const l=[];let n=b;while(n!==a){const e=de[n];l.unshift(e);n=otro(e,n);}return l;
}
export function recorrer(g,puntos,evita){
  const pasos=[],paradas=puntos.map(([x,y])=>cruceCerca(g,x,y));let n=paradas[0];
  for(let i=1;i<paradas.length;i++){
    if(paradas[i]===n)continue;const l=camino(g,n,paradas[i],evita);if(!l)return null;
    for(const e of l){const u=pasos.at(-1);if(u&&u.e===e){pasos.pop();n=otro(e,n);continue;}pasos.push({e,n});n=otro(e,n);}
  }
  return {pasos,ini:paradas[0],fin:n};
}
export const cruces=r=>[...r.pasos.map(p=>p.n),r.fin];
export const lineaDe=pasos=>{const l=[];for(const {e,n} of pasos)for(const q of desde(e,n))if(!l.length||l.at(-1)[0]!==q[0]||l.at(-1)[1]!==q[1])l.push(q);return l;};
export const largoDe=pasos=>pasos.reduce((a,p)=>a+p.e.largo,0);
export function puntoEn(l,s){for(let i=1;i<l.length;i++){const L=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]);if(s<=L||i===l.length-1){const u=L?Math.min(1,Math.max(0,s/L)):0;return [l[i-1][0]+(l[i][0]-l[i-1][0])*u,l[i-1][1]+(l[i][1]-l[i-1][1])*u];}s-=L;}return l[0];}
export function mirarFondo(g,e,n){
  const d0=rumbo(e,n);let prof=0,q=e,m=n;
  for(let i=0;i<14&&prof<170;i++){
    prof+=q.largo;m=otro(q,m);const p=g.nodos[m];if(q.tipo!=='plaza'&&plazaEn(g,p.x,p.y))return {prof,remate:'plaza'};
    let s=null,k=.9;for(const o of p.sal){if(o===q)continue;const [x,y]=rumbo(o,m),c=x*d0[0]+y*d0[1];if(c>k){k=c;s=o;}}if(!s)return {prof,remate:'edificio'};q=s;
  }
  return {prof:Math.min(prof,170),remate:'sigue'};
}
