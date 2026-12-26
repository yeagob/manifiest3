import {tr,region} from './idioma.js';
import {LEVELS} from './levels.js';
import {avisa,enPie} from './equipos.js';
import {clamp,able,get,column,rnd,suena,say,block} from './nucleo.js';
import {llamar} from './campana.js';
import {cerrada} from './traslados.js';
export const PLAZO_PUERTA=330;
export const INSISTE=90;
const TIEMPO=45,ABRE=11,SELLA=8,QUEDAN=5,BRAZOS=6,CADA=1.7;
export const nuevoPrecinto=()=>({leida:false,modo:'',t:0,plan:0,cuenta:0,vacia:false,fase:'',avance:0,entra:false,sacadas:0});
const enCalle=s=>s.people.filter(p=>p.role==='mani'&&able(p)&&!p.salida&&p.id!==s.ctrl);
export const quedan=s=>enCalle(s).length+column(s).filter(b=>!b.in).reduce((n,b)=>n+b.n,0);
const delante=s=>s.mando.equipos.filter(e=>e.lugar==='delante').reduce((n,e)=>n+enPie(s,e.id).length,0);
const nadie=s=>delante(s)?'':tr('No hay ningún equipo delante');
export const ACCIONES=tr([
  {id:'leer',i:'orden',name:'Leer la orden',nota:'Con el megáfono, para que la oiga todo el mundo.',no:s=>s.mando.precinto.leida?tr('Ya se ha leído'):''},
  {id:'tiempo',i:'tiempo',name:'Dar tiempo',nota:'Se va quien quiera irse. Cuanto más tranquila esté la calle, más gente.',no:s=>antes(s)||(s.mando.precinto.plan?tr('Ya se lo has dado'):'')},
  {id:'brazos',i:'brazos',name:'Sacarlos en brazos',nota:'De uno en uno y sin golpes. Tarda y cansa.',no:s=>antes(s)||nadie(s)||(delante(s)<BRAZOS?tr('Hacen falta {n} agentes delante',{n:BRAZOS}):'')},
  {id:'empujar',i:'disolver',name:'Despejar la puerta',nota:'Los equipos empujan hacia las calles. Es rápido y cae gente.',no:s=>antes(s)},
  {id:'aplazar',i:'aplazar',name:'Pedir otro día',nota:'Te marchas sin precintar. Delegación no lo olvidará.',no:s=>s.mando.precinto.fase?tr('La puerta ya está abierta'):s.mando.precinto.leida?'':tr('Primero hay que leer la orden')}
]);
const antes=s=>{const q=s.mando.precinto;return !q.leida?tr('Primero hay que leer la orden'):q.vacia?tr('Ya no queda nadie en la puerta'):s.mando.disuelve?tr('Ya estáis empujando'):s.charge?tr('Hay una carga'):'';};
export function puerta(s,k,{disolver}){
  const m=s.mando,q=m.precinto,a=ACCIONES.find(a=>a.id===k);if(!q||!m.listo||s.ended||!a||a.no(s))return false;
  if(k==='leer'){q.leida=true;m.ira=clamp(m.ira+5,0,100);const f=s.npcs.find(n=>n.id==='ferrer');if(f)say(s,f,tr('Hay una orden para vaciar este edificio.'),5);avisa(s,tr('Megáfono: «Hay una orden para vaciar este edificio. Pueden salir por {calles}».',{calles:new Intl.ListFormat(region(),{type:'disjunction'}).format(m.salidas.map(c=>c.name))}),'central','','central');suena(s,'micro',block(s,'cabeza').x);return true;}
  if(k==='tiempo'){q.modo='tiempo';q.t=0;const n=quedan(s);q.plan=Math.round(n*clamp(.22+(m.campana?.marcas.barrio??50)*.0035+(s.tension<42?.16:0),.2,.7));m.ira=clamp(m.ira-12,0,100);avisa(s,tr('Megáfono: «Tienen tiempo. Nadie va a tocar a quien salga ahora».'),'central','','central');return true;}
  if(k==='brazos'){q.modo=q.modo==='brazos'?'':'brazos';q.t=0;avisa(s,q.modo?tr('Sacadlos en brazos, de uno en uno.'):tr('Parad. Dejad de sacar gente.'),'central','','central');return true;}
  if(k==='empujar'){q.modo='';const l=m.salidas.map((_,i)=>i).filter(i=>!cerrada(s,i));if(!disolver(s,l))return false;m.obedece='desaloja';return true;}
  m.obedece='aplaza';avisa(s,tr('Delegación: ¿otro día? Ya hablaremos usted y yo.'),'orden');q.aplaza=3;q.modo='';return true;
}
function echar(s,p,sale){const c=sale.slice().sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];p.salida={x:c.x+rnd(s)*2-1,y:c.y};p.pose='';p.stay=false;p.act=null;}
export function precintoStep(s,dt,{cerrar}){
  const m=s.mando,q=m.precinto;if(!q)return;
  if(q.aplaza&&(q.aplaza-=dt)<=0){cerrar(s,'aplazada');return;}
  if(!q.vacia&&!q.aplaza){
    const o=m.orden;if(o.k==='camino'){m.orden={k:'desalojo',t:0};avisa(s,tr('Delegación: a las ocho tiene que estar la puerta cerrada, capitana.'),'orden');}
    else if(o.k==='desalojo'&&o.t>PLAZO_PUERTA){m.orden={k:'apremia',t:0};avisa(s,tr('Delegación: ¿sigue abierta esa puerta? Le queda un minuto y medio.'),'orden');suena(s,'goal');}
    else if(o.k==='apremia'&&o.t>INSISTE){m.obedece='ignora';avisa(s,tr('Delegación: retire a su gente. Mandaré a otra persona.'),'orden');q.aplaza=3;q.modo='';}
  }
  const l=enCalle(s),sale=m.salidas.filter((_,i)=>!cerrada(s,i)),n=quedan(s);
  if(q.modo==='tiempo'){
    q.t+=dt;q.cuenta+=dt*q.plan/TIEMPO*(q.t<4?0:1.1);
    while(q.cuenta>=1&&l.length&&q.plan>0){q.cuenta--;q.plan--;l.sort((a,b)=>a.valor-a.fear-b.valor+b.fear);echar(s,l.shift(),sale);}
    if(q.t>TIEMPO||q.plan<=0){q.modo='';q.plan=-1;avisa(s,tr('Quien quería irse ya se ha ido. Quedan {n}.',{n:quedan(s)}),'','');}
  }
  if(q.modo==='brazos'){
    q.t+=dt;const manos=delante(s);if(manos<BRAZOS)q.modo='';
    else {q.cuenta+=dt/CADA*Math.min(1.8,manos/10);if(q.cuenta>=1&&l.length){q.cuenta--;const x=block(s,'cabeza').x;l.sort((a,b)=>Math.abs(b.x-x)-Math.abs(a.x-x));const p=l.pop();q.sacadas++;m.ira=clamp(m.ira+.5,0,100);echar(s,p,sale);}
      for(const e of m.equipos)if(e.lugar==='delante')for(const c of enPie(s,e.id))c.cansancio=clamp(c.cansancio+dt*.55,0,100);}
  }
  if(!q.vacia&&n<=QUEDAN){q.vacia=true;q.modo='';for(const p of l)echar(s,p,sale);m.obedece='desaloja';m.disuelve=null;for(const e of m.equipos){e.sitio=null;if(e.orden==='cargar'){s.charge=null;e.fase='';e.orden='linea';}}q.fase='abre';q.entra=true;q.avance=0;avisa(s,tr('La puerta está despejada. La cerrajera se pone con ella.'),'bien');}
  if(q.fase==='abre'){q.avance+=dt/ABRE;if(q.avance>=1&&!m.campana.llamada){q.fase='dentro';suena(s,'shield',block(s,'cabeza').x);llamar(s,'dentro');}}
  else if(q.fase==='dentro'){if(!m.campana.llamada){q.fase='sella';q.avance=0;const e=get(s,s.ctrl);if(e)say(s,e,tr('Volveremos.'),4);}}
  else if(q.fase==='sella'){q.avance+=dt/SELLA;if(q.avance>=1)cerrar(s,'precintada');}
}
