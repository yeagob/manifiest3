import {KINDS,LEMAS,COMMON} from './gente.js';
import {tr} from './idioma.js';
const E=(receta,vol=.5,o={})=>({receta,vol,canal:'efectos',tono:.05,espera:.06,alcance:26,...o});
const VOZ=(modo,vol,o={})=>E(null,vol,{voz:modo,canal:'gente',tono:0,...o});
export const CANALES=tr({
  general:{opcion:'general',nombre:'Volumen general',nivel:.8},
  musica:{opcion:'music',nombre:'Música',nivel:.7},
  gente:{opcion:'gente',nombre:'Gente y cánticos',nivel:.8},
  efectos:{opcion:'fx',nombre:'Efectos',nivel:.8}
});
export const EVENTOS={
  paper:E('papel',.3),
  talk:VOZ('habla',.3,{frase:tr('ahora te cuento'),espera:.3}),
  join:E('suma',.42,{espera:.5}),
  done:E('logro',.5,{espera:1,tono:0}),
  goal:E('aviso',.36,{espera:.5,tono:0}),
  walkie:E('walkie',.4,{espera:.35}),
  bad:E('malo',.55,{espera:.5}),
  shield:E('escudo',.6),
  hablar:VOZ('habla',.4,{espera:.2}),
  grito:VOZ('grito',.75,{espera:.4,alcance:40}),
  parar:E('silbato',.4),
  foto:E('camara',.45),
  directo:E('boton',.35),
  micro:E('acople',.3),
  clase:VOZ('habla',.4,{frase:tr('una maestra entre veintinueve')}),
  teatro:VOZ('grito',.5,{frase:tr('¡Pasen y vean!')}),
  roda:E('berimbau',.5),
  gigantes:E('tela',.6),
  sacar:VOZ('habla',.45,{frase:tr('ven conmigo, te saco de aquí')}),
  filas:E('silbato',.4),
  arrastrar:E('contenedor',.45,{alcance:34}),
  rebuscar:E('contenedor',.3),
  barricada:E('contenedor',.75,{alcance:40}),
  escaparate:E('lanzar',.4),
  incendio:E('lanzar',.4),
  fuego:E('llamarada',.6),
  piedra:E('lanzar',.45),
  mural:E('bote',.4),
  pintada:E('bote',.4),
  cartel:E('brocha',.45),
  tiza:E('tiza',.3),
  panfletos:E('papel',.45),
  bocina:E('bocina',.55,{alcance:45}),
  botiquin:E('tela',.35),
  cacerola:E('cacerola',.5),
  tambor:E('surdoAgudo',.6),
  discurso:VOZ('megafono',.6,{frase:tr('compañeras, compañeros, hoy la calle es nuestra'),alcance:40}),
  poema:VOZ('habla',.5,{frase:tr('lo que se imprime de noche amanece en la calle')}),
  ovni:E('ovni',.3),
  musica:E('boton',.5),
  flor:E('flor',.35),
  empujar:E('golpeSeco',.6),
  alzar:E('tela',.4),
  bailar:E('palmas',.45),
  cantar:VOZ('grito',.6,{frase:tr('¡A cantar!')}),
  cristal:E('cristal',.7,{alcance:45}),
  impacto:E('escudo',.6,{alcance:40}),
  pelotazo:E('pelotazo',.7,{alcance:50}),
  lanzagases:E('pelotazo',.5,{alcance:45}),
  gases:E('gases',.5,{alcance:32}),
  llamas:E('llamarada',.75,{alcance:45}),
  caida:E('caida',.65),
  abucheo:VOZ('grito',.8,{frase:tr('¡Buuuu!'),espera:1,alcance:45}),
  claxon:E('claxon',.3,{alcance:40})
};
export const CAPAS={
  ciudad:{receta:'ciudad',canal:'efectos',vol:.17},
  murmullo:{receta:'murmullo',canal:'gente',vol:.42},
  pasos:{receta:'pasos',canal:'efectos',vol:.34},
  brasa:{receta:'brasa',canal:'efectos',vol:.5},
  sirena:{receta:'sirena',canal:'efectos',vol:.12}
};
export const CHARLA={vol:.55,filtro:1500};
export const RITMOS={
  batucada:[
    {surdo:'x.......x.......',surdoAgudo:'....x.......x.x.',caja:'xoxxoxoxxoxoxxox',tamborim:'x.x..x.x.x.xx.x.',ganza:'xooxxooxxooxxoox'},
    {surdo:'x...............',surdoAgudo:'........x.....x.',caja:'x...x.o.x...x.oo',tamborim:'....x.......x...',ganza:'x.o.x.o.x.o.x.o.'},
    {surdo:'x...x...x...x...',surdoAgudo:'..............xx',caja:'xoooxoooxoooxxxx',tamborim:'x.......x.......',ganza:'xoxoxoxoxoxoxoxo'},
    {surdo:'..x...x...x...x.',surdoAgudo:'x.....x.....x...',caja:'oxoxxoxoxoxxoxox',tamborim:'..x..xx...x..x.x',ganza:'oxoxoxoxoxoxoxox'}
  ],
  cacerolada:{cacerola:'x.o.x.x.x.o.x.xo'},
  palmas:{palmas:'x...x...x...x...'},
  roda:{berimbau:'xx.x..x.xx.x..x.',palmas:'..x...x...x...xx'},
  carga:{escudo:'x...x...x...x...'}
};
export const GOLPES={surdo:.85,surdoAgudo:.7,caja:.24,tamborim:.26,ganza:.12,cacerola:.36,palmas:.26,berimbau:.3,escudo:.55};
export const CALLE={una:.34,unas:.42,pocas:.6,grupo:.8,multitud:.85};
export const ESTILOS={
  marcha:{alto:1,largo:.86,golpes:{palmas:'....x.......x...'}},
  respuesta:{alto:1,largo:.86,llama:true,golpes:{palmas:'x...x.x.x...x.x.'}},
  bote:{alto:1.14,largo:.5,golpes:{}}
};
const lista=Object.keys(ESTILOS),reparto=new Map();
for(const l of LEMAS)reparto.set(tr('¡{x}!',{x:l.text}),'bote');
for(const l of [KINDS.cabeza.chants,...Object.entries(KINDS).filter(([k])=>k!=='cabeza').map(([,b])=>b.chants),COMMON]){const usados=l===KINDS.cabeza.chants?['bote']:[];for(const t of l){const e=t.includes(',')&&!usados.includes('respuesta')?'respuesta':['marcha','bote','respuesta'].find(k=>!usados.includes(k));usados.push(e);if(!reparto.has(t))reparto.set(t,e);}}
export const estiloDe=t=>reparto.get(t)||(t.includes(',')?'respuesta':lista[[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%lista.length]);
export const ACTO={una:.36,unas:.45,pocas:.55,grupo:.85,multitud:1,ovacion:1,aplauso:.55,palmas:.4};
export const TEMAS={
  portada:{musica:'portada',vol:1},
  baile:{cintas:['baile','tinta','pijama','verbena','despacio'],vueltas:2,vol:1.1,altavoz:true}
};
