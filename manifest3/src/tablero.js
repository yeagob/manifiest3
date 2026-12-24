import {abrir,recorrer,lineaDe,cruceCerca,puntoEn} from './callejero.js';
import {CIUDADES,CREDITO,CREDITO_URL} from './ciudades.js';
import {tramosDe,sanearMapa,sugerirDesvios,sueltos,vestir,TOPES} from './trazado.js';
import {callejeroSvg,rotulosSvg} from './plano.js';
import {colorDe} from './mapa.js';
import {tr} from './idioma.js';
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const trazo=l=>l.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
const TINTA='#25201f',PAPEL='#efe2bd',ROJO='#b7392f',ORO='#e3b75c',AZUL='#2d5b80',ASFALTO='#6a625c';
export const COLOR_OBJETO={contenedor:'#4f6a4a',escombros:'#8b8378',puesto:'#e3b75c',obra:'#c9473b',pales:'#a9814f',papelera:'#4d6a75',muro:'#f7efd6'};
export const largoBloque=b=>Math.ceil(b.n/9)*.86+1;
export function columna(nivel){
  const l=[];let x=nivel.start;for(const q of nivel.blocks){if(q.off||q.wait)continue;const w=largoBloque(q);l.push({q,x0:x-w,x1:x});x-=w+.8;}return l;
}
export function hilo(ruta){
  const v=[];ruta.forEach((g,i)=>{const via=g.opts[0].via;if(!via)return;let s=0;const l=via.linea,L=l.reduce((a,q,k)=>k?a+Math.hypot(q[0]-l[k-1][0],q[1]-l[k-1][1]):0,0)||1;l.forEach((q,k)=>{if(k)s+=Math.hypot(q[0]-l[k-1][0],q[1]-l[k-1][1]);v.push({x:q[0],y:q[1],lx:g.x+(g.to-g.x)*s/L,i});});});return v;
}
export function lugarEn(h,lx){
  let i=1;while(i<h.length-1&&h[i].lx<lx)i++;const a=h[i-1],b=h[i],d=b.lx-a.lx,u=d>0?lim((lx-a.lx)/d,0,1):0,L=Math.hypot(b.x-a.x,b.y-a.y)||1;
  return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,nx:(b.y-a.y)/L,ny:-(b.x-a.x)/L};
}
export function pedazo(h,x0,x1){
  const p=q=>{const r=lugarEn(h,q);return [r.x,r.y];};return [p(x0),...h.filter(q=>q.lx>x0&&q.lx<x1).map(q=>[q.x,q.y]),p(x1)];
}
export function masCerca(h,x,y){
  let m={d:1e9,lx:0,i:0};for(let k=1;k<h.length;k++){const a=h[k-1],b=h[k],dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy,u=L?lim(((x-a.x)*dx+(y-a.y)*dy)/L,0,1):0,d=Math.hypot(a.x+dx*u-x,a.y+dy*u-y);if(d<m.d)m={d,lx:a.lx+(b.lx-a.lx)*u,i:b.i};}return m;
}
export function crearTablero(caja,{alMapa=()=>{},alTocar=()=>{},alMover=()=>{},avisar=()=>{}}={}){
  let doc=null,sel='',tool='mirar',id=Object.keys(CIUDADES)[0],puntos=[],desvios=[],nuevo=[],largo=0,cx=0,cy=0,k=1,h=[],vias=[],clave='',mira=null,caras=()=>'',rotulado='',tocado=null,movido=null,suelto=false,propia=false,sitio=null;
  caja.innerHTML='<div class="lienzo"><svg width="100%" height="100%" role="img" aria-label="'+tr('Mapa de la mani')+'"><g class="base"></g><g class="rotulos"></g><g class="encima"></g></svg><a href="'+CREDITO_URL+'" target="_blank" rel="noopener">'+CREDITO+'</a></div>';
  const $=q=>caja.querySelector(q),svg=$('svg'),lienzo=$('.lienzo'),dedos=new Map(),u=n=>+(n*k).toFixed(2);
  const caben=()=>[lienzo.clientWidth||600,lienzo.clientHeight||400];
  const via=(l,color,w,extra='')=>'<path d="'+trazo(l)+'" fill="none" stroke="'+color+'" stroke-width="'+u(w)+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
  const semilla=()=>puntos.length>1?sanearMapa({ciudad:id,puntos,desvios,...(largo?{largo}:{}),...(sitio?{sitio}:{})}):null;
  function encuadrar(){
    const [W,H]=caben(),c=CIUDADES[id],l=h.length?vias.flatMap(g=>g.opts.flatMap(o=>o.via.linea)):puntos.length>1?puntos:[[-c.w*.7,-c.h*.7],[c.w*.7,c.h*.7]];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    for(const [x,y] of l){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}const m=Math.min(60,H*.14),izq=W>620?96:0,alto=46,aw=W-izq,ah=H-alto;k=Math.max((x1-x0)/Math.max(80,aw-m*2),(y1-y0)/Math.max(60,ah-m*2));cx=(x0+x1)/2-izq*k/2;cy=(y0+y1)/2-alto*k/2;propia=false;ver();pintar();
  }
  const ver=()=>{const [W,H]=caben(),c=CIUDADES[id];k=lim(k,.22,Math.max(c.w*2/W,c.h*2/H));cx=lim(cx,-c.w,c.w);cy=lim(cy,-c.h,c.h);svg.setAttribute('viewBox',[cx-W*k/2,cy-H*k/2,W*k,H*k].map(n=>n.toFixed(1)).join(' '));};
  const aMapa=(X,Y)=>{const r=lienzo.getBoundingClientRect(),[W,H]=caben();return [cx+(X-r.left-W/2)*k,cy+(Y-r.top-H/2)*k];};
  const cerca=(x,y)=>{const g=abrir(id),n=g.nodos[cruceCerca(g,x,y)];return [n.x,n.y];};
  const marcando=()=>tool==='ruta'||tool==='desvio';
  function gente(b,x0,x1){
    const l=[],w=u(4.6),F=[-w,0,w],p0=lugarEn(h,x0),p1=lugarEn(h,x1),real=Math.max(Math.hypot(p1.x-p0.x,p1.y-p0.y),u(4)),n=Math.min(40,Math.max(1,Math.floor(real/u(5))));
    for(let i=0;i<n;i++){const p=lugarEn(h,x0+(x1-x0)*(i+.5)/n);for(const [j,f] of F.entries()){const q=((i*7+j*5)%4-1.5)*k*.5;l.push('M'+(p.x+p.nx*(f+q)).toFixed(1)+' '+(p.y+p.ny*(f+q)).toFixed(1)+'h0');}}
    return '<path d="'+l.join('')+'" stroke="'+(b.kind==='batucada'||b.kind==='seguidores'?TINTA:PAPEL)+'" stroke-width="'+u(2.7)+'" stroke-linecap="round" fill="none" pointer-events="none"/>';
  }
  const fuera=(lx,d)=>{const p=lugarEn(h,lx);return [p.x+p.nx*u(d),p.y+p.ny*u(d)];};
  const punto=(x,y,r,f,s=PAPEL,w=1)=>'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+u(r)+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+u(w)+'"/>';
  const letra=(x,y,t,n,o='')=>'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" dy=".35em" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="'+u(n)+'" '+o+'>'+esc(t)+'</text>';
  const placa=(x,y,t,fondo,color,tipo='')=>{const w=t.length*6.6+14;return '<g '+tipo+'><rect x="'+(x-u(w/2)).toFixed(1)+'" y="'+(y-u(10)).toFixed(1)+'" width="'+u(w)+'" height="'+u(20)+'" fill="'+fondo+'" stroke="'+TINTA+'" stroke-width="'+u(1)+'"/>'+letra(x,y,t,11.5,'fill="'+color+'"')+'</g>';};
  function capaMani(){
    const v=doc.nivel,p=v.police,l=[],col=columna(v),fin=v.length,tramo=/^tramo:(\d+)/.exec(sel)?.[1];
    vias.forEach((g,i)=>g.opts.forEach((o,j)=>{if(j)l.push('<g data-t="tramo:'+i+'">'+via(o.via.linea,'transparent',30)+via(o.via.linea,PAPEL,8)+via(o.via.linea,o.ok?TINTA:AZUL,5,'stroke-dasharray="'+u(10)+' '+u(7)+'"')+'</g>');}));
    const todo=pedazo(h,0,fin);l.push(via(todo,TINTA,20,'pointer-events="none"'));
    if(tramo!==undefined&&vias[tramo])l.push(via(pedazo(h,vias[tramo].x,vias[tramo].to),ORO,26,'pointer-events="none"'));
    vias.forEach((g,i)=>l.push('<g data-t="tramo:'+i+'">'+via(pedazo(h,g.x,g.to),i%2?'#766d66':ASFALTO,16)+'</g>'));
    if(v.cordon){const a=fuera(v.cordon,-13),b=fuera(v.cordon,13);l.push('<g data-t="policia">'+via([a,b],PAPEL,9)+via([a,b],AZUL,6)+'</g>');}
    let ocultos=0;for(const {q,x0,x1} of col){if(x1<=1){ocultos++;continue;}const s=pedazo(h,Math.max(0,x0),x1),e='stroke-linecap="butt"';l.push('<g data-t="bloque:'+q.id+'">'+via(s,sel==='bloque:'+q.id?ORO:TINTA,sel==='bloque:'+q.id?25:19,e)+via(s,colorDe(q.kind),16,e)+gente(q,Math.max(0,x0),x1)+'</g>');}
    for(const q of v.blocks)if(q.wait&&!q.off){const [x,y]=fuera(q.wait,24),s=lugarEn(h,q.wait),on=sel==='bloque:'+q.id;l.push('<g data-t="bloque:'+q.id+'" data-x="bloque:'+v.blocks.indexOf(q)+'">'+via([[s.x,s.y],[x,y]],TINTA,2)+punto(x,y,on?14:12,colorDe(q.kind),on?ORO:PAPEL,on?4:2)+letra(x,y,'+'+q.n,10,'fill="'+(q.kind==='batucada'?TINTA:'#fff')+'"')+'</g>');}
    const cosa=(o,i,t)=>{const [x,y]=fuera(o.x,t==='muro'?17:-15),m=t==='muro',on=sel===(m?'muro:':'objeto:')+i,w=m?17:12,a=m?7:11;l.push('<g data-t="'+(m?'muro:':'objeto:')+i+'" data-x="'+(m?'muro:':'objeto:')+i+'">'+'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+u(16)+'" fill="transparent"/><rect x="'+(x-u(w/2)).toFixed(1)+'" y="'+(y-u(a/2)).toFixed(1)+'" width="'+u(w)+'" height="'+u(a)+'" fill="'+COLOR_OBJETO[m?'muro':o.k]+'" stroke="'+(on?ROJO:TINTA)+'" stroke-width="'+u(on?3:1.5)+'"/></g>');};
    v.walls.forEach((o,i)=>cosa(o,i,'muro'));v.objects.forEach((o,i)=>cosa(o,i,o.k));
    const cola=Math.max(0,col.length?col.at(-1).x0:0),frente=v.start,ag=(lx,d)=>{const q=fuera(lx,d);return punto(q[0],q[1],2.6,AZUL,PAPEL,.8);};let polis='';
    const tope=n=>Math.min(24,n);
    const paso=u(6)/Math.max(.01,Math.hypot(lugarEn(h,1).x-h[0].x,lugarEn(h,1).y-h[0].y));for(let i=0;i<tope(p.tail);i++)polis+=ag(Math.max(0,cola-paso*(1+Math.floor(i/3))),(i%3-1)*6);
    for(let i=0;i<p.front;i++)polis+=ag(Math.min(fin,frente+paso*(2+Math.floor(i/3))),(i%3-1)*6);
    p.vans.forEach((q,i)=>{const [x,y]=fuera(Math.max(0,cola-paso*(3+i*2)),24+i%2*9);polis+='<rect x="'+(x-u(6)).toFixed(1)+'" y="'+(y-u(4)).toFixed(1)+'" width="'+u(12)+'" height="'+u(8)+'" rx="'+u(1.5)+'" fill="'+AZUL+'" stroke="'+PAPEL+'" stroke-width="'+u(1)+'"/>';});
    for(let i=0;i<tope(p.reserve);i++)polis+=ag(fin-1-paso*Math.floor(i/6),(i%6-2.5)*6);if(polis)l.push('<g data-t="policia">'+polis+'</g>');
    const [sx,sy]=[h[0].x,h[0].y],f=h.at(-1);if(ocultos)l.push(placa(sx,sy+u(28),tr('+{ocultos} detrás',{ocultos}),TINTA,PAPEL,'data-t="fila"'));
    l.push('<g pointer-events="none">'+punto(f.x,f.y,11,ROJO,PAPEL,2)+'<path d="M'+(f.x-u(3)).toFixed(1)+' '+(f.y+u(6)).toFixed(1)+'v'+-u(12)+'h'+u(8)+'l'+-u(3)+' '+u(3)+' '+u(3)+' '+u(3)+'h'+-u(8)+'" fill="'+PAPEL+'"/></g>');
    const chapas=[],mx=h.reduce((a,q)=>a+q.x,0)/h.length,my=h.reduce((a,q)=>a+q.y,0)/h.length;for(const e of doc.equipos){
      const b=v.blocks.find(q=>e.foco.includes(q.id)&&q.named?.includes(e.lead));if(!b)continue;const c=col.find(q=>q.q===b),lx=c?Math.max(0,(c.x0+c.x1)/2):b.wait||0;if(!e.lead||c&&c.x1<=1)continue;
      const [x,y]=[fuera(lx,-52),fuera(lx,52)].sort((a,b)=>Math.hypot(a[0]-mx,a[1]-my)-Math.hypot(b[0]-mx,b[1]-my))[0];chapas.push({e,b,x,y,s:lugarEn(h,lx)});
    }
    for(let n=0;n<30;n++)for(const a of chapas)for(const c of chapas){if(a===c)continue;const dx=a.x-c.x||.1,dy=a.y-c.y||.1,d=Math.hypot(dx,dy),f=u(46);if(d<f){const q=(f-d)/d/2;a.x+=dx*q;a.y+=dy*q;c.x-=dx*q;c.y-=dy*q;}}
    for(const {e,b,x,y,s} of chapas)l.push(via([[s.x,s.y],[x,y]],TINTA,2));
    for(const {e,b,x,y} of chapas){
      const on=sel==='grupo:'+e.id,src=caras(e.lead,b.kind);l.push('<g data-t="grupo:'+e.id+'">'+punto(x,y,20,on?ORO:PAPEL,TINTA,2)+(src?'<svg x="'+(x-u(17)).toFixed(1)+'" y="'+(y-u(17)).toFixed(1)+'" width="'+u(34)+'" height="'+u(34)+'" viewBox="0 0 34 34"><defs><clipPath id="ed-redondo"><circle cx="17" cy="17" r="17"/></clipPath></defs><image href="'+src+'" x="-3" y="-6" width="40" height="46" clip-path="url(#ed-redondo)" preserveAspectRatio="xMidYMin slice"/></svg>':letra(x,y,e.name[0],16,'fill="'+TINTA+'"'))+'</g>');
    }
    if(mira!==null){const s=lugarEn(h,lim(mira,0,fin));l.push('<g pointer-events="none"><circle cx="'+s.x.toFixed(1)+'" cy="'+s.y.toFixed(1)+'" r="'+u(17)+'" fill="none" stroke="'+PAPEL+'" stroke-width="'+u(5)+'"/><circle cx="'+s.x.toFixed(1)+'" cy="'+s.y.toFixed(1)+'" r="'+u(17)+'" fill="none" stroke="'+ROJO+'" stroke-width="'+u(2.5)+'" stroke-dasharray="'+u(9)+' '+u(5)+'"/></g>');}
    return l.join('');
  }
  function capaRuta(){
    const g=abrir(id);let t='';const linea=l=>{const q=l.length>1?recorrer(g,l):null;return q?lineaDe(q.pasos):null;};
    for(const l of desvios){const q=linea(l);if(q)t+=via(q,PAPEL,8)+via(q,AZUL,5,'stroke-dasharray="'+u(10)+' '+u(7)+'"');}const r=linea(puntos);if(r)t+=via(r,PAPEL,10)+via(r,ROJO,7);const n=linea(nuevo);if(n)t+=via(n,PAPEL,9)+via(n,AZUL,6);
    const bola=(p,i,c,m)=>'<g'+(i===''?'':' data-i="'+i+'"')+'>'+punto(p[0],p[1],22,'transparent','none',0)+punto(p[0],p[1],14,c,PAPEL,2.5)+letra(p[0],p[1],m,14,'fill="#fff"')+'</g>';
    puntos.forEach((p,i)=>{t+=bola(p,i,TINTA,i+1);});nuevo.forEach((p,i)=>{t+=bola(p,'',AZUL,String.fromCharCode(97+i));});return t;
  }
  function pintar(){
    const q=id+k.toFixed(3);if(q!==rotulado){rotulado=q;$('.rotulos').innerHTML=rotulosSvg(id,k,{tope:90});}
    lienzo.className='lienzo '+tool+(marcando()?' '+'marca':'');$('.encima').innerHTML=(h.length&&doc?'<g'+(marcando()?' opacity=".4" pointer-events="none"':'')+'>'+capaMani()+'</g>':'')+(marcando()||!h.length?capaRuta():'');
  }
  const cambia=()=>{const m=semilla();suelto=!m;if(m){const f=sueltos(m);if(f.length)avisar(tr('El punto {x} se queda fuera: habría que volver por la misma calle.',{x:f[0]+1}));}pintar();alMapa(m);};
  function toca(e,x,y){
    if(marcando()){
      const q=cerca(x,y);if(Math.hypot(q[0]-x,q[1]-y)>90)return avisar(tr('Ahí no hay ninguna calle.'));
      if(tool==='desvio'){if(nuevo.length<6)nuevo.push(q);pintar();return alTocar('puntos',nuevo.length);}
      if(puntos.length>=TOPES.puntos[1])return avisar(tr('La ruta admite {x} puntos como mucho.',{x:TOPES.puntos[1]}));puntos.push(q);cambia();return;
    }
    if(!h.length)return;const m=masCerca(h,x,y),t=e.target.closest?.('[data-t]')?.dataset.t;if(tool==='mirar')return t?alTocar(t,m.lx):m.d<40*k?alTocar('tramo:'+m.i,m.lx):alTocar('',null);
    m.d<48*k?alTocar('poner',m.lx):avisar(tr('Toca encima de la ruta.'));
  }
  const acercar=(f,X,Y)=>{propia=true;const a=aMapa(X,Y);k*=f;ver();const b=aMapa(X,Y);cx+=a[0]-b[0];cy+=a[1]-b[1];ver();pintar();};
  const centro=()=>{const r=lienzo.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];};
  const baja=e=>{if(e.target.closest('a')||e.button>0)return;dedos.set(e.pointerId,[e.clientX,e.clientY]);const i=e.target.closest('[data-i]')?.dataset.i,x=e.target.closest('[data-x]')?.dataset.x;tocado={e,x:e.clientX,y:e.clientY,mueve:false,i:tool==='ruta'&&i?+i:-1,q:tool==='mirar'&&x?x:''};lienzo.setPointerCapture(e.pointerId);};
  const mueve=e=>{
    const a=dedos.get(e.pointerId);if(!a||!tocado)return;const b=[e.clientX,e.clientY];
    if(dedos.size===2){const o=[...dedos].find(([n])=>n!==e.pointerId)[1],d0=Math.hypot(a[0]-o[0],a[1]-o[1]),d1=Math.hypot(b[0]-o[0],b[1]-o[1]);dedos.set(e.pointerId,b);tocado.mueve=true;tocado.i=-1;tocado.q='';if(d0>10&&d1>10)acercar(d0/d1,(b[0]+o[0])/2,(b[1]+o[1])/2);return;}
    if(!tocado.mueve&&Math.hypot(b[0]-tocado.x,b[1]-tocado.y)<8)return;tocado.mueve=true;dedos.set(e.pointerId,b);
    if(tocado.i>=0){puntos[tocado.i]=cerca(...aMapa(...b));return pintar();}
    if(tocado.q){const m=masCerca(h,...aMapa(...b));movido=[tocado.q,Math.round(m.lx)];alMover(...movido,false);return;}
    propia=true;cx-=(b[0]-a[0])*k;cy-=(b[1]-a[1])*k;ver();
  };
  const sube=e=>{
    if(!dedos.delete(e.pointerId)||dedos.size)return;const q=tocado;tocado=null;if(!q||e.type==='pointercancel'){if(movido)alMover(...movido,true);movido=null;return pintar();}
    if(movido){alMover(...movido,true);movido=null;return;}if(q.i>=0&&q.mueve)return cambia();if(!q.mueve&&q.i<0)toca(q.e,...aMapa(e.clientX,e.clientY));
  };
  const rueda=e=>{e.preventDefault();acercar(e.deltaY>0?1.18:1/1.18,e.clientX,e.clientY);};
  const oye=[['pointerdown',baja],['pointermove',mueve],['pointerup',sube],['pointercancel',sube],['wheel',rueda]];for(const [q,f] of oye)lienzo.addEventListener(q,f,q==='wheel'?{passive:false}:undefined);
  const fondo=()=>{$('.base').innerHTML=callejeroSvg(id);rotulado='';};fondo();
  let antes='';const mide=new ResizeObserver(()=>{const t=caben().join();if(t===antes||!lienzo.clientWidth)return;antes=t;!propia?encuadrar():(ver(),pintar());});mide.observe(lienzo);
  return {
    get ciudad(){return id;},get puntos(){return puntos.length;},get desvios(){return desvios.length;},get nuevos(){return nuevo.length;},
    poner(d,o={}){
      doc=d;if(o.sel!==undefined)sel=o.sel;if(o.mira!==undefined)mira=o.mira;if(o.caras)caras=o.caras;if(o.tool&&o.tool!==tool){tool=o.tool;nuevo=[];}if(suelto&&!marcando()){suelto=false;clave='';}if(suelto)return pintar();
      const c=JSON.stringify([d.mapa||null,d.ruta.map(g=>[g.x,g.to,g.opts.length])]);let otra=false;
      if(c!==clave){
        clave=c;const m=d.mapa,mias=JSON.stringify([id,puntos,desvios]);vias=m?vestir(d.ruta,m):[];h=vias.length&&vias.every(g=>g.opts.every(q=>q.via))?hilo(vias):[];
        if(m){otra=mias!==JSON.stringify([m.ciudad,m.puntos,m.desvios||[]]);if(m.ciudad!==id){id=m.ciudad;fondo();}puntos=m.puntos.map(p=>[...p]);desvios=(m.desvios||[]).map(l=>l.map(p=>[...p]));largo=m.largo;}sitio=m?.sitio||null;
      }else vias.forEach((g,i)=>g.opts.forEach((q,j)=>{q.ok=d.ruta[i].opts[j].ok;}));
      otra&&!marcando()?encuadrar():pintar();
    },
    mirar(x){mira=x;pintar();},encuadrar,mas(){acercar(1/1.4,...centro());},menos(){acercar(1.4,...centro());},
    largo(n){largo=n;cambia();},vaciar(){puntos=[];desvios=[];nuevo=[];h=[];suelto=true;pintar();},soltar(){suelto=false;clave='';},
    quitarPunto(){puntos.pop();if(puntos.length<2){desvios=[];h=[];}cambia();},sinDesvios(){desvios=[];cambia();},
    proponer(){const l=puntos.length>1?sugerirDesvios({ciudad:id,puntos}):[];if(l.length){desvios=l;cambia();}else avisar(tr('No hay un desvío razonable en esta ruta. Prueba con una más larga.'));return l.length;},
    guardarDesvio(){
      const n=l=>(tramosDe({ciudad:id,puntos,desvios:l})||[]).reduce((a,g)=>a+g.opts.length-1,0),prueba=[...desvios,nuevo].slice(-TOPES.desvios);nuevo=[];
      if(n(prueba)>n(desvios)){desvios=prueba;cambia();return true;}pintar();avisar(tr('Ese desvío no vale: tiene que salir de la ruta después del primer tramo, volver a ella antes de la llegada e ir por otras calles.'));return false;
    },
    quitar(){mide.disconnect();for(const [q,f] of oye)lienzo.removeEventListener(q,f);caja.innerHTML='';}
  };
}
