import {abrir,recorrer,lineaDe,cruceCerca,puntoEn} from './callejero.js';
import {CIUDADES,listaCiudades,CREDITO,CREDITO_URL} from './ciudades.js';
import {enSanTelmo} from './nombres.js';
import {tramosDe,sanearMapa,sugerirDesvios,sueltos,TOPES} from './trazado.js';
import {hayDescriptor,pedirSitio} from './sitio.js';
import {tr} from './idioma.js';
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const trazo=l=>l.map((q,i)=>(i?'L':'M')+Math.round(q[0])+' '+Math.round(q[1])).join('');
const ANCHOS={avenida:20,calle:11,peatonal:9};
const fondos=new Map();
export function callejeroSvg(id){
  if(fondos.has(id))return fondos.get(id);const g=abrir(id),v={avenida:'',calle:'',peatonal:''};
  for(const e of g.calles){if(e.tipo==='plaza')continue;v[e.tipo]+=trazo(e.p);}
  let t='<rect class="papel" x="'+-g.c.w+'" y="'+-g.c.h+'" width="'+g.c.w*2+'" height="'+g.c.h*2+'" fill="#d2c199"/>';
  for(const p of g.verdes)t+='<path class="verde" d="'+trazo(p.map(([x,y])=>[lim(x,-g.c.w,g.c.w),lim(y,-g.c.h,g.c.h)]))+'Z" style="fill:#9aa57c"/>';
  for(const c of ['peatonal','calle','avenida'])t+='<path class="calle '+c+'" d="'+v[c]+'" fill="none" stroke="#f3ead0" stroke-width="'+ANCHOS[c]+'" stroke-linecap="round" stroke-linejoin="round"/>';
  for(const p of g.plazas)t+='<path class="plaza" d="'+trazo(p.p)+'Z" style="fill:#f3ead0"/>';
  fondos.set(id,t);return t;
}
const LETRA=10.5;
export const cada=(l,paso)=>{const s=[];for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/paso));for(let q=0;q<=n;q++)s.push([a[0]+(b[0]-a[0])*q/n,a[1]+(b[1]-a[1])*q/n]);}return s;};
export function rotulosSvg(id,k,{rutas=[],marco=null,ocupado=[],tope=60,inventada=false}={}){
  const g=abrir(id),v=marco||[-g.c.w,-g.c.h,g.c.w,g.c.h],camino=rutas.flatMap(l=>cada(l,6*k)),lleno=[...camino.map(([x,y])=>[x,y,3*k]),...ocupado],calles=new Map(),lejos=(x,y,l,d)=>l.every(q=>Math.hypot(q[0]-x,q[1]-y)>=d+(q[2]||0));
  for(const e of g.calles){
    if(e.tipo==='plaza'||!e.name)continue;const [x,y]=puntoEn(e.p,e.largo/2);if(x<v[0]||x>v[2]||y<v[1]||y>v[3])continue;
    const c=calles.get(e.name)||{name:e.name,largo:0,avenida:false,ruta:false,trozos:[]};calles.set(e.name,c);const ruta=camino.some(q=>Math.hypot(q[0]-x,q[1]-y)<Math.max(9,4*k));
    c.largo+=e.largo;c.avenida||=e.tipo==='avenida';c.ruta||=ruta;c.trozos.push({e,ruta});
  }
  let t='',n=0;const f=LETRA*k;
  for(const c of [...calles.values()].sort((a,b)=>b.ruta-a.ruta||b.avenida-a.avenida||b.largo-a.largo)){
    if(n>=tope)break;if(inventada)c.name=enSanTelmo(id,c.name);const medio=c.name.length*f*.27;if(!c.ruta&&c.largo<medio*1.6)continue;let puesto=false;
    for(const {e,ruta} of c.trozos.filter(q=>q.ruta||!c.ruta).sort((a,b)=>b.e.largo-a.e.largo).slice(0,6)){
      const [x,y]=puntoEn(e.p,e.largo/2),[a,b]=[puntoEn(e.p,e.largo*.3),puntoEn(e.p,e.largo*.7)];let r=Math.atan2(b[1]-a[1],b[0]-a[0]);if(r>Math.PI/2)r-=Math.PI;if(r<=-Math.PI/2)r+=Math.PI;
      for(const d of ruta?[-1.15*f,1.15*f]:[0]){
        const X=x-Math.sin(r)*d,Y=y+Math.cos(r)*d,s=cada([[X-Math.cos(r)*medio,Y-Math.sin(r)*medio],[X+Math.cos(r)*medio,Y+Math.sin(r)*medio]],f*.7);
        if(!s.every(([p,q])=>p>v[0]+f*.6&&p<v[2]-f*.6&&q>v[1]+f*.6&&q<v[3]-f*.6&&lejos(p,q,lleno,f*.55)))continue;
        lleno.push(...s.map(([p,q])=>[p,q,f*.6]));t+='<text class="nombre" transform="translate('+X.toFixed(1)+' '+Y.toFixed(1)+') rotate('+(r*180/Math.PI).toFixed(1)+')" text-anchor="middle" dy=".34em" font-size="'+f.toFixed(2)+'" fill="#4a3d30" style="stroke-width:'+(3*k).toFixed(2)+'px;pointer-events:none">'+esc(c.name)+'</text>';puesto=true;break;
      }
      if(puesto){n++;break;}
    }
  }
  return t;
}
export const via=(l,clase,color,w,raya='')=>'<path class="'+clase+'" d="'+trazo(l)+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(raya?' stroke-dasharray="'+raya+'"':'')+'/>';
export function marco(puntos,W,H,aire){
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const [x,y] of puntos){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
  const k=Math.max((x1-x0+aire*2)/W,(y1-y0+aire*2)/H);return {x:(x0+x1)/2-W*k/2,y:(y0+y1)/2-H*k/2,k};
}
let puestos={clave:'',svg:''};
export const bandera=(x,y,k,{rotulo='',izquierda=false}={})=>{
  const c=6*k,l=izquierda?-1:1;let q='';for(let i=0;i<4;i++)for(let j=0;j<3;j++)q+='<rect x="'+(x+(l<0?-(i+1)*c:i*c)).toFixed(1)+'" y="'+(y-34*k+j*c).toFixed(1)+'" width="'+c.toFixed(1)+'" height="'+c.toFixed(1)+'" fill="'+((i+j)%2?'#efe2bd':'#25201f')+'"/>';
  const w=rotulo.length*9.6*k+12*k,rx=l<0?x-w-26*k:x+26*k;
  return '<g class="llegada"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(6*k).toFixed(1)+'" fill="#e3b75c" stroke="#25201f" stroke-width="'+(2.4*k).toFixed(1)+'"/><rect x="'+(x-(l<0?26:2)*k).toFixed(1)+'" y="'+(y-36*k).toFixed(1)+'" width="'+(28*k).toFixed(1)+'" height="'+(22*k).toFixed(1)+'" fill="#25201f"/><path d="M'+x.toFixed(1)+' '+(y-35*k).toFixed(1)+'V'+y.toFixed(1)+'" stroke="#25201f" stroke-width="'+(3.4*k).toFixed(1)+'" stroke-linecap="round"/>'+q+
    (rotulo?'<rect x="'+rx.toFixed(1)+'" y="'+(y-36*k).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(22*k).toFixed(1)+'" fill="#e3b75c" stroke="#25201f" stroke-width="'+(1.6*k).toFixed(1)+'"/><text x="'+(rx+w/2).toFixed(1)+'" y="'+(y-20.4*k).toFixed(1)+'" font-size="'+(13*k).toFixed(1)+'" style="text-anchor:middle;font-weight:800" fill="#25201f">'+rotulo+'</text>':'')+'</g>';
};
export function planoSvg(ruta,{ciudad,eleccion=[],x=0,premios={},W=320,H=180,letras=true,fin=null,fija=null}={}){
  if(!CIUDADES[ciudad]||!ruta?.every(g=>g.opts.some(o=>o.via)))return '';const inventada=ruta.some(g=>g.opts.some(o=>o.via?.inventada)),lineas=ruta.flatMap(g=>g.opts.flatMap(o=>o.via?.linea||[]));
  const en=v=>{const g=ruta.find(g=>v<=g.to)||ruta[ruta.length-1],i=ruta.indexOf(g),o=g.opts.find(q=>q.id===eleccion[i]&&q.via)||g.opts.find(q=>q.ok&&q.via)||g.opts.find(q=>q.via);return puntoEn(o.via.linea,lim((v-g.x)/(g.to-g.x),0,1)*o.via.real);},pie=fin&&!fija&&en((fin.x+fin.to)/2);
  if(pie)lineas.push([pie[0],pie[1]-marco(lineas,W,H,45).k*(letras?48:34)]);
  const {x:x0,y:y0,k}=marco(lineas,W,H,45),u=n=>+(n*k).toFixed(1);
  let base='',roja='',marcas='',cabeza=null;const metas=[];
  ruta.forEach((g,i)=>{
    for(const o of [...g.opts].sort((a,b)=>(a.ok?1:0)-(b.ok?1:0))){if(!o.via)continue;const elegida=eleccion[i]===o.id;base+=via(o.via.linea,(o.ok?'acordada':'alterna')+(eleccion[i]&&!elegida?' '+'pasada':''),o.ok?'#25201f':'#2d5b80',u(letras?5:3.4),o.ok?'':u(7)+' '+u(6));
      if(o.goal){const [a,b]=puntoEn(o.via.linea,o.via.real/2);metas.push([a,b,u(8)]);marcas+='<circle class="'+(premios[o.id]?'hecho':'meta')+'" cx="'+Math.round(a)+'" cy="'+Math.round(b)+'" r="'+u(letras?5:3)+'" fill="'+(premios[o.id]?'#5d7045':'#e3b75c')+'" stroke="#25201f" stroke-width="'+u(1.5)+'"/>';}}
    const o=g.opts.find(q=>q.id===eleccion[i])||(g.opts.length===1?g.opts[0]:null)||g.opts[0];if(!o.via||x<g.x&&i)return;const f=lim((x-g.x)/(g.to-g.x),0,1),fin=puntoEn(o.via.linea,f*o.via.real),l=[];let s=0;
    for(let q=0;q<o.via.linea.length;q++){const p=o.via.linea[q];if(q)s+=Math.hypot(p[0]-o.via.linea[q-1][0],p[1]-o.via.linea[q-1][1]);if(s>f*o.via.real)break;l.push(p);}l.push(fin);
    roja+=via(l,'seguida','#b7392f',u(letras?6:4.4));if(x>=g.x||!i)cabeza=fin;
  });
  let final='';
  if(fija){const a=en(x),b=en(fija.salida),l=[];for(let i=0;i<=8;i++)l.push(en(x+(fija.salida-x)*i/8));base='';roja=via(l,'huida','#e3b75c',u(letras?6:4.4),u(9)+' '+u(8));marcas='<circle cx="'+b[0].toFixed(1)+'" cy="'+b[1].toFixed(1)+'" r="'+u(letras?8:5)+'" fill="#e3b75c" stroke="#25201f" stroke-width="'+u(2)+'"/>';cabeza=null;final=bandera(a[0],a[1],k*(letras?1.15:.8),{rotulo:letras?tr('VUESTRA PUERTA'):'',izquierda:a[0]>x0+W*k*.5});metas.push([a[0],a[1]-u(22),u(24)]);}
  else if(fin){
    const tramo=[];for(let i=0;i<=8;i++)tramo.push(en(fin.x+(fin.to-fin.x)*i/8));marcas+=via(tramo,'parada','#25201f',u(letras?13:9))+via(tramo,'parada','#e3b75c',u(letras?8:5.4));
    const p=pie,ancho=(fin.rotulo.length*9.6+40)*k;metas.push([p[0],p[1]-u(22),u(24)]);final=bandera(p[0],p[1],k*(letras?1.15:.8),{rotulo:letras?fin.rotulo:'',izquierda:p[0]+(letras?ancho*1.15:u(24))>x0+W*k});
  }
  if(cabeza){const q=u(letras?9:6);marcas+='<path class="cabeza" d="M'+cabeza[0].toFixed(1)+' '+(cabeza[1]-q).toFixed(1)+'l'+q+' '+q+' '+-q+' '+q+' '+-q+' '+-q+'Z" fill="#b7392f" stroke="#efe2bd" stroke-width="'+u(2)+'"/>';}
  const x1=x0+W*k,y1=y0+H*k,firma=cada([[x1-u(100),y1-u(9)],[x1,y1-u(9)]],u(8)).map(q=>[...q,u(7)]),clave=[ciudad,inventada,W,H,x0,y0,k].join('|');
  if(letras&&clave!==puestos.clave)puestos={clave,svg:rotulosSvg(ciudad,k,{rutas:ruta.flatMap(g=>g.opts.flatMap(o=>o.via?[o.via.linea]:[])),marco:[x0,y0,x1,y1],ocupado:[...metas,...firma],tope:W<460?12:26,inventada})};
  return '<svg class="ruta plano-real" viewBox="'+[x0,y0,W*k,H*k].map(n=>n.toFixed(1)).join(' ')+'" width="'+W+'" height="'+H+'" style="background:#d2c199" role="img" aria-label="'+tr('Ruta de la mani en {lugar}',{lugar:inventada?'San Telmo':esc(CIUDADES[ciudad].nombre)})+'">'+callejeroSvg(ciudad)+base+roja+(letras?puestos.svg:'')+marcas+final+(letras?'<text class="credito" x="'+(x0+W*k-u(6)).toFixed(1)+'" y="'+(y0+H*k-u(6)).toFixed(1)+'" style="text-anchor:end" font-size="'+u(10)+'" fill="#25201f">'+CREDITO+'</text>':'')+'</svg>';
}
const BOTON='min-height:44px;padding:0 14px;border:2px solid #25201f;background:#efe2bd;color:#25201f;font:700 15px Georgia,serif;cursor:pointer;';
export function crearPlano(caja,{mapa=null,ciudad='',alCambiar=()=>{}}={}){
  let m=mapa?structuredClone(mapa):null,id=m?.ciudad||(CIUDADES[ciudad]?ciudad:listaCiudades()[0].id),puntos=m?m.puntos.map(p=>[...p]):[],desvios=(m?.desvios||[]).map(l=>l.map(p=>[...p])),modo='ruta',nuevo=[],largo=m?.largo||0,cx=0,cy=0,k=1,aviso='',sitio=m?.sitio||null,hayIA=false,mirando=0,quitado=false;
  caja.innerHTML='<div class="plano-real" style="display:flex;flex-direction:column;gap:8px"><div class="mandos" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"></div><p class="ayuda" role="status" style="margin:0;font:16px Georgia,serif"></p><div class="lienzo" style="position:relative;height:min(60vh,460px);min-height:280px;overflow:hidden;background:#d2c199;border:2px solid #25201f;touch-action:none;cursor:crosshair"><svg width="100%" height="100%" style="display:block" role="img" aria-label="'+tr('Mapa para marcar la ruta')+'"><g class="base"></g><g class="rotulos"></g><g class="encima"></g></svg><div style="position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px"><button type="button" data-p="mas" aria-label="'+tr('Acercar')+'" style="'+BOTON+'width:44px;padding:0">+</button><button type="button" data-p="menos" aria-label="'+tr('Alejar')+'" style="'+BOTON+'width:44px;padding:0">−</button></div><a href="'+CREDITO_URL+'" target="_blank" rel="noopener" style="position:absolute;right:0;bottom:0;padding:3px 8px;background:#efe2bdee;color:#25201f;font:12px Georgia,serif">'+CREDITO+'</a></div></div>';
  const $=q=>caja.querySelector(q),svg=$('svg'),lienzo=$('.lienzo'),base=$('.base'),rotulos=$('.rotulos'),encima=$('.encima'),dedos=new Map();let tocado=null,rotulado='',vez=0;
  const caben=()=>[lienzo.clientWidth||600,lienzo.clientHeight||400];
  const encuadrar=()=>{const [W,H]=caben(),c=CIUDADES[id],l=puntos.length>1?puntos.concat(...desvios):[[-c.w*.7,-c.h*.7],[c.w*.7,c.h*.7]],q=marco(l,W,H,90);k=q.k;cx=q.x+W*k/2;cy=q.y+H*k/2;};
  const ver=()=>{const [W,H]=caben(),c=CIUDADES[id];k=lim(k,.25,Math.max(c.w*2/W,c.h*2/H));cx=lim(cx,-c.w,c.w);cy=lim(cy,-c.h,c.h);svg.setAttribute('viewBox',[cx-W*k/2,cy-H*k/2,W*k,H*k].map(n=>n.toFixed(1)).join(' '));};
  const aMapa=(X,Y)=>{const r=lienzo.getBoundingClientRect(),[W,H]=caben();return [cx+(X-r.left-W/2)*k,cy+(Y-r.top-H/2)*k];};
  const semilla=()=>puntos.length>1?sanearMapa({ciudad:id,puntos,desvios,...(largo?{largo}:{}),...(sitio?{sitio}:{})}):null;
  const rotular=()=>{const q=id+k.toFixed(3);if(q===rotulado)return;rotulado=q;rotulos.innerHTML=rotulosSvg(id,k,{tope:90});};
  function pintar(){
    rotular();
    const g=abrir(id),r=puntos.length>1?recorrer(g,puntos):null,u=n=>(n*k).toFixed(1);let t='';
    for(const l of desvios){const q=recorrer(g,l);if(q)t+=via(lineaDe(q.pasos),'alterna','#2d5b80',u(5),u(9)+' '+u(7));}if(r)t+=via(lineaDe(r.pasos),'acordada','#b7392f',u(6));if(nuevo.length>1){const q=recorrer(g,nuevo);if(q)t+=via(lineaDe(q.pasos),'alterna','#2d5b80',u(6));}
    const bola=(p,i,c,n)=>'<g data-i="'+i+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+u(12)+'" fill="'+c+'" stroke="#efe2bd" stroke-width="'+u(2.5)+'"/><text x="'+p[0]+'" y="'+p[1]+'" dy=".35em" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="'+u(13)+'" fill="#fff">'+n+'</text></g>';
    puntos.forEach((p,i)=>{t+=bola(p,i,'#25201f',i+1);});nuevo.forEach((p,i)=>{t+=bola(p,'',"#2d5b80",String.fromCharCode(97+i));});encima.innerHTML=t;
    const b=(a,n,on=true,largo=n)=>'<button type="button" data-p="'+a+'" aria-label="'+largo+'" title="'+largo+'" '+(on?'':'disabled ')+'style="'+BOTON+(on?'':'opacity:.45;')+'">'+n+'</button>',C=listaCiudades();
    $('.mandos').innerHTML=(C.length>1?'<select data-p="ciudad" aria-label="'+tr('Ciudad')+'" style="'+BOTON+'">'+C.map(c=>'<option value="'+c.id+'"'+(c.id===id?' selected':'')+'>'+esc(c.nombre)+'</option>').join('')+'</select>':'<b style="font:700 18px Georgia,serif">'+esc(C[0].nombre)+'</b>')+(modo==='ruta'?b('desvio',tr('Desvío'),puntos.length>1&&desvios.length<TOPES.desvios,tr('Desvío: marcar uno'))+b('sugerir',tr('Proponer'),puntos.length>1,tr('Proponer desvíos'))+b('atras',tr('Quitar punto'),puntos.length>0,tr('Quitar punto: el último'))+(desvios.length?b('sindesvios',tr('Sin desvíos'),true,tr('Sin desvíos: quitarlos todos')):'')+b('vaciar',tr('Vaciar'),puntos.length>0,tr('Vaciar: empezar de cero'))+(hayIA?b('describir',mirando?tr('Mirando las calles…'):sitio?tr('Describir otra vez'):tr('Describir el sitio'),puntos.length>1&&!mirando,tr('Describir el sitio: la IA mira cómo son las calles de la ruta')):''):b('listo',tr('Guardar el desvío'),nuevo.length>1)+b('cancelar',tr('Cancelar')));
    $('.ayuda').textContent=aviso||(modo==='desvio'?tr('Toca donde el desvío sale de la ruta, por dónde pasa y donde vuelve a ella.'):puntos.length<2?tr('Toca el mapa para poner la salida y la llegada. La ruta sigue sola las calles.'):tr('Toca para alargar la ruta. Arrastra un número para moverlo.'));aviso='';
  }
  const cambia=()=>{m=semilla();const f=m?sueltos(m):[];if(f.length&&!aviso)aviso=tr('El punto {x} se queda fuera: habría que volver por la misma calle.',{x:f[0]+1});pintar();alCambiar(m);};
  const cerca=(x,y)=>{const g=abrir(id),n=g.nodos[cruceCerca(g,x,y)];return [n.x,n.y];};
  function toca(x,y){
    const q=cerca(x,y);if(Math.hypot(q[0]-x,q[1]-y)>90){aviso=tr('Ahí no hay ninguna calle.');return pintar();}
    if(modo==='desvio'){if(nuevo.length<6)nuevo.push(q);return pintar();}
    if(puntos.length>=TOPES.puntos[1]){aviso=tr('La ruta admite {x} puntos como mucho.',{x:TOPES.puntos[1]});return pintar();}puntos.push(q);cambia();
  }
  const acercar=(f,X,Y)=>{const a=aMapa(X,Y);k*=f;ver();const b=aMapa(X,Y);cx+=a[0]-b[0];cy+=a[1]-b[1];ver();pintar();};
  const baja=e=>{if(e.target.closest('button,a'))return;lienzo.setPointerCapture(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY]);const i=e.target.closest('[data-i]')?.dataset.i;tocado={x:e.clientX,y:e.clientY,mueve:false,i:modo==='ruta'&&i?+i:-1};};
  const mueve=e=>{
    const a=dedos.get(e.pointerId);if(!a||!tocado)return;const b=[e.clientX,e.clientY];
    if(dedos.size===2){const o=[...dedos].find(([n])=>n!==e.pointerId)[1],d0=Math.hypot(a[0]-o[0],a[1]-o[1]),d1=Math.hypot(b[0]-o[0],b[1]-o[1]);dedos.set(e.pointerId,b);tocado.mueve=true;tocado.i=-1;if(d0>10&&d1>10)acercar(d0/d1,(b[0]+o[0])/2,(b[1]+o[1])/2);return;}
    if(!tocado.mueve&&Math.hypot(b[0]-tocado.x,b[1]-tocado.y)<8)return;tocado.mueve=true;dedos.set(e.pointerId,b);
    if(tocado.i>=0){puntos[tocado.i]=cerca(...aMapa(...b));pintar();return;}cx-=(b[0]-a[0])*k;cy-=(b[1]-a[1])*k;ver();
  };
  const sube=e=>{if(!dedos.delete(e.pointerId)||dedos.size)return;const q=tocado;tocado=null;if(!q||e.type==='pointercancel')return pintar();if(q.i>=0&&q.mueve)return cambia();if(!q.mueve&&q.i<0)toca(...aMapa(e.clientX,e.clientY));};
  const rueda=e=>{e.preventDefault();acercar(e.deltaY>0?1.18:1/1.18,e.clientX,e.clientY);};
  const HAZ={
    mas(){const r=lienzo.getBoundingClientRect();acercar(1/1.4,r.left+r.width/2,r.top+r.height/2);},menos(){const r=lienzo.getBoundingClientRect();acercar(1.4,r.left+r.width/2,r.top+r.height/2);},
    desvio(){modo='desvio';nuevo=[];pintar();},cancelar(){modo='ruta';nuevo=[];pintar();},
    listo(){const antes=desvios.length,prueba=[...desvios,nuevo],n=l=>(tramosDe({ciudad:id,puntos,desvios:l})||[]).reduce((a,g)=>a+g.opts.length-1,0);if(n(prueba)>n(desvios))desvios=prueba;else aviso=tr('Ese desvío no vale: tiene que salir de la ruta después del primer tramo, volver a ella antes de la llegada e ir por otras calles.');modo='ruta';nuevo=[];desvios.length>antes?cambia():pintar();},
    sugerir(){const l=sugerirDesvios({ciudad:id,puntos});if(l.length){desvios=l;cambia();}else{aviso=tr('No hay un desvío razonable en esta ruta. Prueba con una más larga.');pintar();}},
    atras(){puntos.pop();if(puntos.length<2)desvios=[];cambia();},sindesvios(){desvios=[];cambia();},vaciar(){puntos=[];desvios=[];sitio=null;cambia();},
    async describir(){
      const pide=semilla(),turno=++vez;if(!pide||mirando)return;mirando=turno;aviso=tr('Mirando cómo son las calles. Tarda alrededor de un minuto.');pintar();let dice='';
      try{const r=await pedirSitio(pide);if(quitado||turno!==vez||id!==pide.ciudad)return;sitio=r;dice=tr('Las calles ya se parecen a las de verdad. {x}',{x:r.resumen||''});}catch(e){dice=tr('{message} La ruta sigue como estaba.',{message:e.message});}finally{if(mirando===turno)mirando=0;}
      if(quitado)return;aviso=dice;cambia();
    }
  };
  const pulsa=e=>{const a=e.target.closest('button[data-p]')?.dataset.p;if(a)HAZ[a]();},elige=e=>{if(e.target.dataset.p!=='ciudad')return;id=e.target.value;sitio=null;puntos=[];desvios=[];nuevo=[];modo='ruta';base.innerHTML=callejeroSvg(id);encuadrar();ver();cambia();};
  const oye=[[lienzo,'pointerdown',baja],[lienzo,'pointermove',mueve],[lienzo,'pointerup',sube],[lienzo,'pointercancel',sube],[lienzo,'wheel',rueda],[caja,'click',pulsa],[caja,'change',elige]];for(const [n,q,f] of oye)n.addEventListener(q,f,q==='wheel'?{passive:false}:undefined);
  const mide=new ResizeObserver(()=>{ver();pintar();});base.innerHTML=callejeroSvg(id);encuadrar();ver();pintar();mide.observe(lienzo);hayDescriptor().then(q=>{if(q&&!quitado){hayIA=true;pintar();}});
  return {poner(q){m=q?structuredClone(q):null;if(m&&m.ciudad!==id){id=m.ciudad;base.innerHTML=callejeroSvg(id);}puntos=m?m.puntos.map(p=>[...p]):[];desvios=(m?.desvios||[]).map(l=>l.map(p=>[...p]));largo=m?.largo||0;if(m?.sitio)sitio=m.sitio;else if(!m)sitio=null;modo='ruta';nuevo=[];encuadrar();ver();pintar();},largo(n){largo=n;cambia();},quitar(){quitado=true;mide.disconnect();for(const [n,q,f] of oye)n.removeEventListener(q,f);caja.innerHTML='';}};
}
