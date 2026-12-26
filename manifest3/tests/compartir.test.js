import test from 'node:test';
import assert from 'node:assert/strict';
import {DIRECCION,enlaceJuego,REPOSITORIO,canales,enlacesPortada,mensaje,partir,botonCompartir} from '../src/compartir.js';
import {ponerIdioma} from '../src/idioma.js';
import {portada as menuPortada} from '../src/ui.js';
import * as G from '../src/sim.js';
import {foto} from '../src/prensa.js';
import {movil} from '../src/movil.js';
import {portada,datosDePortada,titular} from '../src/portada.js';
test('la portada enlaza el repositorio y el bichito solo sale si hay dónde guardar la opinión',()=>{
  assert.match(enlacesPortada(),/enviar:juego/);assert.ok(enlacesPortada().includes(REPOSITORIO));assert.ok(!enlacesPortada().includes('opinion'));
  assert.match(enlacesPortada(true),/data-a="opinion" aria-label="Danos tu opinión"/);assert.doesNotMatch(menuPortada(false,false,'0.0.4'),/data-a="opinion"/);assert.match(menuPortada(false,true,'0.0.4'),/data-a="opinion"/);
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
