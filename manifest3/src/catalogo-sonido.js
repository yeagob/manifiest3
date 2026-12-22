const E=(receta,vol=.5,o={})=>({receta,vol,canal:'efectos',tono:.05,espera:.06,alcance:26,...o});
const VOZ=(modo,vol,o={})=>E(null,vol,{voz:modo,canal:'gente',tono:0,...o});
export const CANALES={
  general:{opcion:'general',nombre:'Volumen general',nivel:.8},
  musica:{opcion:'music',nombre:'Música',nivel:.7},
  gente:{opcion:'gente',nombre:'Gente y cánticos',nivel:.8},
  efectos:{opcion:'fx',nombre:'Efectos',nivel:.8}
};
export const EVENTOS={
  paper:E('papel',.3),
  talk:VOZ('habla',.3,{frase:'ahora te cuento',espera:.3}),
  join:E('suma',.42,{espera:.5}),
  done:E('logro',.5,{espera:1,tono:0}),
  goal:E('aviso',.36,{espera:.5,tono:0}),
  bad:E('malo',.55,{espera:.5}),
  shield:E('escudo',.6),
  hablar:VOZ('habla',.4,{espera:.2}),
  grito:VOZ('grito',.75,{espera:.4,alcance:40}),
  parar:E('silbato',.4),
  foto:E('camara',.45),
  directo:E('boton',.35),
  micro:E('acople',.3),
  clase:VOZ('habla',.4,{frase:'una maestra entre veintinueve'}),
  teatro:VOZ('grito',.5,{frase:'¡Pasen y vean!'}),
  roda:E('berimbau',.5),
  gigantes:E('tela',.6),
  filas:E('silbato',.4),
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
  discurso:VOZ('megafono',.6,{frase:'compañeras, compañeros, hoy la calle es nuestra',alcance:40}),
  poema:VOZ('habla',.5,{frase:'lo que se imprime de noche amanece en la calle'}),
  ovni:E('ovni',.3),
  musica:E('boton',.5),
  flor:E('flor',.35),
  empujar:E('golpeSeco',.6),
  alzar:E('tela',.4),
  bailar:E('palmas',.45),
  cantar:VOZ('grito',.6,{frase:'¡A cantar!'}),
  cristal:E('cristal',.7,{alcance:45}),
  impacto:E('escudo',.6,{alcance:40}),
  llamas:E('llamarada',.75,{alcance:45}),
  caida:E('caida',.65),
  claxon:E('claxon',.3,{alcance:40})
};
export const CAPAS={
  ciudad:{receta:'ciudad',canal:'efectos',vol:.17},
  murmullo:{receta:'murmullo',canal:'gente',vol:.42},
  pasos:{receta:'pasos',canal:'efectos',vol:.34},
  brasa:{receta:'brasa',canal:'efectos',vol:.5},
  sirena:{receta:'sirena',canal:'efectos',vol:.12}
};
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
export const GOLPES={surdo:.85,surdoAgudo:.7,caja:.24,tamborim:.26,ganza:.12,cacerola:.3,palmas:.26,berimbau:.3,escudo:.55};
export const ACTO={una:.36,pocas:.55,grupo:.85,multitud:1,ovacion:1,aplauso:.55,palmas:.4,pisoton:.6};
export const TEMAS={
  portada:{musica:'portada',vol:1},
  baile:{musica:'baile',vol:1.1,altavoz:true}
};
