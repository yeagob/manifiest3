import path from 'node:path';import {launch,root,sleep} from './cdp.mjs';
const b=await launch(1440,850),N={'g1-andar':'andar','g3b-pedir':'pedir','g5b-etiqueta':'llevar','g7b-baile':'bailar','g8-fin':'final',misiones:'misiones',m1:'movil-inicio','m-papel':'movil-papel','m-compas':'movil-compas','m-cordon':'movil-cordon'},foto=async n=>N[n]&&b.shot(path.join(root,'docs/capturas/progresion',N[n]+'.jpg'));
await b.open(process.argv[2]||'Jugar.html');await sleep(3500);await b.press('new');await sleep(200);await b.press('introSkip');await sleep(1500);
const est=()=>b.ev("JSON.stringify([qa.s.level,qa.s.stage,document.querySelector('#objetivo').innerText,[...document.querySelectorAll('#acciones button')].map(e=>e.innerText),[...document.querySelectorAll('.senalado')].map(e=>e.dataset.a),document.querySelector('#senal').hidden])");
const paso=async n=>{await sleep(500);console.log(n,await est());await foto(n);};
await paso('g1-andar');await b.down('KeyD');await sleep(1200);await b.up('KeyD');
await b.ev("(()=>{const s=qa.s,a=qa.lead(s),m=s.people.find(p=>p.id==='monica');a.x=m.x-1;a.y=m.y;a.ord='sola'})()");await paso('g2-hablar');
await b.press('hablar');await sleep(1200);await b.press('ojos:habla:monica');await sleep(1400);console.log(await b.ev('qa.modal'));await foto('g2b-historia');await b.press('ans:0');await paso('g3-vamos');
await b.press('pedir');await paso('g3b-pedir');await b.press('grito:vamos');await sleep(800);await paso('g4-volver');
await b.press('volver');await paso('g5-llevar');await b.ev("qa.P.accion('tocar:carmen')");await paso('g5b-etiqueta');await b.press('llevar:carmen');await paso('g6-llegar');
await b.ev("(()=>{const s=qa.s,c=s.blocks[0];c.x=71.5;for(const p of s.people)p.x+=40})()");await sleep(2500);await paso('g7-bailar');await b.press('hacer:bailar');await sleep(1500);await foto('g7b-baile');await sleep(9000);console.log(await b.ev('qa.modal'));await foto('g8-fin');await b.press('next');await sleep(2500);await paso('v1');
await b.ev("qa.menu('misiones')");await sleep(400);await foto('misiones');
await b.size(390,844,true);await sleep(500);await b.ev("qa.mision('gatos')");await sleep(2500);await b.ev("qa.v.tactil=true");await paso('m1');
for(const l of ['papel','compas','cordon']){await b.ev(`qa.mision('${l}')`);await sleep(400);await b.ev("qa.s.ev&&qa.P.accion('ans:0')");await sleep(1500);await paso('m-'+l);}
console.log(b.errors.slice(0,5));await b.close();
