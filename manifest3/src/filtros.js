import {tr} from './idioma.js';
const LINO='#efe2bd';
export const FILTROS=[
  {id:'papel',name:tr('Papel'),css:[]},
  {id:'diario',name:tr('Diario'),css:[['grayscale',1],['contrast',1.25],['brightness',1.06]],capas:[['multiply',LINO,1]],trama:'#25201f'},
  {id:'archivo',name:tr('Archivo'),css:[['sepia',.85],['contrast',.94],['brightness',1.05]],capas:[['soft-light','#c98a3a',.35]],sombra:.5},
  {id:'cartel',name:tr('Cartel'),css:[['saturate',1.7],['contrast',1.22]],sombra:.25},
  {id:'roja',name:tr('Tinta roja'),css:[['grayscale',1],['contrast',1.35]],capas:[['screen','#a1261f',1],['multiply',LINO,1]]},
  {id:'noche',name:tr('Noche'),css:[['saturate',.7],['brightness',.8],['contrast',1.12]],capas:[['multiply','#7f93c9',.85]],sombra:.65}
];
export const filtro=id=>FILTROS.find(f=>f.id===id)||FILTROS[0];
export const cssDe=f=>f.css.length?f.css.map(([k,n])=>k+'('+n+')').join(' '):'none';
const PUNTO=5;
const MATRIZ={
  grayscale:n=>{const a=1-n;return [.2126+.7874*a,.7152-.7152*a,.0722-.0722*a,.2126-.2126*a,.7152+.2848*a,.0722-.0722*a,.2126-.2126*a,.7152-.7152*a,.0722+.9278*a,0];},
  sepia:n=>{const a=1-n;return [.393+.607*a,.769-.769*a,.189-.189*a,.349-.349*a,.686+.314*a,.168-.168*a,.272-.272*a,.534-.534*a,.131+.869*a,0];},
  saturate:n=>[.213+.787*n,.715-.715*n,.072-.072*n,.213-.213*n,.715+.285*n,.072-.072*n,.213-.213*n,.715-.715*n,.072+.928*n,0],
  contrast:n=>[n,0,0,0,n,0,0,0,n,127.5*(1-n)],
  brightness:n=>[n,0,0,0,n,0,0,0,n,0]
};
export function tinta(d,f){
  for(const [k,n] of f.css){
    const [a,b,c,e,g,h,i,j,l,o]=MATRIZ[k](n);for(let q=0;q<d.length;q+=4){const x=d[q],y=d[q+1],z=d[q+2];d[q]=a*x+b*y+c*z+o;d[q+1]=e*x+g*y+h*z+o;d[q+2]=i*x+j*y+l*z+o;}
  }
  return d;
}
const oscuro=f=>'rgba(24,17,18,'+f.sombra+')';
export function revela(lienzo,f){
  const g=lienzo.getContext('2d'),{width:w,height:h}=lienzo;if(f.css.length){const m=g.getImageData(0,0,w,h);tinta(m.data,f);g.putImageData(m,0,0);}
  for(const [modo,color,al] of f.capas||[]){g.globalCompositeOperation=modo;g.globalAlpha=al;g.fillStyle=color;g.fillRect(0,0,w,h);}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(f.trama){const p=Math.max(3,Math.round(PUNTO*Math.max(w,h)/1280)),c=document.createElement('canvas');c.width=c.height=p;const k=c.getContext('2d');k.fillStyle=f.trama;k.beginPath();k.arc(p/2,p/2,p*.2,0,7);k.fill();g.globalAlpha=.32;g.fillStyle=g.createPattern(c,'repeat');g.fillRect(0,0,w,h);g.globalAlpha=1;}
  if(f.sombra){const r=Math.hypot(w,h)/2,q=g.createRadialGradient(w/2,h/2,r*.5,w/2,h/2,r);q.addColorStop(0,'rgba(24,17,18,0)');q.addColorStop(1,oscuro(f));g.fillStyle=q;g.fillRect(0,0,w,h);}
  return lienzo;
}
export const capasHtml=f=>(f.capas||[]).map(([m,c,a])=>'<i style="mix-blend-mode:'+m+';background:'+c+';opacity:'+a+'"></i>').join('')+(f.trama?'<i style="background:radial-gradient('+f.trama+' 20%,#0000 23%) 0 0/'+PUNTO+'px '+PUNTO+'px;opacity:.32"></i>':'')+(f.sombra?'<i style="background:radial-gradient(farthest-corner,#0000 50%,'+oscuro(f)+')"></i>':'');
