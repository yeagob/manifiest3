import {tr} from './idioma.js';
import {EQUIPOS,LIDERES} from './agentes.js';
import {clamp,LEN} from './nucleo.js';
import {RITMO,trayecto,colaX,cabezaX} from './viajes.js';
export const UNIDADES=tr({
  normal:{name:'Agentes',ayuda:'Uniforme de diario. Cierran calles y acompañan.',puede:['porra']},
  antidisturbios:{name:'Antidisturbios',ayuda:'Con casco y protecciones. Aguantan más y asustan más.',puede:['casco','escudo','porra','pelotas','gas']}
});
export const DOTACION=tr({
  casco:{name:'Casco',cada:1},
  escudo:{name:'Escudo',cada:1},
  porra:{name:'Porra',cada:1},
  pelotas:{name:'Pelotas de goma',cada:6},
  gas:{name:'Gases',cada:6}
});
export const VEHICULOS=tr({
  patrulla:{name:'Coche patrulla',varios:'Coches patrulla',plazas:4,velocidad:11},
  moto:{name:'Moto',varios:'Motos',plazas:2,velocidad:13},
  furgon:{name:'Furgón',varios:'Furgones',plazas:8,velocidad:9},
  antidisturbios:{name:'Furgón antidisturbios',varios:'Furgones antidisturbios',plazas:10,velocidad:8},
  celular:{name:'Furgón de detenidos',varios:'Furgones de detenidos',plazas:8,velocidad:9}
});
export const LUGARES=['detras','delante','reserva'];
export const TOPE={agentes:1300,grupos:24};
export const ESCUADRON=50;
export const hayEscuadrones=(gente,max)=>recursos(gente,max).agentes>=ESCUADRON*4;
export const tallas=(gente,max)=>hayEscuadrones(gente,max)?{min:ESCUADRON,max:300,paso:10,salto:50}:{min:2,max:60,paso:1,salto:5};
export const PIE=2.2;
const TIPOS=Object.keys(VEHICULOS).filter(t=>t!=='celular'),CORTADOR=5,GASEADOR=4;
export function recursos(gente,max=TOPE.agentes){
  const k=Math.log(max/30)/Math.log(95),agentes=clamp(gente>=9500?max:gente<100?6*Math.round(5*(gente/100)**.611):Math.round(30*(gente/100)**k),6,max),anti=gente<40?0:Math.round(agentes*clamp(.4+.15*Math.log10(Math.max(1,gente)/100),.4,.7)),normal=agentes-anti;
  return {agentes,unidad:{normal,antidisturbios:anti},dotacion:{casco:anti,escudo:anti,porra:agentes,pelotas:gente<300?0:Math.ceil(anti/6),gas:gente<1000?0:Math.ceil(anti/8)},
    vehiculos:{patrulla:Math.ceil(normal/9),moto:gente<300?0:Math.round(normal/15),furgon:Math.ceil(normal/14),antidisturbios:Math.ceil(anti/10),celular:Math.ceil(agentes/60)}};
}
export const piezas=(g,k)=>g.dotacion.includes(k)?Math.ceil(g.n/DOTACION[k].cada):0;
export const plazasDe=g=>TIPOS.reduce((n,t)=>n+(g.vehiculos[t]||0)*VEHICULOS[t].plazas,0);
export function gasto(plan){
  const G=plan.grupos,suma=f=>G.reduce((n,g)=>n+f(g),0);
  return {agentes:suma(g=>g.n),unidad:Object.fromEntries(Object.keys(UNIDADES).map(u=>[u,suma(g=>g.unidad===u?g.n:0)])),dotacion:Object.fromEntries(Object.keys(DOTACION).map(k=>[k,suma(g=>piezas(g,k))])),vehiculos:Object.fromEntries(TIPOS.map(t=>[t,suma(g=>g.vehiculos[t]||0)]))};
}
export function libre(plan,gente,max){
  const r=recursos(gente,max),u=gasto(plan),resta=(a,b)=>Object.fromEntries(Object.keys(b).map(k=>[k,a[k]-b[k]]));
  return {agentes:r.agentes-u.agentes,unidad:resta(r.unidad,u.unidad),dotacion:resta(r.dotacion,u.dotacion),vehiculos:resta(r.vehiculos,u.vehiculos)};
}
export function saneaPlan(raw,gente,cruces=0,max=TOPE.agentes){
  const lugares=[...LUGARES,...Array.from({length:cruces},(_,i)=>'cruce:'+i)],cierran=new Set(),R=recursos(gente,max),T=tallas(gente,max),grupos=[],vistos=new Set();
  for(const q of Array.isArray(raw?.grupos)?raw.grupos:[]){
    if(!q||!LIDERES[q.id]||vistos.has(q.id)||!UNIDADES[q.unidad]||grupos.length>=TOPE.grupos)continue;
    const n=Math.min(T.max,Math.round(q.n)||0,R.unidad[q.unidad]);if(n<T.min)continue;vistos.add(q.id);R.unidad[q.unidad]-=n;
    const g={id:q.id,unidad:q.unidad,n,lugar:lugares.includes(q.lugar)&&(!q.lugar.startsWith('cruce:')||cierran.has(q.lugar)||cierran.size<cruces-1)?q.lugar:'reserva',dotacion:[],vehiculos:{}};
    if(g.lugar.startsWith('cruce:'))cierran.add(g.lugar);
    for(const k of UNIDADES[g.unidad].puede)if(q.dotacion?.includes?.(k)){const m=Math.ceil(n/DOTACION[k].cada);if(m<=R.dotacion[k]){R.dotacion[k]-=m;g.dotacion.push(k);}}
    for(const t of TIPOS){const m=clamp(Math.round(q.vehiculos?.[t])||0,0,R.vehiculos[t]);if(m){R.vehiculos[t]-=m;g.vehiculos[t]=m;}}
    grupos.push(g);
  }
  return grupos.length||raw?.vacio?{grupos}:planPara(gente,prohibidas(cruces),max);
}
export const prohibidas=n=>Array.from({length:n},(_,i)=>i).filter(i=>i%2===1);
export function planPara(gente,cierra=[],max=TOPE.agentes){
  const R=recursos(gente,max),T=tallas(gente,max),talla=T.min>=ESCUADRON?clamp(Math.round(R.agentes/14),60,100):Math.max(6,Math.ceil(R.agentes/17)),ids=Object.keys(LIDERES),grupos=[];
  const reparte=(unidad,min,sitios)=>{const total=R.unidad[unidad],k=clamp(Math.round(total/talla),Math.min(min,Math.floor(total/T.min)),Math.min(12,Math.floor(total/T.min)));
    for(let i=0;i<k;i++)grupos.push({id:ids[grupos.length],unidad,n:Math.floor(total/k)+(i<total%k?1:0),lugar:sitios[i%sitios.length],dotacion:unidad==='normal'?['porra']:['casco','escudo','porra'],vehiculos:{}});};
  reparte('antidisturbios',2,T.min>=ESCUADRON?['delante','detras','reserva']:['delante','delante','detras','reserva']);reparte('normal',3,R.unidad.antidisturbios?['detras','detras','reserva']:['detras','delante','reserva']);
  const l=grupos.filter(g=>g.unidad==='normal');cierra.slice(0,Math.max(1,l.length-2)).forEach((c,i)=>{l[(i+1)%l.length].lugar='cruce:'+c;});
  for(const k of ['pelotas','gas']){let n=R.dotacion[k];for(const g of grupos)if(g.unidad==='antidisturbios'&&g.lugar!=='delante'&&Math.ceil(g.n/6)<=n){g.dotacion.push(k);n-=Math.ceil(g.n/6);}}
  for(const [t,u] of [['antidisturbios','antidisturbios'],['furgon','normal'],['patrulla','normal'],['moto','normal']]){let n=R.vehiculos[t];const l=grupos.filter(g=>g.unidad===u);while(n>0){const g=l.filter(g=>plazasDe(g)<g.n)[0];if(!g)break;const f=l.reduce((a,b)=>(plazasDe(a)/a.n)<=(plazasDe(b)/b.n)?a:b);f.vehiculos[t]=(f.vehiculos[t]||0)+1;n--;}}
  return {grupos};
}
export function gentes(plan){
  const ids=Object.keys(LIDERES),propios=new Set(),l=plan.grupos.map(g=>{const k=ids.indexOf(g.id)*6,q=Array.from({length:Math.min(6,g.n)},(_,j)=>k+j);q.forEach(i=>propios.add(i));return q;});
  const base=ids.length*6,cola=[];for(let i=0;i<TOPE.agentes;i++){const j=(base+i)%TOPE.agentes;if(!propios.has(j))cola.push(j);}
  let p=0;plan.grupos.forEach((g,i)=>{while(l[i].length<g.n)l[i].push(cola[p++]);});return l.map(q=>q.map(i=>'m'+i));
}
export function llevaDe(g,n){
  const p=n%6,arma=p===CORTADOR&&g.dotacion.includes('pelotas')?'pelotas':p===GASEADOR&&g.dotacion.includes('gas')?'gas':'';
  return g.dotacion.filter(k=>k==='pelotas'||k==='gas'?k===arma:k!=='escudo'||!arma);
}
export const libreVehiculo=(s,v)=>!v.viaje&&!v.grupo;
export function enviar(s,id,x){
  const v=s.vans.find(v=>v.id===id);if(!v||v.viaje)return false;
  const fuera=x===null||x===undefined,a=fuera?(v.x<cabezaX(s)?colaX(s)-70:LEN(s)+40):x,t=trayecto(s,v.x,a),vel=VEHICULOS[v.tipo].velocidad,segundos=t.rodea?t.metros/(vel*RITMO):Math.abs(a-v.x)/vel;
  v.viaje={x:a,fuera,rodea:t.rodea,queda:segundos,total:segundos};v.luces=true;v.dir=a>v.x?1:-1;return true;
}
export function rodar(s,dt){
  for(const v of [...s.vans]){
    const q=v.viaje;if(!q||q.grupo)continue;q.queda-=dt;
    if(q.rodea)v.x=-9999;else {const d=q.x-v.x,k=VEHICULOS[v.tipo].velocidad*dt;v.x+=clamp(d,-k,k);}
    if(q.queda>0)continue;if(q.fuera){s.vans.splice(s.vans.indexOf(v),1);continue;}
    v.x=q.x;v.viaje=null;delete v.luces;
  }
}
