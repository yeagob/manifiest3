import {who} from './gente.js';
import {LEVELS} from './levels.js';
import {NEED} from './misiones.js';
import {lead,gap,block,column,total,able,log,DEEDS} from './nucleo.js';
import {tr} from './idioma.js';
const lleva=(...k)=>c=>k.some(i=>c.items.includes(i)),es=t=>c=>c.tags.includes(t);
export const HACER=tr({
  cartel:{text:'Pega carteles',puede:lleva('cartel')},pintada:{text:'Haz pintadas',puede:lleva('spray')},mural:{text:'Pinta un muro entero',puede:lleva('spray'),pide:'muro'},
  panfletos:{text:'Reparte panfletos',puede:lleva('panfleto')},tiza:{text:'Pinta el suelo con tiza',puede:lleva('tiza')},sumar:{text:'Convence a gente de la acera'},hablar:{text:'Habla con gente de la mani'},
  gente:{text:'Reúne a tu gente'},consigna:{text:'Lanza una consigna'},sentada:{text:'Pide una sentada'},ruido:{text:'Que se oiga una cacerolada'},bailar:{text:'Atrévete a bailar'},
  tambor:{text:'Cambia el ritmo de la batucada',puede:lleva('tambor')},roda:{text:'Abre una roda',puede:es('capoeira')},teatro:{text:'Abre un teatro en la calle',puede:es('teatro')},gigantes:{text:'Haz bailar a un gigante',puede:es('gigante')},
  poema:{text:'Lee un poema',puede:lleva('poema')},discurso:{text:'Da un discurso',puede:lleva('megafono')},musica:{text:'Pon música',puede:lleva('musica')},ovni:{text:'Haz volar el OVNI',puede:lleva('ovni')},
  foto:{text:'Haz fotos',puede:lleva('camara')},directo:{text:'Emite en directo',puede:es('directo')},micro:{text:'Sube al micro del camión',puede:es('camion'),pide:'sindicato'},pitada:{text:'Que piten los coches',pide:'trafico'},
  bocina:{text:'Toca la bocina',puede:lleva('bocina')},pasar:{text:'Pasa un objeto a alguien'},filas:{text:'Cierra filas',puede:es('orden')},barricada:{text:'Levanta una barricada',puede:c=>c.tags.includes('tapado')||c.activism>=70,pide:'contenedor'},
  fuego:{text:'Quema un contenedor',puede:lleva('mechero'),pide:'contenedor'},infiltrado:{text:'Descubre a la persona infiltrada',pide:'infiltrado'},
  escaparate:{text:'Rompe un escaparate',puede:c=>c.activism>=70&&lleva('piedra','pancarta','bandera')(c)},incendio:{text:'Quema un local',puede:c=>c.activism>=70&&lleva('mechero')(c)}
});
const foco=s=>s.people.filter(p=>{const f=LEVELS[s.level].foco;return p.role==='mani'&&(!f||f.includes(p.b))&&able(p)&&p.id!==s.ctrl;});
const cerca=(s,f)=>foco(s).filter(f).sort((a,b)=>gap(a,lead(s))-gap(b,lead(s)))[0];
const O=(id,text,done,prog,enter)=>({id,text,done,prog,enter});
const parte=(a,b)=>Math.min(1,Math.max(0,a/b));
export const TIPOS=tr({
  hacer:{name:'Hacer algo',about:'Que alguien del grupo haga una acción varias veces.',campos:{k:{name:'Acción',de:'hacer',def:'cartel'},n:{name:'Veces',min:1,max:20,def:1}},
    crea:(o,antes)=>({...O(o.k,HACER[o.k].text+(o.n>1?' '+tr('({n} veces)',{n:o.n}):''),s=>(s.deeds[o.k]||0)-antes>=o.n,s=>parte((s.deeds[o.k]||0)-antes,o.n)),need:NEED[o.k]})},
  duda:{name:'Escuchar a quien duda',about:'Alguien del grupo empieza a dudar y hay que calmar su miedo.',campos:{},
    crea:(o,antes)=>O('calmar',tr('Escucha a quien duda'),s=>(s.deeds.calmar||0)>antes,s=>0,s=>{const p=cerca(s,p=>!p.kid&&gap(p,lead(s))>2)||foco(s)[0];if(p){p.doubt=90;p.doubtWhy=who(p.id).fear;p.pose='';p.raised=false;s.speech.push({id:p.id,text:who(p.id).fearText,t:9});log(s,tr('{name} duda. Acércate y escucha.',{name:p.name}),'bad');}})},
  caida:{name:'Ayudar a quien cae',about:'Alguien del grupo tropieza y hay que levantarle.',campos:{},
    crea:(o,antes)=>O('cuidar',tr('Alguien ha tropezado. Ayuda'),s=>(s.deeds.cuidar||0)>antes,s=>0,s=>{const p=cerca(s,p=>!p.kid&&!p.doubt&&gap(p,lead(s))>2.5)||foco(s)[0];if(p){p.hurt=true;p.pose='';p.ord='sola';log(s,tr('{name} ha tropezado con un bordillo.',{name:p.name}),'bad');}})},
  hueco:{name:'Cerrar un hueco',about:'La cola se queda parada y tiene que alcanzar al resto.',campos:{},pide:'cola',
    crea:()=>O('juntas',tr('Que la cola alcance al resto'),s=>{const l=column(s),i=l.findIndex(b=>b.kind==='cola');return i<1||l[i-1].x-l[i-1].len-l[i].x<2;},s=>0,s=>{const c=s.blocks.find(b=>b.kind==='cola'&&b.on);if(c){c.st='para';c.hueco=true;c.x-=7;log(s,tr('La cola se ha parado. Se está abriendo un hueco.'),'bad');}})},
  voz:{name:'Cantar a una voz',about:'Que buena parte de la mani cante lo mismo durante unos segundos.',campos:{parte:{name:'Cuánta gente',opciones:{mitad:'Media mani',toda:'Toda la mani'},def:'mitad'},seg:{name:'Segundos',min:2,max:20,def:4}},
    crea:o=>O(o.parte==='toda'?'unisono':'mitad',o.parte==='toda'?tr('Que toda la mani cante lo mismo'):tr('Que media mani cante lo mismo'),s=>s.hold>=o.seg,s=>parte(s.hold,o.seg))},
  llegar:{name:'Llegar al final',about:'La cabeza entra en la plaza.',campos:{},
    crea:()=>O('plaza',tr('Lleva la cabeza a la plaza'),s=>block(s,'cabeza').x>=LEVELS[s.level].plaza.x+8,s=>{const L=LEVELS[s.level];return parte(block(s,'cabeza').x-L.start,L.plaza.x+8-L.start);})},
  bloque:{name:'Que tu grupo entre en la plaza',about:'Todos los bloques del grupo llegan a la plaza.',campos:{},
    crea:()=>O('entrar',tr('Que tu grupo entre en la plaza'),s=>s.blocks.filter(b=>b.on&&(LEVELS[s.level].foco||['cabeza']).includes(b.id)).every(b=>b.x>LEVELS[s.level].plaza.x),s=>0)},
  cordon:{name:'Abrir el cordón',about:'La policía cierra el paso y hay que lograr que se aparte.',campos:{},pide:'cordon',
    crea:()=>O('cordon',tr('Consigue que el cordón se abra'),s=>s.open,s=>parte(s.sitT,8))},
  tension:{name:'Bajar la tensión',about:'Que la tensión baje de un valor.',campos:{n:{name:'Por debajo de',min:5,max:80,def:30}},
    crea:o=>O('calma',tr('Que la tensión baje de {n}',{n:o.n}),s=>s.tension<o.n,s=>parte(100-s.tension,100-o.n))},
  eco:{name:'Que se oiga en el barrio',about:'Subir la conciencia local.',campos:{n:{name:'Conciencia local',min:10,max:95,def:35}},
    crea:o=>O('eco',tr('Que el barrio lo sepa: conciencia local de {n}',{n:o.n}),s=>s.local>=o.n,s=>parte(s.local,o.n))},
  prensa:{name:'Que se hable fuera',about:'Subir la repercusión.',campos:{n:{name:'Repercusión',min:10,max:95,def:30}},
    crea:o=>O('prensa',tr('Que se hable fuera: repercusión de {n}',{n:o.n}),s=>s.media>=o.n,s=>parte(s.media,o.n))},
  crecer:{name:'Que se sume gente',about:'La mani llega a un número de personas.',campos:{n:{name:'Personas',min:30,max:12000,def:300}},
    crea:o=>O('crecer',tr('Que la mani llegue a {n} personas',{n:o.n}),s=>total(s)>=o.n,s=>parte(total(s),o.n))}
});
export const nuevoObjetivo=t=>Object.fromEntries([['t',t],...Object.entries(TIPOS[t].campos).map(([k,c])=>[k,c.def])]);
export const textoDe=o=>o.text||TIPOS[o.t].crea(o,0).text;
export function objetivos(l){
  const ya={};
  return l.map(o=>{
    const k=o.t==='hacer'?o.k:o.t==='duda'?'calmar':o.t==='caida'?'cuidar':'',e=TIPOS[o.t].crea(o,ya[k]||0);
    if(k)ya[k]=(ya[k]||0)+(o.n||1);if(o.text)e.text=o.text;if(o.guide)e.guide=o.guide;return e;
  });
}
export const nombreAccion=k=>DEEDS[k].name;
