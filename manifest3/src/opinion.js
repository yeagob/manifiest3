import {crearCompania} from './compania.js';
import {idioma,tr} from './idioma.js';
export const LARGO=2000;
export const SITIOS={android:tr('Móvil Android'),iphone:tr('iPhone'),tableta:tr('iPad o tableta'),windows:tr('Ordenador con Windows'),mac:tr('Mac'),linux:tr('Ordenador con Linux'),otro:tr('Otro')};
export function sitioDe({userAgent:u='',maxTouchPoints:dedos=0}={}){
  if(/iPad/.test(u)||/Macintosh/.test(u)&&dedos>1||/Android/.test(u)&&!/Mobile/.test(u))return 'tableta';
  if(/iPhone|iPod/.test(u))return 'iphone';
  if(/Android/.test(u))return 'android';
  if(/Windows/.test(u))return 'windows';
  if(/Macintosh/.test(u))return 'mac';
  return /Linux|X11|CrOS/.test(u)?'linux':'otro';
}
const texto=v=>typeof v==='string'?v.replace(/\r\n?/g,'\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g,' ').trim().slice(0,LARGO):'';
export function limpiarOpinion(d={}){
  const opinion=texto(d.opinion),problema=texto(d.problema);
  if(!opinion&&!problema)return null;
  return {opinion,problema,donde:Object.hasOwn(SITIOS,d.donde)?d.donde:'otro',version:/^\d+\.\d+\.\d+(-[a-z]+)?$/.test(d.version)?d.version:'',idioma:/^[a-z]{2}$/.test(d.idioma)?d.idioma:''};
}
export function crearOpinion({version='',sonar=()=>{},enviar=d=>crearCompania({clave:'',eventos:null}).opinar(d)}={}){
  const e=document.createElement('div');e.id='opinion';e.hidden=true;document.body.append(e);
  let foco=null,enviando=false;
  const borrador={opinion:'',problema:'',donde:sitioDe(navigator)},campo=k=>e.querySelector('[name='+k+']'),dice=t=>{e.querySelector('[role=status]').textContent=t;};
  const area=(k,t)=>'<label>'+t+'<textarea name="'+k+'" rows="3" maxlength="'+LARGO+'"></textarea></label>';
  const papel=dentro=>{e.innerHTML='<section class="papel" role="dialog" aria-modal="true" aria-label="'+tr('Danos tu opinión')+'">'+dentro+'</section>';};
  const cerrar='<button type="button" data-c="cerrar" class="cerrar">'+tr('Cerrar')+'</button>';
  function formulario(){
    papel('<form><h2>'+tr('Danos tu opinión')+'</h2>'+area('opinion',tr('¿Qué te parece el juego?'))+area('problema',tr('Si has tenido un problema, explícanoslo'))+'<label>'+tr('¿Dónde juegas?')+'<select name="donde">'+Object.entries(SITIOS).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select></label><p class="nota">'+tr('Se envía sin tu nombre, con la versión del juego y el idioma. No escribas datos personales.')+'</p><p role="status"></p><div class="pie"><button class="manda">'+tr('Enviar')+'</button>'+cerrar+'</div></form>');
    for(const k in borrador){campo(k).value=borrador[k];campo(k).addEventListener('input',()=>{borrador[k]=campo(k).value;});}
  }
  const gracias=()=>papel('<h2>'+tr('Gracias')+'</h2><p role="status">'+tr('Tu opinión ha llegado. La leemos.')+'</p><div class="pie">'+cerrar+'</div>');
  function abre(){if(!e.hidden)return;foco=document.activeElement;formulario();e.hidden=false;sonar('paper');if(matchMedia('(pointer:fine)').matches)campo('opinion').focus({preventScroll:true});}
  function cierra(){if(e.hidden)return;e.hidden=true;e.innerHTML='';foco?.focus?.({preventScroll:true});foco=null;}
  async function manda(){
    if(enviando)return;
    const d=limpiarOpinion({...borrador,version,idioma:idioma()});
    if(!d){dice(tr('Escribe tu opinión o explica el problema antes de enviar.'));campo('opinion').focus();return;}
    const hoja=e.firstChild,boton=e.querySelector('.manda');enviando=true;boton.disabled=true;dice(tr('Enviando…'));
    try{await enviar(d);borrador.opinion=borrador.problema='';if(hoja.isConnected){gracias();e.querySelector('button').focus();}}
    catch(x){if(hoja.isConnected){boton.disabled=false;dice(x.texto||tr('No se ha podido enviar. Vuelve a intentarlo.'));}}
    finally{enviando=false;}
  }
  let fuera=false;e.addEventListener('pointerdown',q=>{fuera=q.target===e;});
  e.addEventListener('submit',q=>{q.preventDefault();manda();});
  e.addEventListener('click',q=>{q.stopPropagation();if(q.target.closest('[data-c]')||fuera&&q.target===e)cierra();fuera=false;});
  addEventListener('keydown',q=>{
    if(e.hidden)return;q.stopImmediatePropagation();if(q.code==='Escape'){q.preventDefault();cierra();return;}if(q.code!=='Tab')return;
    const l=[...e.querySelectorAll('textarea,select,button:not(:disabled)')],a=l.indexOf(document.activeElement);if(q.shiftKey?a<1:a<0||a===l.length-1){q.preventDefault();l.at(q.shiftKey?-1:0).focus();}
  },true);
  return {abre,cierra,get abierto(){return !e.hidden;}};
}
