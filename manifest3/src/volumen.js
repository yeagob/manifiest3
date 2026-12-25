import {canvas,cut} from './paper.js';
import {MAQUETAS} from './maquetas.js';
const MARGEN=4,HOLGURA=.12;
const pot=n=>{let p=128;while(p<n)p*=2;return p;};
const resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],punto=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function piezasDe(m){
  const caras=[],hojas=new Map(),pide=(n,w,h,espejo=false)=>{const k=n+(espejo?'<':'')+'|'+w.toFixed(2)+'|'+h.toFixed(2);if(!hojas.has(k))hojas.set(k,{n,w,h,espejo});return hojas.get(k);};
  let x0=1e9,x1=-1e9,y1=0,h1=0;for(const p of m.partes)for(const [x,h] of p.perfil){x0=Math.min(x0,x);x1=Math.max(x1,x);h1=Math.max(h1,h);}
  const partes=m.partes.map((p,i)=>{
    const l=p.perfil,hs=l.map(q=>q[1]),xs=l.map(q=>q[0]),a=Math.min(...hs),b=Math.max(...hs),c=p.centro||0,[w0,w1]=Array.isArray(p.ancho)?p.ancho:[p.ancho,p.ancho],w=h=>(w0+(w1-w0)*(h-a)/((b-a)||1))/2,mas=[],dentro=[(xs.reduce((n,q)=>n+q,0))/l.length,c,(a+b)/2];
    const cara=(v,uv,hoja)=>{let n=cruz(resta(v[1],v[0]),resta(v[2],v[0]));if(punto(n,resta(v[0],dentro))<0)n=n.map(q=>-q);const d=Math.hypot(...n)||1;mas.push({v,uv,hoja,n:n.map(q=>q/d)});};
    for(const s of [1,-1]){
      const propia=p.lado&&p.lado!=='lado',H=propia?pide(p.lado,Math.max(...xs)-Math.min(...xs),b-a,s<0):pide('lado',x1-x0,h1,s<0),ax=propia?Math.min(...xs):x0,ah=propia?b:h1;
      cara(l.map(([x,h])=>[x,c+s*w(h),h]),l.map(([x,h])=>[s>0?(x-ax)/H.w:1-(x-ax)/H.w,(ah-h)/H.h]),H);
    }
    for(let k=0;k<l.length;k++){
      const [ax,ah]=l[k],[bx,bh]=l[(k+1)%l.length],largo=Math.hypot(bx-ax,bh-ah);if(ah===a&&bh===a&&!p.suelo||largo<.01)continue;
      const n=p.caras?.[k]||'liso',W=Math.max(w(ah),w(bh))*2,plana=Math.abs(bh-ah)<Math.abs(bx-ax)*.4,H=n==='liso'?pide('liso',1,1):plana?pide(n,largo,W):pide(n,W,largo),A=w(ah),B=w(bh);
      if(plana){const [i,j,I,J]=ax<bx?[ax,ah,bx,bh]:[bx,bh,ax,ah],P=ax<bx?A:B,Q=ax<bx?B:A;cara([[i,c-P,j],[I,c-Q,J],[I,c+Q,J],[i,c+P,j]],[[0,0],[1,0],[1,1],[0,1]],H);}
      else {const sube=bh>ah,[i,j,I,J]=sube?[bx,bh,ax,ah]:[ax,ah,bx,bh],P=sube?B:A,Q=sube?A:B,s=(ax+bx)/2<dentro[0]?-1:1;cara([[i,c+s*P,j],[i,c-s*P,j],[I,c-s*Q,J],[I,c+s*Q,J]],[[0,0],[1,0],[1,1],[0,1]],H);}
    }
    const W=Math.max(w0,w1)/2,caja=p.caja||[Math.min(...xs),Math.max(...xs),c-W,c+W,a,b];y1=Math.max(y1,Math.abs(c)+W);caras.push(...mas);
    return {caras:mas,caja,luz:!!p.luz,abre:p.abre||'',i};
  });
  return {partes,luces:m.luces||null,hojas:[...hojas.values()],caja:[x0,x1,-y1,y1,0,h1]};
}
export function delante(a,b,ojo){
  let n=0;for(let i=0;i<3;i++){
    const j=i*2,antes=a[j+1]<=b[j]+HOLGURA,luego=b[j+1]<=a[j]+HOLGURA;if(!antes&&!luego)continue;const [u,w]=antes?[a[j+1],b[j]]:[b[j+1],a[j]];if(ojo[i]>=u&&ojo[i]<=w)return 0;const q=(ojo[i]>(u+w)/2)===antes?-1:1;if(n&&n!==q)return 0;n=q;
  }
  return n;
}
export function enOrden(l,ojo){
  const q=[...l],o=[];while(q.length){let k=q.findIndex((a,i)=>q.every((b,j)=>i===j||delante(a.caja,b.caja,ojo)<=0));if(k<0)k=0;o.push(q.splice(k,1)[0]);}return o;
}
function pintarHojas(m,d,R){
  const l=d.hojas.map(h=>({h,W:Math.ceil(h.w*R),H:Math.ceil(h.h*R)})).sort((a,b)=>b.H-a.H),area=l.reduce((n,q)=>n+(q.W+MARGEN*2)*(q.H+MARGEN*2),0);
  let ancho=pot(Math.max(...l.map(q=>q.W+MARGEN*2),Math.sqrt(area))),x=0,y=0,f=0;for(const q of l){if(x+q.W+MARGEN*2>ancho){x=0;y+=f;f=0;}q.x=x+MARGEN;q.y=y+MARGEN;x+=q.W+MARGEN*2;f=Math.max(f,q.H+MARGEN*2);}
  const alto=pot(y+f),c=canvas(ancho,alto),g=c.getContext('2d'),e=R/170;
  for(const {h,W,H,x,y} of l){
    g.save();g.beginPath();g.rect(x-MARGEN,y-MARGEN,W+MARGEN*2,H+MARGEN*2);g.clip();
    const lado=h.n==='lado',x0=lado?d.caja[0]:-h.w/2;g.translate(x,y+H);if(h.espejo){g.translate(W,0);g.scale(-1,1);}g.translate(-x0*R,0);
    const put=(g,p,col,o={})=>cut(g,p.map(([x,y])=>[x*R,y*R]),col,{clean:true,step:11*Math.max(.7,e),...o,amp:(o.amp??.9)*e*1.15,shadow:(o.shadow??2.4)*e,blur:3*e}),caja=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
    const a={w:h.w,h:h.h,espejo:h.espejo,caja,rueda:0};put(g,caja(x0-.2,-h.h-.2,h.w+.4,h.h+.4),m.color,{shadow:0,...(m.papel?.(R)||{})});(m.arte[h.n]||(()=>{}))(g,R,put,a);
    g.restore();g.save();g.globalAlpha=.5;g.strokeStyle='#f3e6c6';g.lineWidth=Math.max(1,.022*R);if(!lado)g.strokeRect(x+g.lineWidth/2,y+g.lineWidth/2,W-g.lineWidth,H-g.lineWidth);g.restore();
    h.u=x/ancho;h.v=y/alto;h.uw=W/ancho;h.vh=H/alto;
  }
  return c;
}
export function crearVolumen(G,R=96){
  const hechos=new Map(),V=[];
  const partir=k=>{const [n,i]=k.split('#');return [n,+i||0];},hay=k=>!!MAQUETAS[partir(k)[0]];
  function de(k){
    let q=hechos.get(k);if(q)return q;const [n,i]=partir(k),m=MAQUETAS[n](i);q=piezasDe(m);const c=pintarHojas(m,q,Math.min(R,m.res||R));q.tex=G.textura(c.width,c.height);G.subir(q.tex,c);hechos.set(k,q);return q;
  }
  const sitio=(o,x,y)=>{const a=o.ang||0,c=Math.cos(a),s=Math.sin(a);return [o.x+x*c-y*s,o.y+x*s+y*c];};
  const mira=(C,o)=>{const a=o.ang||0,c=Math.cos(a),s=Math.sin(a),x=C.ojo[0]-o.x,y=C.ojo[1]-o.y;return [x*c+y*s,y*c-x*s,C.ojo[2]-(o.sube||0)];};
  function corta(l,z){
    const o=[];for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length];if(a[2]>=z)o.push(a);if(a[2]>=z!==b[2]>=z){const t=(z-a[2])/(b[2]-a[2]);o.push(a.map((n,k)=>n+(b[k]-n)*t));}}return o;
  }
  function poligono(C,l,f){if(C.cerca)l=corta(l,C.cerca);if(l.length<3)return;for(const q of l)C.pon(q);for(let i=2;i<l.length;i++)f(l[0],l[i-1],l[i]);}
  function pinta(C,k,o){
    const q=de(k),e=mira(C,o),c=Math.cos(o.ang||0),s=Math.sin(o.ang||0),plano=o.plano>=0,dx=o.dx||0,dy=o.dy||0,al=o.sube||0;
    for(const p of enOrden(q.partes.filter(p=>!p.abre||!!o[p.abre]===(p.abre!=='cerrado')),e))for(const f of p.caras){
      if(punto(f.n,resta(e,f.v[0]))<=0)continue;const ny=f.n[0]*s+f.n[1]*c,nx=f.n[0]*c-f.n[1]*s,luz=Math.min(1,.8+.2*f.n[2]+.15*ny+.04*nx),h=f.hoja,n=Math.round(luz*255),col=plano?o.plano:n<<16|n<<8|n;
      poligono(C,f.v.map(([x,y,z],i)=>[...C.ver(...sitio(o,x,y),z+al),h.u+f.uv[i][0]*h.uw,h.v+f.uv[i][1]*h.vh]),(a,b,d)=>G.carton(q.tex,a,b,d,col,plano,dx,dy));
    }
  }
  function sombra(C,k,o,color,al){
    const [x0,x1,y0,y1]=de(k).caja,m=.1,l=[[x0-m,y0-m],[x1+m,y0-m],[x1+m*3.2,y1+m*2.6],[x0+m,y1+m*2.6]];
    poligono(C,l.map(([x,y])=>{const [X,Y]=sitio({...o,ang:0},x,y);return [...C.ver(X,Y,0),0,0];}),(a,b,d)=>G.tri(a[0],a[1],b[0],b[1],d[0],d[1],color,al));
  }
  function caja(C,k,o){
    const [x0,x1,y0,y1,h0,h1]=de(k).caja,l=[];for(const x of [x0,x1])for(const y of [y0,y1])for(const h of [h0,h1]){const q=C.ver(...sitio(o,x,y),h);C.pon(q);l.push(q);}
    return {x0:Math.min(...l.map(q=>q[0])),x1:Math.max(...l.map(q=>q[0])),y0:Math.min(...l.map(q=>q[1])),y1:Math.max(...l.map(q=>q[1]))};
  }
  function luces(C,k,o){return (de(k).luces||[]).map(([x,y,h])=>[h+(o.sube||0),0].map(h=>{const q=C.ver(...sitio(o,x,y),h);if(C.cerca&&q[2]<C.cerca)return null;C.pon(q);return [q[0],q[1],C.foco/q[2]];}));}
  const dentro=(C,k,o)=>{const e=mira(C,o),b=de(k).caja;return e.every((n,i)=>n>b[i*2]-.35&&n<b[i*2+1]+.35);};
  return {luces,dentro,hay,de,pinta,sombra,caja,medida:k=>de(k).caja,hecho:k=>hechos.has(k)};
}
