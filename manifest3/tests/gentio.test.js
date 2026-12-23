import test from 'node:test';
import assert from 'node:assert/strict';
import {cantico,acto,PASO} from '../src/coro.js';
import {azar} from '../src/sintesis.js';
import {gentio,limpia,remuestrea,largo,NIVELES,SRG,TOPE} from '../src/gentio.js';
import {sanear,nuevaMani,textoCantico,empezar,LIMITES} from '../src/formato.js';
import {chantsOf,consignaDe} from '../src/gritos.js';
import {escuchar,nivelDe} from '../src/oido.js';
import {step} from '../src/sim.js';
import {ACTO} from '../src/catalogo-sonido.js';
const voz=(()=>{const c=cantico('¡EL BARRIO NO SE VENDE!','una',2);for(const p of c.partes)p();return c;})();
const toma=(antes=1,despues=1.5,ruido=.004,vol=.3)=>{const r=azar(3),b=new Float32Array(voz.datos.length+Math.round((antes+despues)*voz.sr));for(let i=0;i<b.length;i++)b[i]=(r()-.5)*ruido;for(let i=0;i<voz.datos.length;i++)b[i+Math.round(antes*voz.sr)]+=voz.datos[i]*vol;return b;};
const grabada=limpia(toma(),voz.sr),hace=(k,s=5)=>{const q=gentio(grabada,k,s);for(const p of q.partes)p();return q;};
const fuerza=(d,a=0,z=d.length)=>{let e=0;for(let i=a;i<z;i++)e+=d[i]*d[i];return Math.sqrt(e/(z-a));},trozos=d=>{const k=SRG/50,l=[];for(let i=0;i+k<=d.length;i+=k)l.push(fuerza(d,i,i+k));return l;};
const junto=(a,b)=>{let c=0,x=0,y=0;for(let i=0;i<a.length;i++){c+=a[i]*b[i];x+=a[i]*a[i];y+=b[i]*b[i];}return c/Math.sqrt(x*y);};
test('una grabación se recorta, se nivela y se descarta si no hay voz',()=>{
  assert.equal(grabada.sr,SRG);const seg=grabada.datos.length/SRG;assert.ok(seg<voz.datos.length/voz.sr+.2&&seg>1,'dura '+seg);
  let pico=0;for(const v of grabada.datos){assert.ok(Number.isFinite(v));pico=Math.max(pico,Math.abs(v));}assert.ok(pico>.85&&pico<.9);
  assert.equal(limpia(new Float32Array(48000),48000),null);const r=azar(1);assert.equal(limpia(Float32Array.from({length:48000},()=>(r()-.5)*.003),48000),null);assert.equal(limpia(new Float32Array(0),48000),null);assert.equal(limpia(new Float32Array(200),48000),null);
  const larga=limpia(Float32Array.from({length:48000*14},(_,i)=>.4*Math.sin(i*.03)*(Math.floor(i/9600)%2)),48000);assert.ok(larga.datos.length<=TOPE*SRG);
  const s=remuestrea(Float32Array.from({length:48000},(_,i)=>Math.sin(6.28318*440*i/48000)),48000,24000);assert.equal(s.length,24000);assert.ok(Math.abs(fuerza(s,2000)-.707)<.02);
});
test('la misma grabación da siempre la misma multitud, a compás y sin saturar',()=>{
  for(const k of Object.keys(NIVELES)){const a=hace(k),b=hace(k);assert.deepEqual(a.canales[0].slice(9000,9400),b.canales[0].slice(9000,9400),k);for(const c of a.canales)for(const v of c)if(!(Math.abs(v)<=.951))assert.fail(k+' '+v);const n=a.dur/(4*PASO);assert.ok(Math.abs(n-Math.round(n))<1e-9);assert.ok(a.dur>=grabada.datos.length/SRG);}
  assert.notDeepEqual(hace('pocos',5).canales[0].slice(9000,9400),hace('pocos',6).canales[0].slice(9000,9400));assert.equal(largo(grabada),hace('sola').dur);
});
test('con pocas voces la grabación deja sonar su cola, y con muchas se repite a compás',()=>{
  for(const k of ['sola','pocos']){const q=hace(k),n=Math.round(q.dur*SRG),c=q.canales[0];assert.ok(c.length>n+SRG,k);assert.ok(Math.abs(c.at(-1))<.002);const l=trozos(c),m=Math.max(...l);let u=l.length-1;while(l[u]<m*.32)u--;let f=u;while(f<l.length&&l[f]>m*.01)f++;assert.ok((f-u)*.02>=.2,k+' '+(f-u)*.02);}
  for(const k of ['muchos','todos']){const q=hace(k);assert.equal(q.canales[0].length,Math.round(q.dur*SRG));}
});
test('cada nivel suena a más gente que el anterior',()=>{
  const l=Object.keys(NIVELES).map(k=>{const q=hace(k),t=trozos(q.canales[0]).sort((a,b)=>a-b);return {k,rms:fuerza(q.canales[0]),ancho:junto(...q.canales),hueco:t[Math.floor(t.length*.08)]/t.at(-1)};});
  for(let i=1;i<l.length;i++){assert.ok(l[i].rms>l[i-1].rms,l[i].k+' más fuerte');assert.ok(l[i].ancho<l[i-1].ancho-.05,l[i].k+' más abierto');assert.ok(l[i].hueco>l[i-1].hueco,l[i].k+' más continuo '+l[i].hueco);}
});
test('el nivel depende de cuánta gente canta lo mismo',()=>{
  assert.equal(nivelDe('pocas',1,1),'pocos');assert.equal(nivelDe('grupo',.4,1),'muchos');assert.equal(nivelDe('multitud',1,.3),'muchos');assert.equal(nivelDe('multitud',1,1),'todos');
  const d=nuevaMani('barrio');d.nivel.canticos=[{text:'AQUÍ ESTAMOS',voz:'v-abcd1234'}];const doc=sanear(d),s=empezar(doc,'grupo-1'),ch=consignaDe(doc.nivel.canticos[0]);s.ev=null;
  for(const b of s.blocks){assert.equal(chantsOf(s,b)[0],ch);b.chant='';}const solo=s.blocks.find(b=>b.id==='vecindario');s.eye=solo.x-solo.len/2;solo.chant=ch;const nivel=()=>escuchar(s).coros.find(q=>q.texto===ch)?.nivel;
  solo.coro=3;assert.equal(nivel(),'pocos');solo.coro=60;assert.equal(nivel(),'muchos');for(const b of s.blocks){b.chant=ch;b.coro=b.n;}assert.equal(nivel(),'todos');for(const b of s.blocks)delete b.coro;assert.equal(nivel(),'todos');
  for(let i=0;i<300;i++)step(s);
});
test('en la plaza la grabación no cambia de tono y crece hasta el final',()=>{
  for(const d of [1.32,3.96,10.56])for(const [dur,cierra] of [[10,false],[12,false],[24,true],[30,true]]){
    const l=acto('¡AQUÍ ESTAMOS!',dur,{cierra,largo:d}),v=l.filter(q=>['una','pocas','grupo','multitud'].includes(q.que));for(const q of l)assert.ok(ACTO[q.que]&&q.tono>=1&&q.tono<=1.04&&q.t>=0&&q.t<dur+1);
    assert.equal(v.at(-1).que,'multitud');assert.equal(l.some(q=>q.que==='ovacion'),cierra);if(v.length>2)assert.equal(v[0].que,'una');for(let i=1;i<v.length;i++)assert.ok(v[i].t-v[i-1].t>d*.95);
  }
});
test('los cánticos de una mani llegan limpios y sin voz dentro',()=>{
  assert.equal(textoCantico('  ¡aquí <b>estamos</b>!  '),'AQUÍ BESTAMOS/B');assert.equal(textoCantico(null),'');
  const d=nuevaMani('barrio');d.nivel.canticos=[{text:'uno',voz:'v-abcd1234',datos:[1,2]},{text:'¡UNO!'},{text:''},{text:'dos',voz:'../x'},null,...Array.from({length:9},(_,i)=>({text:'c'+i}))];const l=sanear(d).nivel.canticos;
  assert.deepEqual(l.slice(0,2),[{text:'UNO',voz:'v-abcd1234'},{text:'DOS'}]);assert.ok(l.length<=LIMITES.canticos);assert.equal(sanear(nuevaMani('barrio')).nivel.canticos,undefined);assert.deepEqual(sanear(sanear(d)),sanear(d));
});
