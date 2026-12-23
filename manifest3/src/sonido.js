import {RECETAS,SR,azar,calle} from './sintesis.js';
import {cantico,habla,murmullo,ovacion,acto} from './coro.js';
import {CANALES,EVENTOS,CAPAS,RITMOS,GOLPES,TEMAS,ACTO,CALLE,ESTILOS,CHARLA,estiloDe} from './catalogo-sonido.js';
import {gentio,largo,limpia} from './gentio.js';
import {abrirMicro} from './microfono.js';
import {MUSICAS} from './musicas.js';
import {escuchar,nadie,cerca,lado,parteDe} from './oido.js';
const GRANDES=['grupo','multitud'],PALMAS={una:1,unas:2,pocas:3,grupo:4,multitud:5};
const PASO=.165,VOCES=26,ADELANTO=.14,SUAVE=.18;
const VOCES_HECHAS={murmullo,ovacion},NIVEL={una:'sola',unas:'pocos',pocas:'pocos',grupo:'muchos',multitud:'todos'},SIN_GOLPES={golpes:{}},semillaDe=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
export function crearSonido({contexto=()=>new (window.AudioContext||window.webkitAudioContext)(),espera=f=>setTimeout(f,0)}={}){
  const niveles=Object.fromEntries(Object.entries(CANALES).map(([k,c])=>[k,c.nivel])),usado={},r=azar(77),taller=[],hechos=new Map(),frases=new Map(),capas={},coros=new Map(),temas={},pistas={};
  let x=null,canal=null,eco=null,sordina=null,lejos=null,paso=0,proximo=0,funcion=null,vivas=0,visto=0,partida=null,trabajando=false,escena=nadie(),pitido=0,propias=new Map(),porHacer=false,micro=null,ensayo=null;
  const ultimos=new WeakMap(),ir=(p,v,t=SUAVE)=>{const u=ultimos.get(p);if(u!==undefined&&(u===v||v>.0001&&Math.abs(u-v)<v*.015))return;ultimos.set(p,v);p.setTargetAtTime(v,x.currentTime,t);};
  function trabajar(){
    if(trabajando)return;trabajando=true;
    const vuelta=()=>{const q=taller[0];if(!q){trabajando=false;return;}const fin=performance.now()+5;do q.partes.shift()?.();while(q.partes.length&&performance.now()<fin);if(!q.partes.length){taller.splice(taller.indexOf(q),1);q.listo();}espera(vuelta);};
    espera(vuelta);
  }
  const buferDe=(datos,sr,dur)=>{const l=Array.isArray(datos)?datos:[datos],b=x.createBuffer(l.length,l[0].length,sr);l.forEach((q,i)=>b.copyToChannel(q,i));b.dura=dur||b.duration;return b;};
  function muestra(receta,cual=-1){
    if(!hechos.has(receta)){
      const l=[];hechos.set(receta,l);
      if(VOCES_HECHAS[receta]){const q=VOCES_HECHAS[receta]();taller.push({partes:q.partes,listo:()=>l.push(buferDe(q.datos,q.sr))});}
      else {const q=RECETAS[receta];for(let i=0;i<q.variantes;i++)taller.push({partes:[()=>l.push(buferDe(q.hacer(azar(semillaDe(receta)+i*101)),SR))],listo:()=>{}});}
      trabajar();
    }
    const l=hechos.get(receta);return l.length?l[cual<0?Math.floor(r()*l.length):cual%l.length]:null;
  }
  function masa(g,nivel,listo=()=>{}){
    const k='voz:'+g.voz+':'+nivel;let q=frases.get(k);if(q){if(q.bufer)listo(q.bufer);else q.esperan.push(listo);return q.bufer;}
    const c=gentio(g,nivel,semillaDe(g.voz)%997);q={bufer:null,esperan:[listo]};frases.set(k,q);const fin=()=>{q.bufer=buferDe(c.canales,c.sr,c.dur);for(const f of q.esperan.splice(0))f(q.bufer);};
    if(nivel==='sola'){for(const p of c.partes)p();fin();}else{taller.push({partes:c.partes,listo:fin});trabajar();}return q.bufer;
  }
  function frase(texto,talla,nivel=NIVEL[talla],vuelta=0){
    const g=propias.get(texto);if(g)return masa(g,nivel)||masa(g,'pocos')||masa(g,'sola');
    const k=talla+vuelta+texto;let q=frases.get(k);
    if(q){frases.delete(k);frases.set(k,q);return q.bufer;}
    const c=cantico(texto,talla,semillaDe(texto)%997+(GRANDES.includes(talla)?vuelta*131:0),ESTILOS[estiloDe(texto)],vuelta);if(talla==='una'){for(const p of c.partes)p();q={bufer:buferDe(c.datos,c.sr,c.dur)};frases.set(k,q);return q.bufer;}q={bufer:null};frases.set(k,q);taller.push({partes:c.partes,listo:()=>{q.bufer=buferDe(c.datos,c.sr,c.dur);}});trabajar();
    const sobra=[...frases.keys()].filter(q=>!q.startsWith('voz:'));if(sobra.length>18)frases.delete(sobra[0]);return null;
  }
  function nudo(destino,vol,pan){const g=x.createGain(),p=x.createStereoPanner();g.gain.value=vol;p.pan.value=pan;g.connect(p);p.connect(destino);return {g,p};}
  function lanzar(bufer,destino,{t=x.currentTime,vol=.5,pan=0,tono=1,filtros=[]}={}){
    if(!bufer||vivas>=VOCES||vol<.004)return false;
    const f=x.createBufferSource(),n=nudo(destino,vol,pan);f.buffer=bufer;f.playbackRate.value=tono;let a=f;for(const q of filtros){a.connect(q);a=q;}a.connect(n.g);
    vivas++;f.onended=()=>{vivas--;n.p.disconnect();};f.start(Math.max(t,x.currentTime));return true;
  }
  const filtro=(tipo,f,q=.7)=>{const b=x.createBiquadFilter();b.type=tipo;b.frequency.value=f;b.Q.value=q;return b;};
  const bocina=()=>[filtro('highpass',520),filtro('peaking',1700,1),filtro('lowpass',3400)];
  function montar(){
    x=contexto();const final=x.createDynamicsCompressor(),general=x.createGain(),realce=x.createGain();realce.gain.value=1.6;final.threshold.value=-12;final.knee.value=10;final.ratio.value=6;final.attack.value=.004;final.release.value=.22;general.connect(realce);realce.connect(final);final.connect(x.destination);
    sordina=filtro('lowpass',18000,.3);lejos=x.createGain();sordina.connect(lejos);lejos.connect(general);eco=x.createConvolver();eco.normalize=true;eco.buffer=(()=>{const d=calle(x.sampleRate),b=x.createBuffer(1,d.length,x.sampleRate);b.copyToChannel(d,0);return b;})();const vuelta=x.createGain();vuelta.gain.value=.3;eco.connect(vuelta);vuelta.connect(sordina);
    canal={general,final};for(const k of ['musica','gente','efectos']){const g=x.createGain();g.connect(k==='musica'?general:sordina);if(k!=='musica')g.connect(eco);canal[k]=g;}
    canal.interfaz=x.createGain();canal.interfaz.connect(general);canal.coro=x.createGain();canal.coro.connect(canal.gente);canal.acto=x.createGain();canal.acto.connect(canal.gente);
    poner(niveles);for(const k in CAPAS)muestra(CAPAS[k].receta);for(const k of ['paper','talk','join','done','goal','bad'])if(EVENTOS[k].receta)muestra(EVENTOS[k].receta);
  }
  function despertar(){try{if(!x){if(typeof navigator!=='undefined'&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;montar();}if(x.state!=='running'&&!oculto())x.resume().catch(()=>{});}catch{x=null;canal=null;}}
  const oculto=()=>typeof document!=='undefined'&&document.hidden;
  function poner(v){Object.assign(niveles,v);if(!canal)return;for(const k in CANALES)ir(canal[k].gain,niveles[k]**1.6,.03);ir(canal.interfaz.gain,niveles.efectos**1.6,.03);}
  function suena(id,{x:lugar=null,dato=''}={}){
    const e=EVENTOS[id];if(!x||!e||x.state!=='running')return false;const t=x.currentTime;if(t-(usado[id]??-9)<e.espera)return false;
    const v=lugar===null||!partida?1:cerca(partida.eye,lugar,e.alcance);if(v<=.02)return false;usado[id]=t;
    const o={vol:e.vol*v,pan:lugar===null||!partida?0:lado(partida.eye,lugar),tono:1+(r()*2-1)*e.tono},destino=lugar===null?canal.interfaz:canal[e.canal];
    if(!e.voz)return lanzar(muestra(e.receta),destino,o);
    const texto=dato||e.frase||'eh';let q;
    if(e.voz==='grito'&&propias.has(texto))return lanzar(frase(texto,'una'),lugar===null?canal.interfaz:canal.gente,o);
    if(e.voz==='habla'||e.voz==='megafono')q=habla(texto.slice(0,60),lugar===null?3:Math.floor(r()*6));
    else {const c=cantico(texto.slice(0,40),'una',Math.floor(r()*6));for(const p of c.partes)p();q=c;}
    return lanzar(buferDe(q.datos,q.sr),lugar===null?canal.interfaz:canal.gente,{...o,filtros:e.voz==='megafono'?bocina():[]});
  }
  function capa(k,v){
    const c=CAPAS[k];let q=capas[k];
    if(!q){if(v<.01)return;const b=muestra(c.receta);if(!b)return;const f=x.createBufferSource(),g=x.createGain();f.buffer=b;f.loop=true;g.gain.value=0;f.connect(g);g.connect(canal[c.canal]);f.start(0,r()*b.duration);q=capas[k]={f,g,callada:0};}
    ir(q.g.gain,c.vol*v,.35);q.callada=v<.01?q.callada+1:0;if(q.callada>240){q.f.stop();q.g.disconnect();delete capas[k];}
  }
  function pista(id){
    if(!pistas[id]){const q=pistas[id]={bufer:null};const s=atob(MUSICAS[id].datos),d=new Uint8Array(s.length);for(let i=0;i<s.length;i++)d[i]=s.charCodeAt(i);x.decodeAudioData(d.buffer).then(b=>{q.bufer=b;},()=>{q.falla=true;});}
    return pistas[id].bufer;
  }
  let cinta=Math.floor(Math.random()*TEMAS.baile.cintas.length);
  function tema(k,v,pan=0){
    const c=TEMAS[k];let q=temas[k];
    if(q&&(v<=0||x.currentTime>=q.acaba)){const {f,n}=q;n.g.gain.cancelScheduledValues(x.currentTime);ir(n.g.gain,0,.12);f.stop(x.currentTime+.8);f.onended=()=>n.p.disconnect();delete temas[k];delete pistas[q.id];q=null;if(c.cintas)cinta++;}
    if(v<=0)return;
    if(!q){
      const id=c.cintas?c.cintas[cinta%c.cintas.length]:c.musica,m=MUSICAS[id],b=pista(id);if(!b)return;const f=x.createBufferSource(),n=nudo(canal.musica,0,pan);f.buffer=b;
      if(!m.entera){f.loop=true;f.loopStart=m.desde;f.loopEnd=m.desde+m.dur;}let a=f;for(const z of c.altavoz?[filtro('highpass',190),filtro('peaking',1300,.8),filtro('lowpass',5200)]:[]){a.connect(z);a=z;}a.connect(n.g);
      f.start(0,m.desde||0);q=temas[k]={f,n,id,acaba:c.cintas?x.currentTime+m.dur*(m.entera?1:c.vueltas):Infinity};
    }
    ir(q.n.g.gain,c.vol*v,k==='portada'?.6:.12);ir(q.n.p.pan,pan);
  }
  function secuencia(){
    const t=x.currentTime;if(proximo<t-.3)proximo=t+.03;
    while(proximo<t+ADELANTO){
      const i=paso%16;
      for(const [k,q] of Object.entries(escena.ritmos)){
        if(q.vol<.04)continue;const patron=k==='batucada'?RITMOS.batucada[q.n]:RITMOS[k];
        for(const [g,l] of Object.entries(patron)){if(l[i]==='.')continue;const n=k==='cacerolada'?Math.min(4,1+Math.floor(Math.log2(q.cuantas||1))):k==='palmas'?2:1;for(let j=0;j<n;j++){if(j&&r()<.35)continue;lanzar(muestra(g,k==='cacerolada'?j*2:-1),canal[k==='carga'?'efectos':'gente'],{t:proximo+r()*(n>1?.055:.009)+(i%2?.008:0),vol:GOLPES[g]*q.vol*(l[i]==='o'?.4:1)*(.85+r()*.3)/(k==='cacerolada'?1:Math.sqrt(n)),pan:q.lado+(j?(r()-.5)*.6:0),tono:1+(r()-.5)*.03});}}
      }
      if(!partida?.cancion){if(paso%4===0)corear(proximo);marcar(proximo);}
      proximo+=PASO;paso++;
    }
  }
  function entona(texto,talla,nivel,vez,destino,o){
    if(propias.has(texto)){const b=frase(texto,talla,nivel);return b&&lanzar(b,destino,o)?b.dura:0;}
    const a=frase(texto,talla,nivel,vez%2),b=frase(texto,talla,nivel,(vez+1)%2),tono=(o.tono||1)*(1+(r()-.5)*.016),al=v=>Math.max(-1,Math.min(1,(o.pan||0)+v));
    if(!a||!b||!GRANDES.includes(talla)){const q=a||b;return q&&lanzar(q,destino,{...o,tono})?q.dura:0;}
    const t=o.t,si=lanzar(a,destino,{...o,t,tono,pan:al(-.5),vol:o.vol*.74});return lanzar(b,destino,{...o,t:t+.01+r()*.05,tono:tono*(1+(r()-.5)*.012),pan:al(.5),vol:o.vol*.74})||si?a.dura:0;
  }
  function golpean(que,talla,destino,o){
    const n=PALMAS[talla];for(let i=0;i<n;i++)if(!i||r()<.8)lanzar(muestra(que),destino,{...o,t:o.t+(n>1?.012+r()*r()*.09:0),vol:o.vol*(.6+r()*.5)/Math.pow(n,.35),pan:Math.max(-1,Math.min(1,(o.pan||0)+(n>1?(r()-.5)*1.1:0))),tono:1+(r()-.5)*.14});
  }
  function corear(t){
    for(const k of [...coros.keys()])if(!escena.coros.some(q=>q.texto===k)&&coros.get(k).hasta<t-1)coros.delete(k);
    for(const q of escena.coros){
      const e=coros.get(q.texto)||{hasta:0};coros.set(q.texto,e);if(e.hasta>t+.02)continue;e.vez=(e.vez||0)+1;
      const v=q.vol*CALLE[q.talla]/Math.sqrt(escena.coros.length)*(.88+r()*.18),dura=entona(q.texto,q.talla,q.nivel,e.vez,canal.coro,{t,vol:v,pan:q.lado});if(dura){e.hasta=t+dura;e.paso=paso;}
    }
  }
  function marcar(t){
    const q=escena.coros[0],e=q&&coros.get(q.texto);if(!e||propias.has(q.texto)||e.hasta<=t+.02||q.talla==='multitud'||escena.ritmos.batucada?.vol>.04)return;
    for(const [g,p] of Object.entries(ESTILOS[estiloDe(q.texto)].golpes))if(p[(paso-e.paso)%16]==='x')golpean(g,q.talla,canal.coro,{t,vol:ACTO[g]*q.vol*.7,pan:q.lado});
  }
  function actuar(c){
    const propia=propias.get(c.ch);
    if(!funcion||funcion.c!==c)funcion={c,vez:0,talla:'una',plan:acto(c.ch,c.dur,{estilo:propia?SIN_GOLPES:ESTILOS[estiloDe(c.ch)],cierra:!!c.fin,largo:propia?largo(propia):0}).filter(q=>q.t>=c.t-.25)};
    const tallas=['una','unas','pocas','grupo','multitud'],tope=tallas.indexOf(parteDe(escena.parte)),cabe=k=>tallas[Math.min(tallas.indexOf(k),tope)];for(const k of new Set(['unas','pocas','grupo','multitud'].map(cabe)))for(const v of [0,1])frase(c.ch,k,undefined,v);muestra('ovacion');muestra('aplauso');
    while(funcion.plan.length&&funcion.plan[0].t<=c.t+ADELANTO){
      const p=funcion.plan.shift(),canta=tallas.includes(p.que),q=canta?{...p,que:cabe(p.que)}:p,t=x.currentTime+Math.max(0,q.t-c.t),o={t,vol:ACTO[q.que]*q.vol*(canta?1:.45+.55*escena.parte),tono:q.tono};
      if(q.que==='palmas'){golpean(q.que,funcion.talla,canal.acto,o);continue;}
      if(!canta){lanzar(muestra(q.que),canal.acto,o);continue;}
      funcion.vez++;const listas=[q.que,'pocas','unas','una'],k=listas.find(k=>propia||frase(c.ch,k)||frase(c.ch,k,undefined,1))||'una';funcion.talla=q.que;entona(c.ch,k,NIVEL[k],funcion.vez,canal.acto,o);
    }
  }
  function oir(s,{calle=false,menu=false}={}){
    if(!x)return;if(oculto()){if(x.state==='running')x.suspend().catch(()=>{});return;}if(x.state!=='running')return;
    if(porHacer){porHacer=false;for(const g of propias.values())for(const k of ['sola','pocos','muchos','todos'])masa(g,k);}
    if(s!==partida){partida=s;visto=s?.sonidoN||0;coros.clear();}
    const cancion=!menu&&s?.cancion||null;if(s&&calle)escena=escuchar(s);else if(!s||menu)escena=nadie();
    if(s){for(const q of s.sonidos||[])if(q.n>visto&&calle)suena(q.id,{x:q.x,dato:q.dato});visto=s.sonidoN||0;}
    const fondo=calle?1:.22,charla=calle&&escena.charla,cantan=calle&&cancion?1:0;
    for(const k in CAPAS)capa(k,escena.capas[k]*fondo*(k==='murmullo'&&cantan?.35:1));
    ir(canal.coro.gain,cantan?0:1,.25);ir(sordina.frequency,ensayo?18000:charla?CHARLA.filtro:calle?18000:700,charla?.3:.12);ir(lejos.gain,charla?CHARLA.vol:1,.3);
    ir(canal.acto.gain,cancion?(calle?1:.25):0,cancion?.05:.4);if(cantan)actuar(cancion);else if(!cancion)funcion=null;
    const b=escena.baile;tema('baile',b&&!cantan?b.vol*(calle?1:.3)*(escena.carga?.6:1)*(charla?CHARLA.vol:1):0,b?.lado||0);tema('portada',menu&&!ensayo&&!micro?1:0);
    if(!calle){proximo=0;return;}
    if(escena.pitan.length&&x.currentTime>pitido){pitido=x.currentTime+.35+r()*.9;suena('claxon',{x:escena.pitan[Math.floor(r()*escena.pitan.length)]});}
    secuencia();
  }
  function propiasDe(l){
    const vivas=new Set(l.map(q=>q.voz));for(const k of [...frases.keys()])if(k.startsWith('voz:')&&!vivas.has(k.split(':')[1]))frases.delete(k);
    propias=new Map(l.map(q=>[q.texto,q]));porHacer=l.length>0;
  }
  function cierra(b){
    const n=Math.round(b.dura*b.sampleRate);if(n>=b.length)return b;const l=[];for(let c=0;c<b.numberOfChannels;c++){const o=b.getChannelData(c),d=o.slice(0,n);for(let i=n;i<o.length;i++)d[i%n]+=o[i];l.push(d);}return buferDe(l,b.sampleRate);
  }
  function calla(){if(!ensayo)return;const q=ensayo;ensayo=null;if(!q.f)return;const t=x.currentTime;q.n.g.gain.setTargetAtTime(0,t,.04);q.f.stop(t+.25);q.f.onended=()=>q.n.p.disconnect();}
  async function ensaya(g,nivel){
    despertar();calla();if(!x)return false;const q=ensayo={},b=await new Promise(f=>masa(g,nivel,f));if(ensayo!==q)return false;
    const v={pocos:'pocas',muchos:'grupo',todos:'multitud'}[nivel];q.f=x.createBufferSource();q.n=nudo(canal.gente,CALLE[v],0);q.f.buffer=cierra(b);q.f.loop=true;q.f.connect(q.n.g);q.f.start();return true;
  }
  async function graba(){
    despertar();calla();if(!x)throw Error('sin sonido');if(micro)throw Error('ocupado');const turno=micro={};
    try{
      const m=await abrirMicro(x),suelta=()=>{if(micro===turno)micro=null;};
      return {nivel:m.nivel,cancela(){m.cancela();suelta();},async acaba(){try{const q=await m.acaba();return q&&limpia(q.datos,q.sr);}finally{suelta();}}};
    }catch(e){micro=null;throw e;}
  }
  return {propias:propiasDe,ensaya,calla,graba,despertar,poner,suena,oir,estado:()=>({contexto:x,canal,vivas,capas:Object.keys(capas),temas:Object.keys(temas),cinta:temas.baile?.id,funcion:funcion?.plan.length??-1,frases:[...frases].map(([k,q])=>[k,!!q.bufer]),pendientes:taller.length})};
}
