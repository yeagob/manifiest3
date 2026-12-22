import {createRequire} from 'node:module';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const modules=path.resolve(process.env.MANIFIEST_DEPS||'node_modules');
const {chromium}=createRequire(path.join(modules,'../package.json'))('playwright');
const mode=process.argv[2]||'play',debug=process.env.MANIFIEST_RAW!=='1';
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
 }else if(mode==='play'){
  await tap('m');await click('[data-act=call]');assert.equal((await read()).people,7);
  await tap('e');assert((await read()).people>=8);
  await tap('q');await wait(()=>window.readMarch().people>=10);
  await tap('2');
  await tap('Tab');await page.waitForTimeout(1150);
  let loc=await read();console.log('First tactical',await brief());
  await page.mouse.click(loc.target.x+3,loc.target.y+8);
  await wait(()=>window.readMarch().phase===1);await tap('m');await click('[data-act=call]');await snap('avenida');
  await wait(()=>window.readMarch().phase===2);await tap('m');await click('[data-act=call]');
  loc=await brief();assert.deepEqual(loc.contacts,[true,true,true]);
  await wait(()=>window.readMarch().inside>=10);await snap('plaza');await tap('f');
  await wait(()=>window.readMarch().held>1);await tap('Tab');await page.waitForTimeout(650);await snap('pancartas');
  await wait(()=>window.readMarch().won);await snap('final');await brief();
  await click('[data-act=restart]');await tap('e');await tap('Escape');await click('[data-act=save]');
  const initially=await read();await page.reload();await click('#resume');assert.equal((await read()).people,initially.people);
  await tap('Tab');await page.waitForTimeout(900);loc=await read();
  const p=loc.peopleScreen[1];await page.mouse.move(p.x-10,p.y-10);await page.mouse.down();await page.mouse.move(p.x+10,p.y+10,{steps:5});await page.mouse.up();
  const selected=await read();assert(selected.selected.includes(p.id));await click('#inspect');await click('[data-act=control]');assert.equal((await read()).who,'Marcos');
  console.log('Save/load and transfer: passed');
 } else if(mode==='normal'){
  await click('#music');await click('#phone');await click('[data-act=call]');await click('#interact');await page.waitForTimeout(2500);await snap('sin-instrumentacion');
 }
 if(errors.length)throw Error(errors.join('\n'));console.log(mode,'OK');
}finally{await browser.close();}
