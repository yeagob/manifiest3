import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
import {AGENTES,LIDERES} from './agentes.js';
import {avisa,enPie,equipo} from './equipos.js';
import {LLAMADAS} from './llamadas.js';
import {heridos} from './heridas.js';
import {clamp,block,suena,bump,rnd} from './nucleo.js';
export const CONTESTAR=22;
export const MARCAS=['confianza','barrio','animo'];
export const PARTIDA={confianza:50,barrio:50,animo:60};
export const FUERZAS=['sinfuerza','contener','porras','todo'];
export const EFECTOS={
  objetivo:{acompanar:{animo:6,rabia:-4,ira:-4},vigilar:{animo:2,ira:2},cerrar:{miedo:3,ira:3},disolver:{miedo:5,rabia:5,ira:4},desalojar:{miedo:4,animo:-3},violencia:{rabia:14,animo:-10,ira:10,barrio:-5}},
  actitud:{calma:{animo:4,rabia:-6,ira:-5},firme:{miedo:-4,ira:2},dura:{miedo:-8,rabia:12,ira:8}},
  fuerza:{sinfuerza:{animo:4,miedo:7,ira:-5},contener:{miedo:2},porras:{miedo:-4,rabia:5,ira:4},todo:{miedo:-8,rabia:9,ira:8,barrio:-3}},
  vitaminas:{agua:{animo:3},quien:{cansancio:-6,miedo:-4,rabia:4},todos:{cansancio:-12,miedo:-9,rabia:10,animo:-4}}
};
export const efectosDe=(s,k,v)=>{const e={...EFECTOS[k][v]};if(k==='objetivo'){e.confianza=v===LEVELS[s.level].pide?6:v==='violencia'?3:-6;}return e;};
export const nuevaCampana=()=>({marcas:{...PARTIDA},antes:{...PARTIDA},consigna:null,llamada:null,hechas:[],rotas:[],replicas:[],parada:false,cerrada:false});
export function heredar(s,marcas){
  const c=s.mando.campana;for(const k of MARCAS)c.marcas[k]=clamp(Math.round(marcas?.[k]??PARTIDA[k]),0,100);c.antes={...c.marcas};s.mando.ira=clamp((50-c.marcas.barrio)*.5,0,25);
}
export const plazoExtra=s=>((s.mando.campana?.marcas.confianza??50)-50)*.6;
export function aplicar(s,e){
  const m=s.mando,c=m.campana;
  for(const [k,n] of Object.entries(e)){
    if(k==='ira')m.ira=clamp(m.ira+n,0,100);else if(k==='tension')bump(s,'tension',n);
    else if(k==='barrio'||k==='confianza')c.marcas[k]=clamp(c.marcas[k]+n,0,100);
    else for(const q of s.cops)q[k]=clamp(q[k]+n,0,100);
  }
}
export function consignar(s,q){
  const c=s.mando.campana;if(!c||s.mando.listo||!q)return false;const v={};
  for(const k of Object.keys(EFECTOS)){if(!EFECTOS[k][q[k]])return false;v[k]=q[k];}
  c.consigna=v;return true;
}
export function salir(s){
  const c=s.mando.campana,q=c.consigna,L=LEVELS[s.level],n=(c.marcas.animo-PARTIDA.animo)*.4;for(const a of s.cops)a.animo=clamp(a.animo+n,0,100);
  if(q){for(const k of Object.keys(EFECTOS))aplicar(s,efectosDe(s,k,q[k]));if(q.objetivo==='violencia')for(const a of s.cops)if(AGENTES[a.id].temple==='dudas')a.animo=clamp(a.animo-14,0,100);}
  if(L.tutorial){c.parada=true;for(const e of s.mando.equipos)if(e.lugar==='detras')e.orden='retirar';}
}
const DOSIS={agua:[1,1],quien:[.75,1.2],todos:[.5,1.45]};
export const frenaCansancio=s=>(DOSIS[s.mando.campana?.consigna?.vitaminas]||DOSIS.agua)[0];
export const subeRabia=s=>(DOSIS[s.mando.campana?.consigna?.vitaminas]||DOSIS.agua)[1];
export const aguante=s=>({calma:6,firme:0,dura:-8})[s.mando.campana?.consigna?.actitud]||0;
export function rompePalabra(s,k){
  const c=s.mando.campana,f=FUERZAS.indexOf(c?.consigna?.fuerza);if(f<0||f>=(k==='armas'?3:2)||c.rotas.includes(k))return;c.rotas.push(k);
  for(const q of s.cops)q.animo=clamp(q.animo-10,0,100);const e=s.mando.equipos[0];avisa(s,k==='armas'?tr('Central, dijiste que hoy no se disparaba.'):tr('Central, dijiste que hoy no habría porras.'),'mal',e.id);
}
const dice=(s,id,texto,en=1.1)=>s.mando.campana.replicas.push({t:en,id,texto});
const ORDENO={acompanar:a=>tr('{a}, acompaña a la mani.',{a}),linea:a=>tr('{a}, forma línea.',{a}),retirar:a=>tr('{a}, aparta a tu gente.',{a}),relevar:a=>tr('{a}, te relevan.',{a}),detener:a=>tr('{a}, identifica y detén.',{a}),cargar:a=>tr('{a}, carga.',{a}),mover:(a,calle)=>tr('{a}, muévete. Destino: {calle}.',{a,calle})};
const VALE=tr(['Recibido, central.','Vamos para allá.','Recibido. Hecho.','A la orden, central.']);
export function transmitir(s,e,k,calle=''){
  if(!s.mando.campana)return;avisa(s,ORDENO[k](LIDERES[e.id],calle),'central',e.id,'central');suena(s,'walkie');
  const l=enPie(s,e.id),m=q=>l.reduce((n,c)=>n+c[q],0)/(l.length||1);
  dice(s,e.id,m('miedo')>58?tr('Recibido. Se nos están echando encima.'):m('rabia')>58?tr('Recibido. Aquí hay ganas de contestar.'):m('cansancio')>62?tr('Recibido. La gente está muy cansada.'):VALE[Math.floor(rnd(s)*VALE.length)]);
}
export const avanza=s=>{const L=LEVELS[s.level];return (block(s,'cabeza').x-L.start)/((L.cordon||L.plaza.x)-L.start);};
const quienLlama=(s,q)=>{const l=s.mando.equipos.filter(e=>!e.viaje&&enPie(s,e.id).length);return l.find(e=>e.id===q.eq)||l.find(e=>q.de==='cruce'?e.lugar.startsWith('cruce:'):e.lugar===q.de)||l.find(e=>e.lugar!=='reserva')||l[0];};
export function llamar(s,id){
  const c=s.mando.campana,q=LLAMADAS[id],e=q.de==='delegacion'?null:quienLlama(s,q);if(!q||q.de!=='delegacion'&&!e)return false;
  c.llamada={id,eq:e?.id||'',quien:e?enPie(s,e.id)[0].id:'delegada',t:CONTESTAR};avisa(s,q.texto,'llama',e?.id||'',e?e.id:'delegacion');suena(s,'walkie');return true;
}
export function contestar(s,i,solos=false){
  const c=s.mando?.campana,a=c?.llamada;if(!a||s.ended)return false;const q=LLAMADAS[a.id],o=q.ops[i];if(!o)return false;
  c.llamada=null;c.hechas.push({id:a.id,i,solos});if(!solos){avisa(s,o.dice||o.t,'central',a.eq,'central');suena(s,'walkie');}
  aplicar(s,o.e);if(a.eq)dice(s,a.eq,o.r,solos?0:1.3);else c.replicas.push({t:1.3,id:'',texto:o.r});return true;
}
export function campanaStep(s,dt){
  const m=s.mando,c=m.campana;if(!c||s.ended)return;const L=LEVELS[s.level];
  for(const r of c.replicas)r.t-=dt;for(const r of c.replicas.filter(r=>r.t<=0))avisa(s,r.texto,'responde',r.id,r.id||'delegacion');c.replicas=c.replicas.filter(r=>r.t>0);
  if(c.parada&&m.equipos.some(e=>e.lugar==='detras'&&e.orden==='acompanar'))c.parada=false;
  if(c.llamada){c.llamada.t-=dt;if(c.llamada.t<=0){const i={calma:0,firme:1,dura:2}[c.consigna?.actitud]??1;contestar(s,Math.min(i,LLAMADAS[c.llamada.id].ops.length-1),true);}return;}
  if(m.disuelve||s.charge||c.parada)return;const v=L.precinto?s.time:avanza(s);
  const q=(L.llaman||[]).find(([en,id])=>v>=en&&!c.hechas.some(h=>h.id===id));if(q)llamar(s,q[1]);
}
export const total=s=>(LEVELS[s.level].llaman||[]).length;
const calleDe=(s,i)=>s.mando.salidas[i]?.name||'';
const cierra=(s,i)=>s.mando.equipos.some(e=>(e.viaje?.a||e.lugar)==='cruce:'+i);
export function encargos(s){
  const m=s.mando,c=m.campana,L=LEVELS[s.level],l=[];if(!c)return l;const de=id=>LIDERES[id],h=heridos(s),caidos=h.mani.length+h.calle.length;
  if(L.tutorial){
    const a=m.equipos.find(e=>e.lugar==='detras')||m.equipos[0],b=m.equipos.find(e=>e.lugar==='reserva')||m.equipos[2],fue=c.hechas.some(h=>h.id==='cruzar'),va=m.equipos.some(e=>(e.viaje?.a||e.lugar).startsWith('cruce:'));
    l.push({id:'seguir',i:'seguir',t:tr('Seguimiento: pide a {a} que acompañe a la mani',{a:de(a.id)}),ok:!c.parada,eq:a.id,orden:'turno:orden:acompanar'},{id:'cuidar',i:'cuidar',t:tr('Cuidado: contesta cuando te llamen por radio'),ok:fue,orden:'turno:contesta'},{id:'vigilar',i:'vigilar',t:tr('Vigilancia: manda a {b} a una calle del mapa',{b:de(b?.id||'vidal')}),ok:va,eq:b?.id,orden:'turno:panel:mapa'});
  }
  if(L.precinto){l.push({id:'leer',i:'orden',t:tr('Lee la orden de desalojo'),ok:!!m.precinto.leida},{id:'vaciar',i:'libre',t:tr('Que salga la gente'),ok:!!m.precinto.vacia},{id:'sellar',i:'precinto',t:tr('Abre y precinta la puerta'),ok:s.ended?.kind==='precintada'});}
  else {
    for(const i of m.prohibidas)l.push({id:'calle'+i,i:'cruce',t:tr('Cierra {calle}',{calle:calleDe(s,i)}),ok:cierra(s,i)&&m.colados[i]<4});
    l.push(L.pide==='cerrar'?{id:'plaza',i:'firme',t:tr('Que nadie entre en la plaza'),ok:!s.open}:L.pide==='disolver'?{id:'plaza',i:'disolver',t:tr('Que no lleguen a la plaza'),ok:!!m.disuelve}:{id:'plaza',i:'objetivo',t:tr('Acompaña a la mani hasta la plaza'),ok:s.ended?.kind==='acompanada'});
  }
  if(!L.tutorial&&total(s))l.push({id:'radio',i:'radio',t:tr('Contesta a los equipos: {n} de {de}',{n:c.hechas.filter(h=>!h.solos).length,de:total(s)}),ok:c.hechas.filter(h=>!h.solos).length>=total(s)});
  l.push({id:'nadie',i:'herido',t:tr('Que no haya personas heridas'),ok:!caidos,mal:!!caidos});return l;
}
export const pista=s=>LEVELS[s.level].tutorial?encargos(s).find(q=>q.orden&&!q.ok&&(q.id!=='cuidar'||s.mando.campana.llamada)):null;
const HACE={obedece:[12,-8],antes:[4,-6],abre:[-14,12],ignora:[-12,8],rompen:[-10,0],desaloja:[14,-6],aplaza:[-14,12],acompana:[4,7]};
export function balance(s){
  const m=s.mando,c=m.campana;if(!c||c.cerrada||!s.ended)return;c.cerrada=true;const h=heridos(s),caen=h.mani.length+h.calle.length,k=1+Math.log10(Math.max(1,m.gente/100)),[a,b]=HACE[m.obedece]||[0,0],e={confianza:a,barrio:b};
  if(LEVELS[s.level].pide==='disolver'&&m.obedece==='acompana')e.confianza-=10;
  e.barrio-=Math.min(34,caen*3/k)+m.cargas*4+Math.min(12,m.sinOrden*3/k)+Math.min(12,m.detenidos.presos.length*2);e.confianza+=encargos(s).filter(q=>q.ok&&q.id!=='nadie').length*2-Math.min(12,m.colados.reduce((a,b)=>a+b,0)/k);
  const v=c.consigna?.vitaminas;c.filtra=v==='todos'||v==='quien'&&m.sinOrden>0;if(c.filtra)e.barrio-=v==='todos'?10:5;
  aplicar(s,Object.fromEntries(Object.entries(e).map(([k,n])=>[k,Math.round(n)])));const l=s.cops.filter(q=>!q.herido);
  c.marcas.animo=clamp(Math.round(c.antes.animo*.4+.6*l.reduce((n,q)=>n+q.animo,0)/(l.length||1)-Math.min(14,h.policia.length*2/k)),0,100);
}
