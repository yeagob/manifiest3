import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/sim.js';
import {lead,get} from '../src/nucleo.js';
import {CAST} from '../src/cast.js';
import {foto,fotoDe,prensaStep,elegirPortada,CARRETE,encuadre,ojo,mejorAngulo,puedeFoto} from '../src/prensa.js';
import {RED,AQUI,ECOS,NOTICIAS,CUENTAS,esNoticia,compartir,compartirComo,frases,redesStep,redes,siguen,sinLeer,leer} from '../src/redes.js';
import {redaccion,portada} from '../src/portada.js';
import {movil} from '../src/movil.js';
const img=()=>'x';
const juego=(n='directo')=>{const s=G.newGame(n);s.ev=null;return s;};
const corre=(s,t)=>{for(let i=0;i<t*30;i++){if(s.ev)s.ev=null;G.step(s);}};
const corro=(s,p,k,dx,dy=0)=>s.shows.push({k,x:p.x+dx,y:p.y+dy,r:2,t:0,dur:9,b:'artistas'});
const otro=(s,n=0)=>{s.tick+=1+n;s.photoT=0;};
test('Lidia dispara y el carrete conserva solo las mejores',()=>{
  const s=juego();assert.equal(lead(s).id,'lidia');for(let i=0;i<14;i++){otro(s);assert.ok(foto(s,i/3));}
  assert.equal(s.photos.filter(f=>!f.auto).length,CARRETE);assert.equal(s.deeds.foto,14);otro(s);s.photoT=2;assert.ok(!foto(s,0));
});
test('con el tiempo parado se repite la foto sin gastar ni sumar otra',()=>{
  const s=juego();assert.ok(foto(s,0));const m=s.media;assert.ok(foto(s,1));assert.ok(foto(s,2,.6));assert.equal(s.photos.length,1);assert.equal(s.media,m);assert.equal(s.deeds.foto,1);assert.equal(s.photos[0].campo,.6);
});
test('la foto reconoce lo que hay hacia donde se mira, y no lo que queda detrás ni lejos',()=>{
  const s=juego(),p=lead(s),ve=a=>encuadre(s,ojo(p,a)).id;corro(s,p,'teatro',5);
  assert.equal(ve(0),'teatro');assert.notEqual(ve(Math.PI),'teatro');assert.ok(Math.abs(mejorAngulo(s,p))<.8);s.shows[0].x=p.x+30;assert.notEqual(ve(0),'teatro');
});
test('toda persona adulta lleva móvil y puede hacer una foto; las criaturas no',()=>{
  for(const c of CAST)assert.ok(c.items.includes('movil'),c.id);
  const s=juego('grande'),l=s.people.filter(p=>p.role==='mani');assert.ok(l.length>50);for(const p of l)assert.equal(puedeFoto(p),!p.kid,p.id);
  const v=juego('vispera');assert.ok(foto(v,0,1.1,1));assert.ok(v.photos[0].selfie);assert.equal(v.photos[0].by,v.ctrl);
});
test('cada foto se comparte una sola vez, con espera, y sube lo que le toca',()=>{
  const s=juego();foto(s,0);const n=s.photos[0].n;s.ctrl='vera';const m=s.media;assert.ok(compartir(s,n));assert.ok(s.media>m);assert.equal(redes(s).posts[0].foto,n);
  assert.ok(!compartir(s,0));redes(s).pubT=0;assert.ok(!compartir(s,n));assert.ok(!compartir(s,999));assert.ok(compartir(s,0));
});
test('decir dónde estáis tiene su propia espera',()=>{
  const s=juego(),p=lead(s),i=()=>frases(s,p).indexOf(AQUI);assert.ok(compartir(s,0,i()));redes(s).pubT=0;assert.ok(!compartir(s,0,i()));assert.ok(compartir(s,0,0));
});
test('un compañero hace una foto, la comparte y llega como aviso sin leer',()=>{
  const s=juego(),p=get(s,'vera');corro(s,p,'roda',4);const f=fotoDe(s,p);assert.equal(f.k,'roda');assert.equal(f.by,'vera');assert.ok(compartirComo(s,p,f.n));
  assert.equal(sinLeer(s),1);assert.equal(sinLeer(s,'red'),1);assert.equal(sinLeer(s,'noticias'),0);leer(s,'noticias');assert.equal(sinLeer(s),1);leer(s,'red');assert.equal(sinLeer(s),0);assert.ok(siguen(s,'vera')>11000);
});
test('el directo trae a los seguidores',()=>{
  const s=juego();s.ctrl='vera';s.live='vera';let vino='';for(let i=0;i<30*80&&!vino;i++){s.tick++;redesStep(s,1/30,(q,id)=>{vino=id;});}
  assert.equal(vino,'seguidores');assert.ok(redes(s).coment.length);
});
test('la portada usa la foto elegida y solo se elige una vez',()=>{
  const s=juego(),p=lead(s);foto(s,Math.PI);corro(s,p,'gigantes',5);otro(s);foto(s,0);
  assert.ok(!elegirPortada(s,2));s.ended={kind:'mision',score:1,standing:2,lost:0,reach:1};
  assert.match(redaccion(s,img),/portada:2/);assert.ok(elegirPortada(s,2));assert.ok(!elegirPortada(s,1));assert.match(portada(s,img),/Gigantes en la calle/);
});
test('sin cámara también queda una foto de un momento fuerte',()=>{
  const s=juego();s.tick=15;s.charge={t:0,dur:9,sat:0};prensaStep(s,1/30);assert.equal(s.photos.length,1);assert.ok(s.photos[0].auto);
});
test('lo que pasa sale una vez en las noticias, que solo se leen, y no en la red',()=>{
  for(const k in ECOS)assert.ok(NOTICIAS[k],k);for(const k in NOTICIAS)assert.ok(CUENTAS[NOTICIAS[k][0]].medio,k);for(const l of Object.values(ECOS))for(const [by] of l)assert.ok(!CUENTAS[by].medio,by);
  const s=juego();s.deeds.mural=1;for(let i=0;i<30*20;i++){s.tick++;redesStep(s,1/30,()=>{});}
  const l=redes(s).posts,[q]=l.filter(esNoticia);assert.equal(l.filter(esNoticia).length,1);assert.equal(l.length,2);assert.equal(sinLeer(s,'noticias'),1);
  const n=movil(s,'noticias',img),r=movil(s,'red',img);assert.ok(n.includes(q.text));assert.ok(!r.includes(q.text));assert.doesNotMatch(n,/movil:subir|accion:|compartir:/);assert.match(r,/movil:subir/);
});
test('el teléfono enseña la red, las noticias, el envío y las llamadas tras guardar y cargar',()=>{
  const s=juego();corre(s,20);const q=JSON.parse(JSON.stringify(s));redesStep(q,1/30,()=>{});prensaStep(q,1/30);foto(q,0);const n=q.photos.at(-1)?.n||0;
  for(const t of ['red','noticias','llamadas'])assert.match(movil(q,t,img,()=>'y'),new RegExp(RED.name+'.*Noticias.*Llamar.*'));assert.match(movil(q,'',img),/>Cerrar</);q.ctrl='vera';assert.match(movil(q,'red',img,()=>'y'),/@vera/);assert.match(movil(q,'subir:'+n+':0',img),/compartir:\d+:0/);assert.match(movil(q,'llamadas',img),/Vera/);
});
test('la misma semilla da las mismas fotos y publicaciones',()=>{
  const una=()=>{const s=juego();corre(s,5);foto(s,.4);compartir(s,s.photos.at(-1).n);corre(s,15);return JSON.stringify([s.photos,s.red,s.media]);};assert.equal(una(),una());
});

test('una tienda del barrio y una gran marca se cuentan de forma distinta',()=>{
  const visto={};for(const tipo of ['comercio','banco'])for(const k of ['roto','fuego']){
    const s=juego('papel'),l=s.locales.find(l=>l.tipo===tipo),p=lead(s);s.people=[p];s.cops=[];s.shows=[];s.objects=[];s.marks=[];s.cars=[];p.x=l.x+l.w/2;p.y=6;l.roto=true;s.deeds.escaparate=1;if(k==='fuego'){l.fuego=60;s.deeds.incendio=1;}
    const e=encuadre(s,ojo(p,-Math.PI/2));visto[tipo+k]=e.id;
    s.tick=0;s.people=[];redesStep(s,1/30,()=>{});visto[tipo+k+'eco']=s.red.cola.join();
  }
  assert.deepEqual(visto,{comercioroto:'escaparate-barrio',comerciorotoeco:'escaparate-barrio',comerciofuego:'incendio-barrio',comerciofuegoeco:'escaparate-barrio,incendio-barrio',bancoroto:'escaparate',bancorotoeco:'escaparate',bancofuego:'incendio',bancofuegoeco:'escaparate,incendio'});
});
test('un cordón solo se reconoce si la policía cierra el paso',()=>{
  const s=juego(),p=lead(s);s.people=[p];s.shows=[];s.objects=[];s.marks=[];s.cars=[];s.cops=s.cops.slice(0,8).map((c,i)=>({...c,x:p.x+5,y:p.y-1+i*.3}));
  const ve=m=>{for(const c of s.cops)c.mode=m;return encuadre(s,ojo(p,0)).id;};
  assert.equal(ve('linea'),'cordon');assert.equal(ve('corte'),'cordon');for(const m of ['poste','cola','reserva'])assert.notEqual(ve(m),'cordon',m);
});
