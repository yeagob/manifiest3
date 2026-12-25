import {APARCA} from './seccion.js';
import {byId,CAST} from './cast.js';
import {crew,reunir,register,KINDS,LEMAS} from './gente.js';
import {LEVELS,THEMES} from './levels.js';
import {RUTAS,PRIZES} from './rutas.js';
import {OBJETOS,compartible} from './objetos.js';
import {STAGES} from './etapas.js';
import {TIPOS,HACER,objetivos,nuevoObjetivo} from './objetivos.js';
import {newGame} from './sim.js';
import {sanearMapa,tramosDe,sinVias,vestir,apartar,sugerirDesvios} from './trazado.js';
import {tr} from './idioma.js';
export const FORMATO=1;
export const LIMITES={gente:12000,bloque:[8,120],bloques:130,tramos:6,alternativas:3,equipos:8,objetivos:12,pasos:20,largo:[40,160],objetos:40,muros:16,policia:60,avanzadilla:12,furgones:6,acera:44,canticos:6};
export const LUGARES=tr({manana:'El mercado',escuelas:'Calle de las Escuelas',avenida:'La avenida',callejon:'Los callejones',cristal:'La sede de Solaria',solar:'El solar',noche:'La calle de noche'});
export const TIPOS_OBJETO=tr({contenedor:'Contenedor',escombros:'Escombros',puesto:'Puesto de mercado',obra:'Valla de obra',pales:'Palés',papelera:'Papelera'});
export const REPARTO=CAST.map(c=>c.id);
export const FIJOS=['cabeza','cola','seguidores','portales'];
const num=(v,a,b,d)=>{const n=Math.round(Number(v));return Number.isFinite(n)?Math.min(b,Math.max(a,n)):d;};
const txt=(v,max,d='')=>typeof v==='string'?v.replace(/[<>&"`\u0000-\u001f]/g,'').trim().slice(0,max)||d:d;
const lista=(v,max)=>Array.isArray(v)?v.filter(q=>q&&typeof q==='object').slice(0,max):[];
export const textoCantico=v=>txt(typeof v==='string'?v.replace(/[¡!«»]/g,' ').replace(/\s+/g,' '):'',38).toLocaleUpperCase('es');
const clave=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9-]{0,39}$/.test(v)?v:'';
const tiene=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
export const nuevoId=p=>p+'-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>(n%36).toString(36)).join('')+Date.now().toString(36).slice(-4);
export const cuerpo=doc=>doc.nivel.blocks.filter(b=>b.on!==false);
export const personas=doc=>doc.nivel.blocks.reduce((n,b)=>n+(b.off?0:b.n),0);
export const bloqueDe=(doc,id)=>doc.nivel.blocks.find(b=>b.id===id);
export const nombreBloque=b=>b.name||KINDS[b.kind].name;
export function idBloque(doc,kind){
  if(['cabeza','cola','seguidores'].includes(kind)||!bloqueDe(doc,kind))return kind;
  let i=2;while(bloqueDe(doc,kind+'-'+i))i++;return kind+'-'+i;
}
function bloque(q,kind,ids){
  const b={id:clave(q.id)||kind,kind,n:num(q.n,...LIMITES.bloque,40)};
  if(kind==='cabeza'||kind==='cola'||kind==='seguidores')b.id=kind;
  if(ids.has(b.id))return null;ids.add(b.id);
  const name=txt(q.name,40);if(name)b.name=name;
  if(Array.isArray(q.kit)){b.kit=[...new Set(q.kit)].filter(k=>tiene(OBJETOS,k)&&compartible(k)).slice(0,6);}
  if(q.off||kind==='seguidores')b.off=true;else if(q.wait)b.wait=num(q.wait,1,900,60);
  if(q.relleno)b.relleno=true;return b;
}
export function sanear(raw){
  const r=raw&&typeof raw==='object'?raw:{},v=r.nivel&&typeof r.nivel==='object'?r.nivel:{},ids=new Set(),usados=new Set(),P=v.police&&typeof v.police==='object'?v.police:{};
  const blocks=[];
  for(const q of lista(v.blocks,LIMITES.bloques)){
    if(!tiene(KINDS,q.kind))continue;const b=bloque(q,q.kind,ids);if(!b)continue;
    const named=(Array.isArray(q.named)?q.named:[]).filter(i=>REPARTO.includes(i)&&!usados.has(i)&&usados.add(i)).slice(0,b.n);if(named.length)b.named=named;blocks.push(b);
  }
  let i=blocks.findIndex(b=>b.kind==='cabeza');if(i<0)blocks.unshift({id:'cabeza',kind:'cabeza',n:44});else blocks.unshift(...blocks.splice(i,1));delete blocks[0].wait;delete blocks[0].off;
  i=blocks.findIndex(b=>b.kind==='cola');if(i>=0)blocks.push(...blocks.splice(i,1));
  const lugares=new Set(),ruta=lista(r.ruta,LIMITES.tramos).map((g,n,l)=>{
    const fin=n===l.length-1,opts=lista(g.opts,n&&!fin?LIMITES.alternativas:1).map((o,k)=>{
      let id=clave(o.id)||'lugar';if(fin)id='plaza';else if(id==='plaza')id='lugar';const base=id;let j=2;while(lugares.has(id))id=(base==='avenida'?'calle':base)+'-'+j++;lugares.add(id);
      const goal=o.goal&&typeof o.goal==='object'?{deeds:(Array.isArray(o.goal.deeds)?o.goal.deeds:[]).filter(d=>tiene(HACER,d)).slice(0,4),n:num(o.goal.n,1,20,1)}:null;
      if(goal)goal.text=txt(o.goal.text,90,goal.deeds[0]?HACER[goal.deeds[0]].text:'');
      const q={id,name:txt(o.name,40,fin?tr('Casa de la Vila'):tr('Una calle')),theme:tiene(THEMES,o.theme)?o.theme:fin?'plaza':'manana',ok:k===0||!!o.ok,text:txt(o.text,140),goal:goal?.deeds.length?goal:null};
      if(q.goal&&tiene(PRIZES,o.prize))q.prize=o.prize;return q;
    });
    return {id:'tramo'+n,x:0,to:num(g.to-g.x,...LIMITES.largo,70),...(opts.length>1?{ask:txt(g.ask,120,tr('¿Por dónde seguimos?'))}:{}),opts};
  }).filter(g=>g.opts.length);
  if(!ruta.length)ruta.push({id:'',x:0,to:46,opts:[{id:'plaza',name:tr('Casa de la Vila'),theme:'plaza',ok:true,text:'',goal:null}]});
  if(ruta.length<2)ruta.unshift({id:'',x:0,to:120,opts:[{id:'lugar',name:tr('El mercado'),theme:'manana',ok:true,text:'',goal:null}]});
  const doc={formato:FORMATO,id:/^c-[a-z0-9]{4,20}$/.test(r.id)?r.id:nuevoId('c'),nivel:{name:txt(v.name,40,tr('Mani sin nombre')),kicker:txt(v.kicker,40,tr('Mani creada')),text:txt(v.text,140),auto:true,blocks,
    lema:LEMAS.some(l=>l.id===v.lema)?v.lema:'imprenta',tension:num(v.tension,0,80,14),cordon:v.cordon?1:0,infiltrado:v.infiltrado?true:undefined,
    objects:lista(v.objects,LIMITES.objetos).filter(o=>tiene(TIPOS_OBJETO,o.k)).map(o=>({k:o.k,x:num(o.x,0,960,60),y:APARCA})),walls:lista(v.walls,LIMITES.muros).map(w=>({x:num(w.x,0,960,60),w:6})),
    police:{front:num(P.front,0,LIMITES.avanzadilla,0),tail:num(num(P.tail,0,LIMITES.policia,26)+num(P.flank,0,LIMITES.policia,0),0,LIMITES.policia,26),reserve:num(P.reserve,0,LIMITES.policia,12),vans:lista((Array.isArray(P.vans)?P.vans:[]).map(x=>({x})),LIMITES.furgones).map(q=>q.x),park:[]},
    peds:[20,200,num(v.peds?.[2],0,LIMITES.acera,24)],calls:[]},ruta,
    equipos:lista(r.equipos,LIMITES.equipos).map((e,k)=>({id:clave(e.id)||'grupo-'+(k+1),name:txt(e.name,40,tr('Grupo {n}',{n:k+1})),foco:[...new Set(Array.isArray(e.foco)?e.foco:[])].filter(f=>ids.has(f)||f==='cabeza'),lead:REPARTO.includes(e.lead)?e.lead:'',objetivos:lista(e.objetivos,LIMITES.objetivos).map(objetivo).filter(Boolean)}))};
  const dichos=new Set(),canticos=lista(v.canticos,LIMITES.canticos).map(q=>({text:textoCantico(q.text),...(/^v-[a-z0-9]{4,20}$/.test(q.voz)?{voz:q.voz}:{})})).filter(q=>q.text&&!dichos.has(q.text)&&dichos.add(q.text));if(canticos.length)doc.nivel.canticos=canticos;
  if(!doc.nivel.infiltrado)delete doc.nivel.infiltrado;const mapa=sanearMapa(r.mapa);if(mapa)doc.mapa=mapa;
  const vistos=new Set();doc.equipos=doc.equipos.filter(e=>!vistos.has(e.id)&&vistos.add(e.id));
  return ajustar(doc);
}
function objetivo(o){
  if(!tiene(TIPOS,o.t))return null;const q={t:o.t};
  for(const [k,c] of Object.entries(TIPOS[o.t].campos))q[k]=c.de?tiene(HACER,o[k])?o[k]:c.def:c.opciones?tiene(c.opciones,o[k])?o[k]:c.def:num(o[k],c.min,c.max,c.def);
  const text=txt(o.text,90),guide=txt(o.guide,160);if(text)q.text=text;if(guide)q.guide=guide;return q;
}
export function ajustar(doc){
  const v=doc.nivel,R=doc.ruta;let x=0;
  R.forEach((g,i)=>{const w=g.to-g.x;g.id=i===0?'salida':i===R.length-1?'llegada':'cruce'+i;g.x=x;x=g.to=x+w;if(g.opts.length>1)g.ask=g.ask||tr('¿Por dónde seguimos?');else delete g.ask;});
  const fin=R[R.length-1],c=!!v.cordon;v.id=doc.id;v.length=fin.to;v.start=Math.min(58,R[0].to-8);v.cordon=c?fin.x:0;v.plaza={x:fin.x+(c?14:6),to:fin.to-4};
  const dentro=q=>Math.max(4,Math.min(fin.x-4,q));for(const l of [v.objects,v.walls])for(const o of l)o.x=dentro(o.x);
  v.objects.forEach((o,i)=>{o.y=APARCA;});v.peds=[Math.min(20,v.start),fin.x-2,v.peds[2]];
  v.police.rx=fin.to-8;v.police.vans=v.police.vans.map((q,i)=>-5-7*i);v.police.park=[fin.to-14];if(c){v.police.line=40;v.police.park.push(fin.x+5);}else delete v.police.line;
  for(const b of v.blocks)if(b.wait)b.wait=Math.max(v.start+4,Math.min(fin.x-6,b.wait));
  const premio=R.some(g=>g.opts.some(o=>o.prize==='portales')),hay=bloqueDe(doc,'portales');
  if(premio&&!hay){const k=v.blocks.findIndex(b=>b.kind==='cola');v.blocks.splice(k<0?v.blocks.length:k,0,{id:'portales',kind:'vecindario',n:96,name:tr('Vecinas de los portales'),off:true});}
  else if(!premio&&hay?.off)v.blocks=v.blocks.filter(b=>b!==hay);
  for(const e of doc.equipos)e.foco=e.foco.filter(f=>bloqueDe(doc,f));
  return doc;
}
const PROPIO=['name','theme','ok','text','goal','prize'];
export function trazar(doc,raw){
  const mapa=sanearMapa(raw),T=mapa&&tramosDe(mapa);if(!T)return false;
  const v=doc.nivel,antes=doc.ruta.at(-1).x,base=new Map(),mio=new Map(),igual=(a,b)=>JSON.stringify(a??null)===JSON.stringify(b??null);
  if(doc.mapa){for(const g of tramosDe(doc.mapa)||[])for(const o of g.opts)base.set(o.id,[o,g.ask]);for(const g of doc.ruta)for(const o of g.opts)mio.set(o.id,[o,g.ask]);}
  const ruta=sinVias(T);
  for(const g of ruta){
    for(const o of g.opts){const a=base.get(o.id),b=mio.get(o.id);if(a&&b)for(const k of PROPIO)if(!igual(a[0][k],b[0][k])){if(b[0][k]===undefined)delete o[k];else o[k]=b[0][k];}}
    const a=base.get(g.opts[0].id),b=mio.get(g.opts[0].id);if(g.ask&&a?.[1]&&b?.[1]&&a[1]!==b[1])g.ask=b[1];
  }
  const e=ruta.at(-1).x/antes;for(const [l,w] of [[v.objects,3],[v.walls,6]]){const puestos=[];for(const o of l){o.x=Math.round(apartar(Math.round(o.x*e),w+1,[...T,{opts:[{via:{cruces:puestos}}]}],4,ruta.at(-1).x-4));puestos.push({x:o.x,w,lado:'fondo'});}}for(const b of v.blocks)if(b.wait)b.wait=Math.round(b.wait*e);
  doc.mapa=mapa;doc.ruta=ruta;ajustar(doc);return true;
}
const quien=(doc,e)=>{const l=[];for(const id of e.foco){const b=bloqueDe(doc,id);if(b&&!b.off)l.push(...crew(b));}return l.map(i=>byId[i]).filter(Boolean);};
export function revisar(doc){
  const v=doc.nivel,l=[],mal=(donde,text,e)=>l.push({grave:true,donde,text,...(e?{equipo:e.id}:{})}),ojo=(donde,text,e)=>l.push({grave:false,donde,text,...(e?{equipo:e.id}:{})});
  const n=personas(doc);if(n>LIMITES.gente)mal('bloques',tr('Hay {n} personas y el máximo es {m}.',{n,m:LIMITES.gente}));
  if(v.blocks.filter(b=>!b.off&&!b.wait).length<2)mal('bloques',tr('Hace falta al menos un bloque detrás de la cabeza.'));
  if(!doc.equipos.length)mal('grupos',tr('Hace falta al menos un grupo que se pueda llevar.'));
  reunir(v.blocks);const dueno={};
  for(const e of doc.equipos){
    const bs=e.foco.map(f=>bloqueDe(doc,f)),lead=bs.some(b=>b.named?.includes(e.lead));
    if(!bs.length){mal('grupos',tr('{name} no tiene ningún bloque.',{name:e.name}),e);continue;}
    for(const f of e.foco){if(dueno[f])mal('grupos',tr('El bloque «{bloque}» está en {a} y en {b}.',{bloque:nombreBloque(bloqueDe(doc,f)),a:dueno[f],b:e.name}),e);dueno[f]=dueno[f]||e.name;}
    if(!lead)mal('grupos',tr('Elige quién empieza en {name}. Tiene que ir en uno de sus bloques.',{name:e.name}),e);
    else if(bs.find(b=>b.named?.includes(e.lead)).wait||bs.find(b=>b.named?.includes(e.lead)).off)mal('grupos',tr('Quien empieza en {name} va en un bloque que aún no ha llegado.',{name:e.name}),e);
    if(!e.objetivos.length){mal('grupos',tr('{name} no tiene objetivos.',{name:e.name}),e);continue;}
    const gente=quien(doc,e);
    for(const o of e.objetivos){
      const pide=o.t==='hacer'?HACER[o.k].pide:TIPOS[o.t].pide,puede=o.t==='hacer'&&HACER[o.k].puede,name=tr('«{x}»',{x:o.t==='hacer'?HACER[o.k].text:TIPOS[o.t].name});
      if(puede&&!gente.some(puede))mal('grupos',tr('Nadie de {grupo} puede cumplir {name}.',{grupo:e.name,name}),e);
      if(pide==='muro'&&v.walls.length<(o.n||1))mal('calle',(o.n||1)===1?tr('{name} necesita un muro libre.',{name}):tr('{name} necesita {n} muros libres.',{name,n:o.n}));
      if(pide==='contenedor'&&v.objects.filter(q=>q.k==='contenedor').length<(o.n||1))mal('calle',(o.n||1)===1?tr('{name} necesita un contenedor.',{name}):tr('{name} necesita {n} contenedores.',{name,n:o.n}));
      if(pide==='trafico'&&!doc.ruta.some(g=>g.opts.some(q=>q.id==='avenida')))mal('ruta',tr('{name} necesita un tramo con tráfico.',{name}));
      if(pide==='sindicato'&&!v.blocks.some(b=>b.kind==='sindicato'))mal('bloques',tr('{name} necesita el bloque del sindicato, que lleva el camión.',{name}));
      if(pide==='cola'&&!bloqueDe(doc,'cola'))mal('bloques',tr('{name} necesita que la mani tenga cola.',{name}));
      if(pide==='cordon'&&!v.cordon)mal('policia',tr('{name} necesita un cordón policial.',{name}));
      if(pide==='infiltrado'&&!v.infiltrado)mal('policia',tr('{name} necesita que haya una persona infiltrada.',{name}));
      if(o.t==='crecer'&&o.n<=n)ojo('grupos',tr('{name} ya está cumplido al empezar: hay {n} personas.',{name,n}),e);
    }
    const c=e.objetivos.findIndex(o=>o.t==='cordon'),p=e.objetivos.findIndex(o=>o.t==='llegar'||o.t==='bloque');
    if(v.cordon&&p>=0&&(c<0||c>p))ojo('grupos',tr('En {name}, el cordón cierra el paso a la plaza y no hay un objetivo que avise de abrirlo.',{name:e.name}),e);
  }
  return l;
}
export function validar(raw){const doc=sanear(raw),avisos=revisar(doc);return {doc,avisos,vale:!avisos.some(a=>a.grave)};}
export function instalar(doc,equipo){
  const e=doc.equipos.find(q=>q.id===equipo)||doc.equipos[0],inf=doc.nivel.infiltrado?doc.nivel.blocks.find(b=>e.foco.includes(b.id)&&b.named?.includes(e.lead))?.id:undefined;
  LEVELS[doc.id]={...doc.nivel,foco:e.foco,group:e.name,lead:e.lead,creada:true,...(doc.mapa?{ciudad:doc.mapa.ciudad}:{}),...(inf?{infiltrado:inf}:{})};if(!inf)delete LEVELS[doc.id].infiltrado;
  RUTAS[doc.id]=doc.mapa?vestir(doc.ruta,doc.mapa):doc.ruta;STAGES[doc.id]=objetivos(e.objetivos);register(doc.nivel.blocks);return doc.id;
}
export function empezar(doc,equipo,carry=null,seed=7){
  const s=newGame(instalar(doc,equipo),carry,seed);s.lema=doc.nivel.lema;s.tension=doc.nivel.tension;s.equipo=equipo||doc.equipos[0].id;return s;
}
export const SALIDAS={
  valencia:{puntos:[[-431,281],[-96,45],[540,-148]],largo:260},
  madrid:{puntos:[[557,521],[389,-188],[453,-627],[127,-559],[-383,-377]],largo:300},
  barcelona:{puntos:[[-810,9],[-386,-161],[-102,-246],[373,230],[754,393]],largo:300}
};
export function rutaDe(ciudad){const m=sanearMapa({ciudad,...SALIDAS[ciudad]});if(m){const l=sugerirDesvios(m);if(l.length)m.desvios=l;}return m;}
export function nuevaMani(plantilla='barrio',ciudad=''){
  const b=(id,kind,n,o={})=>({id,kind,n,...o}),tramo=(id,name,theme,largo)=>({x:0,to:largo,opts:[{id,name,theme,ok:true}]}),fin={x:0,to:46,opts:[{id:'plaza',name:tr('Casa de la Vila'),theme:'plaza',ok:true}]};
  const base={nivel:{name:tr('Mi mani'),text:'',blocks:[b('cabeza','cabeza',44,{named:['eli','monica','francisco','felipe','miguel','carmen']}),b('vecindario','vecindario',80,{name:tr('Vecindario de San Telmo'),named:['manuel','samir','lola','pepa']}),b('cola','cola',40,{named:['noa','teo','ioana']})],
    objects:[{k:'contenedor',x:70},{k:'contenedor',x:100}],walls:[{x:80},{x:110}],police:{front:3,tail:16,reserve:10,vans:[1]},peds:[0,0,24]},ruta:[tramo('mercado',tr('El mercado'),'manana',130),fin],
    equipos:[{id:'grupo-1',name:tr('El vecindario'),foco:['vecindario'],lead:'manuel',objetivos:[{t:'hacer',k:'cartel',n:3},{t:'hacer',k:'sumar',n:1},{t:'llegar'}]}]};
  if(plantilla==='varios'){
    base.nivel.name=tr('Tres grupos, una mani');base.nivel.blocks.splice(2,0,b('batucada','batucada',46,{name:tr('Batucada La Rotativa'),named:['bruno','yara']}),b('sindicato','sindicato',90,{name:tr('Sindicato de Artes Gráficas'),named:['ana','lia','leo','paco','jordi']}));
    base.ruta=[tramo('imprenta',tr('La imprenta'),'manana',62),{x:0,to:80,ask:tr('La calle se abre en dos. ¿Por dónde seguimos?'),opts:[{id:'avenida',name:tr('La avenida'),theme:'avenida',ok:true,text:tr('La ruta acordada. Tráfico parado y todo el mundo mirando.')},{id:'callejones',name:tr('Los callejones'),theme:'callejon',ok:false,text:tr('Fuera de lo acordado. Estrecho y sin prensa.')}]},{...fin,to:60}];
    base.equipos.push({id:'grupo-2',name:tr('La batucada'),foco:['batucada'],lead:'bruno',objetivos:[{t:'hacer',k:'tambor',n:2},{t:'hacer',k:'roda',n:1},{t:'voz',parte:'mitad',seg:4}]},{id:'grupo-3',name:tr('El sindicato'),foco:['sindicato'],lead:'ana',objetivos:[{t:'hacer',k:'micro',n:1},{t:'hacer',k:'consigna',n:2},{t:'bloque'}]});
  }
  const doc=sanear(base);if(ciudad)trazar(doc,rutaDe(ciudad));return doc;
}
const BARRIOS=['San Telmo','El Puerto','La Cantera','Las Eras','Vallehondo','El Carmen','Tejares','La Estación','Los Olmos','Barrionuevo','La Marina','El Molino','Santa Rita','Las Cocheras','El Ensanche','La Alameda'];
const MEZCLA=[['vecindario',tr('Vecindario de {barrio}')],['vecindario',tr('Vecindario de {barrio}')],['instituto',tr('Estudiantes de {barrio}')],['familias',tr('Familias de {barrio}')],['sindicato',tr('Trabajadores de {barrio}')],['batucada',tr('Batucada de {barrio}')],['artistas',tr('Gigantes de {barrio}')]];
export function multitud(doc,meta){
  const v=doc.nivel;v.blocks=v.blocks.filter(b=>!b.relleno||doc.equipos.some(e=>e.foco.includes(b.id)));let n=personas(doc),i=0;const l=[];
  while(meta-n>=LIMITES.bloque[0]&&v.blocks.length+l.length<LIMITES.bloques){const [kind,t]=MEZCLA[i%MEZCLA.length],q=Math.min(meta-n,kind==='batucada'?48:kind==='artistas'?54:108);l.push({id:'relleno-'+(i+1),kind,n:q,name:t.replace('{barrio}',BARRIOS[(i*5+1)%BARRIOS.length]),relleno:true});n+=q;i++;}
  const k=v.blocks.findIndex(b=>b.kind==='cola');v.blocks.splice(k<0?v.blocks.length:k,0,...l);return ajustar(doc);
}
export const nuevaCampana=()=>({formato:FORMATO,tipo:'campana',id:nuevoId('k'),name:tr('Mi campaña'),text:'',arrastra:true,pasos:[]});
export function sanearCampana(raw){
  const r=raw&&typeof raw==='object'?raw:{};
  return {formato:FORMATO,tipo:'campana',id:/^k-[a-z0-9]{4,20}$/.test(r.id)?r.id:nuevoId('k'),name:txt(r.name,40,tr('Campaña sin nombre')),text:txt(r.text,200),arrastra:r.arrastra!==false,
    pasos:lista(r.pasos,LIMITES.pasos).map(p=>{const mani=sanear(p.mani);return {mani,equipo:mani.equipos.some(e=>e.id===p.equipo)?p.equipo:mani.equipos[0]?.id||'',antes:txt(p.antes,280)};})};
}
export function revisarCampana(c){
  const l=[];if(!c.pasos.length)l.push({grave:true,paso:-1,text:tr('Añade al menos una mani.')});
  c.pasos.forEach((p,i)=>{for(const a of revisar(p.mani))if(a.grave&&(!a.equipo||a.equipo===p.equipo))l.push({grave:true,paso:i,text:p.mani.nivel.name+': '+a.text});});return l;
}
export const plantillaObjetivo=nuevoObjetivo;
