import {CAST} from './cast.js';
import {who,STREET} from './gente.js';
import {DEEDS,clamp,block,enFachada} from './nucleo.js';
import {layout,sync,carryFrom} from './sim.js';
import {empezar} from './formato.js';
import {tr} from './idioma.js';
const DANOS=['pintado','roto','quemado'];
export const MEDIDORES=['ambient','local','media','tension'];
const BASE={ambient:42,local:18,media:6},PARTE=.5,TOPE={ambient:85,local:85,media:85,tension:55};
const MARCAS={cartel:4,pintada:6,tiza:4,suelo:6},CUENTAS=['ayudadas','rescatadas','detenidas','heridas','quemados','miedos','coches'];
const RAROS=['infiltrado','roda','teatro','gigantes','mural','barricada','incendio','escaparate','poema','directo','micro','ovni','foto','rescate','filas','flor','sentada','calmar','cuidar','unisono','tambor','discurso','fuego','pitada','sumar','pintada','cartel','panfletos','tiza','bailar','consigna','ruido'];
const NOMBRES=new Set(CAST.map(c=>c.id)),ACERA=new Set(STREET.flat());
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},lista=(v,n)=>Array.isArray(v)?v.slice(0,n):[];
const num=(v,a,b,d=0)=>Number.isFinite(v)?clamp(v,a,b):d,ent=(v,a,b,d=0)=>Math.round(num(v,a,b,d)),dec=n=>Math.round(n*100)/100;
const suma=l=>Object.fromEntries(MEDIDORES.map(k=>[k,l.reduce((n,r)=>n+r.med[k],0)*PARTE]));
const pide=(e,k)=>e.objetivos.reduce((n,o)=>n+(o.t==='hacer'&&o.k===k?o.n:0),0);
export function heredar(s,doc,huellas){
  const e=doc.equipos.find(q=>q.id===s.equipo),l=huellas.filter(h=>h.equipo!==s.equipo).map(h=>h.resultado),m=suma(l);
  for(const k of MEDIDORES)s[k]=clamp(s[k]+m[k],0,Math.max(s[k],TOPE[k]));
  for(const r of l)for(const [k,x,y,n,o] of r.marcas){if(s.marks.length>=80)break;if(o!==undefined){const q=s.objects[o];if(q&&s.marks.filter(m=>m.o===o).length<2)s.marks.push({k,x:q.x,y:q.y,n,o,de:1});continue;}const suelo=k==='tiza'||k==='suelo';if(!suelo&&s.marks.some(q=>enFachada(q)&&Math.abs(q.x-x)<2.4))continue;s.marks.push(suelo?{k,x,y,n,de:1}:{k,x,n,de:1});}
  let muros=s.walls.filter(w=>w.art<0).length-pide(e,'mural');
  for(const r of l)for(const [i,art] of r.muros)if(muros>0&&s.walls[i]?.art<0){s.walls[i].art=art;s.walls[i].de=1;muros--;s.stats.walls++;}
  s.stats.walls=0;let libres=s.objects.filter(o=>o.k==='contenedor').length-pide(e,'barricada')-pide(e,'fuego');
  for(const r of l)for(const [i,q] of r.objetos){const o=s.objects[i];if(!o||o.dead||o.bar||o.k==='contenedor'&&libres<=0)continue;if(o.k==='contenedor')libres--;if(q==='bar'){o.bar=1;s.guard=true;}else o.dead=true;o.de=1;}
  for(const r of l)for(const [i,q] of r.locales){const o=s.locales[i];if(!o)continue;const n=DANOS.indexOf(q);if(n===0)o.pintado=true;if(n>0)o.roto=true;if(n===2)o.quemado=true;if(!(DANOS.indexOf(o.de)>=n))o.de=q;}
  doc.ruta.forEach((g,i)=>{const id=l.map(r=>r.ruta[i]).find(q=>q&&g.opts.some(o=>o.id===q));if(!s.route[i]&&id&&(id==='avenida'||!pide(e,'pitada')||!g.opts.some(o=>o.id==='avenida')))s.route[i]=id;});
  const nuevas=new Set(),tocados=new Set();
  for(const r of l)for(const [bid,id] of r.sumadas){const b=block(s,bid);if(!b?.on||nuevas.has(id))continue;nuevas.add(id);tocados.add(b);b.extra.push(id);b.n++;}
  if(nuevas.size){s.people=s.people.filter(p=>p.role!=='calle'||!nuevas.has(p.id));for(const b of tocados){b.full=layout(doc.nivel.blocks.find(d=>d.id===b.id),b).len;b.in=false;}sync(s);}
  s.heredado={med:Object.fromEntries(MEDIDORES.map(k=>[k,s[k]])),sumadas:[...nuevas]};return s;
}
export function empezarParte({doc,equipo,semilla,huellas=[],carry=null}){return heredar(empezar(doc,equipo,carry,semilla),doc,huellas);}
export function resumir(s){
  const h=s.heredado,t=s.stats,ya=new Set(h.sumadas),mem=carryFrom(s).mem;
  return {final:s.ended?{...s.ended}:null,med:Object.fromEntries(MEDIDORES.map(k=>[k,dec(s[k]-h.med[k])])),hechos:{...s.deeds},
    cuentas:{ayudadas:t.helped.length,rescatadas:t.rescued,detenidas:t.arrested.length,heridas:t.hurt.length,quemados:t.burned,miedos:t.faced.length,coches:t.honks},
    ruta:[...s.route],marcas:s.marks.filter(m=>!m.de).slice(-60).map(m=>[m.k,dec(m.x),dec(m.y||0),m.n,...(m.o===undefined?[]:[m.o])]),muros:s.walls.flatMap((w,i)=>w.art>=0&&!w.de?[[i,w.art]]:[]),
    objetos:s.objects.flatMap((o,i)=>!o.de&&(o.dead||o.fire>0)?[[i,'dead']]:!o.de&&o.bar?[[i,'bar']]:[]),locales:s.locales.flatMap((l,i)=>{const q=l.quemado||l.fuego>0?2:l.roto?1:l.pintado?0:-1;return q>DANOS.indexOf(l.de)?[[i,DANOS[q]]]:[];}),
    sumadas:s.blocks.flatMap(b=>b.extra.filter(id=>!ya.has(id)).map(id=>[b.id,id])),
    mem:Object.fromEntries(Object.entries(mem).map(([k,v])=>[k,{activism:v.activism,valor:v.valor,known:v.known,faced:v.faced,fichado:v.fichado}])),tiempo:Math.round(s.time)};
}
export function limpiarResultado(raw,doc,equipo){
  const r=obj(raw),f=obj(r.final),e=doc.equipos.find(q=>q.id===equipo);if(!e||!['mision','disuelta','final'].includes(f.kind))return null;
  const L=doc.nivel,ids=new Set(L.blocks.map(b=>b.id)),mios=new Set(L.blocks.filter(b=>e.foco.includes(b.id)).flatMap(b=>b.named||[])),vistos=new Set(),muros=new Set(),objetos=new Set(),rotos=new Set();
  return {final:{kind:f.kind,score:ent(f.score,0,20000),standing:ent(f.standing,0,13000),lost:num(f.lost,0,500),reach:ent(f.reach,0,100)},med:Object.fromEntries(MEDIDORES.map(k=>[k,dec(num(obj(r.med)[k],-100,100))])),
    hechos:Object.fromEntries(Object.entries(obj(r.hechos)).filter(([k,n])=>Object.hasOwn(DEEDS,k)&&n>0).map(([k,n])=>[k,ent(n,1,999,1)])),cuentas:Object.fromEntries(CUENTAS.map(k=>[k,ent(obj(r.cuentas)[k],0,500)])),
    ruta:doc.ruta.map((g,i)=>g.opts.some(o=>o.id===lista(r.ruta,8)[i])?r.ruta[i]:null),
    marcas:lista(r.marcas,60).filter(m=>Array.isArray(m)&&Object.hasOwn(MARCAS,m[0])&&Number.isFinite(m[1])).map(m=>[m[0],dec(num(m[1],-60,L.length)),dec(num(m[2],.5,5.6,1)),ent(m[3],0,MARCAS[m[0]]-1),...(Number.isInteger(m[4])&&L.objects[m[4]]&&['cartel','pintada'].includes(m[0])?[m[4]]:[])]),
    muros:lista(r.muros,16).filter(m=>Array.isArray(m)&&Number.isInteger(m[0])&&L.walls[m[0]]&&!muros.has(m[0])&&muros.add(m[0])).map(m=>[ent(m[0],0,15),ent(m[1],0,4)]),
    objetos:lista(r.objetos,40).filter(o=>Array.isArray(o)&&Number.isInteger(o[0])&&L.objects[o[0]]&&['dead','bar'].includes(o[1])&&!objetos.has(o[0])&&objetos.add(o[0])).map(o=>[ent(o[0],0,39),o[1]]),
    locales:lista(r.locales,60).filter(q=>Array.isArray(q)&&Number.isInteger(q[0])&&q[0]>=0&&q[0]<200&&DANOS.includes(q[1])&&!rotos.has(q[0])&&rotos.add(q[0])).map(q=>[q[0],q[1]]),
    sumadas:lista(r.sumadas,120).filter(q=>Array.isArray(q)&&ids.has(q[0])&&ACERA.has(q[1])&&!vistos.has(q[1])&&vistos.add(q[1])).map(q=>[q[0],q[1]]),
    mem:Object.fromEntries(Object.entries(obj(r.mem)).filter(([k])=>NOMBRES.has(k)&&mios.has(k)).map(([k,v])=>[k,{activism:num(obj(v).activism,0,100,who(k).activism),valor:num(obj(v).valor,0,100,who(k).valor),known:ent(obj(v).known,0,3),faced:!!obj(v).faced,fichado:!!obj(v).fichado}])),tiempo:ent(r.tiempo,0,36000)};
}
export function limpiarCarry(raw){
  const c=obj(raw);if(!Object.keys(c).length)return null;
  return {...Object.fromEntries(['ambient','local','media'].map(k=>[k,ent(c[k],0,100,BASE[k])])),mem:Object.fromEntries(Object.entries(obj(c.mem)).filter(([k])=>NOMBRES.has(k)))};
}
const TITULARES=tr({oye:'Se nos oye',aguanta:'El barrio aguanta',negro:'Una plaza a oscuras'});
export function cerrarJornada(doc,jugadas,carry=null){
  const l=jugadas.map(j=>j.resultado),m=suma(l),n=l.length,base={...BASE,...(carry||{}),tension:doc.nivel.tension},med=Object.fromEntries(MEDIDORES.map(k=>[k,Math.round(clamp(base[k]+m[k],0,100))]));
  const hechos={};for(const r of l)for(const k in r.hechos)hechos[k]=(hechos[k]||0)+r.hechos[k];
  const nuevas=new Set(l.flatMap(r=>r.sumadas.map(q=>q[1]))),lost=l.reduce((a,r)=>a+r.final.lost,0),rotas=l.filter(r=>r.final.kind==='disuelta').length,reach=(med.local+med.media)/2;
  const kind=!n||rotas===n||lost>=n*6?'negro':reach>=45&&lost<=n*2&&!rotas?'oye':'aguanta';
  const equipos=doc.equipos.map(e=>{const r=jugadas.find(j=>j.equipo===e.id)?.resultado,k=r&&RAROS.find(k=>r.hechos[k]);return {equipo:e.id,name:e.name,jugado:!!r,score:r?r.final.score:0,destacado:k?DEEDS[k].name:''};});
  return {kind,titular:TITULARES[kind],personas:Math.max(0,Math.round(doc.nivel.blocks.reduce((a,b)=>a+(b.off?0:b.n),0)+nuevas.size-lost)),med,
    hechos:RAROS.filter(k=>hechos[k]).map(k=>({id:k,name:DEEDS[k].name,n:hechos[k]})),equipos,ruta:doc.ruta.map((g,i)=>l.map(r=>r.ruta[i]).find(Boolean)||null),
    carry:{ambient:Math.round(40+med.ambient/5),local:Math.round(12+med.local/3),media:Math.round(4+med.media/3),mem:Object.assign({},carry?.mem,...l.map(r=>r.mem))}};
}
