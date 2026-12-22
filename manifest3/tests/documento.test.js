import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {datos,documentoHtml,puedeAbrir} from '../src/documento.js';
import {byId,CAST} from '../src/cast.js';
import {dni} from '../src/objetos.js';
test('los datos salen de la persona y no cambian',()=>{
  for(const c of CAST){const d=datos(c.id),o=dni(c.id,c);assert.deepEqual(d,datos(c.id));assert.equal(d.nombre,c.name);assert.equal(d.numero,o.num);assert.equal(d.domicilio,o.dir);for(const k of ['nacimiento','caduca'])assert.match(d[k],/^\d{1,2} de [a-z]+ de \d{4}$/);}
});
test('el documento escapa el texto',()=>{
  byId.prueba={id:'prueba',name:'<img src=x onerror="a()">',job:'A & B',age:30};
  try{const h=documentoHtml('prueba');assert(!h.includes('<img'));assert(h.includes('A &#38; B'));}finally{delete byId.prueba;}
});
test('sin foto válida hay silueta',()=>{
  assert(documentoHtml('eli').includes('dni-silueta'));assert(documentoHtml('eli',{foto:'https://x.y/z.png'}).includes('dni-silueta'));
  const h=documentoHtml('eli',{foto:'data:image/png;base64,AA=='});assert(!h.includes('dni-silueta'));assert(h.includes('<img class="dni-foto"'));
});
test('solo se abre a quien lo lleva y está en la partida',()=>{
  const a={id:'eli',items:['dni']},b={id:'sira',items:['spray']},s={people:[a,b]};
  assert.equal(puedeAbrir(s,a),true);assert.equal(puedeAbrir(s,b),false);assert.equal(puedeAbrir(s,{id:'otra',items:['dni']}),false);assert.equal(puedeAbrir(s,null),false);
});
test('todas las clases llevan el prefijo dni-',()=>{
  const css=readFileSync(new URL('../src/documento.css',import.meta.url),'utf8');
  for(const m of css.matchAll(/\.([a-z][\w-]*)/gi))assert(m[1].startsWith('dni-'),m[1]);
  for(const m of documentoHtml('eli').matchAll(/class="([^"]*)"/g))for(const c of m[1].split(' '))assert(c.startsWith('dni-'),c);
});
