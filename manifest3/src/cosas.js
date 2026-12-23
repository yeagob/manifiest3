import {lead,able,gap,holds,puedeAtacar} from './nucleo.js';
import {who} from './gente.js';
import {near} from './sim.js';
import {recogible} from './inventario.js';
import {OBJETOS} from './objetos.js';
import {propias} from './fijadas.js';
const MUEBLES={contenedor:{name:'Contenedor',ops:['rebuscar','arrastrar','fuego','barricada']},obra:{name:'Valla de obra',ops:['arrastrar']},puesto:{name:'Puesto del mercado',ops:['fuego']}};
const CERCA=2.3;
const lejos=(o,p)=>Math.hypot(o.x-p.x,(o.y-p.y)*.8);
const sano=o=>!!MUEBLES[o.k]&&!o.dead&&!(o.fire>0)&&!o.por;
const alcance=(s,o,p)=>lejos(o,p)<CERCA&&s.objects.filter(sano).every(q=>lejos(q,p)>=lejos(o,p));
export function sirve(s,q){
  const p=lead(s);if(!p||!able(p)||!q)return false;const o=q.o;
  if(q.k==='npc')return true;if(q.k==='coche')return !!o.who&&o.v<.3;
  if(q.k==='suelto')return (s.suelo||[]).includes(o);if(q.k!=='objeto')return false;
  if(o.k==='escombros')return !!recogible({...s,suelo:[],objects:[o]},{...p,x:o.x,y:o.y});
  return sano(o)&&!p.empuja&&puedeAtacar(s,p)&&(o.k!=='puesto'||holds(p,'mechero'));
}
export function opciones(s,q){
  const p=lead(s),o=q.o;
  if(q.k==='npc')return {name:o.name,sub:o.id==='ferrer'?'Policía':'',ops:o.id==='ferrer'&&s.open?[]:[{a:'ir:'+o.id,name:'Interactuar'}]};
  if(q.k==='coche')return {name:who(o.who)?.name||'Conductor',sub:'Al volante',ops:[{a:'ir:'+o.id,name:'Interactuar'}]};
  if(q.k==='suelto'||o.k==='escombros')return {name:q.k==='suelto'?OBJETOS[o.k].name:'Escombros',sub:'',ops:[near(s)?.p===o?{a:'coger',name:'Coger'}:{a:'acercar',name:'Interactuar'}]};
  const m=MUEBLES[o.k],junto=alcance(s,o,p),l=junto?propias(s).filter(a=>m.ops.includes(a.id)):[],si=l.filter(a=>!a.dis);
  return {name:m.name,sub:junto&&!si.length?l[0]?.hint||'Ahora no puedes hacer nada con él.':'',ops:junto?si:[{a:'acercar',name:'Interactuar'}]};
}
