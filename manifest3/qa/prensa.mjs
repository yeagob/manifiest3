import fs from 'node:fs/promises';
import {launch,sleep} from './cdp.mjs';
import assert from 'node:assert/strict';
const out=process.argv[2],solo=process.argv[3],juego=process.argv[4]||'Jugar.html';
const TAMANOS=[['escritorio',1280,760,false],['vertical',390,844,true],['horizontal',844,390,true]].filter(t=>!solo||t[0]===solo);
async function prueba([n,w,h,m]){
  const p=await launch(w,h);let paso='abrir';
  const va=async(t,f)=>{paso=t;return f();};
  try{
    await p.size(w,h,m);await p.open(juego);await p.until('window.qa&&qa.escena.cargando===1',40000);
    await va('misión',async()=>{await p.ev("qa.mision('directo')");await sleep(800);await p.until('qa.escena.cargando===1',20000);await p.ev("qa.s.ev=null;qa.P.cerrar()");await sleep(1500);});
    await va('gigantes',async()=>{await p.until("(()=>{const s=qa.s;s.ev=null;if(s.shows.length)return true;for(const g of s.people.filter(p=>p.b==='artistas'&&p.role==='mani')){s.ctrl=g.id;g.doubt=0;if(qa.hacer('accion','gigantes'))return true;}return false})()",15000);await p.until('qa.s.shows.length>0',8000);});
    await p.ev("(()=>{const s=qa.s,g=s.shows[0];qa.hacer('zona','prensa');qa.hacer('controlar','lidia');const l=qa.lead(s);l.x=g.x-2.5;l.y=5.3;l.dir=1;qa.v.mira=null;return qa.escena.ir(l.x)})()");
    await sleep(1500);await p.shot(out+'/juego-'+n+'.jpg');
    await va('visor',async()=>{
      await p.ev("qa.s.ev=null;qa.P.cerrar();qa.P.accion('hacer:foto')");await sleep(1200);assert.ok(await p.ev('qa.camara.abierta'));
      const r=await p.ev('qa.s.tick');await sleep(500);assert.equal(await p.ev('qa.s.tick'),r,'el tiempo no se para');await p.shot(out+'/visor-'+n+'.jpg');
      const a=await p.ev('qa.v.giro.ang');await p.drag(w*.6,h*.45,w*.4,h*.45);assert.ok(Math.abs(await p.ev('qa.v.giro.ang')-a)>.1,'no gira');
      for(let i=0;i<4;i++){await p.ev('qa.camara.mira('+i*Math.PI/2+')');await sleep(350);await p.shot(out+'/giro'+i+'-'+n+'.jpg');}
      await p.ev('qa.camara.mira('+a+')');await sleep(200);
    });
    await va('disparo',async()=>{
      const b=await p.ev("(()=>{const r=document.querySelector('.pr-tirar').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,innerWidth,innerHeight]})()");assert.ok(b[0]<b[2]&&b[1]<b[3]);
      await p.click(b[0],b[1]);await sleep(600);assert.equal(await p.ev('qa.s.photos.filter(f=>!f.auto&&!f.ia).length'),1);await p.shot(out+'/copia-'+n+'.jpg');
      const foto=await p.ev('qa.camara.imagen(qa.s,qa.s.photos.find(f=>!f.auto&&!f.ia).n)');assert.ok(foto.length>20000,'foto vacía');await fs.writeFile(out+'/foto-'+n+'.jpg',Buffer.from(foto.split(',')[1],'base64'));
      const fuera=await p.ev("[...document.querySelectorAll('.pr-luego button')].filter(b=>{const r=b.getBoundingClientRect();return r.left<0||r.right>innerWidth||r.bottom>innerHeight}).length");assert.equal(fuera,0,'botones fuera');
    });
    await va('selfi',async()=>{
      await p.ev("document.querySelector('[data-pr=otra]').click();document.querySelector('[data-pr=selfie]').click()");await sleep(1200);await p.shot(out+'/selfi-'+n+'.jpg');await p.ev("document.querySelector('[data-pr=selfie]').click()");await sleep(600);await p.tap('Space');await sleep(500);assert.equal(await p.ev('qa.s.photos.filter(f=>!f.auto&&!f.ia).length'),1);
    });
    await va('compartir',async()=>{
      await p.ev("document.querySelector('[data-pr=deja]').click()");await sleep(300);assert.equal(await p.ev('qa.camara.abierta'),false);assert.equal(await p.ev('qa.v.giro'),null);await p.shot(out+'/subir-'+n+'.jpg');
      const desborda=()=>p.ev("(()=>{const e=document.querySelector('.pr-pantalla');return e.scrollWidth-e.clientWidth})()");assert.equal(await desborda(),0);
      await p.press(await p.ev("document.querySelector('[data-a^=\"compartir:\"]').dataset.a"));await sleep(300);assert.equal(await p.ev('qa.s.red.posts[0].by'),'lidia');await sleep(200);assert.deepEqual(await p.ev("new Promise(r=>{const q=indexedDB.open('manifest3-album');q.onsuccess=()=>{const g=q.result.transaction('piezas').objectStore('piezas').getAll();g.onsuccess=()=>r(g.result.map(k=>k.clase));};})"),['compartida'],'la foto compartida no llega a la biblioteca');await p.shot(out+'/red-'+n+'.jpg');assert.equal(await desborda(),0);
    });
    await va('aviso',async()=>{
      await p.ev("qa.P.cerrar();qa.s.ev=null");await sleep(1600);await p.ev("(()=>{const s=qa.s;s.ev=null;const v=s.people.find(q=>q.id==='vera'),l=qa.lead(s);v.x=l.x+1;v.y=4;const f=s.photos.find(q=>q.by);s.red.posts.unshift({n:++s.red.n,t:Math.round(s.time),likes:3,tope:40,by:'vera',text:'Un gigante me acaba de saludar. Creo.',foto:f.n})})()");await sleep(1200);await p.shot(out+'/aviso-'+n+'.jpg');assert.ok(await p.ev("!!document.querySelector('#noticia button')"));
      await p.ev("document.querySelector('#noticia button').click()");await sleep(300);await p.shot(out+'/vera-'+n+'.jpg');
    });
    await va('noticias',async()=>{
      await p.ev("(()=>{const s=qa.s;s.ev=null;qa.P.cerrar();for(const k of ['mural','pitada','cartel'])s.deeds[k]=1;s.red.eco=0;})()");await p.until("(()=>{qa.s.ev=null;if(qa.s.red.cola.length)qa.s.red.eco=0;return document.querySelector('#modal[open]')?false:qa.s.red.posts.filter(q=>['voz','radio'].includes(q.by)).length>2})()",15000);
      await p.ev("qa.P.accion('movil:noticias')");await sleep(300);assert.equal(await p.ev("document.querySelectorAll('.pr-pantalla button').length"),0);assert.ok(await p.ev("document.querySelectorAll('.pr-post').length")>2);await p.shot(out+'/noticias-'+n+'.jpg');
      await p.press('movil:llamadas');await sleep(300);await p.shot(out+'/llamar-'+n+'.jpg');
    });
    await va('portada',async()=>{
      await p.ev("qa.P.cerrar();qa.s.ev=null;qa.s.ended={kind:'mision',score:900,standing:350,lost:0,reach:40}");await p.until("qa.modal==='redaccion'",5000);await sleep(300);await p.shot(out+'/redaccion-'+n+'.jpg');
      await p.press(await p.ev("document.querySelector('#modal [data-a^=portada]').dataset.a"));await sleep(400);assert.ok(await p.ev("!!document.querySelector('.pr-diario img')"));await p.shot(out+'/portada-'+n+'.jpg');
    });
    assert.deepEqual(p.errors,[]);return n+' bien '+await p.ev('JSON.stringify(qa.s.photos.map(f=>[f.cap,f.score,f.auto]))');
  }catch(e){process.exitCode=1;return n+' falla en '+paso+': '+e.message.slice(0,400)+' '+p.errors.join(' | ').slice(0,500);}finally{await Promise.race([p.close(),sleep(3000)]);}
}
await Promise.all(TAMANOS.map(t=>prueba(t).then(r=>console.log(r))));
