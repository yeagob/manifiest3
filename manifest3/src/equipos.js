import {tr} from './idioma.js';
import {LIDERES} from './agentes.js';
export const equipo=(s,id)=>s.mando.equipos.find(e=>e.id===id);
export const deEquipo=(s,id)=>s.cops.filter(c=>c.equipo===id);
export const enPie=(s,id)=>s.cops.filter(c=>c.equipo===id&&!c.fuera&&!c.herido);
export const cortoDe=id=>LIDERES[id];
export function avisa(s,text,kind='',eq='',de=''){const l=s.mando.aviso;l.unshift({n:(l[0]?.n||0)+1,t:s.time,text,kind,eq,de:de||(kind==='orden'?'delegacion':eq||'calle')});if(l.length>40)l.length=40;}
export const mayus=t=>t[0].toUpperCase()+t.slice(1);
export const elGrupo=(s,id,el=true)=>s.mando.equipos.some(e=>e.ancho===9)?el?tr('el escuadrón de {a}',{a:cortoDe(id)}):tr('escuadrón de {a}',{a:cortoDe(id)}):el?tr('el equipo de {a}',{a:cortoDe(id)}):tr('equipo de {a}',{a:cortoDe(id)});
export const ElGrupo=(s,id)=>mayus(elGrupo(s,id));
const indices=new WeakMap();
export function porCerca(s,x,r){
  let q=indices.get(s);
  if(!q||q.t!==s.time||q.n!==s.people.length){q={t:s.time,n:s.people.length,c:new Map()};for(const p of s.people){if(p.role!=='mani')continue;const k=Math.floor(p.x/4),l=q.c.get(k);l?l.push(p):q.c.set(k,[p]);}indices.set(s,q);}
  const l=[];for(let k=Math.floor((x-r)/4)-1;k<=Math.floor((x+r)/4)+1;k++){const g=q.c.get(k);if(g)for(const p of g)l.push(p);}return l;
}
