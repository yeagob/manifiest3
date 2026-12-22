import fs from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {CIUDADES,MAPAS} from '../src/ciudades.js';
import {abrir,puntoEn} from '../src/callejero.js';
import {sanearMapa,tramosDe} from '../src/trazado.js';
import {EDIFICIOS,TONOS,TIENDAS_SITIO,AMBIENTES,sanearSitio,fichaDeRuta} from '../src/sitio.js';
const aqui=dirname(fileURLToPath(import.meta.url)),MODELO=process.env.GEMINI_MODELO||'gemini-3.8-flash',FOTOS=10,AGENTE={'User-Agent':'manifiest-mapas/0.1'};
export async function clave(){
  if(process.env.GEMINI_KEY)return process.env.GEMINI_KEY;
  return (await fs.readFile(join(aqui,'..','.env'),'utf8').catch(()=>'')).match(/^\s*GEMINI_KEY\s*=\s*["']?([^"'\r\n]+)/m)?.[1].trim()||'';
}
const cajas=async()=>JSON.parse(await fs.readFile(join(aqui,'ciudades.json'),'utf8'));
const MALA=/interior|prote|movimiento 15|democracia|orgull|orgullo|cena|cooking|nadal|navidad|refugi|fiesta|festa|falla|afilador|l[aà]pida|detalle|detall|mural|graffiti|grafit|estatua|escultura|proces|desfile|cursa|carrera|covid|exposici|pati\b|sala\b|retrat|retrato|manifest|gegant|nan |bomb|guerra|18\d\d|19[0-7]\d|menu|menú|mapa|plano|placa|concert|cartell?\b|escut|escudo/i,BUENA=/façan|fachad|carrer|calle|edifici|casa |casas|avingud|avenida|plaça|plaza|passeig|paseo|gran v|via |street|building/i;
const raiz=n=>n.toLowerCase().replace(/^(carrer|calle|avinguda|avenida|passeig|paseo|plaça|plaza|ronda)\s+/,'').replace(/^(de l'|del |de la |de los |de las |de les |dels |de |d'|l')/,'');
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function commons(q){
  await espera(900);const r=await fetch('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',maxlag:'5',...q}),{headers:AGENTE,signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw Error('Wikimedia Commons responde '+r.status);return (await r.json()).query||{};
}
export async function fotosDe(id,nombres,tope=FOTOS){
  const c=(await cajas())[id],lat0=(c.sur+c.norte)/2,lon0=(c.oeste+c.este)/2,kx=111320*Math.cos(lat0*Math.PI/180),g=abrir(id),fotos=[],lineas=new Map();
  for(const e of g.calles)if(nombres.includes(e.name))for(let s=5;s<e.largo;s+=15){const l=lineas.get(e.name)||[];l.push(puntoEn(e.p,s));lineas.set(e.name,l);}
  try{
    const centros=[];for(const n of nombres){const l=lineas.get(n)||[],p=l[l.length>>1];if(p&&centros.length<8&&centros.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>220))centros.push(p);}
    const cerca=new Map();
    for(const [x,y] of centros)for(const p of (await commons({list:'geosearch',gsnamespace:'6',gslimit:'500',gsradius:'260',gscoord:(lat0-y/110574).toFixed(5)+'|'+(lon0+x/kx).toFixed(5)})).geosearch||[])if(/\.jpe?g$/i.test(p.title)&&!MALA.test(p.title))cerca.set(p.title,[(p.lon-lon0)*kx,(lat0-p.lat)*110574]);
    const elige=[];for(const n of nombres){if(elige.length>=tope)break;const l=lineas.get(n)||[],v=[...cerca].filter(([k])=>!elige.some(q=>q[1]===k)).map(([k,[x,y]])=>[k,Math.min(...l.map(q=>Math.hypot(q[0]-x,q[1]-y)))]).filter(q=>q[1]<42).map(([k,m])=>[k,(BUENA.test(k)?0:40)+(k.toLowerCase().includes(raiz(n))?-60:0)+m]).sort((a,b)=>a[1]-b[1])[0];if(v&&v[1]<38)elige.push([n,v[0]]);}
    if(!elige.length)return fotos;
    const info=Object.values((await commons({titles:elige.map(q=>q[1]).join('|'),prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'500',iiextmetadatafilter:'LicenseShortName|Artist'})).pages||{});
    for(const [n,k] of elige){
      const i=info.find(p=>p.title===k)?.imageinfo?.[0];if(!i)continue;await espera(500);const r=await fetch(i.thumburl,{headers:AGENTE,signal:AbortSignal.timeout(12000)});if(r.status===429)break;if(!r.ok)continue;
      fotos.push({calle:n,titulo:k.replace(/^File:|\.jpe?g$/gi,''),autor:(i.extmetadata?.Artist?.value||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim().slice(0,60),licencia:i.extmetadata?.LicenseShortName?.value||'',url:i.descriptionurl,datos:Buffer.from(await r.arrayBuffer()).toString('base64')});
    }
  }catch(e){if(process.env.VER)console.log(e.message);}
  return fotos;
}
const TIPOS='vecinal: ladrillo, persianas y ropa tendida. ensanche: balcones de hierro, miradores y cornisa. estrecha: casa antigua, estrecha y baja. bloque: pisos de los años sesenta o setenta con toldos. oficina: cristal y oficinas. tinta: casa vieja con contraventanas. piedra: sillares, palacio o edificio señorial. retales: casa muy reformada, con remiendos. colmena: bloque grande de celdas iguales. madera: tablas, raro en ciudad. medianera: solar o pared medianera a la vista. nave: taller o almacén.';
const texto=(id,calles)=>'Describes calles reales de '+CIUDADES[id].nombre+' para dibujarlas en un juego hecho con recortes de papel. Los datos salen de OpenStreetMap: metros de calle, ancho de fachada a fachada, plantas medias, calles que cruza y edificios cercanos.\n'+
  'Para cada calle elige, de más a menos frecuente: los tipos de edificio que dominan, los tonos reales de sus fachadas, las tiendas típicas y un ambiente. Las fotos llevan delante el nombre de la calle donde se tomaron. Úsalas para tipos y tonos, y descarta la que no enseñe fachadas. No describas a personas.\n'+
  'Tipos: '+TIPOS+'\nTiendas: pan panadería, bazar, libro librería, reloj relojería, zapato zapatería, cruz farmacia, camisa ropa, taza bar o cafetería, boton mercería, llave ferretería.\nAmbientes: manana calle de barrio o de mercado, escuelas zona de centros de estudio, avenida ancha y con tráfico, callejon estrecha y antigua, cristal zona de oficinas.\n'+
  'El detalle es una frase en español de menos de 100 caracteres con algo que se vea y distinga esa calle. No inventes: si no estás seguro, describe el ancho y la altura de las casas. Nada de marcas ni de comercios concretos. No nombres la calle.\nEl resumen es una frase sobre el conjunto.\nCalles:\n'+JSON.stringify(calles);
const lista=(v,max)=>({type:'ARRAY',items:{type:'STRING',enum:v},minItems:1,maxItems:max}),FORMA={type:'OBJECT',required:['resumen','calles'],properties:{resumen:{type:'STRING'},calles:{type:'ARRAY',items:{type:'OBJECT',required:['calle','edificios','tonos','tiendas','ambiente','detalle'],properties:{calle:{type:'STRING'},edificios:lista(EDIFICIOS,4),tonos:lista(Object.keys(TONOS),4),tiendas:lista(TIENDAS_SITIO,4),ambiente:{type:'STRING',enum:AMBIENTES},detalle:{type:'STRING'}}}}}};
export async function preguntar(id,calles,fotos=[]){
  const k=await clave();if(!k)throw Error('Falta GEMINI_KEY.');
  const parts=[{text:texto(id,calles)},...fotos.flatMap(f=>[{text:'Foto en '+f.calle+':'},{inlineData:{mimeType:'image/jpeg',data:f.datos}}])];
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+MODELO+':generateContent',{method:'POST',headers:{'x-goog-api-key':k,'Content-Type':'application/json'},signal:AbortSignal.timeout(110000),body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:{responseMimeType:'application/json',responseSchema:FORMA,temperature:.2}})}),j=await r.json().catch(()=>({}));
  if(!r.ok)throw Error('Gemini responde '+r.status+': '+String(j.error?.message||'').slice(0,200));
  const d=JSON.parse(j.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('')||'null');if(!d?.calles)throw Error('Gemini no ha descrito ninguna calle.');
  const sitio=sanearSitio({resumen:d.resumen,calles:Object.fromEntries(d.calles.map(({calle,...q})=>[calle,q]))},id);if(!sitio)throw Error('La descripción no encaja con las calles.');
  return {sitio,fuentes:fotos.map(({datos,...f})=>f),uso:j.usageMetadata||{}};
}
export async function describirRuta(raw){
  const m=sanearMapa(raw),T=m&&tramosDe(m);if(!T)throw Error('La ruta no vale.');const calles=fichaDeRuta(T).slice(0,24);
  return preguntar(m.ciudad,calles,await fotosDe(m.ciudad,calles.map(c=>c.calle)));
}
export function callesPrincipales(id,tope=60){
  const g=abrir(id),m=new Map();for(const e of g.calles){if(!e.name||e.tipo==='plaza')continue;const q=m.get(e.name)||{calle:e.name,metros:0,ancho:0,plantas:0,tipo:e.tipo};m.set(e.name,q);q.metros+=e.largo;q.ancho+=e.ancho*e.largo;q.plantas+=e.plantas*e.largo;}
  const usan=new Set(Object.values(MAPAS).filter(q=>q.ciudad===id).flatMap(q=>fichaDeRuta(tramosDe(q)).map(c=>c.calle))),peso=q=>(usan.has(q.calle)?1e6:0)+q.metros*(q.tipo==='avenida'?1.6:1);
  return [...m.values()].map(q=>({...q,metros:Math.round(q.metros),ancho:Math.round(q.ancho/q.metros),plantas:Math.round(q.plantas/q.metros)})).sort((a,b)=>peso(b)-peso(a)).slice(0,tope);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const [id,modo]=process.argv.slice(2);if(!Object.hasOwn(CIUDADES,id||''))throw Error('Uso: node mapas/describir.mjs <ciudad> [fotos]');
  const calles=callesPrincipales(id),fotos=await fotosDe(id,calles.map(c=>c.calle),18);console.log(CIUDADES[id].nombre+': '+calles.length+' calles y '+fotos.length+' fotos');for(const f of fotos)console.log('  '+f.calle+' · '+f.titulo+' · '+f.licencia);
  if(modo!=='fotos'){
    const {sitio,fuentes,uso}=await preguntar(id,calles,fotos),{SITIOS}=await import('../src/sitios.js'),todo={...SITIOS,[id]:sitio};
    await fs.writeFile(join(aqui,'..','src','sitios.js'),'export const SITIOS='+JSON.stringify(todo)+';\n');
    const f=join(aqui,'fuentes.json'),v=JSON.parse(await fs.readFile(f,'utf8').catch(()=>'{}'));v[id]={modelo:MODELO,fecha:new Date().toISOString().slice(0,10),fotos:fuentes};await fs.writeFile(f,JSON.stringify(v,null,1)+'\n');
    console.log(Object.keys(sitio.calles).length+' calles descritas, '+(uso.promptTokenCount||0)+' + '+((uso.candidatesTokenCount||0)+(uso.thoughtsTokenCount||0))+' tokens');
  }
}
