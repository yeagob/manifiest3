import fs from 'node:fs/promises';
import path from 'node:path';
import {rodaje} from './camara.mjs';
import {TOMAS} from './tomas.mjs';
const [modo,salida,...ids]=process.argv.slice(2);
const lista=ids.length?ids:Object.keys(TOMAS);
await fs.mkdir(salida,{recursive:true});
for(const id of lista){
  const q=TOMAS[id];if(!q){console.log('no hay',id);continue;}
  let b;try{
    b=await rodaje({toma:q.toma});if(q.mision)await b.mision(q.mision);if(q.css)await b.ev(`{const e=document.createElement('style');e.textContent=${JSON.stringify(q.css)};document.head.append(e);}`);await b.ev(q.prep);
    const n=Math.round(q.dur*60),pone=async i=>b.ev(`{const u=${i/(n-1)},i=${i};${q.cada};avanza(1/60);}`);
    if(modo==='pose'){for(const [k,f] of [0,n>>1,n-1].entries()){await b.ev(`{const u=${f/(n-1)},i=${f};TOMA.ciego=true;for(let k=0;k<${k?n>>3:1};k++)avanza(1/15);${q.cada};TOMA.ciego=false;for(let k=0;k<3;k++){${q.cada};avanza(1/60);}}`);await b.foto(path.join(salida,id+'-'+k+'.jpg'),80);}}
    else {const d=path.join(salida,id);await fs.mkdir(d,{recursive:true});await pone(0);for(let i=0;i<n;i++){await pone(i);await b.foto(path.join(d,String(i).padStart(4,'0')+'.jpg'),95);}}
    console.log(id,'bien',b.errors[0]||'');
  }catch(e){console.log(id,'FALLA',e.message.slice(0,300));}finally{await b?.close();}
}
