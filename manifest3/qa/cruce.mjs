import {launch,sleep} from './cdp.mjs';import path from 'node:path';import os from 'node:os';
const T={pc:[1440,850,false,1],vert:[390,844,true,2],hor:[844,390,true,2],mini:[320,568,true,2]},n=process.argv[2]||'pc',[w,h,m,d]=T[n],out=path.resolve(process.argv[3]||path.join(os.tmpdir(),'manifest3-cruce'))+path.sep;
const p=await launch(w,h),r=[],ok=(t,v,x='')=>r.push((v?'BIEN ':'MAL  ')+t+' '+x),foto=q=>p.shot(out+n+'-'+q+'.jpg'),J=async e=>JSON.parse(await p.ev('JSON.stringify('+e+')'));
const abre=async i=>{await p.ev(`qa.P.cerrar();qa.s.ev={k:'cruce',i:${i}};qa.P.pintar()`);await sleep(350);},puesta=()=>p.ev("document.querySelector('.cual.puesta').innerText.replace(/\\n+/g,' / ')");
const sobre=(j,t,dy=0)=>J(`(()=>{const l=document.querySelector('.opcion[data-ruta="${j}"] .trazo'),q=l.getPointAtLength(l.getTotalLength()*${t}).matrixTransform(l.getScreenCTM());return [q.x,q.y+${dy}]})()`);
const letrero=j=>J(`(r=>[r.x+r.width/2,r.y+r.height/2])(document.querySelector('.letrero[data-ruta="${j}"]').getBoundingClientRect())`);
const toca=async([x,y])=>{if(!m)return p.click(x,y);await p.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await sleep(40);await p.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(120);};
const boton=()=>J("(r=>[r.x+r.width/2,r.y+r.height/2,r.height,r.bottom])(document.querySelector('.cual.puesta button').getBoundingClientRect())");
try{
  await p.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:d,mobile:m});await p.send('Emulation.setTouchEmulationEnabled',{enabled:m,...(m?{maxTouchPoints:5}:{})});await p.open(process.env.JUEGO||'prueba.html');await sleep(2000);
  await p.ev("qa.mision('grande')");await sleep(500);await p.ev("qa.P.accion('ans:0')");await sleep(1500);
  for(const i of [1,2]){
    await abre(i);await foto('cruce'+i);const nombres=await J("[...document.querySelectorAll('.letrero')].map(e=>e.textContent)");
    ok('cruce '+i+': nada elegido al abrir',/ruta/.test(await puesta())&&!await p.ev("!!document.querySelector('.cual.puesta button')"),await puesta());
    ok('cruce '+i+': no desborda',await p.ev("(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1)(document.querySelector('#modal'))"),await p.ev("(e=>e.scrollHeight+'/'+e.clientHeight)(document.querySelector('#modal'))"));
    for(let j=0;j<nombres.length;j++){
      const alto=await p.ev("document.querySelector('#modal').offsetHeight");await toca(await letrero(j));ok('letrero elige '+nombres[j],(await puesta()).startsWith(nombres[j]),await puesta());
      ok('el panel no cambia de tamaño',alto===await p.ev("document.querySelector('#modal').offsetHeight"));const b=await boton();ok('«Ir por aquí» a la vista y con tamaño',b[2]>=44&&b[3]<=h,b.join());
      await toca(await letrero((j+1)%nombres.length));await toca(await sobre(j,.5,m?8:4));ok('la línea elige '+nombres[j],(await puesta()).startsWith(nombres[j]),await puesta());
    }
    await foto('cruce'+i+'-elegida');
  }
  if(!m){
    await abre(2);const a=await sobre(1,.5),c=await sobre(0,.5);await p.mouse('mouseMoved',5,5,'none');await p.mouse('mouseMoved',...a,'none');await sleep(60);ok('pasar el ratón explica',(await puesta()).startsWith('Los callejones'),await puesta());
    await p.mouse('mouseMoved',...c,'none');await sleep(20);const b=await boton();await p.mouse('mouseMoved',b[0],b[1],'none');await sleep(250);ok('cruzar otra ruta de camino al botón no la cambia',(await puesta()).startsWith('Los callejones'),await puesta());
    await p.mouse('mouseMoved',...c,'none');await sleep(250);ok('quedarse en otra ruta la cambia',(await puesta()).startsWith('La avenida'),await puesta());
    await p.click(...a);await p.mouse('mouseMoved',...c,'none');await sleep(250);ok('un clic la deja fija',(await puesta()).startsWith('Los callejones'),await puesta());
    await abre(2);await p.tap('Digit3');ok('la tecla 3 marca sin confirmar',(await puesta()).startsWith('La sede')&&await p.ev("qa.s.ev?.k==='cruce'"),await puesta());
  }
  await abre(1);await toca(await letrero(1));await toca((await boton()).slice(0,2));await sleep(300);ok('«Ir por aquí» sigue la ruta',await p.ev("qa.s.route[1]==='instituto'&&!qa.modal"),await p.ev('qa.s.route.join()'));
}catch(e){r.push('ERROR '+e.message);}finally{console.log(n+'\n'+r.join('\n'));if(r.some(q=>!q.startsWith('BIEN')))process.exitCode=1;console.log(p.errors.slice(0,3));await Promise.race([p.close(),sleep(2000)]);}
