import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {IDIOMAS,tr,trasladar,ponerIdioma,idioma,delNavegador,elegir,conIdioma} from '../src/idioma.js';
import {EN} from '../src/en.js';
import {RAIZ,archivos,repasar,pagina,catalogo,huecos,literales} from '../qa/textos.mjs';
const LISTA=JSON.parse(readFileSync(new URL('../qa/sin-traducir.json',import.meta.url),'utf8')),otros=Object.keys(IDIOMAS).filter(k=>k!=='es');
const en=(k,f)=>{const antes=idioma();ponerIdioma(k);try{return f();}finally{ponerIdioma(antes);}};
const hechos=archivos().filter(f=>!LISTA.pendientes.includes(f));
test('ningún texto que se ve está fuera de tr',()=>{
  const l=hechos.flatMap(f=>repasar(f,{normal:LISTA.normales[f]}).suelto.map(q=>f+':'+q.linea+' '+q.q.slice(0,90)));assert.deepEqual(l,[]);
});
test('cada texto tiene su traducción y no sobra ninguna',async()=>{
  const l=[];for(const k of otros)for(const f of [...hechos,'index.js']){
    const usa=f==='index.js'?pagina():repasar(f).usa,c=await catalogo(k,f)||{};
    for(const q of usa)if(!c[q]?.trim())l.push(k+' '+f+' falta '+q);for(const q of Object.keys(c))if(!usa.includes(q))l.push(k+' '+f+' sobra '+q);
  }assert.deepEqual(l,[]);
});
test('las traducciones conservan los huecos y no se contradicen',async()=>{
  const l=[];for(const k of otros){const visto={};for(const f of readdirSync(RAIZ+k)){for(const [q,t] of Object.entries(await catalogo(k,f))){if(huecos(q)!==huecos(t))l.push(f+' huecos '+q);if(visto[q]!==undefined&&visto[q]!==t)l.push(f+' contradice '+q);visto[q]=t;if(EN[q]===undefined)l.push(f+' no está en en.js: '+q);}}}assert.deepEqual(l,[]);
});
test('la lista de pendientes solo nombra archivos que existen',()=>{const l=archivos();assert.deepEqual([...LISTA.pendientes,...Object.keys(LISTA.normales)].filter(f=>!l.includes(f)),[]);});
test('tr traduce frases, rellena huecos y recorre datos sin tocar claves internas',()=>{
  assert.equal(tr('Filtro «{filtro}»',{filtro:3}),'Filtro «3»');
  en('en',()=>{assert.equal(tr('Filtro «{filtro}»',{filtro:3}),'“3” filter');assert.equal(tr('No está en el catálogo'),'No está en el catálogo');assert.deepEqual(tr({id:'puntos',name:'Opciones',l:['Pausa',{f:1}]}),{id:'puntos',name:'Options',l:['Paused',{f:1}]});});
});
test('una partida guardada en un idioma se abre en otro',()=>{const s={log:['Opciones'],n:1,id:'puntos'};trasladar(s,'es','en');assert.deepEqual(s,{log:['Options'],n:1,id:'puntos'});trasladar(s,'en','es');assert.deepEqual(s,{log:['Opciones'],n:1,id:'puntos'});});
test('el buscador de textos entiende comillas, plantillas y expresiones regulares',()=>{
  assert.deepEqual(literales("const a=/'[/']/g.test(b)?tr('Hola {n}',{n:'x'}):`uno ${tr('dos')} tres`;").map(q=>[q.q,q.dentro,q.clave]),[['Hola {n}',true,true],['x',true,false],['uno ',false,false],['dos',true,true],[' tres',false,false]]);
});
test('el idioma sale del enlace, después de lo elegido y después del navegador',()=>{
  const e=(ruta,search='')=>({pathname:ruta,search});
  assert.equal(elegir(e('/','?lang=en'),'es',['es-ES']),'en');assert.equal(elegir(e('/en'),'es',['es-ES']),'en');assert.equal(elegir(e('/en/','?lang=ES'),null,['en']),'es');
  assert.equal(elegir(e('/'),'es',['en-US']),'es');assert.equal(elegir(e('/','?lang=xx'),null,['en-US','es']),'en');assert.equal(elegir(e('/C:/juegos/Jugar.html'),null,['fr-FR','es-MX']),'es');assert.equal(elegir(undefined,null,undefined),'es');
  assert.equal(delNavegador(['ca-ES']),'es');assert.equal(delNavegador(['de-DE','fr']),'en');
});
test('al cambiar de idioma el enlace lo dice',()=>{
  assert.equal(conIdioma('https://a.es/en?x=1#qa','es'),'https://a.es/?x=1&lang=es');assert.equal(conIdioma('file:///C:/a/Jugar.html?lang=es','en'),'file:///C:/a/Jugar.html?lang=en');
});
