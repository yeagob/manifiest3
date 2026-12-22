import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {launch,sleep} from './cdp.mjs';
import {arrancar} from '../servidor/local.mjs';
const datos=await fs.mkdtemp(path.join(os.tmpdir(),'manifest3-datos-')),s=await arrancar({puerto:0,datos}),a=await launch(1280,800),b=await launch(390,844);
const exige=(t,v)=>{console.log((v?'✓ ':'✗ ')+t);if(!v)process.exitCode=1;return v;};
const ir=async(p,u)=>{await p.send('Page.navigate',{url:'about:blank'});await p.send('Page.navigate',{url:u});await sleep(1300);};
const pulsa=(p,q)=>p.ev(`(()=>{const b=document.querySelector(${JSON.stringify(q)});if(!b)return false;b.click();return true})()`);
const texto=(p,q)=>p.ev(`document.querySelector(${JSON.stringify(q)})?.textContent||''`);
const espera=async(p,x,t=6000)=>{const f=Date.now()+t;while(Date.now()<f){if(await p.ev(x))return true;await sleep(80);}return false;};
const perfil=(p,apodo)=>p.ev(`fetch('/api/manifiest',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+localStorage['manifest3:clave']},body:JSON.stringify({o:'perfil',perfil:{apodo:${JSON.stringify(apodo)}}})}).then(r=>r.ok)`);
try{
  await ir(a,s.url+'/#qa');await pulsa(a,'[data-a=editor]');await sleep(200);await pulsa(a,'[data-e="nueva:varios:valencia"]');await pulsa(a,'[data-e="salir"]');
  await pulsa(a,'[data-e^="compartir:"]');exige('sale el botón de publicar',await a.ev("!!document.querySelector('[data-e^=\"publicar:\"]')"));
  await espera(a,"document.querySelector('#ed-codigo')?.value.startsWith('MANI1.')");await pulsa(a,'[data-e^="publicar:"]');
  exige('sin perfil lo explica',await espera(a,"/perfil/.test(document.querySelector('.nota')?.textContent)"));
  exige('se crea el perfil',await perfil(a,'Tinta'));await pulsa(a,'[data-e^="publicar:"]');
  exige('da un enlace',await espera(a,"/#mani=/.test(document.querySelector('#ed-codigo').value)"));
  const enlace=await a.ev("document.querySelector('#ed-codigo').value");console.log('  '+enlace.replace(s.url,''),'·',await texto(a,'.nota'));
  await pulsa(a,'[data-e=cierra]');await pulsa(a,'[data-e="lugar:campanas"]');await pulsa(a,'[data-e=nuevaCampana]');await pulsa(a,'[data-e^="paso:c-"]');await pulsa(a,'[data-e=salir]');await pulsa(a,'[data-e^="compartir:"]');
  await espera(a,"document.querySelector('#ed-codigo')?.value.startsWith('MANI1.')");await pulsa(a,'[data-e^="publicar:"]');exige('publica también una campaña',await espera(a,"/#mani=/.test(document.querySelector('#ed-codigo').value)"));
  await b.size(390,844,true);await ir(b,s.url+'/');await ir(b,enlace);
  exige('quien llega nuevo elige antes su apodo',await b.ev("(()=>{const i=document.querySelector('input[type=text],input:not([type])');if(!i)return false;i.value='Rodillo';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));const k=[...document.querySelectorAll('button')].find(q=>q.textContent.trim()==='Continuar');k?.click();return !!k})()"));await espera(b,"/Tres grupos, una mani/.test(document.body.innerText)");
  const t=await b.ev('document.body.innerText');if(!exige('otra persona abre el enlace y ve la mani',/Tres grupos, una mani/.test(t)))console.log(t.slice(0,500));
  exige('sin errores',!a.errors.length&&!b.errors.length);console.log(a.errors.concat(b.errors).slice(0,3).join('\n'));
}finally{await Promise.race([Promise.all([a.close(),b.close()]),sleep(4000)]);await s.cerrar();await fs.rm(datos,{recursive:true,force:true}).catch(()=>{});process.exit();}
