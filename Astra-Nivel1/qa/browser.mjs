import {createRequire} from 'node:module';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const modules=path.resolve(process.env.MANIFIEST_DEPS||'node_modules');
const {chromium}=createRequire(path.join(modules,'../package.json'))('playwright');
const mode=process.argv[2]||'smoke',debug=process.env.MANIFIEST_RAW!=='1';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const errors=[];
try{
 const page=await browser.newPage({viewport:{width:1440,height:850},deviceScaleFactor:1});
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push('Unexpected request: '+req.url());});
 const snap=async (name)=>{if(process.env.MANIFIEST_NO_SHOTS==='1')return;await page.screenshot({path:'qa/'+name+'.jpg',quality:90});};
 const read=()=>page.evaluate(()=>window.readMarch?.());
 const wait=async exp=>await page.waitForFunction(exp,null,{timeout:55000});
 const tap=key=>page.keyboard.press(key);
 const click=selector=>page.locator(selector).click({timeout:8000});
 const open=()=>page.goto(pathToFileURL(path.resolve('Jugar.html')).href+(debug?'#qa':''));
 await open();await page.waitForTimeout(600);
 await snap('portada');
 console.log('Initial',errors,await page.locator('#boot').textContent());
 if(errors.length)throw Error(errors.join('\n'));
 await click('#start');await page.waitForTimeout(1100);await snap('calle');
 const brief=async()=>{const {peopleScreen,...out}=await read();console.log(JSON.stringify(out));return out;};
 if(debug)await brief();
 if(mode==='smoke'){
  await tap('Tab');await page.waitForTimeout(900);await snap('mapa');
  await tap('m');await snap('movil');await tap('Escape');
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(600);await snap('movil-mapa');
  await tap('Tab');await page.waitForTimeout(700);await snap('movil-calle');
  await tap('Escape');await click('[data-act=menu]');await page.waitForTimeout(700);await snap('movil-portada');
 } else if(mode==='play'||mode==='tension'){
  const tense=mode==='tension';
  const photo=name=>snap((tense?'tension-':'paz-')+name);
  const choose=name=>click('[data-act='+name+']');
  const contact=async phase=>{await tap('m');await choose('call');assert((await read()).contacts[phase]);};
  try{
   await contact(0);await tap('e');await tap('q');await tap('b');await tap('2');
   await wait(()=>window.readMarch().people>=10);
   await page.waitForTimeout(300);await photo('baile');
   if(tense){await page.keyboard.down('w');}
   else{
    await tap('Tab');await page.waitForTimeout(1400);
    const {target}=await read();await page.mouse.click(target.x,target.y);
   }
   await wait(()=>window.readMarch().phase===1);
   if(!tense)await contact(1);
   await wait(()=>window.readMarch().z<60);
   if(tense){
    await page.keyboard.up('w');
    for(const act of ['paint','fire','face']){
     await tap('x');await choose('act_'+act);
     if(act!=='paint')await choose('yes_'+act);
     await page.waitForTimeout(1450);await photo(act);
     await wait(()=>!window.readMarch().shot);
     assert((await read())[act]);
    }
    await page.keyboard.down('w');
   }else await photo('mercado');
   await wait(()=>window.readMarch().phase===2);
   if(!tense)await contact(2);
   await wait(()=>window.readMarch().open==='line');await page.keyboard.up('w');
   await page.waitForTimeout(940);await photo('cordon');
   const step=await brief();assert(step.people>=10);
   await choose(tense?'line_shout':'line_quiet');
   await page.waitForTimeout(1600);await photo('apertura');
   await wait(()=>window.readMarch().opening===0);
   if(tense)await page.keyboard.down('w');
   await wait(()=>window.readMarch().phase===3);
   if(!tense)await contact(3);
   await wait(()=>window.readMarch().z<=-47);await page.keyboard.up('w');
   await tap('f');await wait(()=>window.readMarch().held>1);
   await photo('pancartas');await wait(()=>window.readMarch().cine);
   await wait(()=>window.readMarch().coda>3.85);await photo('dispersion');
   await wait(()=>window.readMarch().coda>7.5);await photo('despues');
   await wait(()=>window.readMarch().open==='aftermath');await photo('respuesta');
   await choose(tense?'end_record':'end_friend');
   await wait(()=>window.readMarch().won);await photo('final');
   const end=await brief();assert.equal(end.open,'end');
   assert.equal(end.response,tense?'record':'friend');assert.equal(end.route,tense?'shout':'quiet');
   if(tense){assert(end.departures>=3);assert(end.affected>=4);assert(end.fire&&end.paint&&end.face);}
   else {assert.equal(end.departures,0);assert.equal(end.affected,0);assert.deepEqual(end.contacts,[true,true,true,true]);}
  }catch(error){await brief();await photo('error');throw error;}
 } else if(mode==='controls'){
  await tap('Tab');await page.waitForTimeout(1050);
  const marks=(await read()).peopleScreen;
  const mate=marks.slice(1).sort((a,b)=>Math.hypot(b.x-marks[0].x,b.y-marks[0].y)-Math.hypot(a.x-marks[0].x,a.y-marks[0].y))[0];
  await page.mouse.move(mate.x-4,mate.y-4); await page.mouse.down();
  await page.mouse.move(mate.x+4,mate.y+4,{steps:6});await page.mouse.up();
  const picked=await read();assert(picked.selected.includes(mate.id));assert(!picked.selected.includes(0));
  await click('#inspect');await click('[data-act=control]');await page.waitForTimeout(700);
  const person=await brief();assert.notEqual(person.who,'Eli');assert.equal(person.mode,'street');
  await page.keyboard.down('d');
  await wait(()=>window.readMarch().x>11.44&&window.readMarch().gait===0);
  const paused=await read();await page.waitForTimeout(650);
  const pinned=await brief();assert.equal(pinned.walk,paused.walk);assert.equal(pinned.gait,0);
  await page.keyboard.up('d');await tap('Escape');await click('[data-act=save]');
  await page.reload();await click('#resume');await page.waitForTimeout(800);
  const restored=await read();assert.equal(restored.who,person.who);assert.equal(restored.x,pinned.x);
  await tap('x');await click('[data-act=act_care]');assert((await read()).tension<restored.tension);
 } else if(mode==='normal'){
  await click('#music');await click('#phone');await click('[data-act=call]');await click('#interact');await page.waitForTimeout(2500);await snap('sin-instrumentacion');
 }
 if(errors.length)throw Error(errors.join('\n'));console.log(mode,'OK');
}finally{await browser.close();}
