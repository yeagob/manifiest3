import test from 'node:test';
import assert from 'node:assert/strict';
import {DIRECCION,enlaceJuego,REPOSITORIO,canales,enlacesPortada,formulario,mensaje,partir,botonCompartir} from '../src/compartir.js';
import {ponerIdioma} from '../src/idioma.js';
import * as G from '../src/sim.js';
import {foto} from '../src/prensa.js';
import {movil} from '../src/movil.js';
import {portada,datosDePortada,titular} from '../src/portada.js';
test('la portada enlaza el repositorio y el bichito solo sale si hay formulario',()=>{
  assert.match(enlacesPortada(''),/enviar:juego/);assert.ok(enlacesPortada('').includes(REPOSITORIO));assert.ok(!enlacesPortada('').includes('opinión'));
  const h=enlacesPortada('https://forms.gle/x');assert.match(h,/Dar tu opinión/);assert.ok(h.includes('https://forms.gle/x'));
  assert.equal(formulario('0.0.3-dev','https://f/?entry.1=VERSION'),'https://f/?entry.1=0.0.3-dev');assert.equal(formulario('0.0.3',''),'');
});
test('todos los canales llevan el enlace al juego y el texto bien escrito',()=>{
  const l=canales('Título & más','«¡Que sí!» & punto');assert.equal(l.length,6);
  for(const [n,u] of l){assert.ok(decodeURIComponent(u).includes(enlaceJuego()),n);assert.ok(!/[«\s]/.test(u),n);}
  assert.ok(mensaje('Hola').endsWith(DIRECCION+'/es'));
  ponerIdioma('en');try{assert.ok(mensaje('Hola').endsWith(DIRECCION+'/en'));assert.ok(canales('a','b').every(([,u])=>decodeURIComponent(u).includes(DIRECCION+'/en')));}finally{ponerIdioma('es');}
});
test('el texto se parte sin perder palabras',()=>{
  const t='Una mani de papel que cruza la plaza de la Vila',l=partir(t,12,q=>q.length);assert.equal(l.join(' '),t);assert.ok(l.every(q=>q.length<=12));assert.deepEqual(partir('',12,q=>q.length),[]);
});
test('la foto del móvil y la portada tienen botón de compartir',()=>{
  const s=G.newGame('directo');s.ev=null;assert.ok(foto(s,0));const n=s.photos[0].n;assert.ok(movil(s,'subir:'+n+':0',()=>'x').includes('enviar:foto:'+n));
  s.portada=n;s.ended={kind:'mision',score:900,standing:35,lost:0,reach:40};assert.match(portada(s,()=>'x'),/enviar:portada/);
  const d=datosDePortada(s,()=>'x');assert.equal(d.titular,titular(s));assert.equal(d.foto,'x');assert.ok(d.pie&&d.cuerpo.length);assert.match(botonCompartir('a'),/aria-label="Compartir"/);
});
