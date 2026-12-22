import test from 'node:test';
import assert from 'node:assert/strict';
import {EDIFICIOS,TONOS,TIENDAS_SITIO,AMBIENTES,sanearSitio,fichaDeRuta} from '../src/sitio.js';
import {SITIOS} from '../src/sitios.js';
import {CIUDADES,MAPAS} from '../src/ciudades.js';
import {FACHADAS,TIENDAS} from '../src/fachadas.js';
import {THEMES} from '../src/levels.js';
import {sanearMapa,tramosDe} from '../src/trazado.js';
import {abrirBase} from '../servidor/base.mjs';
import {arrancar} from '../servidor/local.mjs';
const mapa=()=>structuredClone(MAPAS.grande),calle=()=>tramosDe(mapa())[0].opts[0].via.calles[0].name;
test('las listas del sitio son cosas que el juego sabe dibujar',()=>{
  for(const e of EDIFICIOS)assert.ok(FACHADAS[e],e);for(const t of TIENDAS_SITIO)assert.ok(TIENDAS.some(q=>q[2]===t),t);for(const a of AMBIENTES)assert.ok(THEMES[a],a);for(const c of Object.values(TONOS))assert.match(c,/^#[0-9a-f]{6}$/);
});
test('las ciudades guardadas están limpias',()=>{
  for(const [id,s] of Object.entries(SITIOS)){assert.ok(CIUDADES[id],id);assert.deepEqual(sanearSitio(s,id),s,id);assert.ok(Object.keys(s.calles).length>=20,id);}
});
test('una descripción ajena se limpia',()=>{
  const n=calle(),s=sanearSitio({resumen:'<b>Hola</b>',calles:{[n]:{edificios:['ensanche','castillo'],tonos:['ocre','#fff'],tiendas:['pan',3],ambiente:'luna',detalle:'x'.repeat(500)},'Calle que no existe':{edificios:['nave']}}},'valencia');
  assert.deepEqual(Object.keys(s.calles),[n]);assert.deepEqual(s.calles[n].edificios,['ensanche']);assert.deepEqual(s.calles[n].tonos,['ocre']);assert.deepEqual(s.calles[n].tiendas,['pan']);assert.equal(s.calles[n].ambiente,undefined);assert.equal(s.calles[n].detalle.length,110);assert.ok(!s.resumen.includes('<'));
  for(const q of [null,4,{},{calles:[]},{calles:{x:null}}])assert.equal(sanearSitio(q,'valencia'),null);
});
test('la descripción viaja en la semilla y cambia la calle sin moverla',()=>{
  const n=calle(),m=sanearMapa({...mapa(),sitio:{calles:{[n]:{edificios:['nave'],tonos:['gris'],tiendas:['llave'],ambiente:'cristal',detalle:'Naves a los dos lados.'}}}});assert.deepEqual(sanearMapa(m),m);
  const a=tramosDe(mapa())[0].opts[0],b=tramosDe(m)[0].opts[0],c=b.via.calles.find(q=>q.name===n);assert.deepEqual(c.edificios,['nave']);assert.deepEqual(c.tonos,[TONOS.gris]);assert.deepEqual(c.tiendas,['llave']);
  assert.deepEqual(b.via.calles.map(q=>[q.x,q.to,q.name]),a.via.calles.map(q=>[q.x,q.to,q.name]));assert.deepEqual(b.via.cruces,a.via.cruces);
});
test('la ficha de una ruta resume sus calles',()=>{
  const f=fichaDeRuta(tramosDe(mapa()));assert.ok(f.length>2);for(const q of f)assert.ok(q.metros>0&&q.ancho>0&&q.plantas>0&&q.calle);assert.equal(new Set(f.map(q=>q.calle)).size,f.length);
});
test('el servidor local describe la ruta y no se fía de nadie más',async()=>{
  const n=calle(),descriptor={clave:async()=>'x',describirRuta:async m=>{if(!m.puntos)throw Error('secreto');return {sitio:{calles:{[n]:{edificios:['nave']}}}};}},base=await abrirBase({},':memory:'),s=await arrancar({puerto:0,base,descriptor});
  try{
    const u=s.url+'/api/sitio',pide=(b,h={})=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json',...h},body:JSON.stringify(b)});
    assert.deepEqual(await (await fetch(u)).json(),{hay:true});const r=await pide(mapa());assert.equal(r.status,200);assert.deepEqual((await r.json()).sitio.calles[n].edificios,['nave']);
    assert.equal((await pide(mapa(),{Origin:'http://otra.example'})).status,403);assert.equal((await pide(mapa(),{'Content-Type':'text/plain'})).status,405);const mal=await pide({});assert.equal(mal.status,502);assert.ok(!(await mal.text()).includes('secreto'));
  }finally{await s.cerrar();base.cerrar();}
});
