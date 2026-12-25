import {MAPAS} from './ciudades.js';
import {RUTAS} from './rutas.js';
import {enRuta,nombreCalle} from './trazado.js';
import {enSanTelmo} from './nombres.js';
import {abrir,cruceCerca,recorrer,lineaDe,largoDe,puntoEn} from './callejero.js';
import {block,column} from './nucleo.js';
export const RITMO=6;
const caminos=new Map();
export const colaX=s=>{const l=column(s),b=l[l.length-1];return b?b.x-b.len:0;};
export const cabezaX=s=>block(s,'cabeza').x;
const rutaReal=level=>{const m=MAPAS[level],g=m&&abrir(m.ciudad),r=g&&recorrer(g,m.puntos);if(!r)return null;let s=0;return {g,ciudad:m.ciudad,tramos:r.pasos.map(p=>{const q={i:p.e.i,s,to:s+p.e.largo};s+=p.e.largo;return q;}),largo:s};};
const rutas=new Map();
const real=level=>{if(!rutas.has(level))rutas.set(level,rutaReal(level));return rutas.get(level);};
export const enMapa=(s,x)=>enRuta(RUTAS[s.level],s.route,x);
const metroReal=(s,x)=>{let m=0;for(const g of RUTAS[s.level]){const o=g.opts.find(o=>o.id===s.route[RUTAS[s.level].indexOf(g)])||g.opts[0],r=o.via.real;if(x<=g.x)return m;if(x<g.to)return m+r*(x-g.x)/(g.to-g.x);m+=r;}return m;};
export function trayecto(s,x0,x1,{cortes=[],desde=null}={}){
  const R=real(s.level),a=colaX(s),b=cabezaX(s),rodea=Math.min(x0,x1)<a+1&&Math.max(x0,x1)>b-1||x0>=a&&x0<=b||x1>=a&&x1<=b;
  if(!R)return {metros:Math.abs(x1-x0)*5,rodea,linea:[],calles:[]};
  const m0=metroReal(s,a),m1=metroReal(s,b),ocupa=R.tramos.filter(t=>t.to>m0+4&&t.s<m1-4).map(t=>t.i),p0=desde||enMapa(s,x0),p1=enMapa(s,x1),n0=cruceCerca(R.g,...p0),n1=cruceCerca(R.g,...p1),clave=[s.level,n0,n1,ocupa[0],ocupa.length,cortes].join('|');
  if(!caminos.has(clave)){
    if(caminos.size>300)caminos.clear();const r=recorrer(R.g,[p0,p1],new Set([...ocupa,...cortes]))||{pasos:[]};
    caminos.set(clave,{metros:Math.round(largoDe(r.pasos)),linea:lineaDe(r.pasos).map(q=>q.map(Math.round)),calles:r.pasos.map(({e})=>({i:e.i,largo:Math.round(e.largo),name:e.name?enSanTelmo(R.ciudad,nombreCalle(e,R.g)):''}))});
  }
  const c=caminos.get(clave),linea=c.linea.length>1?c.linea:[p0,p1].map(q=>q.map(Math.round));
  return {metros:Math.max(60,c.metros),rodea,linea,calles:c.calles};
}
export const puntoDe=(linea,f)=>{let L=0;for(let i=1;i<linea.length;i++)L+=Math.hypot(linea[i][0]-linea[i-1][0],linea[i][1]-linea[i-1][1]);return puntoEn(linea,L*Math.min(1,Math.max(0,f)));};
export const calleEn=(calles,f)=>{const L=calles.reduce((n,c)=>n+c.largo,0);let s=0;for(const c of calles){s+=c.largo;if(s>=L*f)return c;}return calles[calles.length-1]||null;};
