import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync,statSync} from 'node:fs';
import {IDIOMAS} from '../src/idioma.js';
import {DIRECCION} from '../src/compartir.js';
import {PRESENTACION,ICONOS,cabecera,manifiesto,mapaDelSitio,miniatura,pagina,robots} from '../servidor/cabecera.mjs';
const lee=f=>readFileSync(new URL('../'+f,import.meta.url)),web=f=>new URL('../web/'+f,import.meta.url),LENGUAS=Object.keys(IDIOMAS);
test('cada idioma tiene su presentación completa y de un largo que no se corta',()=>{
  assert.deepEqual(Object.keys(PRESENTACION),LENGUAS);
  for(const k of LENGUAS){const p=PRESENTACION[k];assert.deepEqual(Object.keys(p),Object.keys(PRESENTACION.es));assert.ok(p.titulo.length<=65,k);assert.ok(p.descripcion.length<=160,k+' '+p.descripcion.length);assert.ok(p.invita.length<=200,k);}
});
test('la cabecera de cada idioma lleva sus textos, su miniatura y los enlaces a los demás',()=>{
  for(const k of LENGUAS){
    const h=cabecera(k);assert.ok(h.includes('property="og:image" content="'+DIRECCION+'/'+miniatura(k)+'"'));assert.ok(h.includes('rel="canonical" href="'+DIRECCION+'/'+k+'"'));assert.ok(h.includes(PRESENTACION[k].invita));
    for(const q of [...LENGUAS,'x-default'])assert.ok(h.includes('hreflang="'+q+'"'));assert.equal(JSON.parse(h.match(/ld\+json">(.*?)<\/script>/)[1]).name,'Manifiest!');
  }
});
test('las imágenes que se nombran existen y tienen su tamaño',()=>{
  for(const k of LENGUAS){assert.ok(statSync(web(miniatura(k))).size<300000);for(const {src} of manifiesto(k).icons)assert.ok(existsSync(web(src.slice(1))),src);}
  for(const [f,n] of [...ICONOS,['icono-180.png',180],['icono-recortable.png',512]]){const b=lee('web/'+f);assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[n,n],f);}
});
test('el juego compilado admite la cabecera y la pone antes de los estilos',()=>{
  const juego=lee('Jugar.html').toString();for(const k of LENGUAS){const h=pagina(juego,k,undefined,false);assert.ok(h.includes('<html lang="'+k+'" data-compania="no">'));assert.ok(h.indexOf('og:image')<5000);assert.ok(h.indexOf('og:image')<h.indexOf('<style>'));assert.ok(h.includes('>'+PRESENTACION[k].titulo+'</title>'));}
});
test('Vercel lleva cada parámetro a su idioma y el mapa del sitio los nombra',()=>{
  const v=JSON.parse(lee('vercel.json'));assert.deepEqual(v.redirects.map(r=>[r.source,r.has[0].key,r.has[0].value,r.destination]),LENGUAS.map(k=>['/','lang',k,'/'+k]));
  for(const k of LENGUAS)assert.ok(mapaDelSitio().includes('<loc>'+DIRECCION+'/'+k+'</loc>'));assert.match(robots(),/Sitemap: https/);
});
