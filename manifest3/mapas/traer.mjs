import fs from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const aqui=dirname(fileURLToPath(import.meta.url)),SERVIDOR=process.env.OVERPASS||'https://overpass-api.de/api/interpreter';
const CLASES={primary:0,secondary:0,trunk:0,primary_link:0,secondary_link:0,tertiary:1,tertiary_link:1,residential:1,unclassified:1,living_street:1,pedestrian:2};
const HITOS={townhall:'ayuntamiento',marketplace:'mercado',school:'instituto',place_of_worship:'iglesia',theatre:'teatro'};
const mediana=l=>{if(!l.length)return 0;const o=[...l].sort((a,b)=>a-b);return o[o.length>>1];};
const bajo=l=>{const o=[...l].sort((a,b)=>a-b);return o[Math.floor(o.length*.35)]||0;};
const area=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=(p[j][0]-p[i][0])*(p[j][1]+p[i][1]);return Math.abs(s/2);};
const dentro=(p,x,y)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d;};
const centro=p=>{const n=p.length;return [p.reduce((a,q)=>a+q[0],0)/n,p.reduce((a,q)=>a+q[1],0)/n];};
function afinar(l,e){
  if(l.length<3)return l;const [a,b]=[l[0],l.at(-1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);let m=0,k=0;
  for(let i=1;i<l.length-1;i++){const d=L?Math.abs((l[i][0]-a[0])*dy-(l[i][1]-a[1])*dx)/L:Math.hypot(l[i][0]-a[0],l[i][1]-a[1]);if(d>m){m=d;k=i;}}
  return m<=e?[a,b]:[...afinar(l.slice(0,k+1),e).slice(0,-1),...afinar(l.slice(k),e)];
}
export async function descargar(c){
  const q='[out:json][timeout:90][maxsize:160000000][bbox:'+[c.sur,c.oeste,c.norte,c.este]+'];(way["highway"~"^('+Object.keys(CLASES).join('|')+')$"];way["building"];way["place"="square"];way["leisure"~"^(park|garden)$"];nwr["amenity"~"^(townhall|marketplace|school|theatre|place_of_worship)$"]["name"];nwr["railway"="station"]["name"];);out tags geom qt;';
  const r=await fetch(SERVIDOR,{method:'POST',headers:{'User-Agent':'manifiest-mapas/0.1','Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(q)});
  if(!r.ok)throw Error('El servidor de mapas responde '+r.status+'. Espera un minuto antes de repetir.');const t=await r.text();if(t[0]!=='{')throw Error('El servidor de mapas no ha podido responder: '+t.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,400));return JSON.parse(t);
}
export function reducir(id,c,datos){
  const lat0=(c.sur+c.norte)/2,lon0=(c.oeste+c.este)/2,kx=111320*Math.cos(lat0*Math.PI/180),ky=110574,P=g=>[(g.lon-lon0)*kx,(lat0-g.lat)*ky];
  const W=Math.round((c.este-c.oeste)*kx/2),H=Math.round((c.norte-c.sur)*ky/2),cabe=([x,y])=>Math.abs(x)<=W&&Math.abs(y)<=H;
  const vias=[],casas=[],plazas=[],verdes=[],hitos=[],vistos=new Set();
  for(const e of datos.elements){
    const t=e.tags||{},g=e.geometry?.filter(Boolean).map(P),cerrada=g&&g.length>3&&e.geometry[0].lat===e.geometry.at(-1).lat&&e.geometry[0].lon===e.geometry.at(-1).lon;
    const tipo=t.railway==='station'?(t.station==='subway'||t.subway==='yes'?'':'estacion'):t.amenity==='place_of_worship'&&t.religion&&t.religion!=='christian'?'':HITOS[t.amenity];
    if(tipo&&t.name&&!vistos.has(tipo+t.name)&&!(tipo==='instituto'&&!/institut|colegi|col·legi|escola |escuela|IES|CEIP/i.test(t.name))&&!(tipo==='ayuntamiento'&&!/ajuntament|ayuntamiento|concello|udal|casa/i.test(t.name))){
      const q=e.lat!==undefined?P(e):g?centro(g):e.bounds?P({lat:(e.bounds.minlat+e.bounds.maxlat)/2,lon:(e.bounds.minlon+e.bounds.maxlon)/2}):null;if(q&&cabe(q)){vistos.add(tipo+t.name);hitos.push([Math.round(q[0]),Math.round(q[1]),tipo,t.name]);}
    }
    if(!g)continue;
    if(t.building&&cerrada)casas.push({p:g,n:parseFloat(t['building:levels'])||(parseFloat(t.height)/3.2)||0});
    else if(cerrada&&(t.place==='square'||t.highway==='pedestrian'&&(t.area==='yes'||t.name&&/^(pla[çz]a|placeta)/i.test(t.name))))plazas.push({p:g,name:t.name||''});
    else if(cerrada&&t.leisure)verdes.push(g);
    else if(t.highway in CLASES&&t.area!=='yes')vias.push({g,name:t.name||'',c:CLASES[t.highway],tunel:t.tunnel&&t.tunnel!=='no',ref:e.geometry.filter(Boolean).map(q=>q.lat+','+q.lon)});
  }
  const uso=new Map(),pos=new Map(),aristas=[];
  for(const v of vias)if(!v.tunel)v.ref.forEach((k,i)=>{uso.set(k,(uso.get(k)||0)+(i&&i<v.ref.length-1?1:2));pos.set(k,v.g[i]);});
  for(const v of vias){if(v.tunel)continue;let a=0;for(let i=1;i<v.ref.length;i++)if(uso.get(v.ref[i])>1){if(v.g.slice(a,i+1).every(cabe))aristas.push({a:v.ref[a],b:v.ref[i],g:v.g.slice(a,i+1),name:v.name,c:v.c});a=i;}}
  const CEL=30,malla=new Map();
  casas.forEach(b=>{for(let i=1;i<b.p.length;i++){const s=[b.p[i-1],b.p[i],b];for(let x=Math.floor(Math.min(s[0][0],s[1][0])/CEL);x<=Math.floor(Math.max(s[0][0],s[1][0])/CEL);x++)for(let y=Math.floor(Math.min(s[0][1],s[1][1])/CEL);y<=Math.floor(Math.max(s[0][1],s[1][1])/CEL);y++){const k=x+','+y;malla.has(k)?malla.get(k).push(s):malla.set(k,[s]);}}});
  const rayo=(x,y,dx,dy)=>{
    let m=45,n=0;const celdas=new Set();for(let d=0;d<=45;d+=10)for(const [i,j] of [[0,0],[1,0],[0,1],[-1,0],[0,-1]])celdas.add((Math.floor((x+dx*d)/CEL)+i)+','+(Math.floor((y+dy*d)/CEL)+j));
    for(const k of celdas)for(const [p,q,b] of malla.get(k)||[]){const ex=q[0]-p[0],ey=q[1]-p[1],D=dx*ey-dy*ex;if(!D)continue;const t=((p[0]-x)*ey-(p[1]-y)*ex)/D,u=((p[0]-x)*dy-(p[1]-y)*dx)/D;if(t>0&&t<m&&u>=0&&u<=1){m=t;n=b.n;}}
    return [m,n];
  };
  for(const e of aristas){
    const an=[],pl=[];e.largo=0;
    for(let i=1;i<e.g.length;i++){const [a,b]=[e.g[i-1],e.g[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);e.largo+=L;if(L<1)continue;const ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;
      for(let d=Math.min(4,L/2);d<L;d+=8){const x=a[0]+ux*d,y=a[1]+uy*d,[m1,n1]=rayo(x,y,uy,-ux),[m2,n2]=rayo(x,y,-uy,ux);if(m1<45||m2<45)an.push(m1<45&&m2<45?m1+m2:2*Math.min(m1,m2));if(n1)pl.push(n1);if(n2)pl.push(n2);}}
    e.ancho=Math.round(Math.max(3,Math.min(e.c?26:50,bajo(an)||10)));e.plantas=Math.min(12,Math.round(mediana(pl)));
  }
  for(const p of plazas){
    const tocan=[...pos].filter(([k,q])=>uso.get(k)>1&&(dentro(p.p,q[0],q[1])||p.p.some(r=>Math.hypot(r[0]-q[0],r[1]-q[1])<1))).map(([k])=>k).filter(k=>aristas.some(e=>e.a===k||e.b===k));
    if(tocan.length<2||tocan.length>14)continue;const q=centro(p.p),k='plaza'+plazas.indexOf(p);pos.set(k,q);
    for(const a of tocan){const o=pos.get(a);aristas.push({a,b:k,g:[o,q],name:p.name,c:2,ancho:Math.round(Math.min(50,Math.sqrt(area(p.p)))),plantas:0,largo:Math.hypot(o[0]-q[0],o[1]-q[1]),plaza:true});}
  }
  const vec=new Map();for(const e of aristas)for(const [a,b] of [[e.a,e.b],[e.b,e.a]])vec.has(a)?vec.get(a).push(b):vec.set(a,[b]);
  let mejor=new Set();const hecho=new Set();for(const k of vec.keys()){if(hecho.has(k))continue;const g=new Set([k]),cola=[k];while(cola.length)for(const n of vec.get(cola.pop()))if(!g.has(n)){g.add(n);cola.push(n);}g.forEach(n=>hecho.add(n));if(g.size>mejor.size)mejor=g;}
  const idx=new Map(),nodos=[],nombres=[''],calles=[],general=mediana(aristas.map(e=>e.plantas).filter(Boolean))||3;
  const nodo=k=>{if(!idx.has(k)){idx.set(k,nodos.length/2);const q=pos.get(k);nodos.push(Math.round(q[0]),Math.round(q[1]));}return idx.get(k);};
  const nombre=n=>{let i=nombres.indexOf(n);if(i<0)i=nombres.push(n)-1;return i;};
  for(const e of aristas)if(mejor.has(e.a)&&e.a!==e.b){const m=afinar(e.g,1.2).slice(1,-1).flatMap(q=>[Math.round(q[0]),Math.round(q[1])]);calles.push([nodo(e.a),nodo(e.b),nombre(e.name),e.plaza?3:e.c,e.ancho,e.plantas||general,...m]);}
  const plano=p=>afinar(p,1.5).flatMap(q=>[Math.round(q[0]),Math.round(q[1])]);
  return {id,nombre:c.nombre,w:W,h:H,fecha:(datos.osm3s?.timestamp_osm_base||'').slice(0,10),nombres,nodos,calles,plazas:plazas.filter(p=>area(p.p)>250).map(p=>[nombre(p.name),...plano(p.p)]),verdes:verdes.filter(p=>area(p)>400).map(plano),hitos};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const id=process.argv[2],todas=JSON.parse(await fs.readFile(join(aqui,'ciudades.json'),'utf8')),c=todas[id];
  if(!c)throw Error('Falta la ciudad. Disponibles: '+Object.keys(todas).join(', '));
  const datos=process.argv[3]?JSON.parse(await fs.readFile(process.argv[3],'utf8')):await descargar(c),r=reducir(id,c,datos),t='export const CIUDAD='+JSON.stringify(r)+';\n';
  await fs.writeFile(join(aqui,'..','src','ciudad-'+id+'.js'),t);
  console.log(r.nombre+': '+r.nodos.length/2+' cruces, '+r.calles.length+' tramos de calle, '+r.plazas.length+' plazas, '+r.hitos.length+' hitos, '+Math.round(t.length/1024)+' KB');
}
