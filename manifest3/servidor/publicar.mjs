import {mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..');
export async function publicar(juego=join(RAIZ,'Jugar.html'),destino=join(RAIZ,'publico'),entorno=process.env){
  await rm(destino,{recursive:true,force:true});
  await mkdir(destino,{recursive:true});
  const pagina=await readFile(juego,'utf8'),conBase=entorno.TURSO_DATABASE_URL&&entorno.TURSO_AUTH_TOKEN;
  await writeFile(join(destino,'index.html'),conBase?pagina:pagina.replace('<html lang="es">','<html lang="es" data-compania="no">'));
  return destino;
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log('Listo para publicar: '+await publicar());
