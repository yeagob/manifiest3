import test from 'node:test';
import assert from 'node:assert/strict';
import {piezasDe,delante,enOrden} from '../src/volumen.js';
import {MAQUETAS} from '../src/maquetas.js';
import {VEHICULOS} from '../src/vehiculos.js';
for(const [k,m] of Object.entries(MAQUETAS))test('la maqueta '+k+' es de piezas convexas con caras hacia fuera y un tamaño creíble',()=>{
  const d=piezasDe(m(0)),[x0,x1,y0,y1,h0,h1]=d.caja;assert(x1-x0<7&&y1-y0<2.6&&h1<3.6&&h0===0);
  for(const p of d.partes)for(const c of p.caras){assert(c.v.length>2&&c.uv.length===c.v.length);assert(Math.abs(Math.hypot(...c.n)-1)<1e-6);for(const q of p.caras)for(const v of q.v)assert(c.n.reduce((n,a,i)=>n+a*(v[i]-c.v[0][i]),0)<.02,k);for(const [u,v] of c.uv)assert(u>-.01&&u<1.01&&v>-.01&&v<1.01,k+' '+c.hoja.n);}
});
test('ninguna pieza se pinta encima de la que la tapa, se mire desde donde se mire',()=>{
  for(const [k,m] of Object.entries(MAQUETAS)){const d=piezasDe(m(0));for(let i=0;i<48;i++){const a=i/48*Math.PI*2;for(const [r,h] of [[4,1.9],[9,1.9],[9,6],[60,5.5]]){const ojo=[Math.cos(a)*r,Math.sin(a)*r,h],l=enOrden(d.partes,ojo);assert.equal(l.length,d.partes.length);for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++)assert(delante(l[i].caja,l[j].caja,ojo)<=0,k+' '+a.toFixed(2));}}}
});
test('las luces de las maquetas acompañan a los vehículos que las llevan',()=>{for(const k of Object.keys(MAQUETAS))if(VEHICULOS[k])assert.equal(!!MAQUETAS[k](0).luces,!!VEHICULOS[k].luces,k);});
