import test from 'node:test';
import assert from 'node:assert/strict';
const datos=new Uint8ClampedArray(1048576);const nada=()=>new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k==='data'?datos:k==='width'||k==='length'?1:nada(),apply:()=>nada(),construct:()=>nada(),set:()=>true});
globalThis.document={createElement:()=>nada()};globalThis.DOMMatrix=class{};
const {crearCalle}=await import('../src/calle.js'),{newGame}=await import('../src/sim.js'),{LEVELS}=await import('../src/levels.js'),{RUTAS}=await import('../src/rutas.js');
const G={textura:(w,h)=>({w,h}),subir(){},volcar(){},gl:nada()};
const rutas=nivel=>[[],...[0,1,2].map(k=>RUTAS[nivel].map(g=>g.opts[k%g.opts.length].id))];
test('cada local tiene su casa en su sitio y la calle no deja agujeros',()=>{
  for(const nivel of Object.keys(LEVELS))for(const ruta of rutas(nivel)){
    const s=newGame(nivel),calle=crearCalle(G,1,()=>({}));s.route=RUTAS[nivel].map((g,i)=>ruta[i]||g.opts[0].id);calle.actualizar(s);const l=calle.lotes(),donde=nivel+' '+s.route.join('/');
    for(const q of s.locales)if(q.x>calle.min&&q.x<calle.max)assert.ok(l.some(o=>o.k==='local'&&o.local===q&&Math.abs(o.x-q.x)<.05),donde+': falta '+q.marca+' en '+q.x.toFixed(1));
    const c=calle.cruces();for(let i=1;i<l.length;i++){const a=l[i-1].x1,b=l[i].x;assert.ok(b-a>-.6,donde+': se pisan en '+b.toFixed(1)+' '+l[i-1].k+' y '+l[i].k);if(b-a>2.2)assert.ok(c.some(q=>q.x0<b&&q.x1>a),donde+': agujero de '+(b-a).toFixed(1)+' m en '+a.toFixed(1)+' entre '+l[i-1].k+' y '+l[i].k);}
    assert.ok(c.length>0||calle.max-calle.min<60,donde+': sin calles que se abran');
  }
});
test('un local atacado cambia de dibujo sin mover la calle',()=>{
  const s=newGame('grande'),calle=crearCalle(G,1,()=>({}));calle.actualizar(s);const l=calle.lotes(),q=l.find(o=>o.k==='local'),antes=q.clave;q.local.roto=true;calle.actualizar(s);assert.notEqual(q.clave,antes);assert.equal(calle.lotes(),l);
});
