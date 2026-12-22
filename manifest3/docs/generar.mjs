import fs from 'node:fs/promises';
import path from 'node:path';
import {launch,root,sleep} from '../qa/cdp.mjs';
import {bundle} from '../build.mjs';
import * as G from '../src/sim.js';
import {bot} from '../tests/bot.js';
const what=process.argv[2]||'pdf',docs=path.join(root,'docs');
const p=await launch(1456,819);
const get=(id,extra=0,level='primerdia')=>{const s=G.newGame(level);bot(s,'calma',300,s=>G.stage(s)?.id===id&&s.stageT>extra&&!s.ev&&!s.talk);return s;};
const put=s=>p.ev('qa.play('+JSON.stringify(G.save(s))+')');
const clean=on=>p.ev(`qa.v.clean=qa.v.photo=${on};document.querySelector('#hud').style.visibility='${on?'hidden':'visible'}'`);
const img=n=>p.shot(path.join(docs,'img',n+'.jpg'));
try{
  if(what==='img'){
    await p.open();
    const plaza=get('protesta',2);G.mani(plaza).forEach(q=>{q.pose='chant';q.raised=true;});
    const market=get('huella');for(let i=0;i<60;i++)G.step(market,{x:1,y:0});const ave=get('avenida');for(let i=0;i<330;i++)G.step(ave,{x:1,y:0});
    const night=get('protesta',2,'vispera');G.mani(night).forEach(q=>{q.pose='chant';q.raised=true;});
    for(const [n,s] of [['plaza',plaza],['mercado',market],['avenida',ave],['vispera',night]]){s.speech=[];s.ev=null;await put(s);await clean(true);await sleep(900);await img(n);}
    const c=get('huella');c.speech=[];await put(c);await clean(true);await sleep(800);await img('calle');await p.tap('Tab');await sleep(900);await img('tactica');await p.tap('Tab');await clean(false);await sleep(800);await img('hud');
    c.people.find(q=>q.id==='monica').known=2;await put(c);await p.ev("qa.s.people.find(p=>p.id==='monica').faced=true");await p.tap('KeyL');await p.press('ficha:monica');await sleep(300);await img('ficha');
    const d=get('huella');const f=G.get(d,'vicente');f.doubt=20;f.doubtWhy='noise';d.ev={k:'calm',id:'vicente',opts:['police','noise','time']};await put(d);await sleep(700);await img('duda');
    const e=get('carga',1);for(let i=0;i<1500&&!e.ended;i++){if(e.ev)G.answer(e,0);else G.step(e);if(i%40===0)G.order(e,G.mani(e).every(q=>q.pose==='sit')?'x':'sit');}
    const last=get('carga',1);last.final.t=21.9;last.final.go=true;await put(last);await sleep(1200);await p.press('ans:0');await p.until('qa.modal==="front"');await sleep(300);await img('portada');
  } else {
    const css=await fs.readFile(path.join(docs,'biblia.css'),'utf8'),js=await bundle('biblia.js');
    await fs.writeFile(path.join(docs,'biblia-de-arte.html'),'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>MANIFIEST! · Biblia de arte</title><style>'+css+'</style></head><body><main></main><script>"use strict";(()=>{'+js+'})();</script></body></html>');
    await p.open('docs/biblia-de-arte.html','');await p.until('window.ready&&[...document.images].every(i=>i.complete&&i.naturalWidth)');
    const bad=await p.ev("[...document.querySelectorAll('section')].map((s,i)=>[i+1,Math.max(...[...s.children].filter(c=>c.tagName!=='FOOTER').map(c=>c.getBoundingClientRect().bottom))-s.getBoundingClientRect().bottom]).filter(([,o])=>o>-46)");
    const r=await p.send('Page.printToPDF',{printBackground:true,preferCSSPageSize:true});await fs.writeFile(path.join(docs,'Manifiest-biblia-de-arte.pdf'),Buffer.from(r.data,'base64'));
    if(process.argv[3]){const n=await p.ev("document.querySelectorAll('section').length");for(let i=0;i<n;i++){await p.ev(`document.querySelectorAll('section')[${i}].scrollIntoView()`);await p.shot(process.argv[3]+'/b'+String(i+1).padStart(2,'0')+'.jpg');}}
    console.log('desbordes',JSON.stringify(bad),'errores',p.errors);
  }
}finally{await p.close();}
