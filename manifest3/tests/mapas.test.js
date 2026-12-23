import test from 'node:test';
import assert from 'node:assert/strict';
import {CIUDADES,MAPAS} from '../src/ciudades.js';
import {abrir,recorrer,largoDe} from '../src/callejero.js';
import {apartar,sueltos,sanearMapa,tramosDe,vestir,viaDe,sugerirDesvios,vuelve,TOPES} from '../src/trazado.js';
import {RUTAS} from '../src/rutas.js';
import {THEMES,LEVELS,ORDEN,APARTE} from '../src/levels.js';
import {enSanTelmo} from '../src/nombres.js';
import {planoSvg} from '../src/plano.js';
const azar=n=>{let a=n;return ()=>(a=(a*1103515245+12345)%2147483648)/2147483648;};
function vale(R){
  assert(R.length>=2&&R.length<=6);assert.equal(R[0].opts.length,1);assert.equal(R.at(-1).opts.length,1);assert.equal(R.at(-1).opts[0].id,'plaza');let x=0;const ids=new Set();
  for(const g of R){
    assert.equal(g.x,x);x=g.to;assert(g.to-g.x>=40&&g.to-g.x<=160);assert(g.opts.length<=3&&g.opts[0].ok);assert.equal(g.opts.length>1,!!g.ask);
    for(const o of g.opts){
      assert.match(o.id,/^[a-z0-9][a-z0-9-]{0,39}$/);assert(!ids.has(o.id),o.id);ids.add(o.id);assert(THEMES[o.theme]);assert(o.name&&o.via.calles.length);let p=null;
      for(const c of o.via.cruces){assert(c.x-c.w/2>=g.x&&c.x+c.w/2<=g.to);assert(c.w>=TOPES.hueco[0]&&c.w<=TOPES.hueco[1]&&c.prof>=14&&Math.abs(c.ang)<=90);assert(['fondo','frente','ambos'].includes(c.lado)&&['edificio','plaza','sigue'].includes(c.remate));if(p)assert(c.x-p.x>(c.w+p.w)/2);p=c;}
    }
  }
}
for(const [id,c] of Object.entries(CIUDADES))test('en '+c.nombre+' cualquier par de puntos lejanos da una ruta jugable',()=>{
  const r=azar(5);let n=0,desvios=0;for(let i=0;i<25;i++){const p=()=>[Math.round((r()-.5)*c.w*1.6),Math.round((r()-.5)*c.h*1.6)],m=sanearMapa({ciudad:id,puntos:[p(),p()]});if(!m)continue;const g=abrir(id);if(largoDe(recorrer(g,m.puntos).pasos)<350)continue;m.desvios=sugerirDesvios(m);for(const l of m.desvios)assert(!vuelve(recorrer(g,l).pasos),'un desvío vuelve sobre sus pasos');const R=tramosDe(m);vale(R);desvios+=R.some(g=>g.opts.length>1);assert.deepEqual(tramosDe(structuredClone(m)),R);n++;}
  assert(n>12,'rutas '+n);assert(desvios>n*.5,'con desvío '+desvios+' de '+n);
});
const CLASICAS={madrid:[[[557,521],[453,-627],[-383,-377]],'Paseo del Prado','Calle de Alcalá'],barcelona:[[[-810,9],[-102,-246],[754,393]],'Ronda de la Universitat','Via Laietana']};
for(const [ciudad,[puntos,...pasa]] of Object.entries(CLASICAS))test('una mani clásica de '+CIUDADES[ciudad].nombre+' sigue sus calles',()=>{
  const m=sanearMapa({ciudad,puntos});assert.deepEqual(sueltos(m),[]);const R=tramosDe(m);vale(R);const calles=R.flatMap(g=>g.opts[0].via.calles.map(c=>c.name));for(const n of pasa)assert(calles.includes(n),n+' no está en '+calles.join(', '));assert(R.every(g=>g.opts.every(o=>o.name!=='Calle sin nombre')));
});
for(const id of [...ORDEN,...APARTE])test('la misión '+id+' recorre calles reales con nombres de San Telmo',()=>{
  const m=MAPAS[id],R=RUTAS[id];assert.deepEqual(sueltos(m),[]);assert(R.every(g=>g.opts.every(o=>o.via?.linea.length>1)));assert.equal(R.at(-1).to,LEVELS[id].length);
  const reales=new Set(CIUDADES[m.ciudad].nombres.filter(Boolean)),v=viaDe(R);for(const q of [...v.calles,...v.cruces,...v.hitos])assert(!reales.has(q.name),q.name);assert(v.cruces.some(c=>c.lado!=='frente'));
  for(const w of LEVELS[id].walls)assert(R.every(g=>g.opts.every(o=>o.via.cruces.every(c=>c.lado==='frente'||Math.abs(c.x-w.x)>=(c.w+w.w)/2-.01))));
  const svg=planoSvg(R,{ciudad:m.ciudad,W:680,H:338});assert(svg.includes('class="nombre"')&&!svg.includes('NaN'));for(const n of reales)assert(!svg.includes('>'+n.replace(/&/g,'&amp;')+'<'),n);
});
test('cada calle tiene un nombre inventado distinto',()=>{for(const [id,c] of Object.entries(CIUDADES)){const l=c.nombres.filter(Boolean);assert.equal(new Set(l.map(n=>enSanTelmo(id,n))).size,l.length);}});
test('una semilla mala no vale',()=>{for(const m of [null,{},{ciudad:'nada',puntos:[[0,0],[200,200]]},{ciudad:'constructor',puntos:[[0,0],[1,1]]},{ciudad:'valencia',puntos:[[0,0]]},{ciudad:'valencia',puntos:[[0,0],['a',2]]}])assert.equal(sanearMapa(m),null);const m=sanearMapa({ciudad:'valencia',puntos:[[-430,246],[540,-148]],largo:1e9,otro:'<b>'});assert.equal(m.largo,TOPES.largo[1]);assert.equal(m.otro,undefined);});
test('la mani final cabe en una ruta real sin mover sus cruces',()=>{
  const R=vestir(RUTAS.grande,MAPAS.grande);assert(R.every(g=>g.opts.every(o=>o.via)));assert.deepEqual(R.map(g=>[g.x,g.to]),RUTAS.grande.map(g=>[g.x,g.to]));
  const v=viaDe(R,['taller','instituto','avenida','plaza']);assert(v.hitos.some(h=>h.tipo==='instituto'));assert(v.cruces.some(c=>c.lado!=='frente'));assert(viaDe(R,['taller','mercado','avenida','plaza']).hitos.some(h=>h.name==='Mercat Central'));
  assert(RUTAS.grande.every(g=>g.opts.every(o=>o.via.inventada)));
  assert.deepEqual(sueltos(MAPAS.grande),[]);for(const x of [70,101,145,176]){const q=apartar(x,6,R);assert(Math.abs(q-x)<25&&R.every(g=>g.opts.every(o=>o.via.cruces.every(c=>c.lado==='frente'||Math.abs(c.x-q)>=(c.w+6)/2))));}
  const svg=planoSvg(R,{ciudad:'valencia',eleccion:['taller','mercado',null,'plaza'],x:100});assert(svg.includes('OpenStreetMap')&&svg.includes('cabeza')&&!svg.includes('NaN'));assert.equal(planoSvg([{x:0,to:1,opts:[{id:'a'}]}],{ciudad:'valencia'}),'');
});
