import test from 'node:test';
import assert from 'node:assert/strict';
import {RUTAS} from '../src/rutas.js';
import {cruceSvg,rutaCerca} from '../src/cruce.js';
const letreros=svg=>[...svg.matchAll(/<g class="letrero[^>]*><rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/g)].map(m=>m.slice(1).map(Number));
const R=RUTAS.grande,sin=R.map(g=>({...g,opts:g.opts.map(({via,...o})=>o)}));
for(const [nombre,ruta,ciudad] of [['plano',R,'valencia'],['esquema',sin,'valencia']])for(const [W,H] of [[616,357],[322,306],[252,239],[380,270]])test(nombre+' a '+W+': cada opción tiene su línea y su letrero dentro y sin pisarse',()=>{
  for(const i of [1,2]){
    const svg=cruceSvg(ruta,i,{ciudad,eleccion:['taller','mercado'],W,H}),l=letreros(svg),[x,y,w,h]=svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    assert.equal((svg.match(/class="opcion"/g)||[]).length,ruta[i].opts.length);assert.equal(l.length,ruta[i].opts.length);assert.equal(svg.includes('OpenStreetMap'),nombre==='plano');
    for(const [a,b,c,d] of l)assert.ok(a>=x&&b>=y&&a+c<=x+w&&b+d<=y+h,'letrero fuera');
    l.forEach((a,n)=>l.slice(n+1).forEach(b=>assert.ok(a[0]+a[2]<=b[0]||b[0]+b[2]<=a[0]||a[1]+a[3]<=b[1]||b[1]+b[3]<=a[1],'letreros pisados')));
  }
});
test('se elige la ruta más cercana y ninguna si se toca lejos',()=>{
  const l=[[[0,0],[10,0]],[[0,30],[10,30]]];assert.equal(rutaCerca(l,5,12,26),0);assert.equal(rutaCerca(l,5,18,26),1);assert.equal(rutaCerca(l,5,90,26),-1);
});
