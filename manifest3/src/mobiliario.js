import {APARCA} from './seccion.js';
import {get,able,holds,dar,queda,log,bump,deed,edge,clamp,puedeAtacar,elegido} from './nucleo.js';
import {LIMITE,PIEDRAS,carga} from './inventario.js';
import {OBJETOS} from './objetos.js';
import {EMPUJABLES,cerrarPaso} from './barricadas.js';
import {tr} from './idioma.js';
export const DENTRO=['palo','trasto','trasto','mechero'];
export const ARDE={
  contenedor:{name:tr('un contenedor'),dura:30,tension:20,media:12,local:-11},puesto:{name:tr('un puesto del mercado'),dura:30,tension:28,media:12,local:-24},obra:{name:tr('una valla de obra'),dura:25,tension:14,media:8,local:-6},
  pales:{name:tr('una pila de palés'),dura:45,tension:12,media:8,local:-5},papelera:{name:tr('una papelera'),dura:18,tension:8,media:4,local:-4}
};
const PUNADO=2,ALCANCE=2.4,LINDE=APARCA,FONDO=5.3;
const lejos=(o,p)=>Math.hypot(o.x-p.x,(o.y-p.y)*.8);
const cerca=(s,p,f)=>s.objects.filter(o=>f(o)&&!o.dead&&!(o.fire>0)&&!o.por&&lejos(o,p)<ALCANCE).sort((a,b)=>(b===elegido(s,p))-(a===elegido(s,p))||lejos(a,p)-lejos(b,p))[0];
const lleno=(s,p)=>cerca(s,p,o=>o.k==='contenedor'&&(o.sacado||0)<DENTRO.length);
const cabe=(p,k)=>k==='trasto'&&holds(p,k)?queda(p,k)+PUNADO<=PIEDRAS:!holds(p,k)&&carga(p)<LIMITE;
const hallazgo=(p,o)=>[DENTRO[(o.id+(o.sacado||0))%DENTRO.length],'trasto','palo','mechero'].find(k=>cabe(p,k));
export const empujado=(s,p)=>p.empuja?s.objects[p.empuja-1]:null;
function rebuscar(s,p){
  const o=lleno(s,p),k=o&&hallazgo(p,o);if(!k)return;
  o.sacado=(o.sacado||0)+1;dar(p,k,k==='trasto'?PUNADO:undefined);deed(s,'rebuscar');bump(s,'tension',2);
  log(s,tr('{name} saca del contenedor: {name2}.',{name:p.name,name2:OBJETOS[k].name.toLowerCase()}),'');
}
export function soltarMueble(s,o){
  const p=get(s,o.por);if(p)p.empuja=0;o.por='';o.y=clamp(o.y,LINDE,FONDO);cerrarPaso(s,o);
}
function agarrar(s,p){
  if(p.empuja){soltarMueble(s,empujado(s,p));return;}
  const o=cerca(s,p,o=>EMPUJABLES[o.k]);if(!o)return;
  if(o.bar){o.bar=0;o.aguante=0;}p.empuja=s.objects.indexOf(o)+1;o.por=p.id;o.lado=o.x>=p.x?1:-1;p.pose='';p.stay=false;log(s,tr('{name} empuja {name2}. Llévalo a la calzada, junto a otro.',{name:p.name,name2:EMPUJABLES[o.k].name}),'');
}
export function mobiliarioStep(s,dt){
  for(const o of s.objects){
    if(!o.por)continue;const p=get(s,o.por);
    if(!p||!able(p)||p.id!==s.ctrl||o.fire>0||o.dead){soltarMueble(s,o);continue;}
    const x=Math.min(edge(s),p.x+o.lado*(EMPUJABLES[o.k].ancho+.4));o.x+=clamp(x-o.x,-6*dt,6*dt);o.y+=clamp(clamp(p.y,LINDE,FONDO)-o.y,-4*dt,4*dt);p.dir=o.lado;
  }
}
export const arrojadizo=p=>holds(p,'piedra')?'piedra':holds(p,'trasto')?'trasto':'';
export const ACC_MOBILIARIO=tr([
  {id:'arrastrar',name:'Empujar',on:'Soltar aquí',hint:'Dos piezas juntas en la calzada hacen una barricada.',who:(s,p)=>!!p.empuja||puedeAtacar(s,p)&&!!cerca(s,p,o=>EMPUJABLES[o.k]),live:(s,p)=>!!p.empuja,pose:'push',dur:.3,done:agarrar},
  {id:'rebuscar',name:'Rebuscar',hint:'Hay palos, botellas y latas.',who:(s,p)=>!p.empuja&&puedeAtacar(s,p)&&!!lleno(s,p),can:(s,p)=>hallazgo(p,lleno(s,p))?'':tr('No te cabe nada más'),pose:'paint',dur:1.2,done:rebuscar}
]);
