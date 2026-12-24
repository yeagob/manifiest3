import {who} from './gente.js';
import {LEVELS} from './levels.js';
import {asunto,fotoDePortada,firma} from './prensa.js';
import {cronica as delDesalojo} from './desalojo.js';
import {cronicaMando} from './mando.js';
import {pieDeFoto} from './movil.js';
import {entradilla} from './relato.js';
import {botonCompartir} from './compartir.js';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const boton=(a,t,css='')=>'<button data-a="'+a+'" class="'+css+'"><b>'+t+'</b></button>';
const lista=(l,max=4)=>{const n=l.slice(0,max).map(i=>who(i).name),x=l.length-n.length;if(x>0)n.push(x+(x>1?' personas más':' persona más'));return n.join(', ').replace(/, ([^,]*)$/,' y $1');};
const EFECTOS={media:['Se hablará fuera del barrio','Fuera apenas se hablará'],local:['Acerca al vecindario','Aleja al vecindario'],ambient:['Anima a la gente','Asusta a la gente']};
export const efectos=f=>Object.entries(asunto(f.k).efecto).filter(([,v])=>Math.abs(v)>=4).map(([k,v])=>EFECTOS[k][v>0?0:1]);
const FIN={
  oye:['Se nos oye','La marcha llegó a la Casa de la Vila y se sostuvo. El pleno ha frenado la venta de la imprenta y el banco tendrá que explicar por qué tenía tanta prisa.'],
  aguanta:['El barrio aguanta','La marcha llegó hasta la plaza. No hay respuesta oficial, pero esta tarde había más gente que nunca en el café de la imprenta.'],
  negro:['Una plaza a oscuras','La marcha acabó antes de que se la escuchara. En los portales se pregunta por quienes no han vuelto.'],
  disuelta:['La calle se vacía','La marcha se deshizo antes de tiempo. Quedan pancartas apoyadas en una pared y un número de teléfono.'],
  conseguido:['La imprenta no se cierra','El cordón se abrió y el sindicato entró en la plaza con su camión. A las ocho de la tarde, el pleno protegió la sala de la imprenta como bien del barrio. El Banco Ladrillo conserva las paredes, pero no puede echar a nadie de ellas. El jueves que viene hay taller.'],
  vispera:['Una luz en el Ministerio','Eran pocas personas y se las oyó desde la otra acera. Mañana vuelven a salir, y dicen que serán más.']
};
const MISION={gatos:'Salieron diez personas y llegaron hasta la plaza de la Vila. No las esperaba nadie. El Banco Ladrillo no comenta si ha puesto en venta la imprenta.',papel:'El mercado se cubrió de carteles. Quien iba a por fruta se quedó a leer qué pasa cada tarde en la sala de la imprenta, y cuánto pide el banco por ella.',compas:'La mani llevó un solo pulso de la primera fila a la última. Lo puso la Batucada La Rotativa. El coro de la imprenta, que ensaya los miércoles, se supo la letra enseguida.',leccion:'La clase se dio en mitad de la calle. El instituto entero bajó a escucharla.',corro:'Un alcalde de cartón dio explicaciones ante la sede de Solaria. El de verdad no ha hecho declaraciones.',cuidar:'Nadie se quedó atrás. La cola llegó a la vez que la cabeza, con las criaturas despiertas.',directo:'Hubo quien vio la marcha en una pantalla, se puso los zapatos y llegó a tiempo.',tapadas:'La cola de la marcha llegó entera. Alguien que preguntaba demasiado se fue antes de tiempo.'};
export function titular(s){
  const e=s.ended,f=fotoDePortada(s);if(conCronica(s))return cronica(s).titular;if(['negro','disuelta','conseguido'].includes(e.kind)||!f)return (FIN[e.kind]||['San Telmo sale a la calle'])[0];return asunto(f.k).titular;
}
const conCronica=s=>s.mando||s.desalojo&&s.ended.kind!=='disuelta';
const cronica=s=>s.mando?cronicaMando(s):delDesalojo(s);
const plural=(n,u,v)=>n>1?n+' '+v:u;
function cuerpo(s){
  const e=s.ended,t=s.stats,como={palabra:'El cordón se abrió tras una conversación.',flor:'El cordón se abrió por una flor. En comisaría nadie ha querido comentarlo.',sentada:'Una sentada abrió el cordón sin un solo empujón.',fuerza:'El cordón se rompió a empujones y el ambiente no volvió a ser el mismo.'}[s.flags.opened];
  const suya=conCronica(s)?cronica(s).texto:null;return [...(suya||[e.kind==='mision'?MISION[s.level]||'La marcha cumplió lo que se había propuesto y siguió andando.':(FIN[e.kind]||FIN.aguanta)[1]]),como,
    t.joined>0?plural(t.joined,'Una persona se sumó','personas se sumaron')+' por el camino.':'',
    t.honks>1?t.honks+' coches pitaron con la mani.':'',t.walls?(t.walls>1?t.walls+' murales nuevos amanecen':'Un mural nuevo amanece')+' en el barrio.':'',
    t.burned?'También hay que lamentar '+plural(t.burned,'un incendio','incendios')+'. Parte del vecindario ha retirado su apoyo.':'',
    t.faced.length?lista(t.faced)+(t.faced.length>1?' miraron de frente aquello que más temían.':' miró de frente aquello que más temía.'):'',
    t.arrested.length?(t.arrested.length>1?'Pasaron':'Pasó')+' por comisaría '+lista(t.arrested)+(s.legal?', con asistencia legal desde el primer minuto.':'.'):'',
    s.flags.after==='testimonio'?'Este periódico conserva la grabación completa.':'',s.flags.ufo?'Varios testigos hablan de un objeto volador de cartón.':''].filter(Boolean);
}
export const candidatas=(s,img)=>s.photos.filter(f=>img(s,f.n)).sort((a,b)=>b.score-a.score);
export function redaccion(s,img){
  const l=candidatas(s,img);
  return '<h2>¿Qué foto va en portada?</h2><p>'+(l.some(f=>!f.auto)?'La redacción cierra en diez minutos. Lo que elijas es lo que el barrio recordará.':'Nadie llevaba la cámara. Han llegado estas, hechas con el móvil.')+'</p><div class="pr-hoja">'+l.map((f,i)=>'<button data-a="portada:'+f.n+'"><img src="'+img(s,f.n)+'" alt="'+esc(f.cap)+'"><b>'+esc(asunto(f.k).titular)+'</b><small>'+esc(f.cap)+'. '+esc(firma(f))+'</small><span>'+efectos(f).map(t=>'<i>'+t+'</i>').join('')+'</span>'+(i?'':'<em>La mejor</em>')+'</button>').join('')+'</div>';
}
function pieDePortada(f){const l=f.nombres.filter(i=>i!==f.by);return pieDeFoto(f)+(l.length?' En la imagen, '+lista(l)+'.':'');}
export function datosDePortada(s,img){const f=fotoDePortada(s);return {mision:LEVELS[s.level].name,titular:titular(s),entradilla:entradilla(s),foto:f?img(s,f.n):'',pie:f?pieDePortada(f):'',cuerpo:cuerpo(s)};}
export function hoja(s,src=''){
  const e=s.ended,t=s.stats,f=fotoDePortada(s),pie=f?pieDePortada(f):'';
  return '<div class="pr-diario"><div class="pr-cabecera">La Voz del Barrio</div><div class="pr-fecha"><span>San Telmo</span><span>'+esc(LEVELS[s.level].name)+'</span><span>Edición de mañana</span></div><h2>'+esc(titular(s))+'</h2>'+(entradilla(s)?'<p class="pr-entradilla">'+esc(entradilla(s))+'</p>':'')+(src?'<figure><img src="'+src+'" alt="'+esc(f.cap)+'"><figcaption>'+esc(pie)+'</figcaption></figure>':'')+
    '<div class="pr-columnas">'+cuerpo(s).map(q=>'<p>'+esc(q)+'</p>').join('')+'</div><div class="pr-cifras">'+[...(conCronica(s)?cronica(s).cifras:[[e.standing,'en pie al final']]),...(s.mando?[]:[[t.joined,'se sumaron'],[t.faced.length,'miedos afrontados'],[t.left.length,'se fueron']]),[t.hurt.length,'heridas'],[t.arrested.length,'detenciones'],...(s.mando?[]:[[e.score,'puntos']])].map(([n,q])=>'<span><b>'+n+'</b>'+q+'</span>').join('')+'</div></div>';
}
export function portada(s,img,botones=''){
  const f=fotoDePortada(s);return hoja(s,f?img(s,f.n):'')+'<div class="choices row">'+(botones||boton('next','Seguir')+boton('menu','Volver a la portada del juego','alt'))+botonCompartir('enviar:portada','Compartir','alt')+'</div>';
}
