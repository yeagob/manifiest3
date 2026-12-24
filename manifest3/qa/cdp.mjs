import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const CHROME=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe';
export const sleep=t=>new Promise(r=>setTimeout(r,t));
export async function launch(w=1440,h=850,extra=[]){
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'manifest3-'));
  const proc=spawn(CHROME,['--headless=new','--remote-debugging-port=0','--user-data-dir='+dir,'--no-first-run','--mute-audio','--window-size='+w+','+h,'--disable-background-timer-throttling','--disable-renderer-backgrounding','--lang=es','--accept-lang=es-ES',...extra,'about:blank'],{stdio:['ignore','ignore','pipe']});
  const url=await new Promise((ok,no)=>{let b='';const t=setTimeout(()=>no(Error('Chrome no responde')),15000);proc.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);if(m){clearTimeout(t);ok(m[0]);}});});
  const list=await (await fetch('http://'+new URL(url).host+'/json')).json();
  const ws=new WebSocket(list.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const wait=new Map(),errors=[],requests=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=wait.get(m.id);wait.delete(m.id);m.error?p.no(Error(m.error.message)):p.ok(m.result);}
    else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
    else if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(JSON.stringify(m.params.args.map(a=>a.value)));
    else if(m.method==='Network.requestWillBeSent'&&/^https?:/.test(m.params.request.url))requests.push(m.params.request.url);};
  const send=(method,params={})=>new Promise((ok,no)=>{wait.set(++id,{ok,no});ws.send(JSON.stringify({id,method,params}));});
  await send('Runtime.enable');await send('Page.enable');await send('Network.enable');
  const size=(w,h,mobile=false)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile});await size(w,h);
  const ev=async x=>{const r=await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||'eval');return r.result.value;};
  const K={Tab:9,Escape:27,Space:32,ShiftLeft:16};
  const kc=c=>K[c]||(c.startsWith('Key')?c.charCodeAt(3):c.startsWith('Digit')?c.charCodeAt(5):0);
  const down=c=>send('Input.dispatchKeyEvent',{type:'keyDown',code:c,key:c,windowsVirtualKeyCode:kc(c)}),up=c=>send('Input.dispatchKeyEvent',{type:'keyUp',code:c,key:c,windowsVirtualKeyCode:kc(c)});
  const tap=async c=>{await down(c);await up(c);};
  const mouse=(type,x,y,button='left',n=1)=>send('Input.dispatchMouseEvent',{type,x,y,button,buttons:type==='mouseReleased'?0:button==='left'?1:2,clickCount:n});
  const click=async(x,y,b='left')=>{await mouse('mousePressed',x,y,b);await mouse('mouseReleased',x,y,b);};
  const drag=async(x,y,u,v)=>{await mouse('mousePressed',x,y);for(let i=1;i<=5;i++)await mouse('mouseMoved',x+(u-x)*i/5,y+(v-y)*i/5);await mouse('mouseReleased',u,v);};
  const press=async a=>{const r=await ev(`(()=>{const b=[...document.querySelectorAll('#modal [data-a="${a}"]'),...document.querySelectorAll('[data-a="${a}"]')].find(b=>b.offsetParent&&!b.disabled);if(!b)return null;b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);if(!r)throw Error('Sin botón '+a);await click(...r);};
  const shot=async f=>{const r=await send('Page.captureScreenshot',{format:'jpeg',quality:88});await fs.mkdir(path.dirname(f),{recursive:true});await fs.writeFile(f,Buffer.from(r.data,'base64'));};
  const until=async(x,t=20000)=>{const e=Date.now()+t;while(Date.now()<e){if(await ev(x))return true;await sleep(60);}throw Error('Sin cumplir: '+x+' · '+await ev('JSON.stringify({m:qa.modal,st:qa.s.stage,x:qa.s.people.find(p=>p.id===qa.s.ctrl).x,ev:qa.s.ev,log:qa.s.log.slice(0,3).map(l=>l.text)})'));};
  const open=async(f='Jugar.html',h='#qa')=>{await send('Page.navigate',{url:'about:blank'});await send('Page.navigate',{url:pathToFileURL(path.join(root,f)).href+h});await sleep(700);};
  const close=async()=>{try{await Promise.race([send('Browser.close'),sleep(1500)]);}catch{}proc.kill();await sleep(300);await fs.rm(dir,{recursive:true,force:true}).catch(()=>{});};
  return {send,ev,tap,down,up,click,drag,press,shot,until,open,close,size,errors,requests,mouse};
}
