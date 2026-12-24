import {cp,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {IDIOMAS} from '../src/idioma.js';
import {DIRECCION} from '../src/compartir.js';
import {manifiesto,mapaDelSitio,pagina,robots} from './cabecera.mjs';
const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..');
export async function publicar(juego=join(RAIZ,'Jugar.html'),destino=join(RAIZ,'publico'),entorno=process.env){
  await rm(destino,{recursive:true,force:true});
  await cp(join(RAIZ,'web'),destino,{recursive:true});
  const texto=await readFile(juego,'utf8'),conBase=!!(entorno.TURSO_DATABASE_URL&&entorno.TURSO_AUTH_TOKEN),escribe=(f,t)=>writeFile(join(destino,f),t);
  await escribe('index.html',pagina(texto,'es',DIRECCION+'/',conBase));
  for(const k of Object.keys(IDIOMAS)){
    await mkdir(join(destino,k));
    await escribe(k+'/index.html',pagina(texto,k,undefined,conBase));
    await escribe('manifiesto-'+k+'.webmanifest',JSON.stringify(manifiesto(k)));
  }
  await escribe('robots.txt',robots());
  await escribe('sitemap.xml',mapaDelSitio());
  return destino;
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log('Listo para publicar: '+await publicar());
