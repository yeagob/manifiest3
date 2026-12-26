import {CIUDADES} from './ciudades.js';
import {abrir,recorrer,cruces,rumbo,otro,plazaEn,mirarFondo,lineaDe,largoDe,puntoEn,camino,cruceCerca} from './callejero.js';
import {sanearSitio,describirVia,calleEn} from './sitio.js';
import {tr} from './idioma.js';
export const TOPES={puntos:[2,12],desvios:3,largo:[120,640],tramos:6,tramo:[40,160],alternativas:3,hueco:[3.4,11]};
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const esPunto=q=>Array.isArray(q)&&q.length>=2&&Number.isFinite(q[0])&&Number.isFinite(q[1]);
export const nombreCalle=(e,g)=>e.name||(e.tipo==='plaza'?tr('Plaza'):'')||g&&plazaEn(g,g.nodos[e.a].x,g.nodos[e.a].y)?.name||tr('Calle sin nombre');
const enId=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/^(carrera|carrer|calle|avinguda|avenida|passeig|paseo|pla[cç]a|plaza)( del?s?| de la| de les| de los| de las| d')? ?/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,32)||'calle';
const claseDe=e=>e.tipo==='avenida'?'avenida':e.ancho<8?'callejon':e.tipo==='peatonal'||e.tipo==='plaza'?'peatonal':'calle';
export function sanearMapa(raw){
  if(!raw||typeof raw!=='object'||typeof raw.ciudad!=='string'||!Object.hasOwn(CIUDADES,raw.ciudad))return null;
  const c=CIUDADES[raw.ciudad],fila=(l,n)=>(Array.isArray(l)?l:[]).filter(esPunto).slice(0,n).map(([x,y])=>[lim(Math.round(x),-c.w,c.w),lim(Math.round(y),-c.h,c.h)]);
  const puntos=fila(raw.puntos,TOPES.puntos[1]);if(puntos.length<2)return null;const g=abrir(raw.ciudad),r=recorrer(g,puntos);if(!r||r.pasos.length<2)return null;
  const m={ciudad:raw.ciudad,puntos},d=(Array.isArray(raw.desvios)?raw.desvios:[]).map(l=>fila(l,6)).filter(l=>l.length>1).slice(0,TOPES.desvios);
  if(d.length)m.desvios=d;const s=sanearSitio(raw.sitio,raw.ciudad);if(s)m.sitio=s;const pide=Number(raw.largo);m.largo=Math.round(Number.isFinite(pide)&&pide>0?lim(pide,...TOPES.largo):lim(largoDe(r.pasos)*.25,150,260));return m;
}
function acumular(pasos){let s=0;return pasos.map(p=>{const q={...p,s};s+=p.e.largo;return q;});}
function encajar(g,m,r){
  const N=cruces(r),l=[];
  for(const puntos of m.desvios||[]){
    const q=recorrer(g,puntos);if(!q||!q.pasos.length)continue;let i=N.indexOf(q.ini),j=N.lastIndexOf(q.fin);if(i<0||j<0||i===j)continue;let pasos=q.pasos;
    if(i>j){[i,j]=[j,i];pasos=pasos.map(p=>({e:p.e,n:otro(p.e,p.n)})).reverse();}
    const usa=new Set(r.pasos.slice(i,j).map(p=>p.e.i));
    if(pasos.filter(p=>usa.has(p.e.i)).reduce((a,p)=>a+p.e.largo,0)>largoDe(pasos)*.4)continue;l.push({i,j,pasos});
  }
  l.sort((a,b)=>a.i-b.i||a.j-b.j);const v=[];
  for(const d of l){const u=v.find(q=>q.i===d.i&&q.j===d.j);if(u){if(u.caminos.length<TOPES.alternativas-1)u.caminos.push(d.pasos);}else v.push({i:d.i,j:d.j,caminos:[d.pasos]});}
  for(const u of v){while(u.j-u.i>1&&u.caminos.every(c=>c.length>1&&c[0].e===r.pasos[u.i].e)){u.caminos=u.caminos.map(c=>c.slice(1));u.i++;}while(u.j-u.i>1&&u.caminos.every(c=>c.length>1&&c.at(-1).e===r.pasos[u.j-1].e)){u.caminos=u.caminos.map(c=>c.slice(0,-1));u.j--;}}
  v.sort((a,b)=>a.i-b.i||a.j-b.j);return v.filter((d,k)=>v.slice(0,k).every(u=>d.i>=u.j));
}
function partir(g,m,r,tope){
  const P=r.pasos,n=P.length,largo=largoDe(P),des=encajar(g,m,r).filter(d=>d.i>0),tramos=[];
  const S=acumular(P),en=i=>i<n?S[i].s:largo,minFin=Math.min(largo*.22,120);let fin=n-1;while(fin>1&&largo-en(fin)<minFin)fin--;
  const ult=des.length?Math.max(...des.map(d=>d.j)):n;if(ult<fin&&en(fin)-en(ult)<120||ult>fin&&largo-en(ult)>=20)fin=ult;
  const cortes=new Set([0,fin,n]);for(const d of des)if(d.j<=fin||en(d.j)>=largo){cortes.add(d.i);cortes.add(Math.min(d.j,n));}
  const libres=[];for(let i=1;i<fin;i++)if(!cortes.has(i)&&!des.some(d=>i>d.i&&i<d.j)&&nombreCalle(P[i].e,g)!==nombreCalle(P[i-1].e,g))libres.push(i);
  const orden=()=>[...cortes].sort((a,b)=>a-b),hueco=i=>Math.min(...orden().filter(k=>k!==i).map(k=>Math.abs(en(k)-en(i))));
  if(des.some(d=>d.j===n)||cortes.size-1>tope&&ult<fin)cortes.delete(fin);
  while(cortes.size-1<tope&&libres.length){libres.sort((a,b)=>hueco(b)-hueco(a));const i=libres.shift();if(tope===TOPES.tramos&&hueco(i)<Math.max(90,largo*.12))break;cortes.add(i);}
  const c=orden();for(let k=0;k<c.length-1;k++)tramos.push({i:c[k],j:c[k+1],pasos:P.slice(c[k],c[k+1]),caminos:des.find(d=>d.i===c[k]&&d.j===c[k+1])?.caminos||[]});
  return tramos;
}
function repartir(tramos,total){
  const [a,b]=TOPES.tramo,L=tramos.map(t=>Math.max(1,largoDe(t.pasos)));let w=L.map(()=>0);const meta=lim(total,a*L.length,b*L.length);let fijo=new Set();
  for(let v=0;v<8;v++){const resto=meta-[...fijo].reduce((q,i)=>q+w[i],0),suma=L.reduce((q,l,i)=>q+(fijo.has(i)?0:l),0);let cambia=false;L.forEach((l,i)=>{if(fijo.has(i))return;w[i]=resto*l/suma;});const mal=L.map((l,i)=>i).filter(i=>!fijo.has(i)&&(w[i]<a||w[i]>b));if(mal.length){const bajo=mal.filter(i=>w[i]<a);for(const i of bajo.length?bajo:mal){w[i]=lim(w[i],a,b);fijo.add(i);cambia=true;}}if(!cambia)break;}
  return w.map(q=>Math.round(lim(q,a,b)));
}
function fundir(l,W){
  const r=[],rango=c=>(c.lado==='frente'?0:20)+c.w+(c.tipo==='avenida'?20:0)+c.prof/40;l.sort((a,b)=>a.x-b.x);
  for(const c of l){
    const u=r.find(q=>q.name===c.name&&c.name&&Math.abs(q.real-c.real)<30);
    if(u){if(u.lado!==c.lado)u.lado='ambos';u.w=Math.min(TOPES.hueco[1],Math.max(u.w,c.w));if(c.lado==='fondo'&&u.de!=='fondo'||c.lado===u.de&&c.prof>u.prof){u.ang=c.ang;u.prof=c.prof;u.remate=c.remate;u.plantas=c.plantas;u.de=c.lado;}continue;}
    r.push({...c,de:c.lado});
  }
  const v=[];for(const c of r.sort((a,b)=>rango(b)-rango(a)))if(c.x-c.w/2>=.5&&c.x+c.w/2<=W-.5&&v.every(q=>Math.abs(q.x-c.x)>(q.w+c.w)/2+6))v.push(c);
  return v.sort((a,b)=>a.x-b.x).map(({real,de,...c})=>c);
}
export function viaDePasos(g,pasos,W,antes,luego){
  const S=acumular(pasos),largo=Math.max(1,largoDe(pasos)),k=W/largo,X=s=>Math.round(s*k*10)/10,linea=lineaDe(pasos),lista=[],calles=[],plazas=[],hitos=[];
  const mira=(i)=>{
    const e0=i?pasos[i-1]:antes,e1=i<pasos.length?pasos[i]:luego;if(!e0||!e1)return;const n=i<pasos.length?pasos[i].n:otro(pasos.at(-1).e,pasos.at(-1).n),s=i<pasos.length?S[i].s:largo;
    const v0=rumbo(e0.e,n).map(q=>-q),v1=rumbo(e1.e,n);let tx=v0[0]+v1[0],ty=v0[1]+v1[1],L=Math.hypot(tx,ty);if(L<.35){tx=v1[0];ty=v1[1];L=1;}tx/=L;ty/=L;const ix=ty,iy=-tx;
    for(const e of g.nodos[n].sal){
      if(e===e0.e||e===e1.e||e.tipo==='plaza'||e.name&&e.name===e0.e.name&&e.name===e1.e.name)continue;const [dx,dy]=rumbo(e,n),f=dx*ix+dy*iy,t=dx*tx+dy*ty;if(Math.abs(f)<.42)continue;
      if(e.largo<12&&g.nodos[otro(e,n)].sal.length<2)continue;const m=mirarFondo(g,e,n);if(m.prof<14)continue;
      lista.push({x:X(s),real:s,w:Math.round(lim(e.ancho*.6,...TOPES.hueco)*10)/10,lado:f>0?'fondo':'frente',ang:Math.round(Math.atan2(t,Math.abs(f))*57.3),prof:Math.round(m.prof),name:nombreCalle(e,g),tipo:claseDe(e),remate:m.remate,plantas:e.plantas});
    }
  };
  for(let i=0;i<=pasos.length;i++)mira(i);
  for(const p of S){const name=nombreCalle(p.e,g),u=calles.at(-1),x=X(p.s),to=X(p.s+p.e.largo);if(u&&u.name===name){u.to=to;u.p.push([p.e.ancho,p.e.plantas,p.e.largo,claseDe(p.e)]);}else calles.push({x,to,name,p:[[p.e.ancho,p.e.plantas,p.e.largo,claseDe(p.e)]]});}
  for(let s=4;s<largo;s+=8){const [x,y]=puntoEn(linea,s),p=plazaEn(g,x,y);if(!p)continue;const u=plazas.at(-1);if(u&&u.name===p.name&&s-u.s<30){u.to=X(Math.min(largo,s+4));u.s=s;}else plazas.push({x:X(Math.max(0,s-4)),to:X(Math.min(largo,s+4)),name:p.name,s});}
  for(const h of g.hitos){
    let m=1e9,s0=0,lado='fondo';for(let s=0;s<=largo;s+=6){const [x,y]=puntoEn(linea,s),d=Math.hypot(h.x-x,h.y-y);if(d<m){m=d;s0=s;const [x2,y2]=puntoEn(linea,s+6),[x1,y1]=puntoEn(linea,Math.max(0,s-6));lado=(h.x-x)*(y2-y1)-(h.y-y)*(x2-x1)>0?'fondo':'frente';}}
    if(m<(h.tipo==='iglesia'?45:h.tipo==='instituto'?75:95)&&s0>0&&s0<largo-6)hitos.push({x:X(s0),name:h.name,tipo:h.tipo,lado});
  }
  const medio=(p,i)=>{const w=p.reduce((a,q)=>a+q[2],0)||1;return Math.round(p.reduce((a,q)=>a+q[i]*q[2],0)/w);};
  return {w:W,real:Math.round(largo),calles:calles.map(({p,...c})=>({...c,ancho:medio(p,0),plantas:Math.max(1,medio(p,1)),tipo:[...p].sort((a,b)=>b[2]-a[2])[0][3]})),cruces:fundir(lista,W),plazas:plazas.map(({s,...p})=>p),hitos:hitos.sort((a,b)=>a.x-b.x),linea};
}
const AMBIENTE=tr({
  mercado:{theme:'manana',goal:{text:'Deja tres huellas: carteles, pintadas o panfletos',deeds:['cartel','pintada','panfletos'],n:3},prize:'portales',de:'Hay mercado, mucha gente en la acera y paredes libres.'},
  instituto:{theme:'escuelas',goal:{text:'Convence a cinco personas de la acera',deeds:['sumar'],n:5},prize:'portales',de:'Hay un instituto entero mirando por la ventana.'},
  avenida:{theme:'avenida',goal:{text:'Que cinco coches piten con vosotros',deeds:['pitada'],n:5},prize:'eco',de:'Tráfico parado y todo el mundo mirando.'},
  callejones:{theme:'callejon',goal:{text:'Levanta una barricada para proteger la cola',deeds:['barricada'],n:1},prize:'cola',de:'Estrecho y sin prensa.'},
  calle:{theme:'manana',goal:null,de:'Casas a los dos lados y vecinas en los balcones.'},
  altos:{theme:'cristal',goal:null,de:'Edificios altos y oficinas.'}
});
const principal=v=>{const m=new Map();for(const c of v.calles)m.set(c.name,(m.get(c.name)||0)+c.to-c.x);return [...m].sort((a,b)=>(a[0]===tr('Calle sin nombre'))-(b[0]===tr('Calle sin nombre'))||b[1]-a[1])[0]?.[0]||tr('Una calle');};
function ambienteDe(v){
  const h=t=>v.hitos.some(q=>q.tipo===t),peso=t=>v.calles.filter(c=>c.tipo===t).reduce((a,c)=>a+c.to-c.x,0)/v.w,media=v.calles.reduce((a,c)=>a+c.plantas*(c.to-c.x),0)/v.w;
  return h('mercado')?'mercado':h('instituto')?'instituto':peso('avenida')>.5?'avenida':peso('callejon')+peso('peatonal')*.4>.4?'callejones':media>=8?'altos':'calle';
}
export function tramosDe(raw,anchos=null){
  const m=sanearMapa(raw);if(!m)return null;const g=abrir(m.ciudad),r=recorrer(g,m.puntos),T=partir(g,m,r,anchos?anchos.length:TOPES.tramos),w=anchos&&anchos.length===T.length?anchos:repartir(T,m.largo),ids=new Set(),premios=new Set();let x=0;
  const libre=id=>{const b=id==='plaza'?'la-plaza':id;let q=b,i=2;while(ids.has(q))q=b+'-'+i++;ids.add(q);return q;};
  return T.map((t,k)=>{
    const fin=k===T.length-1,W=w[k],antes=k?T[k-1].pasos.at(-1):null,luego=fin?null:T[k+1].pasos[0];
    const opts=[t.pasos,...(k&&!fin?t.caminos:[])].map((p,i)=>{
      const via=describirVia(viaDePasos(g,p,W,antes,luego),m),a=fin?null:ambienteDe(via),A=AMBIENTE[a],meta=k&&!fin?A.goal:null,name=principal(via),lugar=calleEn(m,name);
      return {id:fin?'plaza':libre(k&&a==='avenida'&&!ids.has('avenida')?'avenida':enId(name)),name:fin?via.plazas.at(-1)?.name||name:name,theme:fin?'plaza':lugar?.ambiente||A.theme,ok:i===0,text:fin?tr('El final de la ruta.'):(i?tr('Fuera de lo acordado.')+' ':k?tr('La ruta acordada.')+' ':tr('El punto de salida.')+' ')+(lugar?.detalle?lugar.detalle.replace(/[.\s]*$/,'.'):A.de)+(t.caminos.length?' '+tr('Son {real} metros.',{real:via.real}):''),goal:meta?{...meta,deeds:[...meta.deeds]}:null,via:mover(via,x),...(meta&&!premios.has(A.prize)&&premios.add(A.prize)?{prize:A.prize}:{})};
    });
    const q={id:k===0?'salida':fin?'llegada':'cruce'+k,x,to:x+W,...(opts.length>1?{ask:tr('La mani llega a {name}. ¿Por dónde seguimos?',{name:opts[0].via.calles[0].name})}:{}),opts};x+=W;return q;
  });
}
const mover=(v,d)=>{const f=x=>Math.round((x+d)*10)/10,m=l=>l.map(q=>({...q,x:f(q.x),...(q.to!==undefined?{to:f(q.to)}:{})}));return {...v,x:d,calles:m(v.calles),cruces:m(v.cruces),plazas:m(v.plazas),hitos:m(v.hitos)};};
export const sinVias=ruta=>ruta.map(g=>({...g,opts:g.opts.map(({via,...o})=>o)}));
export function vestir(ruta,mapa){
  const T=mapa&&tramosDe(mapa,ruta.map(g=>g.to-g.x));if(!T||T.length!==ruta.length||T.some((t,i)=>t.opts.length!==ruta[i].opts.length))return sinVias(ruta);
  return ruta.map((g,i)=>({...g,opts:g.opts.map((o,k)=>({...o,via:T[i].opts[k].via}))}));
}
export const cuadra=(ruta,mapa)=>vestir(ruta,mapa).every(g=>g.opts.every(o=>o.via));
export function enRuta(ruta,eleccion,v){
  const g=ruta.find(g=>v<=g.to)||ruta[ruta.length-1],i=ruta.indexOf(g),o=g.opts.find(q=>q.id===eleccion[i]&&q.via)||g.opts.find(q=>q.ok&&q.via)||g.opts.find(q=>q.via);
  return puntoEn(o.via.linea,lim((v-g.x)/(g.to-g.x),0,1)*o.via.real);
}
const memoria=new WeakMap();
export function viaDe(ruta,eleccion=[]){
  if(!ruta?.every(g=>g.opts.some(o=>o.via)))return null;const clave=eleccion.join(),m=memoria.get(ruta);if(m&&m.clave===clave)return m.via;
  const v={calles:[],cruces:[],plazas:[],hitos:[]};
  ruta.forEach((g,i)=>{const via=(g.opts.find(q=>q.id===eleccion[i])||g.opts[0]).via;for(const k of Object.keys(v))if(via)v[k].push(...via[k]);});
  memoria.set(ruta,{clave,via:v});return v;
}
export function apartar(x,w,ruta,min=4,max=1e4){
  const l=ruta.flatMap(g=>g.opts.flatMap(o=>o.via?o.via.cruces.filter(c=>c.lado!=='frente'):[])),libre=q=>q>=min&&q<=max&&l.every(c=>Math.abs(c.x-q)>=(c.w+w)/2+.4);
  for(let d=0;d<60;d+=.5)for(const q of [x+d,x-d])if(libre(q))return q;return x;
}
export function sueltos(raw){
  const m=sanearMapa(raw);if(!m)return [];const g=abrir(m.ciudad),N=new Set(cruces(recorrer(g,m.puntos)));return m.puntos.map((p,i)=>N.has(cruceCerca(g,p[0],p[1]))?-1:i).filter(i=>i>=0);
}
export function vuelve(pasos){
  const l=lineaDe(pasos),largo=largoDe(pasos),p=[];for(let s=0;s<=largo;s+=10)p.push(puntoEn(l,s));
  return new Set(pasos.map(q=>q.e.i)).size<pasos.length||p.some((a,i)=>p.some((b,j)=>j-i>5&&Math.hypot(a[0]-b[0],a[1]-b[1])<22));
}
function resumir(g,ruta){
  const largo=ruta.length-1;for(const n of [4,5,6,3,2]){const p=[...new Set(Array.from({length:n},(_,i)=>ruta[Math.round(largo*i/(n-1))]))].map(k=>[g.nodos[k].x,g.nodos[k].y]),q=p.length>1&&recorrer(g,p);if(q&&!vuelve(q.pasos)&&new Set(cruces(q)).size===cruces(q).length)return p;}
  return null;
}
export function sugerirDesvios(raw){
  const m=sanearMapa(raw);if(!m)return [];const g=abrir(m.ciudad),r=recorrer(g,m.puntos),P=r.pasos,N=cruces(r),S=acumular(P),largo=largoDe(P),en=i=>i<P.length?S[i].s:largo,lista=[],evita=new Set(P.map(p=>p.e.i));
  const codos=[];for(let i=1;i<P.length;i++)if(g.nodos[N[i]].sal.length>2)codos.push(i);
  for(const i of codos)for(const j of codos){
    const L=en(j)-en(i);if(j<=i||L<Math.max(90,largo*.14)||L>largo*.5||en(i)<largo*.1||en(j)>largo*.86)continue;
    const l=camino(g,N[i],N[j],evita);if(!l||l.some(e=>evita.has(e.i)))continue;const otroL=l.reduce((a,e)=>a+e.largo,0),q=otroL/L;if(q<.6||q>1.8)continue;
    let n=N[i],giros=0,u='';const ruta=[n];for(const e of l){n=otro(e,n);ruta.push(n);if(e.name!==u){giros++;u=e.name;}}
    lista.push({i,j,ruta,nota:L-giros*22-Math.abs(1-q)*60});
  }
  lista.sort((a,b)=>b.nota-a.nota);const v=[];for(const d of lista){if(v.length===2)break;if(v.every(q=>d.i===q.j||d.j===q.i||en(d.i)-en(q.j)>90||en(q.i)-en(d.j)>90)&&(d.puntos=resumir(g,d.ruta)))v.push(d);}
  return v.sort((a,b)=>a.i-b.i).map(d=>d.puntos);
}
