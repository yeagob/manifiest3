import {who} from './gente.js';
import {LEVELS} from './levels.js';
import {asunto,fotoDePortada,firma} from './prensa.js';
import {cronica as delDesalojo} from './desalojo.js';
import {cronicaMando} from './mando.js';
import {lineasDeHeridos,heridos} from './heridas.js';
import {pieDeFoto} from './movil.js';
import {entradilla} from './relato.js';
import {botonCompartir} from './compartir.js';
import {tr} from './idioma.js';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const boton=(a,t,css='')=>'<button data-a="'+a+'" class="'+css+'"><b>'+t+'</b></button>';
const lista=(l,max=4)=>{const n=l.slice(0,max).map(i=>who(i).name),x=l.length-n.length;if(x>0)n.push(x>1?tr('{n} personas más',{n:x}):tr('1 persona más'));const u=n.pop();return n.length?tr('{varios} y {ultimo}',{varios:n.join(', '),ultimo:u}):u;};
const EFECTOS=tr({media:['Se hablará fuera del barrio','Fuera apenas se hablará'],local:['Acerca al vecindario','Aleja al vecindario'],ambient:['Anima a la gente','Asusta a la gente']});
export const efectos=f=>Object.entries(asunto(f.k).efecto).filter(([,v])=>Math.abs(v)>=4).map(([k,v])=>EFECTOS[k][v>0?0:1]);
const FIN=tr({
  oye:['Se nos oye','La marcha llegó a la Casa de la Vila y se sostuvo. El pleno ha aplazado la venta de la imprenta y tendrá que explicar a qué venía tanta prisa.'],
  aguanta:['El barrio aguanta','La marcha llegó hasta la plaza. No hay respuesta oficial, pero esta tarde había más gente que nunca en los talleres de la imprenta.'],
  negro:['Una plaza a oscuras','La marcha acabó antes de que se la escuchara. En los portales se pregunta por quienes no han vuelto.'],
  disuelta:['La calle se vacía','La marcha se deshizo antes de tiempo. Quedan pancartas apoyadas en una pared y un número de teléfono.'],
  conseguido:['La imprenta no se cierra','El cordón se abrió y el sindicato entró en la plaza con su camión. A las ocho de la tarde, el pleno votó que la imprenta no se vende. El Banco Ladrillo tendrá que buscarse otro local. Mañana hay baile.'],
  vispera:['Una luz en el Ministerio','Eran pocas personas y se las oyó desde la otra acera. Mañana vuelven a salir, y dicen que serán más.']
});
const MISION=tr({gatos:'Salieron diez personas y llegaron hasta la plaza de la Vila. No las esperaba nadie. El Banco Ladrillo no comenta si quiere comprar la imprenta.',papel:'El mercado se cubrió de carteles. Quien iba a por fruta se quedó a leer qué se hace en la imprenta y qué banco la quiere comprar.',compas:'La mani llevó un solo pulso de la primera fila a la última. Lo puso la Batucada La Rotativa, que ensaya en la imprenta.',leccion:'La clase se dio en mitad de la calle. El instituto entero bajó a escucharla.',corro:'Un alcalde de cartón dio explicaciones ante la sede de Solaria. El de verdad no ha hecho declaraciones.',cuidar:'Nadie se quedó atrás. La cola llegó a la vez que la cabeza, con las criaturas despiertas.',directo:'Hubo quien vio la marcha en una pantalla, se puso los zapatos y llegó a tiempo.',tapadas:'La cola de la marcha llegó entera. Alguien que preguntaba demasiado se fue antes de tiempo.'});
export function titular(s){
  const e=s.ended,f=fotoDePortada(s);if(conCronica(s))return cronica(s).titular;if(['negro','disuelta','conseguido'].includes(e.kind)||!f)return (FIN[e.kind]||[tr('San Telmo sale a la calle')])[0];return asunto(f.k).titular;
}
const conCronica=s=>s.mando||s.desalojo&&s.ended.kind!=='disuelta';
const cronica=s=>s.mando?cronicaMando(s):delDesalojo(s);
function cuerpo(s){
  const e=s.ended,t=s.stats,como={palabra:tr('El cordón se abrió tras una conversación.'),flor:tr('El cordón se abrió por una flor. En comisaría nadie ha querido comentarlo.'),sentada:tr('Una sentada abrió el cordón sin un solo empujón.'),fuerza:tr('El cordón se rompió a empujones y el ambiente no volvió a ser el mismo.')}[s.flags.opened];
  const suya=conCronica(s)?cronica(s).texto:null;return [...(suya||[e.kind==='mision'?MISION[s.level]||tr('La marcha cumplió lo que se había propuesto y siguió andando.'):(FIN[e.kind]||FIN.aguanta)[1]]),como,...lineasDeHeridos(s),
    t.joined>1?tr('{n} personas se sumaron por el camino.',{n:t.joined}):t.joined?tr('Una persona se sumó por el camino.'):'',
    t.honks>1?tr('{n} coches pitaron con la mani.',{n:t.honks}):'',t.walls>1?tr('{n} murales nuevos amanecen en el barrio.',{n:t.walls}):t.walls?tr('Un mural nuevo amanece en el barrio.'):'',
    t.burned>1?tr('También hay que lamentar {n} incendios. Parte del vecindario ha retirado su apoyo.',{n:t.burned}):t.burned?tr('También hay que lamentar un incendio. Parte del vecindario ha retirado su apoyo.'):'',
    t.faced.length>1?tr('{quienes} miraron de frente aquello que más temían.',{quienes:lista(t.faced)}):t.faced.length?tr('{quien} miró de frente aquello que más temía.',{quien:lista(t.faced)}):'',
    t.arrested.length>1?s.legal?tr('Pasaron por comisaría {quienes}, con asistencia legal desde el primer minuto.',{quienes:lista(t.arrested)}):tr('Pasaron por comisaría {quienes}.',{quienes:lista(t.arrested)}):t.arrested.length?s.legal?tr('Pasó por comisaría {quien}, con asistencia legal desde el primer minuto.',{quien:lista(t.arrested)}):tr('Pasó por comisaría {quien}.',{quien:lista(t.arrested)}):'',
    s.flags.after==='testimonio'?tr('Este periódico conserva la grabación completa.'):'',s.flags.ufo?tr('Varios testigos hablan de un objeto volador de cartón.'):''].filter(Boolean);
}
export const candidatas=(s,img)=>s.photos.filter(f=>img(s,f.n)).sort((a,b)=>b.score-a.score);
export function redaccion(s,img){
  const l=candidatas(s,img);
  return '<h2>'+tr('¿Qué foto va en portada?')+'</h2><p>'+(l.some(f=>!f.auto)?tr('La redacción cierra en diez minutos. Lo que elijas es lo que el barrio recordará.'):tr('Nadie llevaba la cámara. Han llegado estas, hechas con el móvil.'))+'</p><div class="pr-hoja">'+l.map((f,i)=>'<button data-a="portada:'+f.n+'"><img src="'+img(s,f.n)+'" alt="'+esc(f.cap)+'"><b>'+esc(asunto(f.k).titular)+'</b><small>'+esc(f.cap)+'. '+esc(firma(f))+'</small><span>'+efectos(f).map(t=>'<i>'+t+'</i>').join('')+'</span>'+(i?'':'<em>'+tr('La mejor')+'</em>')+'</button>').join('')+'</div>';
}
function pieDePortada(f){const l=f.nombres.filter(i=>i!==f.by);return pieDeFoto(f)+(l.length?' '+tr('En la imagen, {quienes}.',{quienes:lista(l)}):'');}
export function datosDePortada(s,img){const f=fotoDePortada(s);return {mision:LEVELS[s.level].name,titular:titular(s),entradilla:entradilla(s),foto:f?img(s,f.n):'',pie:f?pieDePortada(f):'',cuerpo:cuerpo(s)};}
export function hoja(s,src=''){
  const e=s.ended,t=s.stats,q=heridos(s),caen=q.mani.length+q.calle.length,f=fotoDePortada(s),pie=f?pieDePortada(f):'';
  return '<div class="pr-diario"><div class="pr-cabecera">'+tr('La Voz del Barrio')+'</div><div class="pr-fecha"><span>San Telmo</span><span>'+esc(LEVELS[s.level].name)+'</span><span>'+tr('Edición de mañana')+'</span></div><h2>'+esc(titular(s))+'</h2>'+(entradilla(s)?'<p class="pr-entradilla">'+esc(entradilla(s))+'</p>':'')+(src?'<figure><img src="'+src+'" alt="'+esc(f.cap)+'"><figcaption>'+esc(pie)+'</figcaption></figure>':'')+'<div class="pr-columnas">'+cuerpo(s).map(q=>'<p>'+esc(q)+'</p>').join('')+'</div><div class="pr-cifras">'+[...(conCronica(s)?cronica(s).cifras:[[e.standing,tr('en pie al final')]]),...(s.mando?[]:[[t.joined,tr('se sumaron')],[t.faced.length,tr('miedos afrontados')],[t.left.length,tr('se fueron')]]),[caen,caen===1?tr('persona herida'):tr('personas heridas')],[t.arrested.length,tr('detenciones')],...(s.mando?[]:[[e.score,tr('puntos')]])].map(([n,q])=>'<span><b>'+n+'</b>'+q+'</span>').join('')+'</div></div>';
}
export function portada(s,img,botones=''){
  const f=fotoDePortada(s);return hoja(s,f?img(s,f.n):'')+'<div class="choices row">'+(botones||boton('next',tr('Seguir'))+boton('menu',tr('Volver a la portada del juego'),'alt'))+botonCompartir('enviar:portada',tr('Compartir'),'alt')+'</div>';
}
