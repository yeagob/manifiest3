import {RUTAS} from './rutas.js';
import {LEVELS} from './levels.js';
import {MAPAS,CREDITO} from './ciudades.js';
import {callejeroSvg,rotulosSvg,via,marco,cada} from './plano.js';
import {esc,boton} from './ficha.js';
import {tr} from './idioma.js';
const lim=(v,a,b)=>Math.min(b,Math.max(a,v)),AIRE=46,ALCANCE={mouse:26,touch:40},ESPERA=130;
const esquema=(opts,W,H)=>{const y=H/2,n=opts.filter(o=>!o.ok).length;let i=0;return opts.map(o=>{const q=o.ok&&n<opts.length?y:y+(i++%2?1:-1)*H*.32,l=[];for(let t=0;t<=20;t++)l.push([30+(W-60)*t/20,y+(q-y)*Math.min(1,Math.sin(Math.PI*t/20)*1.7)]);return l;});};
const letreros=(lineas,opts,{x,y,k,W,H})=>{
  const u=n=>n*k,puestos=[],puntos=lineas.map(l=>cada(l,u(8)));
  return opts.map((o,i)=>{
    const w=u(o.name.length*7.6+22),h=u(28),otros=puntos.filter((_,j)=>j!==i).flat();let mejor=null;
    for(const [a,b] of puntos[i]){
      const X=lim(a,x+w/2+u(5),x+W*k-w/2-u(5)),Y=lim(b,y+h/2+u(5),y+H*k-h/2-u(20)),lejos=Math.min(u(70),...otros.map(q=>Math.hypot(Math.max(0,Math.abs(q[0]-X)-w/2),Math.max(0,Math.abs(q[1]-Y)-h/2)))),pisa=puestos.some(q=>Math.abs(q.X-X)<(q.w+w)/2+u(4)&&Math.abs(q.Y-Y)<h+u(4)),n=lejos-Math.hypot(a-X,b-Y)*2-(pisa?u(900):0);
      if(!mejor||n>mejor.n)mejor={X,Y,w,h,n};
    }
    puestos.push(mejor);return mejor;
  });
};
export function cruceSvg(ruta,i,{ciudad='',eleccion=[],W=600,H=300}={}){
  const g=ruta[i],real=!!ciudad&&g.opts.every(o=>o.via),lineas=real?g.opts.map(o=>o.via.linea):esquema(g.opts,W,H),m=real?marco(lineas.flat(),W,H,AIRE):{x:0,y:0,k:1},{x,y,k}=m,u=n=>+(n*k).toFixed(1);
  const l=letreros(lineas,g.opts,{...m,W,H}),previas=real?ruta.slice(0,i).map((q,j)=>(q.opts.find(o=>o.id===eleccion[j])||q.opts[0]).via?.linea).filter(Boolean):[],[a,b]=lineas[0][0],inventada=g.opts.some(o=>o.via?.inventada);
  const ocupado=l.flatMap(q=>cada([[q.X-q.w/2,q.Y],[q.X+q.w/2,q.Y]],u(8)).map(p=>[...p,u(14)])),firma=cada([[x+W*k-u(105),y+H*k-u(9)],[x+W*k,y+H*k-u(9)]],u(8)).map(p=>[...p,u(7)]);
  return '<svg class="elige'+(real?' plano-real':' esquematico')+'" viewBox="'+[x,y,W*k,H*k].map(n=>n.toFixed(1)).join(' ')+'" role="group" aria-label="'+tr('Rutas que se pueden elegir')+'">'+(real?callejeroSvg(ciudad)+rotulosSvg(ciudad,k,{rutas:lineas,marco:[x,y,x+W*k,y+H*k],ocupado:[...ocupado,...firma],tope:W<460?8:18,inventada}):'')+previas.map(q=>via(q,'seguida','#b7392f',u(6))).join('')+g.opts.map((o,j)=>({o,j})).sort((p,q)=>(p.o.ok?1:0)-(q.o.ok?1:0)).map(({o,j})=>'<g class="opcion" data-ruta="'+j+'" role="button" tabindex="0" aria-pressed="false" aria-label="'+(o.ok?tr('{ruta}, ruta acordada',{ruta:esc(o.name)}):tr('{ruta}, alternativa',{ruta:esc(o.name)}))+'">'+via(lineas[j],'halo','#efe2bd',u(12))+via(lineas[j],'trazo',o.ok?'#25201f':'#2d5b80',u(6),o.ok?'':u(10)+' '+u(9))+'</g>').join('')+g.opts.map((o,j)=>{const q=l[j];return '<g class="letrero'+(o.ok?'':' alterna')+'" data-ruta="'+j+'"><rect x="'+(q.X-q.w/2).toFixed(1)+'" y="'+(q.Y-q.h/2).toFixed(1)+'" width="'+q.w.toFixed(1)+'" height="'+q.h.toFixed(1)+'" stroke-width="'+u(2)+'"/><text x="'+q.X.toFixed(1)+'" y="'+q.Y.toFixed(1)+'" dy=".35em" font-size="'+u(13)+'">'+esc(o.name)+'</text></g>';}).join('')+'<path class="cabeza" d="M'+a.toFixed(1)+' '+(b-u(10)).toFixed(1)+'l'+u(10)+' '+u(10)+' '+-u(10)+' '+u(10)+' '+-u(10)+' '+-u(10)+'Z" fill="#b7392f" stroke="#efe2bd" stroke-width="'+u(2)+'"/>'+(real?'<text class="credito" x="'+(x+W*k-u(6)).toFixed(1)+'" y="'+(y+H*k-u(6)).toFixed(1)+'" style="text-anchor:end" font-size="'+u(10)+'" fill="#25201f">'+CREDITO+'</text>':'')+'</svg>';
}
export function cruceHtml(s,e){
  const R=RUTAS[s.level],g=R[e.i],bajo=innerHeight<=520,W=bajo?380:Math.min(616,innerWidth-(innerWidth<=760?68:96)),H=bajo?Math.min(270,innerHeight-120):Math.round(Math.min(W*(W<460?.95:.58),innerHeight*(innerHeight<=640?.33:.45)));
  return '<h2>'+esc(g.ask)+'</h2><div class="cruce">'+cruceSvg(R,e.i,{ciudad:LEVELS[s.level].ciudad||MAPAS[s.level]?.ciudad||'',eleccion:s.route,W,H})+'<div class="cuales" aria-live="polite"><p class="cual puesta">'+(matchMedia('(pointer:coarse)').matches?tr('Toca una ruta para ver qué tiene de especial.'):tr('Pasa el ratón por una ruta o púlsala para ver qué tiene de especial.'))+'</p>'+
    g.opts.map((o,j)=>'<div class="cual" data-cual="'+j+'"><h3>'+esc(o.name)+'<small>'+(o.ok?tr('Ruta acordada'):tr('Alternativa'))+'</small></h3><p>'+esc(o.text||'')+(o.goal?' <b>'+tr('Objetivo:')+'</b> '+esc(o.goal.text)+'.':'')+'</p><div class="choices">'+boton('ans:'+j,tr('Ir por aquí'))+'</div></div>').join('')+'</div></div>';
}
export function rutaCerca(lineas,x,y,alcance){let d=alcance,j=-1;lineas.forEach((l,i)=>{for(const q of l){const n=Math.hypot(q[0]-x,q[1]-y);if(n<d){d=n;j=i;}}});return j;}
export function escuchaCruce(caja){
  let espera=0,pide=-1,puntos=null,de=null;
  const svg=()=>caja.querySelector('.elige'),marcada=()=>+(caja.querySelector('.cual.puesta')?.dataset.cual??-1);
  function marca(j,fija=false,foco=false){
    clearTimeout(espera);pide=-1;const e=svg(),c=caja.querySelector('[data-cual="'+j+'"]');if(!e||!c)return;if(fija)e.dataset.fija=j;
    for(const q of caja.querySelectorAll('.cual'))q.classList.toggle('puesta',q===c);
    for(const q of e.querySelectorAll('[data-ruta]')){const si=+q.dataset.ruta===j;q.classList.toggle('elegida',si);if(q.hasAttribute('aria-pressed'))q.setAttribute('aria-pressed',si);}
    if(foco)c.querySelector('button').focus({preventScroll:true});if(fija)c.scrollIntoView({block:'nearest'});
  }
  function en(e){
    const o=svg();if(!o||!o.contains(e.target))return -1;const l=e.target.closest('.letrero');if(l)return +l.dataset.ruta;
    if(de!==o){de=o;puntos=[...o.querySelectorAll('.opcion')].sort((a,b)=>a.dataset.ruta-b.dataset.ruta).map(g=>{const t=g.querySelector('.trazo'),n=t.getTotalLength(),q=[];for(let i=0;i<=120;i++){const p=t.getPointAtLength(n*i/120);q.push([p.x,p.y]);}return q;});}
    const m=o.getScreenCTM(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return rutaCerca(puntos,p.x,p.y,(ALCANCE[e.pointerType]||ALCANCE.touch)/m.a);
  }
  caja.addEventListener('pointermove',e=>{
    const o=svg();if(!o||e.pointerType!=='mouse')return;const j=en(e);o.classList.toggle('encima',j>=0);if(o.dataset.fija!==undefined)return;
    if(j<0||j===marcada()){clearTimeout(espera);pide=-1;return;}if(marcada()<0){marca(j);return;}
    if(j!==pide){clearTimeout(espera);pide=j;espera=setTimeout(()=>marca(j),ESPERA);}
  });
  caja.addEventListener('pointerleave',()=>{clearTimeout(espera);pide=-1;});
  caja.addEventListener('click',e=>{const j=en(e);if(j>=0)marca(j,true);});
  caja.addEventListener('keydown',e=>{const g=e.target.closest?.('.opcion');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();marca(+g.dataset.ruta,true,true);}});
  return {marca:j=>marca(j,true,true),get hay(){return !!svg();},enfoca:()=>svg()?.querySelector('.opcion').focus({preventScroll:true})};
}
