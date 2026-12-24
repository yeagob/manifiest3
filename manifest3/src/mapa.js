import {LEVELS} from './levels.js';
import {TIPOS} from './vestuario.js';
import {RUTAS,optOf,deviated} from './rutas.js';
import {lead,block,column,total,nameOf,kindOf,clamp,meta} from './nucleo.js';
import {goalNow} from './sim.js';
import {planoSvg,bandera} from './plano.js';
import {MAPAS,listaCiudades} from './ciudades.js';
import {tr,region} from './idioma.js';
export const colorDe=k=>({cabeza:'#b7392f',batucada:'#e3b75c',familias:'#7fa08a',vecindario:'#8a7a98',artistas:'#a45a92',sindicato:'#d8803a',instituto:'#5fa89f',tapados:'#3f4448',seguidores:'#86a8c8',cola:'#9fb3a4'})[k]||TIPOS[k]?.pal[0]||'#8a7a98';
export function extremos(s){const l=column(s),a=lead(s),t=l[l.length-1];let x0=t.x-t.len,x1=l[0].x;if(a){x0=Math.min(x0,a.x);x1=Math.max(x1,a.x);}const m=(x1-x0)*.015+1;return [x0-m,x1+m];}
export const bloqueEn=(s,x)=>{let b=null,d=1e9;for(const q of column(s)){const e=x>q.x?x-q.x:x<q.x-q.len?q.x-q.len-x:0;if(e<d){d=e;b=q;}}return b;};
export function pintarMani(cv,s,v,elegido=''){
  const D=Math.min(2,globalThis.devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
  if(cv.width!==Math.round(W*D)||cv.height!==Math.round(H*D)){cv.width=Math.round(W*D);cv.height=Math.round(H*D);}
  const c=cv.getContext('2d'),[x0,x1]=extremos(s),X=x=>(x-x0)/(x1-x0)*W,y=H*.26,h=H*.5;
  c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
  c.fillStyle='#25201f22';c.fillRect(0,y-3,W,h+6);
  column(s).forEach((b,i)=>{
    const a=X(b.x-b.len),w=Math.max(b.kind==='cabeza'?W>400?10:6:1.5,X(b.x)-a-(W>400?1.5:.6)),k=i%2?1.4:0;c.fillStyle=colorDe(b.kind);c.fillRect(a,y+k,w,h-k);
    if(b.kind==='cabeza'){c.fillStyle='#efe2bd';c.fillRect(a+w-3,y-3,4,h+6);}
    if(b.st==='para'||b.st==='sienta'){c.fillStyle='#25201f66';c.fillRect(a,y+h-4,w,4);}
    if(b.chant||b.noise>0){c.fillStyle='#efe2bdaa';c.fillRect(a,y+k,w,3);}
    if(b.id===elegido){c.strokeStyle='#25201f';c.lineWidth=3;c.strokeRect(a-1,y-4,w+2,h+8);}
  });
  for(const p of s.people)if(p.role==='mani'&&(p.doubt>0||p.hurt||p.held)){c.fillStyle='#ff3b20';c.beginPath();c.arc(X(p.x),y-5,3.2,0,7);c.fill();}
  if(s.cut){c.fillStyle='#2d5b80';c.fillRect(X(block(s,s.cut.b)?.x??x0)-2,y-6,4,h+12);}
  for(const q of s.charge?.alas||(s.fila?[s.fila]:[])){c.fillStyle='#2d5b80';c.fillRect(clamp(X(q.x)-2,1,W-7),y-6,s.charge?6:4,h+12);}
  const w=Math.max(10,X(x0+(v.span||20))),q=clamp(X(v.cam??lead(s).x)-w/2,1,W-w-1);c.strokeStyle='#25201f';c.lineWidth=2.5;c.strokeRect(q,2,w,H-4);
  for(const m of [...(v.otros||[]),{x:lead(s).x,color:'#efe2bd'}]){const x=clamp(X(m.x),5,W-5);c.beginPath();c.moveTo(x,y+h*.35);c.lineTo(x-6,y+h+7);c.lineTo(x+6,y+h+7);c.closePath();c.fillStyle=m.color;c.fill();c.strokeStyle='#25201f';c.lineWidth=1.6;c.stroke();}
}
export const xEn=(cv,s,clientX)=>{const r=cv.getBoundingClientRect(),[a,b]=extremos(s);return a+clamp((clientX-r.left)/r.width,0,1)*(b-a);};
export function rutaSvg(s,W,H,letras=true){
  const R=RUTAS[s.level],L=LEVELS[s.level].length,m=letras?12:5,X=x=>m+x/L*(W-m*2),Y=H/2+(letras?5:0),gapY=H*(letras?.31:.27),head=block(s,'cabeza').x,f=W<460?11:13;
  const lane=(g,o)=>{const alt=g.opts.filter(q=>!q.ok),i=alt.indexOf(o);return o.ok?Y:Y+(i%2?1:-1)*gapY;};
  const via=(g,o)=>{const a=X(g.x),b=X(g.to),y=lane(g,o),k=Math.min(16,(b-a)*.16);return y===Y?'M'+a+' '+Y+'H'+b:'M'+a+' '+Y+'C'+(a+k)+' '+Y+' '+(a+k*.5)+' '+y+' '+(a+k*1.6)+' '+y+'H'+(b-k*1.6)+'C'+(b-k*.5)+' '+y+' '+(b-k)+' '+Y+' '+b+' '+Y;};
  const linea=(d,css)=>'<path class="'+css+'" d="'+d+'"/>';let base='',roja='',texto='';
  R.forEach((g,i)=>g.opts.forEach(o=>{
    const elegida=s.route[i]===o.id;base+=linea(via(g,o),(o.ok?'acordada':'alterna')+(s.route[i]&&!elegida?' pasada':''));
    if(letras){const y=lane(g,o);const medio=(X(g.x)+X(Math.min(g.to,L)))/2,largo=o.name.length*f*.29+2;texto+='<text x="'+clamp(medio,largo,W-largo).toFixed(1)+'" y="'+(y<Y?y-9:y>Y||W<460&&i%2?y+f+7:y-9)+'" font-size="'+f+'" class="'+(elegida?'fuerte':'')+'">'+o.name+'</text>';if(o.goal)texto+='<circle class="'+(s.prize[o.id]?'hecho':'meta')+'" cx="'+(X(g.x)+X(g.to))/2+'" cy="'+y+'" r="5"/>';}
  }));
  R.forEach((g,i)=>{if(!s.route[i]||head<g.x)return;const o=g.opts.find(q=>q.id===s.route[i]),a=X(g.x),b=X(Math.min(g.to,L)),t=clamp((head-g.x)/(Math.min(g.to,L)-g.x),0,1);roja+='<clipPath id="r'+W+'_'+i+'"><rect x="'+a+'" y="0" width="'+((b-a)*t).toFixed(1)+'" height="'+H+'"/></clipPath><g clip-path="url(#r'+W+'_'+i+')">'+linea(via(g,o),'seguida')+'</g>';});
  const i=R.findIndex(g=>head<g.to),g=R[i<0?R.length-1:i],o=g.opts.find(q=>q.id===s.route[R.indexOf(g)])||g.opts.find(q=>q.ok),hx=X(clamp(head,0,L)),hy=head>g.x+(g.to-g.x)*.1&&head<g.to-(g.to-g.x)*.1?lane(g,o):Y,co=LEVELS[s.level].cordon,fin=meta(s);
  return '<svg class="ruta esquema" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+tr('Ruta de la mani')+'">'+base+linea('M'+X(fin.x)+' '+Y+'H'+X(fin.to),'parada')+roja+(co&&!s.open?'<path class="cordon" d="M'+X(co)+' '+(Y-13)+'V'+(Y+13)+'"/>':'')+texto+bandera((X(fin.x)+X(fin.to))/2,Y,letras?.9:.62,{izquierda:true})+'<path class="cabeza" d="M'+hx+' '+(hy-9)+'l9 9-9 9-9-9Z"/></svg>';
}
const ciudadDe=s=>LEVELS[s.level].ciudad||MAPAS[s.level]?.ciudad||listaCiudades()[0].id;
export const tienePlano=s=>RUTAS[s.level].every(g=>g.opts.some(o=>o.via));
let planoDe='',plano='';
export function rutaDibujada(s,W,H,letras,altoLinea){
  if(!tienePlano(s))return rutaSvg(s,W,altoLinea,letras);const x=Math.round(block(s,'cabeza').x),k=[s.level,s.seed,s.route,Object.keys(s.prize),x,W,H,letras].join('|');
  if(k!==planoDe){planoDe=k;plano=planoSvg(RUTAS[s.level],{ciudad:ciudadDe(s),eleccion:s.route,x,premios:s.prize,W,H,letras,...(s.desalojo?{fija:{salida:LEVELS[s.level].salida}}:{}),fin:{...meta(s),rotulo:LEVELS[s.level].parar?tr('PARAD AQUÍ'):tr('FINAL')}});}return plano;
}
export function queda(s){
  if(s.desalojo)return {k:'',t:tr('En la imprenta')};
  const m=meta(s),para=!!LEVELS[s.level].parar,quieta=block(s,'cabeza').st!=='anda',n=q=>Math.ceil(q)+' m';
  if(m.pasada)return para?{k:'mal',t:tr('Os habéis pasado')}:{k:'ya',t:tr('Habéis llegado')};
  if(m.dentro)return para&&!quieta?{k:'ya',t:tr('¡Parad ya! {n}',{n:n(m.to-block(s,'cabeza').x)})}:{k:'ya',t:tr('Habéis llegado')};
  return {k:m.faltan<=AVISO&&para?'cerca':'',t:tr('Faltan {n}',{n:n(m.faltan)})};
}
export const AVISO=25;
const MEDIDAS=[tr('Tensión'),tr('Ambiente'),tr('Barrio'),tr('Repercusión')];
export function mapaGrande(s,W,elegido){
  const b=elegido&&block(s,elegido),l=column(s),R=RUTAS[s.level],now=optOf(s,s.seg),n=R.findIndex((g,i)=>!s.route[i]),varios=R.some(g=>g.opts.length>1),g=goalNow(s);
  const salto=(id,t)=>'<button data-a="saltar:'+id+'">'+t+'</button>',yo=lead(s),cuerpo=l[Math.floor(l.length/2)],cola=l[l.length-1];
  return {
    ruta:rutaDibujada(s,W,Math.round(Math.min(W*(W<460?.8:.5),globalThis.innerHeight*.42)),true,varios?W<460?128:150:58),
    claves:'<strong class="queda-ruta '+queda(s).k+'">'+queda(s).t+'</strong>'+(s.desalojo?'<span class="k final">'+tr('La puerta que guardáis')+'</span><span class="k huida">'+tr('Hacia la salida')+'</span>':'<span class="k seguida">'+tr('La que seguís')+'</span><span class="k acordada">'+tr('Acordada')+'</span><span class="k final">'+(LEVELS[s.level].parar?tr('Donde hay que parar'):tr('Final de la ruta'))+'</span>')+(varios?'<span class="k alterna">'+tr('Alternativas')+'</span><span class="k meta">'+tr('Objetivo')+'</span>':'')+(deviated(s)?'<b>'+tr('Fuera de lo acordado')+'</b>':''),
    metas:(now.goal?'<p><b>'+now.name+'.</b> '+now.goal.text+' <i>'+(s.prize[now.id]?tr('Conseguido'):tr('{x} de {x2}',{x:g[0],x2:g[1]}))+'</i></p>':'')+(n>0?R[n].opts.map(o=>'<p class="luego"><b>'+o.name+(o.ok?'':' (alternativa)')+'.</b> '+(o.goal?o.goal.text:o.text)+'</p>').join(''):''),
    bloque:b&&b.on?'<div><b>'+nameOf(b)+'</b><small>'+kindOf(b).sector+' · '+tr('{n} personas',{n:b.n})+(b.chant?' · '+b.chant:b.st==='para'?' · '+tr('en parada'):b.st==='sienta'?' · '+tr('en sentada'):'')+'</small></div>'+salto(b.id,tr('Ir aquí')):'<div><b>'+tr('{total} personas',{total:total(s).toLocaleString(region())})+'</b><small>'+tr('Elige una zona de la mani para saltar')+'</small></div>',
    saltos:salto(l[0].id,tr('Cabeza'))+salto(cuerpo.id,tr('Cuerpo'))+salto(cola.id,tr('Cola'))+'<button data-a="conmigo">'+yo.name+'</button>',
    calle:[['tension','d'],['ambient','a'],['local','b'],['media','c']].map(([k,q],i)=>'<label>'+MEDIDAS[i]+'<i class="meter '+q+'"><i style="width:'+Math.round(s[k])+'%"></i></i></label>').join('')
  };
}
