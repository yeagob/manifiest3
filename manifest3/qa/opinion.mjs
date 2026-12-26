import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {launch,root,sleep} from './cdp.mjs';
import {abrirLocal} from '../servidor/base.mjs';
import {arrancar} from '../servidor/local.mjs';
import {leerOpiniones} from '../servidor/opiniones.mjs';
const out=process.argv[2],juego=path.join(root,process.argv[3]||'Jugar.html'),solo=process.argv[4];
const TAMANOS=[['pc',1440,850,false,'es'],['vert',390,844,true,'es'],['hor',844,390,true,'en'],['mini',320,568,true,'es']].filter(t=>!solo||t[0]===solo);
async function prueba([n,w,h,m,k]){
  const base=await abrirLocal(':memory:'),s=await arrancar({puerto:0,base,juego}),p=await launch(w,h);let paso='abrir';
  const foto=q=>p.shot(out+'/'+q+'-'+n+'.jpg'),dice=()=>p.ev("document.querySelector('#opinion [role=status]').textContent");
  const pulsa=async q=>{const [x,y]=await p.ev("(()=>{const b=document.querySelector('"+q+"');b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");await p.click(x,y);await sleep(150);};
  const medir=async()=>{const r=await p.ev("(()=>{const c=document.querySelector('#opinion section');return {ancho:c.scrollWidth-c.clientWidth,pagina:document.documentElement.scrollWidth-innerWidth,chicos:[...c.querySelectorAll('button,select,textarea')].filter(b=>b.offsetWidth<44||b.offsetHeight<44).length}})()");assert.deepEqual([r.ancho<=0,r.pagina<=0,r.chicos],[true,true,0],JSON.stringify(r));};
  try{
    await p.size(w,h,m);if(m)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true});
    await p.send('Page.navigate',{url:s.url+'/'+k+'#qa'});await sleep(700);await p.until('window.qa&&qa.escena.cargando===1',60000);
    paso='panel';await p.press('opinion');await sleep(300);await foto('panel');await medir();
    paso='vacío';await pulsa('#opinion .manda');assert.match(await dice(),/antes de enviar|before sending/);
    paso='escribir';await pulsa('#opinion [name=opinion]');await p.send('Input.insertText',{text:'Me encanta la calle. Ñ'});await p.tap('KeyM');
    paso='borrador';await p.tap('Escape');assert.equal(await p.ev("document.querySelector('#opinion').hidden"),true);assert.equal(await p.ev('qa.modal'),'menu');await p.press('opinion');assert.match(await p.ev("document.querySelector('[name=opinion]').value"),/^Me encanta/);
    paso='sin servidor';await p.ev("window.pide=window.fetch;window.fetch=()=>Promise.reject(Error('corte'))");await pulsa('#opinion .manda');await sleep(200);assert.ok((await dice()).length>10);assert.equal(await p.ev("document.querySelector('.manda').disabled"),false);await foto('sin-conexion');await p.ev('window.fetch=window.pide');
    paso='enviar';await pulsa('#opinion [name=problema]');await p.send('Input.insertText',{text:'El sonido se corta'});await pulsa('#opinion .manda');await p.until("!document.querySelector('#opinion form')",8000);await foto('gracias');await medir();
    const {opiniones:[q],total}=await leerOpiniones(base);assert.equal(total,1);assert.match(q.opinion,/^Me encanta la calle\. Ñ/);assert.equal(q.problema,'El sonido se corta');assert.equal(q.idioma,k);assert.equal(q.version,await p.ev("document.querySelector('meta[name=version]').content"));assert.equal(q.donde,'linux');
    paso='cerrar';await pulsa('#opinion .cerrar');await p.press('opinion');assert.equal(await p.ev("document.querySelector('[name=opinion]').value"),'');await p.click(2,2);assert.equal(await p.ev("document.querySelector('#opinion').hidden"),true);
    assert.deepEqual(p.errors,[]);return n+' bien';
  }catch(e){process.exitCode=1;return n+' falla en '+paso+': '+e.message.slice(0,500)+' '+p.errors.join(' | ').slice(0,400);}finally{await Promise.race([p.close(),sleep(3000)]);await s.cerrar();base.cerrar();}
}
await fs.mkdir(out,{recursive:true});for(const t of TAMANOS)console.log(await prueba(t));process.exit();
