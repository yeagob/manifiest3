import {LIDERES} from './agentes.js';
export const equipo=(s,id)=>s.mando.equipos.find(e=>e.id===id);
export const deEquipo=(s,id)=>s.cops.filter(c=>c.equipo===id);
export const enPie=(s,id)=>s.cops.filter(c=>c.equipo===id&&!c.fuera&&!c.herido);
export const cortoDe=id=>LIDERES[id];
export function avisa(s,text,kind='',eq=''){const l=s.mando.aviso;l.unshift({n:(l[0]?.n||0)+1,t:s.time,text,kind,eq});if(l.length>30)l.length=30;}
