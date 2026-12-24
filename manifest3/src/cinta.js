import {save,load,step} from './sim.js';
import {DT,block,lead,column} from './nucleo.js';
import {ordenar} from './ordenes.js';
export const LARGO=7;
export const MAXIMO=10;
const PASOS=Math.round(LARGO/DT),MUDAS=new Set(['mirar','portada','compartir']),VECES=15;
const medio=l=>({x:l.reduce((n,q)=>n+q.x,0)/l.length,y:l.reduce((n,q)=>n+q.y,0)/l.length});
const SUCESOS=[
  [9,s=>s.cancion&&s.cancion.fin&&cabeza(s)],
  [8,s=>s.charge&&s.cops.length&&{x:s.charge.x,y:3}],
  [6,s=>s.cancion&&cabeza(s)],
  [6,s=>{const l=s.people.filter(p=>p.held);return l.length&&medio(l);}],
  [5,s=>s.shows.length&&s.shows[s.shows.length-1]],
  [5,s=>{const l=s.objects.filter(o=>o.fire>0);return l.length&&medio(l);}],
  [4,s=>s.uni.share>=.75&&cabeza(s)],
  [3,s=>{const l=s.people.filter(p=>p.pose==='dance');return l.length>3&&medio(l);}]
];
const cabeza=s=>{const b=block(s,'cabeza');return {x:b.x-1.5,y:3};};
export function suceso(s){for(const [n,f] of SUCESOS){const q=f(s);if(q)return {n,x:q.x,y:q.y};}return null;}
export const interes=p=>p.n+(p.arranca?4:0);
export function podar(l,maximo=MAXIMO){
  while(l.length>maximo){
    let peor=1,m=Infinity;for(let i=1;i<l.length-2;i++){const v=(l[i+1].t-l[i-1].t)/PASOS+interes(l[i])*2;if(v<m){m=v;peor=i;}}l.splice(peor,1);
  }
  return l;
}
export function crearCinta({guarda=()=>{},borra=()=>{}}={}){
  let planos=[],actual=null,id='',entrada='',de=null;
  const cierra=()=>{if(actual&&!actual.puesto){actual.puesto=true;guarda(id,actual);}};
  function corta(s){
    cierra();const b=block(s,'cabeza');actual={t:s.tick,dura:0,s:save(s),ent:[],ord:[],n:0,x:0,y:3,arranca:false,anda:b.st==='anda'&&b.v>.2};entrada='';planos.push(actual);
    const antes=planos.slice();podar(planos);for(const p of antes)if(!planos.includes(p))borra(id,p);
  }
  function paso(s,i){
    if(s.ended||s.ev)return;if(s!==de){de=s;actual=null;}if(!actual||s.tick-actual.t>=PASOS)corta(s);
    const k=[i.x,i.y,i.run?1:0],c=k.join();if(c!==entrada){entrada=c;actual.ent.push([s.tick,...k]);}actual.dura=s.tick+1-actual.t;
    if(s.tick%VECES===0){const q=suceso(s),b=block(s,'cabeza');if(q&&q.n>=actual.n)Object.assign(actual,q);if(!actual.anda&&b.st==='anda'&&b.v>.2)actual.arranca=actual.anda=true;}
  }
  return {
    empieza(nuevo,l=[]){id=nuevo;planos=l.slice().sort((a,b)=>a.t-b.t);actual=null;de=null;},
    une(n,l){if(n===id){const t=planos[0]?.t??Infinity;planos=[...l.filter(p=>p.t<t),...planos].sort((a,b)=>a.t-b.t);podar(planos);}},
    paso,orden(s,o,d){if(actual&&s===de&&!MUDAS.has(o))actual.ord.push([s.tick,o,...d]);},
    get id(){return id;},get planos(){return planos.filter(p=>p.dura>0);}
  };
}
export function crearPase(planos){
  const l=planos.filter((p,i)=>p.dura>=PASOS/3||planos.length===1||planos[i-1]&&planos[i-1].t+planos[i-1].dura===p.t);let k=-1,s=null,ne=0,no=0,ent={x:0,y:0,run:false};
  const seguido=i=>i>0&&l[i-1].t+l[i-1].dura===l[i].t;
  function pon(i){
    if(i>=l.length)return false;const sigue=i===k+1&&seguido(i)&&s&&!s.ended;k=i;ne=no=0;if(!sigue){const q=load(l[i].s);if(!q)return pon(i+1);s=q;ent={x:0,y:0,run:false};}return true;
  }
  function avanza(){
    const p=l[k];if(!p||s.ended||s.tick>=p.t+p.dura)return false;
    while(no<p.ord.length&&p.ord[no][0]<=s.tick){const [,o,...d]=p.ord[no++];ordenar(s,o,...d);}
    while(ne<p.ent.length&&p.ent[ne][0]<=s.tick){const [,x,y,run]=p.ent[ne++];ent={x,y,run:!!run};}
    if(s.ev)return false;step(s,ent);return true;
  }
  return {pon,avanza,seguido,planos:l,get s(){return s;},get k(){return k;},get u(){const p=l[k];return p?Math.min(1,(s.tick-p.t)/p.dura):1;}};
}
const TOMA=['frente','lateral','vuelo','lateral','frente','vuelo'];
export function guion(l,seguido=()=>false){
  const fin=l.length-1,ini=fin>0&&seguido(fin)?fin-1:fin;let n=0;
  return l.map((p,i)=>i>=ini?{toma:'cierre',de:i-ini,partes:fin-ini+1,lado:1}:{toma:i===0?'salida':p.n>=5?'momento':TOMA[n++%TOMA.length],de:0,partes:1,lado:i%2?-1:1});
}
export function objetivo(s,p,toma){
  const b=block(s,'cabeza'),largo=b.x-Math.min(...column(s).map(q=>q.x-q.len));if(toma==='momento'&&p.n)return {x:p.x,y:p.y,largo};
  const a=lead(s);if(toma==='lateral'&&a&&a.x<b.x)return {x:a.x,y:3,largo};return {x:b.x,y:3,largo};
}
