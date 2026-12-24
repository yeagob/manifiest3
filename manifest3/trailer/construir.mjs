import fs from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const raiz=fileURLToPath(new URL('..',import.meta.url)),origen=process.env.ORIGEN||raiz;
const cambia=(t,a,b)=>{if(t.split(a).length!==2)throw Error('No aparece una sola vez: '+a.slice(0,60));return t.replace(a,()=>b);};
export async function construir(){
  const r=spawnSync(process.execPath,['build.mjs','prueba-trailer.html'],{cwd:origen,encoding:'utf8'});if(r.status)throw Error(r.stderr);
  const f=path.join(raiz,'prueba-trailer.html');let t=await fs.readFile(path.join(origen,'prueba-trailer.html'),'utf8');
  t=cambia(t,'alta:{dpr:2,atlas:160,calle:1,hoja:112,rot:2048,lejos:62}','alta:{dpr:3,atlas:480,calle:2,hoja:336,rot:4096,lejos:1}');
  t=cambia(t,'const LADO=2048;','const LADO=8192;');
  t=cambia(t,'D=Math.max(1,Math.min(Q.dpr,devicePixelRatio||1)*rebaja);if(rebaja<1&&(devicePixelRatio||1)<1.5)D=Math.min(1,devicePixelRatio||1)*rebaja;','D=window.TOMA?.dpr||2;');
  t=cambia(t,'if(listo&&!salto&&suave>.0235)','if(false)');
  t=cambia(t,'2048/b.pw,(l.h>12?2048:1024)/b.ph)','4096/b.pw,4096/b.ph)');
  t=cambia(t,'P=vista(W,H,D,cam.x,cam.z,v.abajo||0);','if(window.TOMA?.x!==undefined){cam.x=TOMA.x;cam.z=TOMA.z;salto=null;}P=vista(W,H,D,cam.x,cam.z,window.TOMA?.baja?-TOMA.baja*H/D:v.abajo||0);');
  t=cambia(t,'const WINDOW=30;','const WINDOW=window.TOMA?.alcance||30;');
  t=cambia(t,'CUBOS=192,TOPE=4096','CUBOS=192,TOPE=16384');
  t=cambia(t,'hoja(res,pag,lado=2048)','hoja(res,pag,lado=6144)');
  t=cambia(t,'const LEJOS=46;','const LEJOS=window.TOMA?.lejos||46;');
  t=cambia(t,'const ALCANCE=30;','const ALCANCE=window.TOMA?.lejos||30;');
  t=cambia(t,'if(limpio)return;if(LEVELS[s.level].salida)','if(limpio){if(window.TOMA?.cantos)consignas(s,V,t,v);return;}if(LEVELS[s.level].salida)');
  t=cambia(t,'escena.dibujar(s,v,reloj,dt);hacer(','if(!window.TOMA?.ciego)escena.dibujar(s,v,reloj,dt);hacer(');
  t=cambia(t,"est.gesto=saltitos.gesto(j,b?'habla':a,t,b&&a!=='habla'?a:'');","est.gesto=window.TOMA?.cara?.[p.id]??saltitos.gesto(j,b?'habla':a,t,b&&a!=='habla'?a:'');");
  t=cambia(t,'function abrirAsamblea({','window.__as=(...a)=>abrirAsamblea(...a);\nfunction abrirAsamblea({');
  await fs.writeFile(f,t);return 'prueba-trailer.html';
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(await construir());
