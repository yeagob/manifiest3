import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer,request as pedirHttp} from 'node:http';
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdtemp,readdir,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,matchesGlob} from 'node:path';
import {fileURLToPath} from 'node:url';
import {abrirBase,abrirLocal,abrirTurso} from '../servidor/base.mjs';
import {arrancar} from '../servidor/local.mjs';
import {atender,POR_IP} from '../servidor/atender.mjs';
import {publicar as preparar} from '../servidor/publicar.mjs';
import {crearCompania} from '../src/compania.js';
import {empezarParte,resumir} from '../src/huellas.js';
import {FRASES} from '../src/perfil.js';
import {maniDe} from '../src/manis.js';
import {nuevaMani} from '../src/formato.js';
import {bundle} from '../build.mjs';
const RAIZ=fileURLToPath(new URL('..',import.meta.url)),HORA=3600000,MANI='c-trespulsos',FRASE=FRASES[0].id,limpiezas=[];
after(async()=>{for(const f of limpiezas.reverse())await f();});
const carpeta=async()=>{const d=await mkdtemp(join(tmpdir(),'manifiest-'));limpiezas.push(()=>rm(d,{recursive:true,force:true}));return d;};
const nuevoAlmacen=(d={})=>({d,getItem:k=>d[k]??null,setItem(k,v){d[k]=String(v);}});
const hex=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const resultado=(extra={})=>({final:{kind:'mision',score:900,standing:180,lost:0,reach:60},med:{ambient:12,local:30,media:20,tension:4},hechos:{cartel:3},cuentas:{},ruta:['imprenta','avenida','plaza'],marcas:[['cartel',40,1,2]],muros:[],objetos:[],sumadas:[],mem:{},tiempo:300,...extra});
let hoy=Date.UTC(2027,0,1);
async function tursoDeMentira(){
  const {DatabaseSync}=await import('node:sqlite'),db=new DatabaseSync(':memory:'),gasto={llamadas:0};
  const celda=v=>v===null?{type:'null'}:typeof v==='number'?Number.isInteger(v)?{type:'integer',value:String(v)}:{type:'float',value:v}:{type:'text',value:v};
  const servidor=createServer(async(req,res)=>{
    let t='';for await(const q of req)t+=q;
    if(req.url!=='/v2/pipeline'||req.headers.authorization!=='Bearer ficha'){res.writeHead(401);return res.end('{}');}
    gasto.llamadas++;
    const results=JSON.parse(t).requests.map(q=>{
      if(q.type==='close')return {type:'ok',response:{type:'close'}};
      try{
        const args=q.stmt.args.map(a=>{if(a.type==='integer')assert.equal(typeof a.value,'string');return a.type==='null'?null:a.type==='integer'?Number(a.value):a.value;});
        const o=db.prepare(q.stmt.sql),cols=o.columns().map(c=>({name:c.name}));
        const rows=cols.length?o.all(...args).map(f=>cols.map(c=>celda(f[c.name]))):[];
        const n=cols.length?0:Number(o.run(...args).changes);
        return {type:'ok',response:{type:'execute',result:{cols,rows,affected_row_count:n,last_insert_rowid:null}}};
      }catch(e){return {type:'error',error:{message:e.message,code:'SQLITE_ERROR'}};}
    });
    res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({baton:null,base_url:null,results}));
  });
  await new Promise(f=>servidor.listen(0,'127.0.0.1',f));
  limpiezas.push(async()=>{await new Promise(f=>{servidor.close(f);servidor.closeAllConnections();});db.close();});
  return {url:'http://127.0.0.1:'+servidor.address().port,gasto};
}
const ABRIR={
  local:async()=>{const b=await abrirLocal(join(await carpeta(),'m.db'));limpiezas.push(()=>b.cerrar());return b;},
  turso:async()=>{const t=await tursoDeMentira();return abrirTurso(t.url,'ficha');}
};
function vigilar(base){
  const v={llamadas:0,leidas:0,escritas:0,sql:new Set(),tope:Infinity};
  const varias=async lista=>{
    v.llamadas++;for(const [s] of lista)v.sql.add(s);
    const caben=lista.slice(0,v.tope);v.tope-=caben.length;
    const r=caben.length?await base.varias(caben):[];
    for(const q of r){v.leidas+=q.filas.length;v.escritas+=q.cambios;}
    if(caben.length<lista.length)throw Error('Cortado a medias');
    return r;
  };
  return Object.assign(v,{varias,consultar:async(s,a)=>(await varias([[s,a]]))[0]});
}
async function montar(tipo='local'){
  const base=vigilar(await ABRIR[tipo]()),reloj={t:hoy+=40*24*HORA},errores=[];
  const opciones={get ahora(){return reloj.t;},registrar:e=>errores.push(e)};
  const s=await arrancar({puerto:0,base,opciones});limpiezas.push(()=>s.cerrar());
  const cliente=(clave=hex(),mas={})=>Object.assign(crearCompania({url:s.url,clave,almacen:nuevoAlmacen(),eventos:null,esperar:async()=>{},...mas}),{clave});
  const persona=async(apodo,mas)=>{const c=cliente(undefined,mas),{perfil}=await c.perfil({apodo,cara:'batucada.3',color:'#2d5b80',lema:'Aquí'});return Object.assign(c,{id:perfil.id});};
  const crudo=async(cuerpo,clave,mas={})=>{const r=await fetch(s.url+'/api/manifiest',{method:'POST',headers:clave?{Authorization:'Bearer '+clave}:{},body:typeof cuerpo==='string'?cuerpo:JSON.stringify(cuerpo),...mas});return {http:r.status,...await r.json()};};
  return {base,reloj,errores,url:s.url,cliente,persona,crudo,gente:()=>Promise.all(['Ana','Bea','Cris'].map(a=>persona(a)))};
}
const falla=(p,error,http)=>assert.rejects(p,e=>{assert.equal(e.error,error,e.texto);if(http)assert.equal(e.http,http);assert.ok(e.texto.length>5);return true;});
const campana=(n=2,mas={})=>({tipo:'campana',id:'k-prueba',name:'Dos días',pasos:Array.from({length:n},(_,i)=>{const mani=maniDe(MANI);mani.nivel.name='Día '+(i+1);return {mani,equipo:'grupo-1',antes:''};}),...mas});
const sentar=async(l,codigo)=>{for(const [i,p] of l.entries())await p.sentarse({codigo,equipo:'grupo-'+(i+1)});};
for(const tipo of ['local','turso']){
  test(tipo+': una mani completa con tres personas',async()=>{
    const m=await montar(tipo),[a,b,c]=await m.gente(),antes={...m.base};
    const {convocatoria:v}=await a.convocar({mani:{id:MANI},plazo:48}),codigo=v.codigo;
    assert.match(codigo,/^[A-HJKMNP-TV-Z]{5}$/);assert.equal(v.vence,m.reloj.t+48*HORA);
    assert.deepEqual([v.fase,v.jornada,v.jornadas,v.convoca,v.yo,v.tipo],['abierta',1,1,a.id,a.id,'mani']);
    assert.equal(v.equipos.length,3);assert.ok(v.equipos.every(e=>e.objetivos.length&&e.bloques.length&&e.de===null&&!e.jugado&&e.resultado===null));
    await sentar([a,b,c],codigo);
    const semillas=[];let vista;
    for(const [i,p] of [a,b,c].entries()){
      m.reloj.t+=1000;
      const j=await p.jugar({codigo});semillas.push(j.semilla);
      assert.equal(j.equipo,'grupo-'+(i+1));assert.equal(j.huellas.length,i);assert.equal(j.carry,null);assert.equal(j.jornada,1);
      assert.deepEqual(j.huellas.map(h=>h.equipo),['grupo-1','grupo-2'].slice(0,i));
      const s=empezarParte(j);s.ended={kind:'mision',score:500,standing:100,lost:0,reach:50};
      vista=(await p.entregar({codigo,jornada:1,resultado:resumir(s)})).convocatoria;
      assert.equal(vista.fase,i<2?'abierta':'terminada');
    }
    assert.equal(new Set(semillas).size,1);
    const gasto=['llamadas','leidas','escritas'].map(k=>m.base[k]-antes[k]);
    console.log(tipo+' · mani de tres personas: '+gasto[0]+' llamadas a la base, '+gasto[1]+' filas devueltas, '+gasto[2]+' filas escritas');
    assert.ok(gasto[0]<60);
    const [cierre]=vista.cierres;
    assert.equal(vista.cierres.length,1);assert.equal(cierre.carry,undefined);assert.ok(cierre.titular);assert.deepEqual(cierre.equipos.map(e=>e.de),[a.id,b.id,c.id]);
    assert.ok(vista.gente.every(g=>g.manis===1));
    const yo=await a.yo();
    assert.deepEqual(yo.compania.map(q=>[q.apodo,q.veces]),[['Bea',1],['Cris',1]]);
    assert.equal(yo.perfil.manis,1);assert.equal(yo.convocatorias[0].codigo,codigo);assert.equal(yo.convocatorias[0].cierres.length,1);assert.equal(yo.convocatorias[0].yo,a.id);
    await falla(a.jugar({codigo}),'terminada',409);
    assert.deepEqual(m.errores,[]);
  });
  test(tipo+': una campaña de dos jornadas arrastra lo conseguido',async()=>{
    const m=await montar(tipo),[a,b,c]=await m.gente(),{codigo:suya}=await a.publicar(campana());
    const {convocatoria:{codigo,jornadas,tipo:clase}}=await b.convocar({mani:{codigo:suya},plazo:24});
    assert.deepEqual([jornadas,clase],[2,'campana']);
    await sentar([a,b],codigo);
    const uno=await a.jugar({codigo});
    await a.entregar({codigo,jornada:1,resultado:resultado()});await b.entregar({codigo,jornada:1,resultado:resultado()});
    await falla(a.cerrar({codigo}),'no-convocas',403);
    m.reloj.t+=HORA;
    const {convocatoria:v}=await b.cerrar({codigo});
    assert.deepEqual([v.fase,v.jornada,v.vence,v.cierres.length],['abierta',2,m.reloj.t+24*HORA,1]);assert.ok(v.equipos.every(e=>e.de===null));
    await falla(b.cerrar({codigo}),'sin-jugadas',409);
    await falla(c.entregar({codigo,jornada:1,resultado:resultado()}),'fuera-de-plazo',409);
    await c.sentarse({codigo,equipo:'grupo-1'});
    const dos=await c.jugar({codigo});
    assert.equal(dos.doc.nivel.name,'Día 2');assert.equal(dos.jornada,2);assert.deepEqual(dos.huellas,[]);assert.ok(dos.carry.local>0);assert.notEqual(dos.semilla,uno.semilla);
    await c.entregar({codigo,jornada:2,resultado:resultado()});
    const {convocatoria:fin}=await b.cerrar({codigo});
    assert.equal(fin.fase,'terminada');assert.deepEqual(fin.cierres.map(q=>[q.jornada,q.name]),[[1,'Día 1'],[2,'Día 2']]);
    assert.equal((await b.cerrar({codigo})).convocatoria.cierres.length,2);
    assert.deepEqual((await b.yo()).compania.map(q=>q.apodo),['Ana']);
  });
  test(tipo+': dos personas al mismo equipo y una a dos equipos a la vez',async()=>{
    const m=await montar(tipo),[a,b,c]=await m.gente(),{convocatoria:{codigo}}=await a.convocar({mani:{id:MANI},plazo:5});
    const r=await Promise.allSettled([a,b,c].map(p=>p.sentarse({codigo,equipo:'grupo-1'})));
    assert.equal(r.filter(q=>q.status==='fulfilled').length,1);assert.ok(r.filter(q=>q.status==='rejected').every(q=>q.reason.error==='ocupado'));
    const libre=[a,b,c][r.findIndex(q=>q.status==='rejected')];
    const dos=await Promise.allSettled(['grupo-2','grupo-3'].map(equipo=>libre.sentarse({codigo,equipo})));
    assert.equal(dos.filter(q=>q.status==='fulfilled').length,1);assert.equal(dos.find(q=>q.status==='rejected').reason.error,'ya-tienes-grupo');
    const {convocatoria:v}=await libre.ver({codigo});assert.equal(v.equipos.filter(e=>e.de===libre.id).length,1);
    const mio=v.equipos.find(e=>e.de===libre.id).id;
    assert.equal((await libre.sentarse({codigo,equipo:mio})).convocatoria.equipos.filter(e=>e.de).length,2);
    assert.equal((await libre.levantarse({codigo})).convocatoria.equipos.filter(e=>e.de).length,1);
    await libre.levantarse({codigo});
    await falla(libre.jugar({codigo}),'sin-asiento',403);await falla(libre.sentarse({codigo,equipo:'nadie'}),'sin-grupo',404);
  });
  test(tipo+': la entrega doble y el cierre simultáneo no tienen efectos dobles',async()=>{
    const m=await montar(tipo),l=await m.gente(),[a,b,c]=l,{convocatoria:{codigo}}=await a.convocar({mani:campanaMani(),plazo:5});
    await sentar(l,codigo);
    await Promise.all([1,2,3].map(()=>a.entregar({codigo,jornada:1,resultado:resultado()})));
    await a.entregar({codigo,jornada:1,resultado:resultado({final:{kind:'disuelta'}})});
    assert.equal((await a.ver({codigo})).convocatoria.equipos[0].resultado.final.kind,'mision');
    await falla(a.levantarse({codigo}),'ya-jugado',409);
    await Promise.all([b.entregar({codigo,jornada:1,resultado:resultado()}),c.entregar({codigo,jornada:1,resultado:resultado()}),...l.map(p=>p.ver({codigo}))]);
    const {convocatoria:v}=await a.ver({codigo});
    assert.deepEqual([v.jornada,v.cierres.length,v.fase],[2,1,'abierta']);assert.equal(v.cierres[0].equipos.filter(e=>e.jugado).length,3);
    assert.ok(v.gente.every(g=>g.manis===1));
    assert.equal((await a.entregar({codigo,jornada:1,resultado:resultado()})).convocatoria.jornada,2);
    await a.sentarse({codigo,equipo:'grupo-2'});await a.entregar({codigo,jornada:2,resultado:resultado()});
    const fin=await Promise.all([1,2,3,4].map(()=>a.cerrar({codigo})));
    assert.ok(fin.every(q=>q.convocatoria.fase==='terminada'&&q.convocatoria.cierres.length===2));
    assert.deepEqual((await b.yo()).compania.map(q=>q.veces),[1,1]);
    assert.deepEqual(m.errores,[]);
  });
  test(tipo+': el plazo vence con y sin jugadas',async()=>{
    const m=await montar(tipo),[a,b]=await m.gente(),una=async()=>{const {convocatoria:{codigo}}=await a.convocar({mani:{id:MANI},plazo:1});await sentar([a,b],codigo);return codigo;};
    const con=await una(),sin=await una();
    await a.entregar({codigo:con,jornada:1,resultado:resultado()});
    m.reloj.t+=HORA;
    await assert.rejects(b.entregar({codigo:con,jornada:1,resultado:resultado()}),e=>e.error==='fuera-de-plazo'&&/plazo/.test(e.texto));
    assert.deepEqual(b.pendientes(),[]);
    const v=(await b.ver({codigo:con})).convocatoria;
    assert.equal(v.fase,'terminada');assert.deepEqual(v.cierres[0].equipos.map(e=>e.jugado),[true,false,false]);
    assert.equal((await a.entregar({codigo:con,jornada:1,resultado:resultado()})).convocatoria.fase,'terminada');
    const w=await Promise.all([a.ver({codigo:sin}),b.ver({codigo:sin})]);
    assert.ok(w.every(q=>q.convocatoria.fase==='caducada'&&!q.convocatoria.cierres.length));
    await falla(b.entregar({codigo:sin,jornada:1,resultado:resultado()}),'fuera-de-plazo',409);await falla(b.sentarse({codigo:sin,equipo:'grupo-3'}),'caducada',409);
    for(const plazo of [0,.5,337,'5',NaN,null])await falla(a.convocar({mani:{id:MANI},plazo}),'plazo',400);
  });
}
function campanaMani(){return {doc:campana()};}
test('un cierre cortado en cualquier punto se completa después sin efectos dobles',async()=>{
  const m=await montar(),l=await m.gente(),[a,b,c]=l;
  let entero=false;
  for(let tope=0;!entero;tope++){
    assert.ok(tope<60);
    m.reloj.t+=60000;
    const {convocatoria:{codigo}}=await a.convocar({mani:{doc:campana()},plazo:300});
    await sentar(l,codigo);
    for(const p of [a,b])await p.entregar({codigo,jornada:1,resultado:resultado()});
    const manis=(await a.yo()).perfil.manis;
    m.base.tope=tope;
    const r=await m.crudo({o:'entregar',codigo,jornada:1,resultado:resultado()},c.clave);
    m.base.tope=Infinity;
    entero=r.ok;assert.ok(r.ok||r.http===500);
    const v=(await c.entregar({codigo,jornada:1,resultado:resultado()})).convocatoria;
    assert.deepEqual([v.jornada,v.fase,v.cierres.length],[2,'abierta',1],'corte en '+tope);
    assert.equal(v.cierres[0].equipos.filter(e=>e.jugado).length,3);
    assert.equal((await a.yo()).perfil.manis,manis+1,'corte en '+tope);
  }
});
test('cerrar mientras se entrega: o entra en la portada o se rechaza',async()=>{
  const m=await montar(),[a,b]=await m.gente();
  for(let i=0;i<12;i++){
    const {convocatoria:{codigo}}=await a.convocar({mani:{id:MANI},plazo:300});
    await sentar([a,b],codigo);await a.entregar({codigo,jornada:1,resultado:resultado()});
    const [,e]=await Promise.allSettled([a.cerrar({codigo}),b.entregar({codigo,jornada:1,resultado:resultado()})]);
    const v=(await a.ver({codigo})).convocatoria;
    assert.equal(v.fase,'terminada');assert.equal(v.cierres[0].equipos[1].jugado,e.status==='fulfilled');assert.equal(v.equipos[1].jugado,e.status==='fulfilled');
  }
});
test('las manis que llegan se limpian, se limitan y se rechazan si no valen',async()=>{
  const m=await montar(),a=await m.persona('Ana'),mala=nuevaMani('varios');
  mala.nivel.name='<img src=x onerror=alert(1)>';mala.trampa='x';mala.equipos[0].name='"><script>';mala.nivel.blocks[1].kind='vecindario';
  const {codigo,enlace}=await a.publicar(mala);
  assert.match(codigo,/^[A-HJKMNP-TV-Z]{7}$/);assert.equal(enlace,m.url+'/#mani='+codigo);
  const {doc,autor}=await m.cliente().abrir({codigo:codigo.toLowerCase()});
  assert.equal(autor,'Ana');assert.equal(doc.trampa,undefined);assert.doesNotMatch(JSON.stringify(doc),/[<>]/);
  assert.equal((await a.convocar({mani:{codigo},plazo:3})).convocatoria.equipos.length,3);
  for(const d of [null,4,'x',[],{},{__proto__:null,nivel:{blocks:[{kind:'__proto__'},{kind:'constructor'}]}},{tipo:'campana'},{tipo:'campana',pasos:[{}]}]){await falla(a.publicar(d),'mani-mala',400);await falla(a.convocar({mani:{doc:d},plazo:3}),'mani-mala',400);}
  const manca=campana();manca.pasos[1].mani.equipos[2].objetivos=[];await a.publicar(manca);await falla(a.convocar({mani:{doc:manca},plazo:3}),'mani-mala',400);
  await falla(a.publicar({...nuevaMani(),relleno:'x'.repeat(65*1024)}),'mani-grande',413);
  await falla(a.publicar(campana(2,{relleno:'x'.repeat(257*1024)})),'mani-grande',413);
  await falla(a.convocar({mani:{id:'__proto__'},plazo:3}),'no-existe',404);await falla(a.convocar({plazo:3}),'sin-mani',400);
  await falla(a.abrir({codigo:"' OR 1=1"}),'no-existe',404);await falla(a.ver({codigo:{}}),'no-existe',404);
  assert.deepEqual(m.errores,[]);
});
test('una campaña de varias manis se publica limpia y se abre entera',async()=>{
  const m=await montar(),a=await m.persona('Ana'),{codigo}=await a.publicar(campana(5,{name:'<b>Cinco días</b>',sobra:1})),{doc}=await a.abrir({codigo});
  assert.deepEqual([doc.tipo,doc.pasos.length,doc.name,doc.sobra],['campana',5,'bCinco días/b',undefined]);
  assert.deepEqual(doc.pasos.map(p=>p.mani.nivel.name),['Día 1','Día 2','Día 3','Día 4','Día 5']);
  assert.equal((await a.convocar({mani:{codigo},plazo:3})).convocatoria.jornadas,5);
});
test('sin clave o con una clave ajena no se puede nada, y nunca salen claves',async()=>{
  const m=await montar(),[a,b]=await m.gente(),{convocatoria:{codigo}}=await a.convocar({mani:{id:MANI},plazo:5});
  await sentar([a,b],codigo);await a.frase({codigo,frase:FRASE});await a.entregar({codigo,jornada:1,resultado:resultado()});
  for(const o of ['yo','convocar','sentarse','levantarse','jugar','entregar','cerrar','frase','salir','publicar','borrarme'])for(const [clave,error] of [[undefined,'sin-clave'],['corta','sin-clave'],[hex(),'sin-perfil']]){
    const r=await m.crudo({o,codigo,jornada:1,equipo:'grupo-3',resultado:resultado(),frase:FRASE},clave);assert.deepEqual([r.http,r.ok,r.error],[401,false,error],o);
  }
  assert.equal((await m.crudo({o:'perfil',perfil:{apodo:'Nadie'}})).http,401);
  const c=await m.persona('Cris');
  await falla(c.jugar({codigo}),'sin-asiento',403);await falla(c.entregar({codigo,jornada:1,resultado:resultado()}),'sin-asiento',403);await falla(c.cerrar({codigo}),'no-convocas',403);await falla(c.frase({codigo,frase:FRASE}),'sin-asiento',403);await falla(a.frase({codigo,frase:'<b>'}),'frase',400);
  await c.levantarse({codigo});await c.salir({codigo});
  const fuera=await m.crudo({o:'ver',codigo}),v=fuera.convocatoria;
  assert.deepEqual([v.yo,v.tablon,v.cierres],[null,[],[]]);assert.equal(v.equipos[0].de,a.id);assert.ok(v.equipos[0].jugado&&v.equipos.every(e=>e.resultado===null));
  const dentro=await m.crudo({o:'ver',codigo},b.clave),yo=await m.crudo({o:'yo'},a.clave);
  assert.deepEqual(dentro.convocatoria.tablon,[{de:a.id,frase:FRASE,fecha:m.reloj.t}]);
  const {createHash}=await import('node:crypto'),todo=JSON.stringify([fuera,dentro,yo]);
  for(const p of [a,b])for(const s of [p.clave,createHash('sha256').update(p.clave).digest('hex')])assert.ok(!todo.includes(s));
  assert.doesNotMatch(todo,/"clave"|"doc"|"carry"/);
  assert.deepEqual(Object.keys(v.gente[0]),['id','apodo','cara','color','lema','manis']);
  const {filas}=await m.base.consultar('SELECT * FROM perfiles',[]);assert.ok(!JSON.stringify(filas).includes(a.clave));assert.ok(!filas.some(f=>f.clave.includes(f.id)));
  const otra=(await a.convocar({mani:{id:MANI},plazo:5})).convocatoria;assert.equal(otra.convoca,a.id);
  assert.equal((await a.perfil({apodo:'Anita'})).perfil.id,a.id);await falla(a.perfil({apodo:'x'}),'apodo',400);
});
test('borrar el perfil suelta lo que no se ha jugado y deja sin nombre lo jugado',async()=>{
  const m=await montar(),[a,b]=await m.gente(),[uno,dos]=await Promise.all([1,2].map(async()=>(await a.convocar({mani:{id:MANI},plazo:5})).convocatoria.codigo)),{codigo}=await a.publicar(nuevaMani());
  for(const q of [uno,dos])await sentar([a,b],q);
  await a.frase({codigo:uno,frase:FRASE});for(const p of [a,b])await p.entregar({codigo:uno,jornada:1,resultado:resultado()});
  await a.borrarme();await falla(a.yo(),'sin-perfil',401);
  const v=(await b.ver({codigo:uno})).convocatoria,w=(await b.ver({codigo:dos})).convocatoria;
  assert.deepEqual([v.equipos[0].jugado,v.equipos[0].de,v.convoca,v.tablon[0].de],[true,null,null,null]);assert.deepEqual(v.gente.map(g=>g.apodo),['Bea']);
  assert.equal(w.equipos[0].de,null);await b.levantarse({codigo:dos});assert.equal((await b.sentarse({codigo:dos,equipo:'grupo-1'})).convocatoria.equipos[0].de,b.id);
  assert.equal((await b.abrir({codigo})).autor,'');
  m.reloj.t+=6*HORA;assert.equal((await b.ver({codigo:uno})).convocatoria.cierres[0].equipos.filter(e=>e.jugado).length,2);assert.deepEqual((await b.yo()).compania,[]);
  for(const t of ['asientos','jugadas','tablon','uso'])assert.equal((await m.base.consultar('SELECT COUNT(*) AS n FROM '+t+' WHERE perfil=?',[a.id])).filas[0].n,0,t);
});
test('salir quita la convocatoria de mi lista sin borrar lo que jugué',async()=>{
  const m=await montar(),[a,b]=await m.gente(),{convocatoria:{codigo}}=await a.convocar({mani:{id:MANI},plazo:5});
  await sentar([a,b],codigo);await b.entregar({codigo,jornada:1,resultado:resultado()});
  for(const p of [a,b]){await p.salir({codigo});assert.deepEqual((await p.yo()).convocatorias,[]);}
  const v=(await b.ver({codigo})).convocatoria;assert.deepEqual(v.equipos.map(e=>[e.de,e.jugado]),[[null,false],[b.id,true],[null,false]]);
});
test('los límites de tamaño, de método y de peticiones responden con su código',async()=>{
  const m=await montar(),a=await m.persona('Ana'),{convocatoria:{codigo}}=await a.convocar({mani:{id:MANI},plazo:5});
  await a.sentarse({codigo,equipo:'grupo-1'});
  await falla(a.entregar({codigo,jornada:1,resultado:resultado({sobra:'x'.repeat(61*1024)})}),'resultado-grande',413);
  for(const r of [{},{final:{kind:'__proto__'}},[],'x'])await falla(a.entregar({codigo,jornada:1,resultado:r}),'resultado',400);
  for(const jornada of [0,1.5,'1',null])await falla(a.entregar({codigo,jornada,resultado:resultado()}),'jornada',400);
  await falla(a.entregar({codigo,jornada:2,resultado:resultado()}),'jornada',400);
  assert.equal((await m.crudo('x'.repeat(701*1024),a.clave)).http,413);
  const flujo=new ReadableStream({start(q){for(let i=0;i<8;i++)q.enqueue(new Uint8Array(100*1024));q.close();}});
  assert.equal((await m.crudo(flujo,a.clave,{body:flujo,duplex:'half'})).http,413);
  for(const [cuerpo,error] of [['{','cuerpo-malo'],['[]','cuerpo-malo'],['null','cuerpo-malo'],[{o:'constructor'},'orden'],[{o:['yo']},'orden']]){const r=await m.crudo(cuerpo,a.clave);assert.deepEqual([r.http,r.error],[400,error]);}
  const g=await fetch(m.url+'/api/manifiest');assert.equal(g.status,405);assert.equal((await g.json()).ok,false);
  const pedir=(o,clave,ip,extra={})=>atender(new Request('http://x/api/manifiest',{method:'POST',headers:{'x-forwarded-for':ip,...(clave?{Authorization:'Bearer '+clave}:{})},body:JSON.stringify({o,...extra})}),m.base,{ahora:m.reloj.t}).then(r=>r.status);
  for(let i=0;i<60;i++)assert.equal(await pedir('frase',a.clave,'ip'+i%2,{codigo,frase:FRASE}),200);
  assert.equal(await pedir('frase',a.clave,'ip0',{codigo,frase:FRASE}),429);assert.equal(await pedir('ver',a.clave,'ip0',{codigo}),200);
  m.reloj.t+=HORA;assert.equal(await pedir('frase',a.clave,'ip0',{codigo,frase:FRASE}),200);
  let r;for(let i=0;i<=POR_IP.peticiones.max;i++)r=await pedir('ver','','otra',{codigo:'NADA'});assert.equal(r,429);assert.equal(await pedir('ver','','vecina',{codigo:'NADA'}),404);
  for(let i=0;i<=POR_IP.perfiles.max;i++)r=await pedir('perfil',hex(),'fabrica',{perfil:{apodo:'Copia'}});assert.equal(r,429);
});
test('un fallo de la base responde 500 sin contar nada',async()=>{
  const m=await montar(),a=await m.persona('Ana');m.base.tope=0;
  const r=await m.crudo({o:'yo'},a.clave);assert.deepEqual([r.http,r.error],[500,'interno']);assert.doesNotMatch(JSON.stringify(r),/Cortado|SELECT/);assert.equal(m.errores.length,1);
  const t=await tursoDeMentira(),b=abrirTurso(t.url,'ficha');
  await assert.rejects(b.consultar('SELECT * FROM nada',[]),/no such table/);await assert.rejects(abrirTurso(t.url,'otra').consultar('SELECT 1',[]),/401/);
  await b.consultar('CREATE TABLE q(a,b,c)',[]);assert.equal((await b.consultar('INSERT INTO q VALUES(?,?,?)',[1700000000000,null,'ñ'])).cambios,1);
  assert.deepEqual((await b.consultar('SELECT * FROM q',[])).filas,[{a:1700000000000,b:null,c:'ñ'}]);
});
test('sin conexión la entrega espera en su sitio y sale al volver',async()=>{
  const m=await montar(),almacen=nuevoAlmacen(),eventos=new EventTarget(),informes=[];let corte=false,idas=0;
  const pedir=(...q)=>{idas++;return corte?Promise.reject(TypeError('fetch failed')):fetch(...q);};
  const a=await m.persona('Ana',{almacen,eventos,pedir,alReintentar:i=>informes.push(i)});
  const [uno,dos]=[(await a.convocar({mani:{id:MANI},plazo:5})).convocatoria.codigo,(await a.convocar({mani:{id:MANI},plazo:1})).convocatoria.codigo];
  for(const codigo of [uno,dos])await a.sentarse({codigo,equipo:'grupo-1'});
  corte=true;idas=0;
  for(const codigo of [uno,dos])await assert.rejects(a.entregar({codigo,jornada:1,resultado:resultado()}),e=>e.pendiente&&/guardado/.test(e.texto));
  assert.equal(idas,6);idas=0;await falla(a.convocar({mani:{id:MANI},plazo:5}),'sin-conexion');assert.equal(idas,1);await falla(a.ver({codigo:uno}),'sin-conexion');assert.equal(idas,4);
  assert.deepEqual(a.pendientes(),[{codigo:uno,jornada:1},{codigo:dos,jornada:1}]);
  assert.equal(crearCompania({url:m.url,clave:a.clave,almacen,eventos:null}).pendientes().length,2);
  assert.equal((await a.reintentar()).quedan,2);
  corte=false;m.reloj.t+=2*HORA;eventos.dispatchEvent(new Event('online'));
  const i=await a.reintentar();
  assert.deepEqual(i.enviadas,[{codigo:uno,jornada:1}]);assert.equal(i.rechazadas[0].codigo,dos);assert.match(i.rechazadas[0].texto,/plazo/);assert.equal(i.quedan,0);assert.equal(informes.length,1);
  assert.equal((await a.ver({codigo:uno})).convocatoria.equipos[0].jugado,true);
  const roto={getItem(){throw Error('no');},setItem(){throw Error('no');}},b=crearCompania({url:m.url,clave:hex(),almacen:roto,eventos:null,esperar:async()=>{},pedir:()=>Promise.reject(Error('no'))});
  await assert.rejects(b.entregar({codigo:uno,jornada:1,resultado:resultado()}),e=>e.pendiente);assert.equal(b.pendientes().length,1);
  const c=crearCompania({url:m.url,clave:hex(),almacen:nuevoAlmacen(),eventos:null,esperar:async()=>{},pedir:async()=>new Response('<html>',{status:502})});await falla(c.ver({codigo:uno}),'servidor',502);
});
test('ninguna consulta recorre una tabla entera',async()=>{
  const m=await montar(),l=await m.gente(),[a]=l,{codigo:p}=await a.publicar(campana()),{convocatoria:{codigo}}=await a.convocar({mani:{codigo:p},plazo:5});
  await sentar(l,codigo);await a.frase({codigo,frase:FRASE});await a.jugar({codigo});for(const q of l)await q.entregar({codigo,jornada:1,resultado:resultado()});
  await a.sentarse({codigo,equipo:'grupo-1'});await a.levantarse({codigo});await a.yo();await a.abrir({codigo:p});m.reloj.t+=6*HORA;await a.ver({codigo});await a.salir({codigo});await a.borrarme();
  for(const sql of [...m.base.sql].filter(s=>!s.startsWith('CREATE'))){
    const plan=(await m.base.consultar('EXPLAIN QUERY PLAN '+sql,Array(sql.split('?').length-1).fill(null))).filas.map(f=>f.detail);
    assert.ok(!plan.some(d=>/^SCAN /.test(d)),sql+'\n'+plan.join('\n'));
  }
});
test('la base se elige por el entorno y en Vercel nunca es un archivo',async()=>{
  const d=await carpeta(),ruta=join(d,'x.db');
  for(const e of [{VERCEL:'1'},{TURSO_DATABASE_URL:'libsql://x'},{VERCEL:'1',TURSO_AUTH_TOKEN:'x'}])await assert.rejects(abrirBase(e,ruta),/TURSO_DATABASE_URL/);
  assert.equal(existsSync(ruta),false);
  let destino;await abrirTurso('libsql://mani.turso.io','x',async u=>{destino=u;return Response.json({results:[{type:'ok',response:{result:{cols:[],rows:[],affected_row_count:0}}}]});}).consultar('SELECT 1');
  assert.equal(destino,'https://mani.turso.io/v2/pipeline');
  const antes={...process.env};process.env.VERCEL='1';delete process.env.TURSO_DATABASE_URL;delete process.env.TURSO_AUTH_TOKEN;
  const {default:entrada}=await import('../api/manifiest.mjs'),error=console.error;console.error=()=>{};
  const r=await entrada.fetch(new Request('http://x/api/manifiest',{method:'POST',body:'{"o":"ver"}'}));console.error=error;
  assert.equal(r.status,503);assert.equal((await r.json()).error,'sin-base');
  const t=await tursoDeMentira();process.env.TURSO_DATABASE_URL=t.url;process.env.TURSO_AUTH_TOKEN='ficha';
  const s=await entrada.fetch(new Request('http://x/api/manifiest',{method:'POST',headers:{Authorization:'Bearer '+hex()},body:JSON.stringify({o:'perfil',perfil:{apodo:'Ana'}})}));
  for(const k of ['VERCEL','TURSO_DATABASE_URL','TURSO_AUTH_TOKEN'])if(antes[k]===undefined)delete process.env[k];else process.env[k]=antes[k];
  assert.equal(s.status,200);assert.equal((await s.json()).perfil.apodo,'Ana');
});
test('lo que se publica es solo el juego',async()=>{
  const d=await carpeta(),juego=join(d,'juego.html'),destino=join(d,'publico'),PAGINA='<!DOCTYPE html>\n<html lang="es"><p>hola',base={TURSO_DATABASE_URL:'x',TURSO_AUTH_TOKEN:'x'};await writeFile(juego,PAGINA);
  await preparar(juego,destino,base);await writeFile(join(destino,'viejo'),'x');await preparar(juego,destino,base);
  assert.deepEqual(await readdir(destino),['index.html']);assert.equal(await readFile(join(destino,'index.html'),'utf8'),PAGINA);
  await preparar(juego,destino,{});assert.match(await readFile(join(destino,'index.html'),'utf8'),/<html lang="es" data-compania="no">/);assert.match(await readFile(join(RAIZ,'Jugar.html'),'utf8'),/<html lang="es">/);
  const v=JSON.parse(await readFile(join(RAIZ,'vercel.json'),'utf8'));assert.equal(v.outputDirectory,'publico');assert.equal(v.buildCommand,'node servidor/publicar.mjs');
  const reglas=Object.entries(v.git.deploymentEnabled),despliega=r=>{const l=reglas.filter(([p])=>matchesGlob(r,p));return !l.length||l.some(([,q])=>q);};
  assert.ok(despliega('main'));for(const r of ['develop','feature/12-cordon-en-movil','release/0.0.1','hotfix/0.0.2','claude/hilo'])assert.ok(!despliega(r),r);
});
test('compania.js cabe en el juego compilado',async()=>{assert.match(await bundle('compania.js'),/return \{crearCompania,publicar\};/);});
test('el arranque local sirve el juego y la API y ningún otro archivo',async()=>{
  const d=await carpeta(),h=spawn(process.execPath,[join(RAIZ,'servidor/local.mjs'),'--puerto','0','--datos',d],{env:{...process.env,TURSO_DATABASE_URL:'',TURSO_AUTH_TOKEN:'',VERCEL:''}}),fin=new Promise(f=>h.once('exit',f));
  try{
    let t='';const url=await new Promise((f,mal)=>{h.stdout.on('data',q=>{t+=q;const u=t.match(/http:\/\/127\.0\.0\.1:\d+/);if(u)f(u[0]);});h.once('exit',()=>mal(Error('No arranca')));});
    const juego=await fetch(url+'/?x=1');assert.equal(juego.status,200);assert.match(await juego.text(),/MANIFIEST/i);
    const suelto=ruta=>new Promise((f,mal)=>pedirHttp(url,{path:ruta},r=>{r.resume();f(r.statusCode);}).on('error',mal).end());
    for(const ruta of ['/Jugar.html','/../CLAUDE.md','/%2e%2e/CLAUDE.md','/docs/INDICE.md','/src/main.js','/servidor/base.mjs','/datos/manifiest.db','/..\\package.json'])assert.equal(await suelto(ruta),404,ruta);
    const c=crearCompania({url,clave:hex(),almacen:nuevoAlmacen(),eventos:null});assert.equal((await c.perfil({apodo:'Ana'})).perfil.apodo,'Ana');
    assert.ok((await readdir(d)).includes('manifiest.db'));
  }finally{h.kill();await fin;}
});

const mandar=(foto,valor,clase='marcha',objetivo=0)=>({id:foto.siguiente,base:foto.revision,valor,clase,objetivo});
for(const tipo of ['local','turso']){
  test(tipo+': mani compartida, dos órdenes opuestas y una sola revisión recuperable',async()=>{
    const {gente,reloj,base,errores}=await montar(tipo),[a,b,c]=await gente();
    const {convocatoria:{codigo,compartida}}=await a.convocar({mani:{id:MANI},plazo:1,compartida:true});
    assert.equal(compartida,true);
    const d={codigo,jornada:1},ver={...d,observar:true};
    await sentar([a,b],codigo);
    await falla(c.pulso(d),'sin-asiento',403);
    await falla(a.entregar({...d,resultado:resultado()}),'modo',409);
    const [{foto:x},{foto:y}]=await Promise.all([a.jugar(d),b.jugar(d)]);
    const una=mandar(x,'parar'),otra=mandar(y,'seguir');
    reloj.t+=4000;
    const [r,t]=await Promise.all([a.pulso({...d,orden:una,fecha:1e15}),b.pulso({...d,orden:otra,revision:99})]);
    assert.deepEqual([r.revision,t.revision].sort(),[3,4]);
    const [i,j]=await Promise.all([a.pulso(ver),b.pulso(ver)]);
    assert.equal(i.revision,j.revision);
    assert.deepEqual(i.jugadores,j.jugadores);
    assert.equal(i.avance,4);
    assert.equal(i.marcha,r.revision>t.revision?'parar':'seguir');
    assert.equal(i.eventos[0].sustituida,4);
    assert.equal(i.eventos[1].sustituye,3);
    assert.equal(i.eventos[1].fecha,reloj.t);
    assert.deepEqual(i.eventos.map(e=>e.apodo).sort(),['Ana','Bea']);
    assert.equal((await a.pulso({...d,orden:una})).revision,4);
    await falla(a.pulso({...d,orden:{...una,valor:'seguir'}}),'repetida',409);
    await falla(a.pulso({...d,orden:mandar(i,999,'zona')}),'orden-mani',400);
    const [p,q]=i.jugadores;
    assert.notEqual(p.zona,q.zona);
    const zona=p.zona,cliente=p.equipo==='grupo-1'?b:a;
    await cliente.pulso({...d,orden:mandar(await cliente.pulso(ver),zona,'zona')});
    reloj.t+=4000;
    const juntas=await a.pulso({...d,desde:4});
    assert.equal(juntas.eventos.length,1);
    assert.equal(juntas.jugadores[0].x,juntas.jugadores[1].x);
    assert.equal(juntas.jugadores[0].zona,juntas.jugadores[1].zona);
    reloj.t+=60000;
    const vuelve=await a.pulso({...d,orden:mandar(juntas,'parar')});
    assert.equal(vuelve.avance,juntas.avance);
    assert.ok(vuelve.eventos.at(-1).rechazada);
    assert.equal(vuelve.jugadores.filter(p=>p.conectado).length,1);
    const inicio=[base.llamadas,base.escritas];
    const muestra=await a.pulso(d);
    console.log(tipo,'pulso',base.llamadas-inicio[0],'llamadas',base.escritas-inicio[1],'filas escritas',Buffer.byteLength(JSON.stringify(muestra)),'bytes');
    await b.levantarse(d);
    await falla(b.pulso(d),'sin-asiento',403);
    await a.cerrar(d);
    await falla(a.pulso(d),'jornada-cerrada',409);
    assert.deepEqual(errores,[]);
  });
}
test('una mani se recupera del archivo sin memoria del servidor y el registro queda acotado',async()=>{
  const ruta=join(await carpeta(),'viva.db'),reloj={ahora:hoy+=40*24*HORA};
  const iniciar=async()=>{
    const base=await abrirLocal(ruta),s=await arrancar({puerto:0,base,opciones:reloj});
    const cliente=clave=>crearCompania({clave,url:s.url,almacen:nuevoAlmacen(),eventos:null});
    return {cliente,cerrar:async()=>{await s.cerrar();base.cerrar();}};
  };
  const clave=hex(),s=await iniciar(),a=s.cliente(clave);
  let d,f;
  try{
    await a.perfil({apodo:'Ana'});
    const {convocatoria:{codigo}}=await a.convocar({mani:{id:MANI},plazo:1,compartida:true});
    d={codigo,jornada:1};
    await sentar([a],codigo);
    f=(await a.jugar(d)).foto;
    for(let i=0;i<36;i++)f=await a.pulso({...d,orden:mandar(f,i%2?'seguir':'parar')});
  }finally{await s.cerrar();}
  const nuevo=await iniciar();
  try{
    const b=nuevo.cliente(clave),r=await b.pulso({...d,observar:true,desde:1});
    assert.equal(r.eventos.length,32);
    assert.ok(r.resincronizada);
    assert.equal(r.revision,f.revision);
    assert.equal(r.siguiente,f.siguiente);
    assert.deepEqual(r.jugadores,f.jugadores);
    await falla(b.pulso({...d,orden:{...mandar(r,'parar'),id:'1:1'}}),'repetida',409);
    reloj.ahora+=HORA;
    assert.equal((await b.ver(d)).convocatoria.fase,'terminada');
  }finally{await nuevo.cerrar();}
});
