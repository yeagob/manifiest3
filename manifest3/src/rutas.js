import {LEVELS} from './levels.js';
import {vestir,apartar} from './trazado.js';
import {bautizar} from './nombres.js';
import {MAPAS} from './ciudades.js';
import {tr} from './idioma.js';
export const RUTAS = tr({
  grande:[
    {id:'salida',x:0,to:62,opts:[{id:'taller',name:'La imprenta',theme:'manana',ok:true,text:'El punto de salida.',goal:null}]},
    {id:'cruce1',x:62,to:122,ask:'La mani llega a la primera esquina. ¿Por dónde seguimos?',opts:[
      {id:'mercado',name:'El mercado',theme:'manana',ok:true,text:'La ruta acordada. Mucha gente en la acera y paredes libres.',goal:{text:'Deja tres huellas: carteles, pintadas o panfletos',deeds:['cartel','pintada','panfletos','mural'],n:3},prize:'portales'},
      {id:'instituto',name:'El instituto',theme:'escuelas',ok:false,text:'Fuera de lo acordado. Hay un instituto entero mirando por la ventana.',goal:{text:'Convence a cinco personas de la acera',deeds:['sumar'],n:5},prize:'portales'}]},
    {id:'cruce2',x:122,to:200,ask:'La calle se abre en tres. Solo una es la que se pactó.',opts:[
      {id:'avenida',name:'La avenida',theme:'avenida',ok:true,text:'La ruta acordada. Tráfico parado y todo el mundo mirando.',goal:{text:'Que cinco coches piten con vosotros',deeds:['pitada'],n:5},prize:'eco'},
      {id:'callejones',name:'Los callejones',theme:'callejon',ok:false,text:'Fuera de lo acordado. Estrecho y sin prensa, pero podéis cortar el paso a los furgones.',goal:{text:'Levanta una barricada para proteger la cola',deeds:['barricada'],n:1},prize:'cola'},
      {id:'solaria',name:'La sede de Solaria',theme:'cristal',ok:false,text:'Fuera de lo acordado. La empresa que compra el barrio tiene aquí sus oficinas.',goal:{text:'Haz teatro, gigantes o una roda ante la sede',deeds:['teatro','gigantes','roda'],n:1},prize:'solaria'}]},
    {id:'llegada',x:200,to:262,opts:[{id:'plaza',name:'Casa de la Vila',theme:'plaza',ok:true,text:'El final de la ruta.',goal:null}]}
  ],
  gatos:[
    {id:'salida',x:0,to:56,opts:[{id:'taller',name:'La imprenta',theme:'manana',ok:true,text:'El punto de salida.',goal:null}]},
    {id:'llegada',x:56,to:92,opts:[{id:'plaza',name:'Casa de la Vila',theme:'plaza',ok:true,text:'El final de la ruta.',goal:null}]}
  ],
  vispera:[
    {id:'salida',x:0,to:84,opts:[{id:'solar',name:'El solar',theme:'solar',ok:true,text:'Un descampado con historia.',goal:null}]},
    {id:'llegada',x:84,to:120,opts:[{id:'ministerio',name:'Ministerio de Trabajo',theme:'noche',ok:true,text:'La primera ventana encendida.',goal:null}]}
  ],
  ...Object.fromEntries(Object.values(LEVELS).filter(l=>l.auto&&!l.espejo).map(l=>[l.id,[{id:'tramo',x:0,to:l.plaza.x-6,opts:[{id:l.cars?'avenida':l.id,name:l.cars?tr('La avenida'):({papel:tr('El mercado'),compas:tr('Calle de las Escuelas'),leccion:tr('Calle de las Escuelas'),corro:tr('La sede de Solaria'),cuidar:tr('Los callejones'),tapadas:tr('Las traseras'),cordon:tr('La calle de la Vila'),turno:tr('La calle de la Vila'),diezmil:tr('La avenida'),diezmilmadrid:tr('La avenida'),desalojo:tr('La calle de la imprenta')})[l.id],theme:l.theme,ok:true,text:'',goal:null}]},{id:'llegada',x:l.plaza.x-6,to:l.length,opts:[{id:'plaza',name:tr('Casa de la Vila'),theme:'plaza',ok:true,text:'',goal:null}]}]]))
});
export const PRIZES = tr({portales:'Los portales se vacían: baja un bloque entero de vecinas.',eco:'La pitada se oye en media ciudad.',cola:'La cola queda protegida: los furgones ya no pueden seguiros.',solaria:'La sede baja las persianas. Hoy la noticia sois vosotros.'});
export const segAt = (level,x) => {const l=RUTAS[level];let i=0;while(i<l.length-1&&x>=l[i+1].x)i++;return i;};
export const optOf = (s,i) => {const g=RUTAS[s.level][i];return g.opts.find(o=>o.id===s.route[i])||g.opts[0];};
export const placeAt = (s,x) => optOf(s,segAt(s.level,x));
export const deviated = s => RUTAS[s.level].some((g,i)=>s.route[i]&&!optOf(s,i).ok);
for(const [id,mapa] of Object.entries(MAPAS)){RUTAS[id]=bautizar(vestir(RUTAS[id],mapa),mapa.ciudad);for(const w of LEVELS[id].walls)w.x=apartar(w.x,w.w,RUTAS[id]);}
for(const L of Object.values(LEVELS))if(L.espejo){RUTAS[L.id]=RUTAS[L.espejo];MAPAS[L.id]=MAPAS[L.espejo];}
