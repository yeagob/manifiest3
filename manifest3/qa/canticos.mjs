import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {launch,sleep,root} from './cdp.mjs';
import {cantico} from '../src/coro.js';
const archivo=process.argv[2]||'prueba.html',parte=process.argv[3]||'pc',out=root+'/docs/capturas/editor',dir=await fs.mkdtemp(path.join(os.tmpdir(),'canticos-')),wav=dir+'/voz.wav';
{const c=cantico('¡EL BARRIO NO SE VENDE!','una',2);for(const p of c.partes)p();const n=c.sr*4,b=Buffer.alloc(44+n*2);b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(c.sr,24);b.writeUInt32LE(c.sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<Math.min(c.datos.length,n-c.sr/2);i++)b.writeInt16LE(Math.round(c.datos[i]*20000),44+(i+c.sr/2)*2);await fs.writeFile(wav,b);}
const movil=parte==='movil',p=await launch(...(movil?[390,844]:[1440,850]),['--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture='+wav,...(parte==='negado'?['--deny-permission-prompts']:['--use-fake-ui-for-media-stream'])]);if(movil)await p.size(390,844,true);
let mal=0;const exige=(t,v)=>{console.log((v?'✓ ':'✗ ')+parte+', '+t);if(!v)mal++;};
const e=a=>'[data-e="'+a+'"]',toca=async(q,n=0)=>{const r=await p.ev(`(()=>{const b=[...document.querySelectorAll(${JSON.stringify('#editor '+q)})].filter(b=>!b.disabled&&b.offsetParent).at(${n});if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);if(!r)throw Error('No está '+q);await p.click(...r);await sleep(90);};
const hasta=async(x,t=15000)=>{const f=Date.now()+t;while(Date.now()<f){if(await p.ev(x))return true;await sleep(80);}return false;},hay=q=>`!!document.querySelector(${JSON.stringify('#editor '+q)})`;
const doc=()=>p.ev("Object.values(JSON.parse(localStorage['manifest3:manis']||'{}')).sort((a,b)=>b.fecha-a.fecha)[0]?.doc"),guardadas=()=>p.ev("new Promise(f=>{const q=indexedDB.open('manifest3',1);q.onupgradeneeded=()=>q.result.createObjectStore('voces');q.onsuccess=()=>{const r=q.result.transaction('voces').objectStore('voces').getAllKeys();r.onsuccess=()=>{q.result.close();f(r.result);};};})");
const medir=ms=>p.ev(`(async()=>{const {contexto:x,canal}=qa.sonido.estado();window.oye??=(()=>{const a=x.createAnalyser();a.fftSize=2048;canal.final.connect(a);return a;})();const d=new Float32Array(2048);let e=0,n=0,m=0;const f=performance.now()+${ms};while(performance.now()<f){oye.getFloatTimeDomainData(d);for(const v of d){e+=v*v;m=Math.max(m,Math.abs(v));}n+=d.length;await new Promise(r=>setTimeout(r,40));}return [20*Math.log10(Math.sqrt(e/n)+1e-6),m];})()`);
const chico=()=>p.ev(`[...document.querySelectorAll('#editor main button,#editor main input')].filter(b=>b.offsetParent&&!b.classList.contains('enlace')).map(b=>[b.getBoundingClientRect(),b.dataset.e||b.dataset.c]).filter(([r])=>r.height<43.5||r.right>innerWidth+1).map(([r,n])=>n).concat(document.documentElement.scrollWidth>innerWidth?['desborda']:[])`);
const graba=async(ms,foto)=>{await toca('[data-e^="grabaVoz:"]');if(!await hasta(hay('.medidor')))throw Error('no graba: '+await p.ev("document.querySelector('#editor main').textContent"));await sleep(ms);if(foto)await p.shot(foto);};
try{
  await p.open(archivo);await hasta("window.qa&&qa.modo==='menu'");await p.click(3,3);await hasta("qa.sonido.estado().contexto?.state==='running'");
  await p.ev("qa.menu('editor')");await sleep(200);await toca(e('nueva:barrio:valencia'));await toca('main '+e('ver:canticos'));await toca(e('cantico'));
  if(parte==='negado'){
    await toca('[data-e^="grabaVoz:"]');exige('sin permiso lo explica y deja repetir',await hasta("/permiso/.test(document.querySelector('#editor .nota')?.textContent)")&&await p.ev(hay('[data-e^="grabaVoz:"]')));
    await p.ev("Object.defineProperty(navigator,'mediaDevices',{value:undefined,configurable:true});0");await toca('[data-e^="grabaVoz:"]');exige('sin página segura lo explica',await hasta("/página segura/.test(document.querySelector('#editor .nota')?.textContent)"));
  }else{
    await p.ev(`(()=>{const i=document.querySelector('[data-c="@cantico.0"]');i.value='¡el barrio no se vende!';i.dispatchEvent(new Event('change',{bubbles:true}))})()`);exige('guarda la letra',(await doc()).nivel.canticos[0].text==='EL BARRIO NO SE VENDE');
    await graba(1500);exige('se ve que oye',await p.ev("new Promise(f=>{let m=0;const t=setInterval(()=>{m=Math.max(m,+document.querySelector('#editor .medidor i')?.style.transform.slice(7,-1)||0);},50);setTimeout(()=>{clearInterval(t);f(m>.2);},1800);})"));await hasta("+document.querySelector('#editor .medidor i').style.transform.slice(7,-1)>.45",3000);await p.shot(out+(movil?'/movil-grabar.jpg':'/grabar.jpg'));
    const c=await chico();exige('grabando, todo se puede tocar'+(c.length?': '+c.join(' '):''),!c.length);await toca(e('paraVoz'));exige('guarda la voz',await hasta(hay('.niveles')));const voz=(await doc()).nivel.canticos[0].voz;exige('en el dispositivo y fuera de la mani',(await guardadas()).includes(voz)&&JSON.stringify(await doc()).length<20000);
    const n=[];for(const k of ['pocos','muchos','todos']){await toca(e('ensaya:0:'+k));await sleep(3500);const m=await medir(2800);n.push(m[0]);console.log('  '+k+' '+m[0].toFixed(1)+' dB, pico '+m[1].toFixed(2));if(k==='todos')await p.shot(out+(movil?'/movil-cantico.jpg':'/cantico.jpg'));}
    exige('cada nivel suena más que el anterior',n[1]>n[0]+1.5&&n[2]>n[1]+1.5);await toca(e('ensaya:0:todos'));await sleep(900);
    const d=await chico();exige('con la voz hecha, todo se puede tocar'+(d.length?': '+d.join(' '):''),!d.length);
    if(movil){await p.size(844,390,true);await sleep(300);const h=await chico();exige('tumbado, todo se puede tocar'+(h.length?': '+h.join(' '):''),!h.length);}
    else{
      await graba(900);await toca(e('dejaVoz'));exige('cancelar conserva la anterior',(await doc()).nivel.canticos[0].voz===voz&&await p.ev(hay('.niveles')));
      await toca(e('quitaCantico:0'));exige('se quita',!(await doc()).nivel.canticos);await toca(e('deshacer'));exige('y deshacer lo devuelve',(await doc()).nivel.canticos[0].voz===voz);
      await toca(e('salir'));const id=(await doc()).id;await toca(e('compartir:'+id));exige('al compartir avisa de que la voz no viaja',await p.ev("/no se comparten/.test(document.querySelector('#editor .hoja').textContent)"));await toca(e('cierra'));
      await toca(e('editar:'+id));await toca('header '+e('probar'));await hasta("qa.modo==='juego'");await p.ev('qa.P.cerrar();qa.s.ev=null;0');exige('prepara los niveles al jugar',await hasta("['sola','pocos','muchos','todos'].every(k=>qa.sonido.estado().frases.some(([q,v])=>v&&q==='voz:"+voz+":'+k))",40000));
      await p.ev("window.fija=setInterval(()=>{qa.s.ev=null;for(const b of qa.s.blocks){b.chant='¡EL BARRIO NO SE VENDE!';b.ct=30;}},30);0");await sleep(4500);const m=await medir(2500);exige('la mani lo canta ('+m[0].toFixed(1)+' dB, pico '+m[1].toFixed(2)+')',m[0]>-30&&m[1]<1);await p.shot(dir+'/calle.jpg');
      await p.ev("clearInterval(fija);qa.menu('menu');0");await p.open(archivo);await hasta("window.qa&&qa.modo==='menu'");await p.click(3,3);await sleep(400);await p.ev("qa.menu('continue');0");exige('al seguir una partida guardada también suena tu voz',await hasta("qa.sonido.estado().frases.some(([q,v])=>v&&q==='voz:"+voz+":todos')",40000));
      await p.ev("qa.menu('menu');qa.menu('editor');0");await sleep(200);await toca(e('borrar:'+id));await toca(e('borrarSi:'+id));await sleep(300);exige('al borrar la mani se borra la voz',!(await guardadas()).length);
    }
  }
  exige('sin errores ni red'+(p.errors[0]?': '+p.errors[0].slice(0,200):''),!p.errors.length&&!p.requests.length);
}catch(x){await p.shot(dir+'/fallo.jpg');console.log('✗ '+parte+': '+x.message+' · '+dir+'/fallo.jpg',p.errors.slice(0,2));mal++;}finally{await p.close();}
if(!mal)await fs.rm(dir,{recursive:true,force:true});process.exit(mal?1:0);
