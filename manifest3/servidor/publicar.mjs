import {copyFile,mkdir,rm} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..');
export async function publicar(juego=join(RAIZ,'Jugar.html'),destino=join(RAIZ,'publico')){
  await rm(destino,{recursive:true,force:true});
  await mkdir(destino,{recursive:true});
  await copyFile(juego,join(destino,'index.html'));
  return destino;
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log('Listo para publicar: '+await publicar());
