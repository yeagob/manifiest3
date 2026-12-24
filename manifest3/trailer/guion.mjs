const TEXTOS={
es:{
verbos:['HABLA','PINTA','HAZ RUIDO','CANTA','CUIDA','CREA TU PROPIA MANI'],
rotulos:{miedo:'LE DA MIEDO',por:'VIENE POR',anos:' años',personas:'personas',calle:'personas en la calle',mapa:'Mapa',mil:'.'},
fichas:[
  {nombre:'MÓNICA',edad:36,oficio:'Librera',miedo:'el fuego',por:'el barrio'},
  {nombre:'FRANCISCO',edad:64,oficio:'Minero jubilado',miedo:'una carga policial',por:'el trabajo'},
  {nombre:'MANUEL',edad:31,oficio:'Rotulista en paro',miedo:'los uniformes',por:'el trabajo'}
],
opciones:['AGUANTAR','QUEMARLO TODO','PONERLA A SALVO'],
frases:['TODAS CON NOMBRE','TODAS CON MIEDO','Y TODAS AQUÍ'],
precio:'3.000.000 €',lema:'LA IMPRENTA NO SE CIERRA',llamada:'JUEGA AHORA EN TU NAVEGADOR, GRATIS',
voces:[
  ['c1-2',.24,2.34,.6],['c1-2',2.92,4.94,2.75],['c1-2',5.96,7.66,4.75],['c1-2',8.78,9.66,6.5],['c1-2',10.82,12.2,8],['c1-2',13.24,15.18,9.85],
  ['c2-1',.24,2.34,12.1],['c2-1',3.9,4.88,14.7],['c2-1',5.44,7.62,15.7],['c2-1',9.46,10.54,18.8],
  ['c3-1',.32,2.38,20.1],['c3-1',3.8,5.18,22.25],['c3-1',6.76,8.36,24.15],['c3-1',10.06,10.86,26.35],['c3-1',11.52,12.42,27.1],['c3-1',13.96,16.96,28.65],
  ['4a',.18,2.65,57],['4a',4.05,5.7,60.25],['4a',7.14,9.35,62.4],['4a',10.97,14.45,65.1],['4a',15.95,17.1,70.75],
  ['c5-1',.24,2.72,75.4],['c7-1',.22,1.74,78.3],
  ['n7-2',3.92,4.62,106.7],['n7-2',5.76,7.48,108.85],['n7-2',8,8.8,110.6]
]
},
en:{
verbos:['TALK','PAINT','MAKE NOISE','SING','CARE','CREATE YOUR OWN MARCH'],
rotulos:{miedo:'AFRAID OF',por:'HERE FOR',anos:'',personas:'people',calle:'people in the street',mapa:'Map',mil:','},
fichas:[
  {nombre:'MÓNICA',edad:36,oficio:'Bookseller',miedo:'fire',por:'the neighbourhood'},
  {nombre:'FRANCISCO',edad:64,oficio:'Retired miner',miedo:'a police charge',por:'jobs'},
  {nombre:'MANUEL',edad:31,oficio:'Signwriter, out of work',miedo:'uniforms',por:'jobs'}
],
opciones:['HOLD THE LINE','BURN IT ALL DOWN','GET THEM TO SAFETY'],
frases:['EACH ONE WITH A NAME','EACH ONE AFRAID','AND ALL OF THEM HERE'],
precio:'€3,000,000',lema:'THE PRESS STAYS OPEN',llamada:'PLAY NOW IN YOUR BROWSER, FREE',
voces:[
  ['e1-2',.24,2.4,.6],['e1-2',2.9,4.56,2.8],['e1-2',5.54,6.92,4.6],['e1-2',7.7,8.82,6.35],['e1-2',9.52,10.82,7.95],['e1-2',11.76,13.84,9.75],
  ['e2-2',.26,1.08,12],['e2-2',1.32,3.32,12.85],['e2-2',4.86,6.1,15],['e2-1',6.78,9.32,16.2],['e2-2',11.76,12.94,18.85],
  ['e3-2',.26,1.92,20.2],['e3-2',2.98,4.44,22.2],['e3-2',5.72,7.82,24.05],['e3-2',8.8,9.62,26.35],['e3-2',9.98,10.88,27.2],['e3-2',12.4,15.1,28.75],
  ['e4-2',.32,2.48,57],['e4-2',3.68,5.64,60.1],['e4-2',6.82,9.28,62.2],['e4-2',10.36,13.3,65.05],['e4-2',14.26,15.7,70.4],
  ['e5-1',.2,1.8,75.4],['e5-1',2.54,3.86,76.9],['e7-1',.24,1.9,78.3],
  ['e6-2',.32,1.18,106.7],['e6-2',2.22,3.98,108.8],['e6-2',4.86,5.42,110.75]
]
}};
export const IDIOMA=globalThis.process?.env.IDIOMA||new URLSearchParams(globalThis.location?.search).get('idioma')||'es';
const T=TEXTOS[IDIOMA];
export const DURA=112.2;
export const PLANOS=[
  [0,'cierre',{negro:1,rojo:1,k:.8,entra:1.2,color:[2.7,3.7]}],[4.4,'ensena',{}],[6.2,'baila',{}],[7.8,'funcion',{}],[9.8,'llena',{}],
  [12,'venta',{rasga:'negro',precio:12.9}],[14.6,'sola',{negro:1,k:1.5,de:.6}],[17,'acera',{negro:1}],[18.7,'cara',{negro:1,sale:.2}],
  [20,'monica',{ficha:0,rasga:'color'}],[22,'francisco',{ficha:1}],[24,'manuel',{ficha:2}],
  [26,'diez',{k:1.3}],[28.6,'vispera',{de:.6}],
  [32,'frente',{rasga:'rojo'}],[34,'charla',{zoom:[1.6,1.85,.5,.0],verbo:T.verbos[0]}],[36,'pintada',{verbo:T.verbos[1],lado:1}],[38,'juego',{zoom:[1.5,1.12,.42,.8],verbo:T.verbos[2]}],
  [40,'batucada',{de:.6}],[41,'tambores',{de:.7}],[42,'gigantes',{verbo:T.verbos[3]}],[44,'familias',{verbo:T.verbos[4]}],[46,'camion',{diario:46.75}],
  [48,'editor',{zoom:[1,1.45,.3,.35],verbo:T.verbos[5]}],[50,'dentro',{}],[52,'cien',{}],
  [56,'fila',{rasga:'negro',oscuro:1}],[60,'aguantar',{oscuro:1,opcion:0,de:.3}],[62,'quemar',{oscuro:.25,opcion:1}],[65,'sacar',{oscuro:1,opcion:2}],[67.9,'empuja',{oscuro:1,tiembla:.35}],[69.25,'embate',{oscuro:1,tiembla:1,de:.5}],[70.5,'carga',{oscuro:1,tiembla:.5}],
  [72,'corazon',{de:3.2,oscuro:.6,entra:.5}],[75.3,'sola',{negro:1,de:3.2}],[78.2,'corazon',{de:6.3,oscuro:.6,sale:.12}],
  [80,'revela',{rasga:'rojo'}],[88,'rio',{}],[90,'dentro',{de:.2}],[91,'familias',{de:.8}],[92,'tambores',{de:.2}],[93,'gigantes',{de:1.3}],
  [94,'filas',{tiras:1}],[104,'fin',{}]
];
export const ROTULOS=T.rotulos,FICHAS=T.fichas,OPCIONES=T.opciones,PRECIO=T.precio,LEMA=T.lema,VOCES=T.voces;
export const CUENTAS=[[26.5,28.6,'10'],[29,32,'14'],[32,34,'36'],[38,40,'60'],[52.5,56,'100']];
export const FRASES=[[90,92,T.frases[0]],[92,94,T.frases[1]],[98,103.6,T.frases[2]]];
export const LLAMADA=[108.6,T.llamada];
