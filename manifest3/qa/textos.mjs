import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {esTexto} from '../src/idioma.js';
export const RAIZ=fileURLToPath(new URL('../src/',import.meta.url));
export const FUERA=['idioma.js','en.js','biblia.js','laminas.js','laminas-ciudad.js','musicas.js','recortes.js','nombres.js','nombres-gente.js','ciudad-valencia.js','ciudad-madrid.js','ciudad-barcelona.js','sitios.js'];
const PALABRA=/[\w$]/,ANTES_DE_REGEX=/(?:^|[(,=:[!&|?{};+\-*%<>~^]|\b(?:return|typeof|case|in|of|new|delete|void|throw|else))$/;
const ESCAPES={n:'\n',t:'\t',r:'\r'};
export function literales(codigo){
  const l=[],pila=[];let i=0,previo='';
  const cadena=c=>{let q='';const ini=i++;while(codigo[i]!==c){if(codigo[i]==='\\'){i++;if(codigo[i]==='u'){const m=/^u\{?([0-9a-fA-F]+)\}?/.exec(codigo.slice(i,i+9));const h=m[0][1]==='{'?m[0]:codigo.slice(i,i+5);q+=String.fromCodePoint(parseInt(h.replace(/[u{}]/g,''),16));i+=h.length;continue;}q+=ESCAPES[codigo[i]]??codigo[i];}else q+=codigo[i];i++;}i++;return {q,ini,fin:i};};
  const dentro=()=>{for(let k=pila.length-1;k>=0;k--){if(pila[k].fn)return false;if(pila[k].tr)return true;}return false;};
  const apunta=(o,suma=false)=>l.push({...o,texto:o.q,linea:codigo.slice(0,o.ini).split('\n').length,dentro:dentro(),clave:pila.at(-1)?.tr===true&&/\btr\($/.test(codigo.slice(0,o.ini)),suma});
  const plantilla=()=>{let q='';const ini=i++;while(codigo[i]!=='`'){if(codigo[i]==='\\'){q+=codigo[i+1];i+=2;}else if(codigo[i]==='$'&&codigo[i+1]==='{'){apunta({q,ini,fin:i},true);q='';i+=2;pila.push({c:'${',tr:false});cuerpo(true);}else q+=codigo[i++];}i++;apunta({q,ini,fin:i},true);};
  function cuerpo(hastaLlave){
    while(i<codigo.length){
      const c=codigo[i];
      if(/\s/.test(c)){i++;continue;}
      if(c==="'"||c==='"'){const o=cadena(c);apunta(o);previo="'";continue;}
      if(c==='`'){plantilla();previo="'";continue;}
      if(c==='/'&&codigo[i+1]!=='/'&&codigo[i+1]!=='*'&&ANTES_DE_REGEX.test(previo)){let k=false;i++;while(codigo[i]!=='/'||k){if(codigo[i]==='\\')i++;else if(codigo[i]==='[')k=true;else if(codigo[i]===']')k=false;i++;}i++;while(/[a-z]/.test(codigo[i]))i++;previo="'";continue;}
      if('([{'.includes(c)){pila.push({c,tr:c==='('&&/(^|[^\w$.])tr$/.test(previo)});previo=c;i++;continue;}
      if(')]}'.includes(c)){const p=pila.pop();i++;if(hastaLlave&&p?.c==='${')return;previo=c;continue;}
      if(PALABRA.test(c)){let w='';while(PALABRA.test(codigo[i]??''))w+=codigo[i++];previo=(previo==='.'?'.':'')+w;continue;}
      if(c==='='&&codigo[i+1]==='>'&&pila.length)pila.at(-1).fn=true;else if(c===','&&pila.length)pila.at(-1).fn=false;
      previo=c;i++;
    }
  }
  cuerpo(false);return l;
}
const PROPIOS=new Set(['MANIFIEST!','Manifiest','San Telmo','Telegram','Facebook','Bluesky']);
const LETRAS='A-Za-zÁÉÍÓÚÑÜáéíóúñü',TECNICO=/^\s*(?:(?:Enter|Escape|Tab|Space|Shift(?:Left|Right))$|[#.[]|<svg|M\d|(?:bold|italic|small-caps|normal|[89]00|\d+px|rgba?\(|url|translate|scale|rotate|polygon|matrix|precision|attribute|uniform|varying|#version)\b)/;
const limpia=q=>q.replace(/<[^<>]*(aria-label|title|placeholder|alt)="([^"]+)"[^<>]*>/g,' $2 ').replace(/^[^<>]*"[^<>]*>|<[^<>]*>?/g,'\u0001').split(/\u0001| · /);
export const visible=q=>!TECNICO.test(q)&&!/\bserif\b/.test(q)&&!PROPIOS.has(q.trim())&&limpia(q).some(t=>{const u=t.trim();return new RegExp('['+LETRAS+']{2}').test(u)&&(/[ÁÉÍÓÚÑÜáéíóúñü¿¡«…]/.test(u)||/^\(?[A-ZÁÉÍÓÚÑ](?:[a-záéíóúñ]+(?:[\s,.:]|$)|[A-Z ]+$)/.test(u)||/(?:^|\s)[a-záéíóúñ]{2,}\s+[a-záéíóúñ]{1,}/.test(u));});
export const SERVIDOR=['ordenes.mjs','atender.mjs'];
export const archivos=()=>[...readdirSync(RAIZ).filter(f=>f.endsWith('.js')&&!FUERA.includes(f)).sort(),...SERVIDOR];
export const pagina=()=>{const h=readFileSync(join(RAIZ,'index.html'),'utf8');return [...h.matchAll(/(?:aria-label|title)="([^"]+)"/g),...h.matchAll(/data-tr>([^<]+)</g)].map(m=>m[1]);};
export function repasar(f,{normal=[]}={}){
  const s=SERVIDOR.includes(f),l=literales(readFileSync(join(RAIZ,s?'../servidor':'',f),'utf8'));
  return {usa:[...new Set(l.filter(q=>q.clave||q.dentro&&esTexto(q.q)).map(q=>q.q))],suelto:l.filter(q=>!q.dentro&&visible(q.q)&&(!s||/^[^a-z].*\.$/.test(q.q))&&!normal.includes(q.q.trim()))};
}
export const huecos=q=>[...q.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).sort().join();
export async function catalogo(k,f){try{return (await import('../src/'+k+'/'+(SERVIDOR.includes(f)?'servidor-'+f.replace('.mjs','.js'):f)))[k.toUpperCase()];}catch(e){if(e.code==='ERR_MODULE_NOT_FOUND')return null;throw e;}}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const {default:lista}=await import('./sin-traducir.json',{with:{type:'json'}}),pide=process.argv.slice(2);let n=0;
  for(const f of pide.length?pide:[...archivos(),'index.html']){
    if(!pide.length&&lista.pendientes.includes(f))continue;const r=f==='index.html'?{usa:pagina(),suelto:[]}:repasar(f,{normal:lista.normales[f]}),en=await catalogo('en',f.replace('.html','.js'))||{};
    for(const q of r.suelto){n++;console.log(f+':'+q.linea+' sin tr  '+JSON.stringify(q.q.slice(0,110)));}
    for(const q of r.usa)if(!Object.hasOwn(en,q)){n++;console.log(f+' sin inglés  '+JSON.stringify(q));}
    for(const q of Object.keys(en))if(!r.usa.includes(q)){n++;console.log(f+' sobra  '+JSON.stringify(q));}
  }
  console.log(n?n+' textos por arreglar':'Todo localizado');process.exitCode=n?1:0;
}
