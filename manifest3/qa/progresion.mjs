import path from 'node:path';import {launch,root,sleep} from './cdp.mjs';
const b=await launch(1440,850),N={'g1-andar':'andar','g4b-pedir':'pedir','g3b-etiqueta':'llevar','g5-llegar':'llegar','g6-parar':'parar','g6b-pedir':'cantar','g7-cancion':'cancion','g8-fin':'final',misiones:'misiones',m1:'movil-inicio','m-papel':'movil-papel','m-compas':'movil-compas','m-cordon':'movil-cordon'},foto=async n=>N[n]&&b.shot(path.join(process.argv[3]||path.join(root,'docs/capturas/progresion'),N[n]+'.jpg'));
await b.open(process.argv[2]||'Jugar.html');await sleep(3500);await b.press('new');await sleep(200);await b.press('introSkip');await sleep(1500);
const est=()=>b.ev("JSON.stringify([qa.s.level,qa.s.stage,document.querySelector('#objetivo').innerText,[...document.querySelectorAll('#acciones button')].map(e=>e.innerText),[...document.querySelectorAll('.senalado')].map(e=>e.dataset.a),document.querySelector('#senal').hidden])");
await sleep(2500);
const paso=async n=>{await sleep(500);console.log(n,await est());await foto(n);};
await paso('g1-andar');await b.down('KeyD');await sleep(1200);await b.up('KeyD');
await b.ev("(()=>{const s=qa.s,a=qa.lead(s),m=s.people.find(p=>p.id==='monica');a.x=m.x-1;a.y=m.y;a.ord='sola'})()");await paso('g2-hablar');
await b.press('hablar');await sleep(1200);await foto('g2c-ojos');await b.press('ojos:habla:monica');await sleep(1400);console.log(await b.ev('qa.modal'));await foto('g2b-historia');await b.press('dejar');await sleep(700);await paso('g3-llevar');
await b.ev("qa.P.accion('tocar:monica')");await paso('g3b-etiqueta');await b.press('llevar:monica');await paso('g4-vamos');
await b.press('pedir');await paso('g4b-pedir');await b.press('grito:vamos');await sleep(6000);await paso('g5-llegar');
await b.ev("(()=>{const s=qa.s,c=s.blocks[0],d=63-c.x;c.x=63;for(const p of s.people)if(p.role==='mani'){p.x+=d;p.ox=p.x}})()");await sleep(3500);await paso('g6-parar');await b.press('pedir');await sleep(300);await b.press('grito:parad');await sleep(5000);
for(let n=0;n<3;n++){await b.press('pedir');if(n===1)await paso('g6b-pedir');else await sleep(300);await b.press('grito:consigna|'+n);await sleep(9000);if(n===2)await paso('g7-cancion');await sleep(n===2?11000:8000);}
console.log(await b.ev('qa.modal'));await foto('g8-fin');await b.press('next');await sleep(2500);await paso('v1');
await b.ev("qa.menu('misiones')");await sleep(400);await foto('misiones');
await b.size(390,844,true);await sleep(500);await b.ev("qa.mision('gatos')");await sleep(2500);await b.ev("qa.v.tactil=true");await paso('m1');
for(const l of ['papel','compas','cordon']){await b.ev(`qa.mision('${l}')`);await sleep(400);await b.ev("qa.s.ev&&qa.P.accion('ans:0')");await sleep(1500);await paso('m-'+l);}
console.log(b.errors.slice(0,5));await b.close();
