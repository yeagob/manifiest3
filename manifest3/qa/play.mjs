import {launch,sleep} from './cdp.mjs';
const b=await launch(1440,850);let mal=0;const ok=(n,v)=>{console.log((v?'✔ ':'✖ ')+n);if(!v)mal++;};
const tramo=async(n,f)=>{try{await f();}catch(e){ok(n+': '+e.message,false);}};
const modal=()=>b.ev('qa.modal'),x=()=>b.ev('qa.lead(qa.s).x');
await b.open(process.argv[2]||'Jugar.html');await sleep(3500);
await tramo('partida nueva',async()=>{
  await b.press('new');await sleep(200);ok('se pregunta con quién se juega',await b.ev("document.querySelectorAll('.bando').length")===2);await b.press('bando:mani');await sleep(200);ok('la introducción se abre',await modal()==='intro');await b.press('introSkip');await sleep(600);ok('empieza con cuatro gatos',await b.ev('qa.s.level')==='gatos');
  const a=await x();await b.down('KeyD');await sleep(900);await b.up('KeyD');ok('se camina con el teclado',await x()>a+1);
});
await tramo('ventanas',async()=>{
  await b.tap('Escape');await sleep(200);ok('pausa',await modal()==='pausa');await b.press('save');await sleep(200);await b.press('close');await sleep(100);ok('guardar y seguir',!await modal());
  await b.ev('qa.menu("menu")');await sleep(400);await b.press('slots');await sleep(200);await b.press('load:0');await sleep(500);ok('cargar',await b.ev('qa.modo+qa.s.level')==='juegogatos');
});
await tramo('todas las misiones',async()=>{for(const id of ['vispera','papel','compas','leccion','corro','cuidar','directo','tapadas','desalojo','cordon','grande']){
  await b.ev(`qa.mision('${id}')`);await sleep(300);await b.ev("qa.s.ev&&qa.P.accion('ans:0')");let bien=false;for(const fin=Date.now()+12000;!bien&&Date.now()<fin;){await sleep(300);bien=await b.ev('qa.s.time>.3&&qa.s.people.every(p=>Number.isFinite(p.x+p.y))&&qa.escena.medidas().personas>10');}ok(id+' avanza y se dibuja',bien);}});
await tramo('campaña de la policía',async()=>{for(const id of ['poligatos','polivispera','polipapel','policompas','turno','polidesalojo']){
  await b.ev(`qa.mision('${id}')`);await sleep(500);const previa=await b.ev("!!document.querySelector('.previa')");await b.ev("document.querySelector('[data-b=saltar]')?.click()");await sleep(500);await b.ev("document.querySelector('[data-a=\"turno:empieza\"]')?.click()");let bien=false;for(const fin=Date.now()+12000;!bien&&Date.now()<fin;){await sleep(300);bien=await b.ev('qa.s.mando.listo&&qa.s.time>.3');}ok(id+' se prepara y empieza',previa&&bien);}await b.ev("qa.mision('gatos')");await sleep(600);});
await tramo('ficha',async()=>{await b.tap('KeyC');await sleep(200);ok('ver a quien se lleva',await modal()==='ficha');await b.tap('Escape');});
await tramo('móvil',async()=>{for(const [w,h] of [[390,844],[844,390]]){await b.size(w,h,true);await sleep(600);ok(w+'×'+h+' sin desbordar',await b.ev('document.documentElement.scrollWidth<=innerWidth'));}});
await tramo('editor',async()=>{await b.ev("qa.menu('editor')");await sleep(600);ok('el editor se abre',await b.ev("!!document.querySelector('#editor')"));});
ok('sin errores'+(b.errors.length?': '+b.errors[0].slice(0,300):''),!b.errors.length);ok('sin peticiones de red',!b.requests.length);
await b.close();process.exit(mal?1:0);
