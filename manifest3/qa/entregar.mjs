import {spawnSync} from 'node:child_process';
import {copyFileSync,rmSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const raiz=fileURLToPath(new URL('..',import.meta.url)),f='prueba-'+process.pid+'.html',haz=(...a)=>spawnSync(process.execPath,a,{cwd:raiz,stdio:'inherit'}).status===0;
const bien=haz('build.mjs',f)&&haz('qa/play.mjs',f);
if(bien)copyFileSync(path.join(raiz,f),path.join(raiz,'Jugar.html'));
rmSync(path.join(raiz,f),{force:true});console.log(bien?'Jugar.html actualizado':'No se entrega: Jugar.html se queda como estaba');process.exit(bien?0:1);
