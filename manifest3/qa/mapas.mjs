import fs from 'node:fs/promises';
import {launch,sleep,root} from './cdp.mjs';
import {bundle} from '../build.mjs';
const solo=process.argv[2]||'todo',cap=root+'/docs/capturas/mapas',tmp='prueba-mapas-'+solo+'.html',lee=f=>fs.readFile(root+'/src/'+f,'utf8');
const [shell,css,juego,plano]=await Promise.all([lee('index.html'),Promise.all(['style.css','prensa.css','documento.css','editor.css'].map(lee)).then(l=>l.join('\n')),bundle(),bundle('plano.js')]);
const js='(()=>{'+juego+';window.RUTAS=M_rutas_js.RUTAS;})();(()=>{'+plano+';window.MAPA={...M_plano_js,...M_trazado_js,...M_ciudades_js};})();';
await fs.writeFile(root+'/'+tmp,shell.replace('/*STYLE*/',()=>css).replace('/*BUNDLE*/',()=>'"use strict";'+js.replace(/<\/script/gi,'<\\/script')));
const p=await launch(1440,850),exige=(t,v)=>{console.log((v?'✓ ':'✗ ')+t);if(!v)process.exitCode=1;};
const escena=async(x,nombre,ruta='instituto,avenida',avance=9)=>{
  await p.ev("qa.mision('grande');qa.s.walls.forEach(w=>{w.x=MAPA.apartar(w.x,w.w,RUTAS.grande);});");await sleep(700);
  await p.ev(`(()=>{const [a,b]='${ruta}'.split(','),s=qa.s;s.ev=null;s.open=true;s.route[1]=a;s.route[2]=b;const d=${x+avance}-s.blocks.find(q=>q.kind==='cabeza').x;s.blocks.forEach(q=>{q.x+=d;});s.people.forEach(q=>{if(q.b)q.x+=d;});qa.v.mira=${x};qa.v.limpio=true;})()`);await p.ev(`qa.escena.ir(${x})`);await sleep(1300);
  await p.ev(`(()=>{const c=qa.escena.fotograma({ancho:1440,alto:810,x:${x},zoom:1});window.IMG=c.toDataURL('image/jpeg',.9);})()`);await fs.mkdir(cap,{recursive:true});await fs.writeFile(cap+'/'+nombre+'.jpg',Buffer.from((await p.ev('IMG')).split(',')[1],'base64'));
};
try{
  await p.open(tmp);await sleep(900);
  if(solo==='todo'||solo==='escena'){
    await p.ev("qa.mision('grande')");await sleep(1000);
    exige('la mani final lleva calles reales',await p.ev('RUTAS.grande.every(g=>g.opts.every(o=>o.via))'));
    for(const [n,ruta,calle] of [['calle-al-fondo-xativa','instituto,avenida',"Carrer de l'Arquebisbe Mayoral"],['calle-al-fondo-mercado','mercado,avenida','Carrer de Requena'],['calle-al-fondo-colon','mercado,avenida','Carrer de Pérez Bayer']]){
      const l=await p.ev(`MAPA.viaDe(RUTAS.grande,['taller',...'${ruta}'.split(','),'plaza']).cruces.filter(c=>c.lado!=='frente')`),c=l.find(c=>c.name===calle)||l[1];console.log(n+': '+c.x+' '+c.name+' '+c.ang+'º '+c.w+' m');await escena(c.x,n,ruta);
    }
  }
  if(solo==='todo'||solo==='sitio'){
    await p.ev("qa.mision('grande')");await sleep(1000);const x=await p.ev("RUTAS.grande[2].opts[0].via.calles.sort((a,b)=>b.to-b.x-a.to+a.x)[0].x+22");
    await escena(x,'calle-descrita','instituto,avenida',30);exige('la calle se dibuja con lo descrito',await p.ev("RUTAS.grande.every(g=>g.opts.every(o=>o.via.calles.every(c=>c.name==='Calle sin nombre'||c.name==='Plaza'||c.edificios)))"));
    await p.ev("RUTAS.grande.forEach(g=>g.opts.forEach(o=>o.via.calles.forEach(c=>{delete c.edificios;delete c.tonos;delete c.tiendas;})))");await escena(x,'calle-sin-describir','instituto,avenida',30);
  }
  if(solo==='todo'||solo==='plano'){
    const monta=async()=>{await p.ev("(()=>{document.body.innerHTML='<div id=\"caja\" style=\"padding:20px;background:#e9dcb6;min-height:100vh;box-sizing:border-box\"></div>';document.body.style.overflow='auto';window.ULT=undefined;window.PL=MAPA.crearPlano(document.querySelector('#caja'),{alCambiar:m=>{window.ULT=m;}});})()");await sleep(300);};
    const en=(x,y)=>p.ev(`(()=>{const r=document.querySelector('.lienzo').getBoundingClientRect();return [r.x+r.width*${x},r.y+r.height*${y}]})()`),boton=async a=>{const r=await p.ev(`(()=>{const b=document.querySelector('[data-p=${a}]');if(!b||b.disabled)return null;const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);if(!r)throw Error('Sin botón '+a);await p.click(...r);await sleep(150);};
    await monta();await p.click(...await en(.3,.75));await p.click(...await en(.68,.3));exige('dos toques dan una ruta',await p.ev('ULT&&MAPA.tramosDe(ULT).length>1'));
    await boton('sugerir');exige('propone desvíos',await p.ev('!!ULT.desvios'));const antes=await p.ev('JSON.stringify(ULT.puntos[1])');
    const bola=await p.ev("(()=>{const r=document.querySelector('[data-i=\"1\"]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");await p.drag(...bola,bola[0]-90,bola[1]+30);await sleep(150);exige('un punto se arrastra',await p.ev('JSON.stringify(ULT.puntos[1])')!==antes);
    await boton('mas');await boton('menos');await boton('atras');exige('se puede quitar un punto',await p.ev('ULT===null'));
    await p.ev('PL.poner(MAPA.MAPAS.grande)');await sleep(200);await p.shot(cap+'/marcar-la-ruta.jpg');
    await p.size(390,780,true);await monta();await p.ev('PL.poner(MAPA.MAPAS.grande)');await sleep(300);await p.shot(cap+'/marcar-la-ruta-movil.jpg');exige('cabe en un móvil',await p.ev('document.documentElement.scrollWidth<=390'));
    await p.size(1440,850);await p.ev("document.body.innerHTML='<div style=\"display:grid;place-items:center;height:100vh;background:#e9dcb6\">'+MAPA.planoSvg(MAPA.vestir(RUTAS.grande,MAPA.MAPAS.grande),{ciudad:'valencia',eleccion:['taller','mercado',null,'plaza'],x:112,W:1240,H:780})+'</div>'");await sleep(200);await p.shot(cap+'/ruta-de-valencia.jpg');
  }
  if(solo==='todo'||solo==='ciudades'){
    const R={madrid:[[557,521],[389,-188],[453,-627],[127,-559],[-383,-377]],barcelona:[[-810,9],[-386,-161],[-102,-246],[373,230],[754,393]]};
    for(const [id,puntos] of Object.entries(R)){
      await p.size(1440,850);await p.open(tmp);await sleep(700);
      const pulsa=q=>p.ev(`(()=>{const b=document.querySelector('${q}');b?.click();return !!b})()`),espera=async(t,q)=>{let v=false;for(let i=0;i<40&&!(v=await p.ev(q));i++)await sleep(100);exige(t,v);};
      await pulsa('[data-a=editor]');await sleep(300);await pulsa('[data-e="nueva:varios:valencia"]');await sleep(200);
      await p.ev(`(()=>{const l=document.querySelector('[data-c="@ciudad"]');l.value='${id}';l.dispatchEvent(new Event('change',{bubbles:true}));})()`);await sleep(200);await pulsa('[data-e="tool:ruta"]');await sleep(150);await pulsa('[data-e="vaciar"]');await sleep(150);
      for(const [x,y] of [[.35,.75],[.6,.3]]){const r=await p.ev("(()=>{const l=document.querySelector('#ed-mapa .lienzo');l.scrollIntoView({block:'center'});const r=l.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()");await p.click(r[0]+r[2]*x,r[1]+r[3]*y);await sleep(150);}
      await pulsa('[data-e="proponer"]');await sleep(150);exige(id+': el editor marca la ruta',await p.ev(`localStorage['manifest3:manis'].includes('"ciudad":"${id}"')`));
      await p.shot(cap+'/editor-'+id+'.jpg');await p.size(390,780,true);await sleep(200);await p.ev("document.querySelector('#ed-mapa').scrollIntoView()");await sleep(100);exige(id+': cabe en un móvil',await p.ev('document.documentElement.scrollWidth<=390'));await p.shot(cap+'/editor-'+id+'-movil.jpg');await p.size(1440,850);await sleep(150);
      await pulsa('[data-e="probar"]');await sleep(200);await pulsa('[data-e$=":grupo-2"][data-e^="probarSi"]');await sleep(900);await p.ev("(()=>{let n=0;while(qa.s.ev&&n++<4)qa.hacer('responder',0);document.querySelector('#modal [data-a]')?.click();})()");await espera(id+': se juega','qa.s.time>1');
      await p.ev(`(()=>{const R=RUTAS[qa.s.level],c=MAPA.viaDe(R,R.map(g=>g.opts[0].id)).cruces.filter(c=>c.lado!=='frente'&&Math.abs(c.ang)<35).sort((a,b)=>b.prof-a.prof)[0];window.CR=c;qa.s.walls=[];qa.v.mira=c.x;qa.v.limpio=true;qa.escena.ir(c.x);})()`);await sleep(1300);await p.ev("window.IMG=qa.escena.fotograma({ancho:1440,alto:810,x:CR.x,zoom:1}).toDataURL('image/jpeg',.9)");await fs.writeFile(cap+'/calle-al-fondo-'+id+'.jpg',Buffer.from((await p.ev('IMG')).split(',')[1],'base64'));console.log(id,await p.ev('JSON.stringify(CR)'));
      await p.ev(`(()=>{const m=MAPA.sanearMapa({ciudad:'${id}',puntos:${JSON.stringify(puntos)}});m.desvios=MAPA.sugerirDesvios(m);const T=MAPA.tramosDe(m),k=T.map((g,i)=>i<T.length/2?g.opts[0].id:null);document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:#e9dcb6">'+MAPA.planoSvg(T,{ciudad:'${id}',eleccion:k,x:T[Math.floor(T.length/2)].x,W:1240,H:780})+'</div>');})()`);await sleep(200);await p.shot(cap+'/ruta-de-'+id+'.jpg');
    }
  }
  if(solo==='todo'||solo==='misiones'){
    for(const [id,foto] of [['gatos',true],['vispera'],['papel'],['compas',true],['cordon']]){
      await p.size(1440,850);await p.open(tmp);await sleep(600);await p.ev("qa.mision('"+id+"')");await sleep(900);
      await p.ev("(()=>{let n=0;while(qa.s.ev&&n++<4)qa.hacer('responder',0);document.querySelector('#modal [data-a]')?.click();})()");await p.ev("if(qa.s.level==='gatos')qa.s.stage=2");for(let i=0;i<80&&await p.ev('qa.escena.cargando!==false');i++)await sleep(150);await sleep(500);
      if(foto)await p.shot(cap+'/jugando-'+id+'.jpg');await p.ev("qa.P.accion('mapa')");await sleep(500);
      exige(id+': el mapa es un plano con calles de San Telmo',await p.ev("!!document.querySelector('svg.plano-real .nombre')&&!document.querySelector('svg.esquema')"));if(foto)await p.shot(cap+'/mapa-'+id+'.jpg');
      await p.size(390,780,true);await sleep(400);exige(id+': cabe en un móvil',await p.ev('document.documentElement.scrollWidth<=390'));if(id==='gatos')await p.shot(cap+'/mapa-'+id+'-movil.jpg');
    }
  }
  exige('no pide nada a la red',!p.requests.length);if(p.errors.length){console.log(p.errors.slice(0,3));process.exitCode=1;}
}finally{await p.close();await fs.rm(root+'/'+tmp,{force:true});}
