import {launch,sleep} from './cdp.mjs';
const parte=process.argv[3]||'poca';
const b=await launch(1280,800);const cae=async e=>{console.log('✖ '+e.message);await b.close();process.exit(1);};process.on('uncaughtException',cae);process.on('unhandledRejection',cae);let mal=0;const ok=(n,v)=>{console.log((v?'✔ ':'✖ ')+n);if(!v)mal++;};
await b.send('Emulation.setCPUThrottlingRate',{rate:parte==='mucha'?4:1});
await b.open(process.argv[2]||'prueba.html');await b.until("window.qa&&qa.modo==='menu'");
ok('en silencio hasta el primer gesto',await b.ev('!qa.sonido.estado().contexto'));
await b.ev("window.finge={};(()=>{const o=qa.sonido.oir;qa.sonido.oir=(s,q)=>{if(!s)return o(s,q);const de=Object.fromEntries(Object.keys(finge).map(k=>[k,s[k]]));Object.assign(s,finge);if(finge.cancion)for(const b of s.blocks)b.coro=b.n;o(s,q);Object.assign(s,de);};})();0");
await b.ev(`window.costes={fotogramas:[],tandas:[0]};(()=>{const o=qa.sonido.oir,t=setTimeout;qa.sonido.oir=(...a)=>{const i=performance.now();o(...a);costes.fotogramas.push(performance.now()-i);};window.setTimeout=(f,ms,...a)=>t(ms===0?()=>{const i=performance.now();f();costes.tandas.push(performance.now()-i);}:f,ms,...a);})();0`);
await b.click(4,4);await b.until("qa.sonido.estado().contexto?.state==='running'");
await b.ev(`(()=>{const {contexto:x,canal}=qa.sonido.estado(),l={};for(const k of ['final','musica','gente','efectos','interfaz']){const a=x.createAnalyser();a.fftSize=2048;canal[k].connect(a);l[k]=a;}
  window.medir=async ms=>{const m={},d=new Float32Array(2048),f=performance.now()+ms;for(const k in l)m[k]={e:0,n:0,p:0};while(performance.now()<f){for(const k in l){l[k].getFloatTimeDomainData(d);for(const v of d){m[k].e+=v*v;m[k].p=Math.max(m[k].p,Math.abs(v));}m[k].n+=d.length;}await new Promise(r=>setTimeout(r,40));}
    return Object.fromEntries(Object.entries(m).map(([k,q])=>[k,[Math.round(20*Math.log10(Math.sqrt(q.e/q.n)+1e-6)),+q.p.toFixed(2)]]));};return 1;})()`);
const mide=async(n,ms=2500)=>{const m=await b.ev(`medir(${ms})`);console.log('  '+n.padEnd(26)+Object.entries(m).map(([k,[r,p]])=>k+' '+r+' dB ('+p+')').join('  '));return m;};
const ir=async id=>{await b.ev(`qa.mision('${id}');qa.s.ev=null;0`);await sleep(300);await b.ev('qa.s.ev&&(qa.s.ev=null);qa.P.cerrar();0');};
if(parte==='poca'){
await b.until("qa.sonido.estado().temas.includes('portada')",8000);await sleep(1500);let m=await mide('portada');ok('la portada tiene música',m.musica[0]>-40);
await ir('gatos');await b.until("qa.sonido.estado().pendientes===0",30000);await b.ev("window.mudo=setInterval(()=>{const c=qa.s?.blocks[0];if(c){c.chant='';c.ct=30;}},50);0");await sleep(3500);const pocas=await mide('diez personas');await b.ev("(()=>{const p=qa.s.people.find(p=>p.id===qa.s.ctrl);p.pose='cacerola';qa.s.eye=p.x;})();0");await sleep(1200);const una=await mide('una cacerola');ok('una cacerola se oye',una.gente[0]>pocas.gente[0]+4);
await b.ev("(()=>{const c=qa.s.blocks[0];c.noise=99;qa.s.people.filter(p=>p.b===c.id).slice(0,6).forEach(p=>p.items.push('cacerola'));})();0");await sleep(1200);const olla=await mide('cacerolada');ok('y crece con quien se suma',olla.gente[0]>una.gente[0]);
await b.ev("finge.charla={id:'monica'};0");await sleep(1500);const lejos=await mide('cacerolada, hablando');ok('al hablar la calle se aleja sin apagarse',lejos.final[0]<olla.final[0]-3&&lejos.final[0]>-45);
await b.ev("delete finge.charla;0");await sleep(1500);ok('y al acabar vuelve',Math.abs((await mide('cacerolada, al acabar')).final[0]-olla.final[0])<3);
await b.ev("(()=>{const c=qa.s.blocks[0];c.noise=0;const p=qa.s.people.find(p=>p.id===qa.s.ctrl);p.pose='';})();0");await b.ev('clearInterval(mudo);0');
for(const t of ['¡LA IMPRENTA NO SE CIERRA!','¡DE AQUÍ NO NOS MUEVEN!','¡ESTO NO ES EL FIN, ES EL PRINCIPIO!']){await b.ev(`(()=>{const c=qa.s.blocks[0];c.chant='${t}';c.ct=30;})();0`);await sleep(3000);ok('se oye '+t,(await mide('cántico',4200)).gente[0]>pocas.gente[0]+2);}
const coro=[];for(const n of [3,6,10]){await b.ev(`window.canta&&clearInterval(canta);window.canta=setInterval(()=>{const c=qa.s.blocks[0];c.coro=${n};c.chant='¡DE AQUÍ NO NOS MUEVEN!';c.ct=30;},30);0`);await sleep(4500);coro.push((await mide('cantan '+n+' de diez',5300)).gente[0]);}ok('se oye más cuanta más gente canta',coro[0]<coro[1]&&coro[1]<coro[2]);await b.ev('clearInterval(canta);delete qa.s.blocks[0].coro;0');
await b.ev("qa.hacer('grito','consigna');0");await sleep(3500);const cantan=await mide('diez personas cantan',3000);ok('al cantar se oye más a la gente',cantan.gente[0]>pocas.gente[0]+2);
await b.ev("qa.s.people.find(p=>p.id===qa.s.ctrl).pose='music';0");await sleep(1500);m=await mide('alguien pone música');ok('la música para bailar suena',m.musica[0]>-35);await b.ev("qa.s.people.find(p=>p.id===qa.s.ctrl).pose='';0");await sleep(1200);ok('y se apaga',(await mide('la quita',800)).musica[0]<-60);
await b.ev("finge.cancion={k:'plaza',fin:true,t:0,dur:24,ch:'¡DE AQUÍ NO NOS MUEVEN!'};window.reloj=setInterval(()=>{if(finge.cancion&&qa.P.activo())finge.cancion.t+=.05},50);0");await sleep(300);const sola=await mide('cántico final, una voz',1600);await b.until('finge.cancion.t>12');const todas=await mide('cántico final, todas',3000);ok('el cántico empieza en una voz y crece',sola.gente[0]>-45&&todas.gente[0]>sola.gente[0]+3);ok('sin música debajo',todas.musica[0]<-60);
await b.ev("qa.menu('escape');qa.P.accion('pausa');0");await sleep(1200);const quedan=await b.ev('qa.sonido.estado().funcion');await sleep(1500);ok('en pausa el cántico espera',await b.ev('qa.sonido.estado().funcion')===quedan);await b.ev("qa.P.cerrar();0");await sleep(1200);ok('y sigue donde iba',await b.ev('qa.sonido.estado().funcion')<quedan);await b.until('finge.cancion.t>20.2');await mide('ovación',2500);
await b.ev("delete finge.cancion;0");await sleep(1200);ok('al terminar no queda nada pendiente',await b.ev('qa.sonido.estado().funcion')===-1);
await b.ev("qa.menu('options');0");await sleep(300);ok('hay cuatro volúmenes',await b.ev("document.querySelectorAll('#modal input[data-o=general],#modal input[data-o=music],#modal input[data-o=gente],#modal input[data-o=fx]').length")===4);
await b.ev("(()=>{const i=document.querySelector('#modal input[data-o=general]');i.value=0;i.dispatchEvent(new Event('input',{bubbles:true}));})()");await sleep(600);ok('el volumen general a cero calla todo',(await mide('volumen a cero',600)).final[0]<-70);
}else{
await ir('grande');await b.until('qa.sonido.estado().pendientes===0',30000);await sleep(2500);const mucha=await mide('miles de personas',4000);ok('la multitud se oye',mucha.gente[0]>-32);
await b.ev("qa.hacer('zona','batucada');0");await sleep(3000);await mide('junto a la batucada',3000);
await b.ev("qa.s.tension=100;0");await sleep(2500);const m=await mide('carga policial',3000);ok('sin saturar',m.final[1]<1);
const c=await b.ev('costes');c.fotogramas.sort((a,b)=>a-b);console.log('  sonido, con el procesador a un cuarto: '+c.fotogramas[c.fotogramas.length>>1].toFixed(2)+' ms por fotograma de media, '+c.fotogramas.at(-Math.ceil(c.fotogramas.length/100)).toFixed(1)+' ms en el 1 % peor; al preparar sonidos, tandas de hasta '+Math.max(...c.tandas).toFixed(0)+' ms');
}
ok('sin errores'+(b.errors.length?': '+b.errors[0].slice(0,300):''),!b.errors.length);await b.close();process.exit(mal?1:0);
