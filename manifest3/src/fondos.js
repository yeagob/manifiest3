import {CREAM,seeded} from './paper.js';
import {RUTAS,optOf} from './rutas.js';
import {num,tono,mezcla} from './gl.js';
import {SALE} from './costados.js';
export const BOCA=-.3;
const HONDO=14,TINTA=0x261b20,CREMA=num(CREAM),SIN=new Set(['solar','plaza','ministerio']),REMATES=['edificio','edificio','plaza','sigue'];
const limpio=(c,i)=>({x:c.x,w:Math.max(2.6,Math.min(11,c.w||5)),ang:Math.max(-40,Math.min(40,c.ang||0)),prof:Math.max(18,Math.min(120,c.prof||50)),remate:c.remate||'edificio',tipo:c.tipo||'calle',lado:c.lado||'ambos',name:c.name||'',i});
export function crucesDe(tramos,s,muros=[]){
  const l=[],reales=new Set();
  RUTAS[s.level].forEach((g,i)=>{const v=optOf(s,i).via;if(!v||!v.cruces)return;reales.add(g.x);for(const c of v.cruces)l.push({...limpio(c,l.length),real:true});});
  const inventa=(x,ancho)=>{const n=Math.abs(Math.round(x*10)),r=seeded(n*13+5);r();if(muros.some(m=>Math.abs(m.x-x)<m.w/2+ancho/2+.6))return;l.push(limpio({x,w:ancho,ang:(r()-.5)*36,prof:34+r()*62,remate:REMATES[Math.floor(r()*4)],tipo:ancho>5.4?'avenida':ancho<3.6?'callejon':'calle'},n));};
  tramos.forEach((t,k)=>{
    if(reales.has(t.x0))return;const p=tramos[k-1];if(p&&!SIN.has(t.id))inventa(t.x0-.2,5.8);if(SIN.has(t.id))return;
    let x=Math.ceil(t.x0/10)*10;for(;;){const r=seeded(Math.abs(x)*7+31);r();x=Math.round(x+20+r()*20);if(x>t.x1-9)break;inventa(x,3+r()*3.4);}
  });
  return l.sort((a,b)=>a.x-b.x);
}
export const alto=l=>(l.h||9)*(l.e||1);
export const casasDe=(c,lado)=>{
  if(c['m'+lado])return c['m'+lado];const o=[],v=c.vecinas,r=seeded(c.i*3+lado*7+2);let p=0,k=lado,antes=lado?c.b:c.a,sepa=false;if(!v||!v.length)return o;r();
  while(p<c.prof&&o.length<16){const l=v[k%v.length],w=l.x1-l.x;o.push({l,p0:p,p1:p+w,asoma:!antes||sepa||alto(l)>alto(antes)+.2});antes=l;sepa=r()>.8;p+=w+(sepa?.9:0);k+=1+Math.floor(r()*2);}
  return c['m'+lado]=o;
};
export const encoge=p=>.475*HONDO/(HONDO+p);
export const cabe=r=>r>0?Math.min(SALE,HONDO/r-HONDO):SALE;
export function crearFondos({G,arbol,costado}){
  function pared(P,l,s,xa,pa,xb,pb,sombra,far,n=0){
    const {W,ppm,hor,cx}=P,g=P.G,X=(x,p)=>W/2+(x-cx)*ppm*encoge(p),Y=(h,p)=>hor+g*(2*encoge(p)-1)-h*ppm*encoge(p),a=X(xa,pa),b=X(xb,pb);if(Math.max(a,b)<0||Math.min(a,b)>W)return;
    const q=costado(l,s),h=q.h,col=mezcla(TINTA,far,Math.min(1,n*1.5)),k=sombra+n*(1-sombra);if(!q.tex){G.cuad([a,Y(h,pa),b,Y(h,pb),b,Y(0,pb),a,Y(0,pa)],mezcla(q.color,col,k));return;}
    G.tintado(q.tex,[a,Y(h,pa),1/encoge(pa),0,0,a,Y(0,pa),1/encoge(pa),0,q.v,b,Y(h,pb),1/encoge(pb),1,0,b,Y(0,pb),1/encoge(pb),1,q.v],q.color,col,k);
  }
  function pinta(P,c,tema,textura){
    const {W,ppm,hor,cx,D}=P,g=P.G,m=Math.tan(c.ang*Math.PI/180),sp=encoge,X=(x,p)=>W/2+(x+m*p-cx)*ppm*sp(p),Y=(h,p)=>hor+g*(2*sp(p)-1)-h*ppm*sp(p),f=c.prof,x0=c.x0,x1=c.x1,niebla=p=>.62*p/(p+34);
    if(Math.max(X(x1,0),X(x1,f))<-20||Math.min(X(x0,0),X(x0,f))>W+20)return;
    const losa=(a,b,p0,p1,col,al=1)=>G.cuad([X(a,p1),Y(0,p1),X(b,p1),Y(0,p1),X(b,p0),Y(0,p0)+1,X(a,p0),Y(0,p0)+1],col,al);
    const cara=(l,xa,pa,xb,pb,sombra)=>{
      const t=textura(l),n=niebla((pa+pb)/2),col=mezcla(TINTA,tema.far,Math.min(1,n*1.5)),q=sombra+n*(1-sombra);
      if(!t){const h=(l.h||9)*(l.e||1);G.cuad([X(xa,pa),Y(h,pa),X(xb,pb),Y(h,pb),X(xb,pb),Y(0,pb),X(xa,pa),Y(0,pa)],mezcla(tono(tema.far,-.15),col,q));return;}
      const e=l.e||1,h1=t.oy*e,h0=(t.oy-t.h)*e;G.lienzo(t.tex,[X(xa,pa),Y(h1,pa),1/sp(pa),t.recto.u0,t.v0,X(xa,pa),Y(h0,pa),1/sp(pa),t.recto.u0,t.v1,X(xb,pb),Y(h1,pb),1/sp(pb),t.recto.u1,t.v0,X(xb,pb),Y(h0,pb),1/sp(pb),t.recto.u1,t.v1],col,q);
    };
    const fin=c.remate==='plaza'?f+26:c.remate==='sigue'?f+30:f,v=c.vecinas||[];
    if(c.remate==='plaza')losa(x0-14,x1+14,f,fin,mezcla(tono(tema.ground2,.06),tema.far,niebla(f)));
    if(c.remate==='sigue')losa(x0,x1,f,fin,mezcla(tema.ground,tema.far,niebla(fin)));
    if(v.length){const mitad=c.w/2+(c.remate==='plaza'?12:5);let x=c.x-mitad,k=c.i%v.length;while(x<c.x+mitad){const l=v[k++%v.length],w=l.x1-l.x;cara(l,x,fin,x+w,fin,c.remate==='sigue'?.45:.05);x+=w;}}
    if(c.remate==='plaza')for(const [q,d] of [[x0-1.5,12],[x1+1,9],[c.x-.4,16]]){const e=ppm*sp(f+d);G.pieza(arbol(c.i+d),e,0,0,e,X(q,f+d),Y(0,f+d),mezcla(0xffffff,tema.far,niebla(f+d)),1,false);}
    const n=6;for(let i=n-1;i>=0;i--){const p0=f*(i/n)**1.7,p1=f*((i+1)/n)**1.7,q=niebla((p0+p1)/2),s=mezcla(tono(i%2?tema.ground:tema.ground2,-.06),tema.far,q);losa(x0,x1,p0,p1,s);losa(x0,x0+.75,p0,p1,mezcla(tono(tema.ground,-.24),tema.far,q));losa(x1-.75,x1,p0,p1,mezcla(tono(tema.ground,-.24),tema.far,q));}
    if(c.tipo!=='callejon'&&c.tipo!=='peatonal')for(let p=5;p<Math.min(f,46);p+=4.4)losa(c.x-.09,c.x+.09,p,p+2.2,CREMA,.75*(1-niebla(p)));
    if(c.w>4)for(let x=x0+1;x<x1-1;x+=.86)losa(x,x+.45,.7,2.5,CREMA,.7);
    for(const [lado,x] of [[0,x0],[1,x1]]){
      const l=casasDe(c,lado),s=lado?1:-1,dobla=lado?c.b:c.a,se=lado?X(x,SALE)<X(x,0):X(x,SALE)>X(x,0);if(dobla&&se)pared(P,dobla,1-lado,x,0,x+m*SALE,SALE,lado?.1:.26,tema.far);
      for(let i=l.length-1;i>=0;i--){const {l:q,p0,p1}=l[i],a=X(x,p0),b=X(x,p1);if(l[i].asoma&&a>X(x0,0)-2*D&&a<X(x1,0)+2*D)pared(P,q,lado,x+m*p0,p0,x+m*p0+s*SALE,p0,.32,tema.far,niebla(p0));if(lado?b>=a:b<=a)continue;if(Math.max(a,b)<-5||Math.min(a,b)>W+5)continue;lado?cara(q,x,p1,x,p0,.1):cara(q,x,p0,x,p1,.26);}
    }
  }
  return {pinta,pared};
}
