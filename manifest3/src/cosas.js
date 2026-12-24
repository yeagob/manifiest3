import {lead,able,gap,grupo,get,clamp,puedeAtacar,has} from './nucleo.js';
import {who} from './gente.js';
import {recogible} from './inventario.js';
import {OBJETOS} from './objetos.js';
import {LEVELS} from './levels.js';
import {accion} from './acciones.js';
import {nombreLocal} from './locales.js';
import {tr} from './idioma.js';
export const A_LA_VISTA=14;
export const MARCADAS=5;
const EN_PARED=['cartel','pintada'],AYUDA=26,ALTURA=.8;
const MUEBLES=tr({
  contenedor:{name:'Contenedor',ops:['fuego','rebuscar','arrastrar',...EN_PARED,'barricada']},obra:{name:'Valla de obra',ops:['fuego','arrastrar',...EN_PARED]},
  puesto:{name:'Puesto del mercado',ops:['fuego']},pales:{name:'Palés',ops:['fuego']},papelera:{name:'Papelera',ops:['fuego']}
});
const SITIOS={local:['escaparate','incendio',...EN_PARED],muro:['mural',...EN_PARED],fachada:EN_PARED,calzada:['pintada'],agente:['piedra','flor']};
const CORTO=tr({fuego:'Quemar',incendio:'Quemar',escaparate:'Romper el cristal',rebuscar:'Rebuscar',arrastrar:'Empujar',cartel:'Pegar un cartel',pintada:'Pintar',mural:'Pintar un mural',barricada:'Barricada',coger:'Coger',piedra:'Tirar',flor:'Dar la flor'});
const ICONOS={fuego:'mechero',incendio:'mechero',coger:'piedra',cartel:'cartel',mural:'spray',pintada:'spray',escaparate:'palo',piedra:'piedra',flor:'flor',rebuscar:'trasto',arrastrar:'trasto',barricada:'trasto'};
const ATAQUE=['fuego','incendio','escaparate','rebuscar','arrastrar'];
const sano=o=>!!MUEBLES[o.k]&&!o.dead&&!(o.fire>0)&&!o.por;
export const clave=(s,q)=>{
  const o=q.o;return q.k==='objeto'?'o'+s.objects.indexOf(o):q.k==='suelto'?'s'+(s.suelo||[]).indexOf(o):q.k==='local'?'l'+s.locales.indexOf(o):q.k==='muro'?'w'+s.walls.indexOf(o):q.k==='agente'?'c'+o.id:q.k==='calzada'?'g'+o.x.toFixed(1)+'_'+o.y.toFixed(1):'x'+o.x.toFixed(1);
};
export function cosaDe(s,c){
  const k=c[0],r=c.slice(1),de={o:['objeto',s.objects],s:['suelto',s.suelo||[]],l:['local',s.locales],w:['muro',s.walls]}[k];
  if(k==='c'){const o=s.cops.find(q=>String(q.id)===r);return o?{k:'agente',o}:null;}
  if(k==='g'){const [x,y]=r.split('_').map(Number);return {k:'calzada',o:{x,y}};}if(k==='x')return {k:'fachada',o:{x:+r,y:0}};
  const o=de?.[1][+r];return o?{k:de[0],o}:null;
}
export const lugar=(s,q)=>{
  const o=q.o,p=lead(s);if(q.k==='local')return {x:q.x??clamp(p?.x??o.x,o.x+1,o.x+o.w-1),y:-.2,alto:1.7};
  if(q.k==='muro')return {x:q.x??clamp(p?.x??o.x,o.x-o.w/2+1,o.x+o.w/2-1),y:-.2,alto:1.7};
  return {x:o.x,y:o.y,alto:q.k==='fachada'?1.7:q.k==='agente'?2:q.k==='calzada'||q.k==='suelto'?.4:o.k==='puesto'?2.2:o.k==='escombros'?.7:1.35};
};
export function destino(s,q,p=lead(s)){
  const o=q.o;if(q.k==='objeto')return {x:o.x+(p.x<o.x?-1.2:1.2),y:clamp(o.y+.35,.35,5.6)};
  if(q.k==='agente')return Math.abs(o.x-p.x)<14?{x:p.x,y:p.y}:{x:o.x+(p.x<o.x?-12:12),y:p.y};
  if(['suelto','calzada'].includes(q.k))return {x:o.x-(q.k==='calzada'?p.dir*.5:0),y:clamp(o.y,.35,5.6)};
  return {x:lugar(s,q).x,y:ALTURA};
}
const listaDe=q=>q.k==='objeto'?q.o.k==='escombros'?['coger']:MUEBLES[q.o.k]?.ops||[]:q.k==='suelto'?['coger']:SITIOS[q.k]||[];
function motivo(s,p,q,id){
  if(p.kid)return '';if(id==='coger')return q.k==='objeto'&&!has(p,'tapado')&&p.activism<70&&!LEVELS[s.level].calma?tr('{name} no se atreve',{name:p.name}):'';
  if(ATAQUE.includes(id)){if(LEVELS[s.level].calma)return '';if(!puedeAtacar(s,p))return tr('{name} no se atreve',{name:p.name});}
  if(id==='escaparate')return q.o.roto?'':tr('Hace falta algo con qué romperlo');
  if(id==='incendio')return q.o.quemado||q.o.fuego?'':!q.o.roto?'':tr('Hace falta un mechero');
  return id==='fuego'?tr('Hace falta un mechero'):'';
}
export function evaluar(s,p,q,id){
  if(!p||!able(p)||p.empuja||q.k==='objeto'&&q.o.k!=='escombros'&&!sano(q.o)||q.k==='suelto'&&!(s.suelo||[]).includes(q.o))return {si:false,no:''};
  const c={...p,...destino(s,q,p),en:clave(s,q)};
  if(id==='coger'){
    if(!recogible(q.k==='suelto'?{...s,suelo:[q.o],objects:[]}:{...s,suelo:[],objects:[q.o]},c))return {si:false,no:motivo(s,p,q,id)};return {si:true,no:''};
  }
  if(q.k==='agente'&&id==='flor')Object.assign(c,{x:q.o.x,y:q.o.y});
  const a=accion(id);if(!a.who(s,c))return {si:false,no:motivo(s,p,q,id)};
  const no=a.can?.(s,c)||'';return {si:!no,no};
}
export const listo=(s,q,id)=>{
  const p=lead(s);if(!p||!able(p))return false;const d=q.k==='agente'&&id==='flor'?{x:q.o.x,y:q.o.y}:destino(s,q,p);
  return Math.hypot(d.x-p.x,d.y-p.y)<(q.k==='agente'?3.5:.9);
};
const verbo=(q,id)=>id==='coger'&&q.k==='objeto'?tr('Coger una piedra'):CORTO[id];
export function opciones(s,q){
  const p=lead(s),o=q.o;
  if(q.k==='npc')return {name:o.name,sub:o.id==='ferrer'?tr('Policía'):'',ops:o.id==='ferrer'&&s.open?[]:[{a:'ir:'+o.id,name:tr('Interactuar')}]};
  if(q.k==='coche')return {name:who(o.who)?.name||tr('Conductor'),sub:tr('Al volante'),ops:[{a:'ir:'+o.id,name:tr('Interactuar')}]};
  const c=clave(s,q),ops=[],otras=[],no=[],amigas=p?grupo(p).map(i=>get(s,i)).filter(r=>r&&r!==p&&r.role==='mani'&&gap(r,p)<AYUDA):[];
  for(const id of listaDe(q)){
    const e=evaluar(s,p,q,id);if(e.si){ops.push({id,a:'cosa:'+c+'|'+id,name:verbo(q,id)});continue;}
    if(id==='pintada'&&ops.some(w=>w.id==='mural'))continue;
    const r=amigas.find(r=>evaluar(s,r,q,id).si);if(r)otras.push({id,con:r.id,a:'relevo:'+r.id+'|'+c+'|'+id,name:tr('{verbo} con {name}',{verbo:verbo(q,id),name:r.name})});else if(e.no&&!(id==='barricada'&&LEVELS[s.level].calma))no.push(e.no);
  }
  const name=q.k==='objeto'?o.k==='escombros'?tr('Escombros'):MUEBLES[o.k]?.name||'':q.k==='suelto'?OBJETOS[o.k].name:q.k==='local'?nombreLocal(o):q.k==='muro'?tr('Muro libre'):q.k==='agente'?tr('Policía'):q.k==='calzada'?tr('El suelo'):tr('Fachada');
  const tranquila=q.k==='objeto'&&LEVELS[s.level].calma&&!ops.length&&!otras.length&&!no.length;
  return {name,sub:tranquila?tr('Hoy la mani es tranquila: se queda donde está.'):no[0]?no[0]+'.':'',ops:[...ops,...otras]};
}
export function sirve(s,q){
  const p=lead(s);if(!p||!able(p)||!q)return false;const o=q.o;
  if(q.k==='npc')return true;if(q.k==='coche')return !!o.who&&o.v<.3;if(!['objeto','suelto','local','muro','fachada'].includes(q.k))return false;
  const l=opciones(s,q);return q.k==='fachada'?l.ops.some(w=>!w.con):l.ops.length>0||!!l.sub;
}
const lejos=(s,q,p)=>{const w=lugar(s,q);return Math.hypot(w.x-p.x,(Math.max(ALTURA,w.y)-p.y)*.8);};
const todas=(s,tipos)=>[
  ...tipos.includes('objeto')?s.objects.map(o=>({k:'objeto',o})):[],...tipos.includes('suelto')?(s.suelo||[]).map(o=>({k:'suelto',o})):[],
  ...tipos.includes('local')?s.locales.map(o=>({k:'local',o})):[],...tipos.includes('muro')?s.walls.map(o=>({k:'muro',o})):[],...tipos.includes('agente')?s.cops.map(o=>({k:'agente',o})):[]
];
export const icono=(q,l)=>q.k==='suelto'?q.o.k:ICONOS[l[0]?.id]||'trasto';
export function cosasCerca(s,radio=A_LA_VISTA,max=MARCADAS){
  const p=lead(s);if(!p||!able(p)||p.empuja)return [];
  return todas(s,['objeto','suelto','local','muro']).map(q=>({q,d:lejos(s,q,p)})).filter(w=>w.d<radio).sort((a,b)=>a.d-b.d).map(w=>({...w,...opciones(s,w.q)})).filter(w=>w.ops.length).slice(0,max).map(w=>({...w,clave:clave(s,w.q),icono:icono(w.q,w.ops)}));
}
export function destinos(s,ids,tipos,radio,p=lead(s)){
  if(!p||!able(p))return [];const vale=q=>ids.find(id=>listaDe(q).includes(id)&&evaluar(s,p,q,id).si),l=[];
  for(const q of todas(s,tipos)){const d=lejos(s,q,p);if(d>=(q.k==='agente'?Math.min(radio,14):radio))continue;const id=vale(q);if(id)l.push({q,id,d});}
  if(tipos.includes('fachada'))for(const m of [0,1.5,-1.5,3,-3,5,-5,8,-8]){const q={k:'fachada',o:{x:p.x+m,y:0}},id=vale(q);if(id){l.push({q,id,d:Math.hypot(m,p.y-ALTURA)});break;}}
  if(tipos.includes('calzada')&&p.y>2.3){const q={k:'calzada',o:{x:p.x+p.dir*.5,y:p.y}},id=vale(q);if(id)l.push({q,id,d:0});}
  let agentes=0;return l.sort((a,b)=>a.d-b.d).filter(w=>w.q.k!=='agente'||agentes++<3).map(w=>({...w,name:opciones(s,w.q).name,clave:clave(s,w.q),icono:ICONOS[w.id]}));
}
