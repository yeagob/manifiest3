import {launch,sleep} from './cdp.mjs';import path from 'node:path';
import {ASAMBLEAS} from '../src/asambleas.js';import {ORDEN} from '../src/levels.js';
const T={pc:[1440,850,false],ancho:[1920,950,false],vert:[390,844,true],hor:[844,390,true],mini:[320,568,true],tab:[820,1180,true]},juego=process.argv[2]||'prueba.html',fuera=process.argv[3]&&path.resolve(process.argv[3])+path.sep;
let mal=0;const ok=(n,v,x='')=>{console.log((v?'✔ ':'✖ ')+n+(v?'':' '+x));if(!v)mal++;};
await Promise.all(Object.entries(T).map(async([n,[w,h,m]])=>{
  const p=await launch(w,h);
  try{
    await p.size(w,h,m);await p.send('Emulation.setTouchEmulationEnabled',{enabled:m});await p.open(juego);await sleep(3000);
    const pulsa=async()=>{const [x,y]=await p.ev("(()=>{const b=document.querySelector('.as-panel .choices button');b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");m?(await p.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]}),await p.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})):await p.click(x,y);};
    const abre=async id=>{await p.ev(`qa.mision('${id}')`);await sleep(300);await p.ev("qa.menu('next')");await sleep(700);};
    for(const id of Object.keys(ASAMBLEAS)){
      const sigue=ORDEN[ORDEN.indexOf(id)+1],fallos=[],huella="document.querySelector('.as-hoja:not(.rota)')?.textContent+document.querySelector('.as-panel')?.textContent";let q=0;
      await abre(id);ok(n+' '+id+' se abre',await p.ev('qa.modo')==='asamblea');
      for(;q<200&&await p.ev("!!document.querySelector('#asamblea')");q++){
        const d=JSON.parse(await p.ev("JSON.stringify((q=>({alto:q.scrollHeight-q.clientHeight,ancho:q.scrollWidth-q.clientWidth,chicos:[...document.querySelectorAll('#asamblea button')].filter(b=>b.offsetWidth<44||b.offsetHeight<44).length}))(document.querySelector('.as-panel')))"));
        if(d.alto>1||d.ancho>1||d.chicos)fallos.push(q+':'+JSON.stringify(d));
        if(fuera){await sleep(330);await p.shot(fuera+n+'-'+id+'-'+String(q).padStart(2,'0')+'.jpg');}const antes=await p.ev(huella);await pulsa();await sleep(80);
        if(await p.ev(huella)===antes){fallos.push(q+': no avanza');break;}
      }
      ok(n+' '+id+' cabe entera',!fallos.length,fallos.join(' '));await sleep(300);ok(n+' '+id+' lleva a '+sigue,await p.ev('qa.modo+qa.s.level')==='juego'+sigue);
      await abre(id);await pulsa();await sleep(100);const hoja=await p.ev("document.querySelector('.as-hoja:not(.rota) b').textContent");await p.open(juego);await sleep(3000);await p.press('continue');await sleep(300);
      ok(n+' '+id+' se retoma',await p.ev("document.querySelector('.as-hoja b')?.textContent")===hoja);await p.tap('Escape');await sleep(300);ok(n+' '+id+' se salta',await p.ev('qa.modo+qa.s.level')==='juego'+sigue);
    }
    ok(n+' sin errores',!p.errors.length,p.errors[0]);
  }catch(e){ok(n+': '+e.message,false);}finally{await p.close();}
}));
process.exit(mal?1:0);
