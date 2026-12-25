import {C,registrar} from './dialogo.js';
import {tr} from './idioma.js';
const T=(quien,dice,o={})=>({quien,dice,...o});
const ELIGE=(...opciones)=>({opciones});
const DECIDE=(...l)=>ELIGE(...l.map(([di,acierto,haremos,r])=>[di,{...r,acierto,haremos}]));
export const ASAMBLEAS=tr({
  gatos:{
    escenas:[
      {dia:'Domingo',numero:'3',hora:'Por la noche',lugar:'portal',gente:[{id:'eli',x:760,item:'pancarta',pose:'doubt'}],
        texto:'Eli vuelve a casa con la pancarta a cuestas. En el portal nadie pregunta de dónde viene.'},
      {dia:'Lunes',numero:'4',hora:'A la hora de cenar',lugar:'telefono',gente:[{id:'monica',x:560,item:'movil',pose:'talk'},{id:'eli',x:1040,item:'movil',pose:'talk',izquierda:true}],
        texto:'Solo llama una persona. Mónica no pregunta qué tal fue. Pregunta cuándo es la siguiente.'},
      {dia:'Jueves',numero:'7',hora:'Tarde de talleres',lugar:'sala',gente:[{id:'olga',x:500,fila:1,pose:'talk'},{id:'marcos',x:620,fila:0,item:'musica',pose:'music'},{id:'rosa',x:760,fila:2,pose:'dance',animo:'contenta'},{id:'felipe',x:880,fila:2,izquierda:true,pose:'dance',animo:'contenta'},{id:'eli',x:1040,fila:1,item:'cartel'},{id:'miguel',x:1170,fila:1,izquierda:true},{id:'yara',x:1310,fila:0,izquierda:true,animo:'contenta'}],
        texto:'La imprenta cerró hace años y el barrio la recuperó. Hoy Eli enseña a hacer carteles, Olga ensaya un recital y Marcos prueba el sonido para el baile.'},
      {dia:'Jueves',numero:'7',hora:'A la salida',lugar:'imprenta',gente:[{id:'miguel',x:1150,fila:2,izquierda:true},{id:'eli',x:1260,fila:2,izquierda:true}],
        texto:'Hay un cartel en la persiana. El Banco Ladrillo quiere comprar la imprenta, y el pleno vota la venta el jueves 21.'},
      {dia:'De viernes a martes',numero:'8–12',hora:'Puerta a puerta',lugar:'calle',gente:[{id:'pepa',x:330,item:'cartel',pose:'paint',izquierda:true},{id:'lola',x:810,pose:'talk'},{id:'carmen',x:960,pose:'talk',izquierda:true},{id:'marcos',x:1330,item:'musica',pose:'music'}],
        texto:'Pepa cuelga los carteles como si anunciara un estreno. Lola se lo dice al oído a las que limpian con ella. Carmen corre la voz: «Asamblea el miércoles, en la imprenta. Trae silla».'},
      {dia:'Miércoles',numero:'13',hora:'Asamblea en la imprenta',lugar:'taller',
        listas:['QUÉ FALLÓ','QUÉ HAREMOS'],
        gente:[{id:'monica',x:450,fila:2,silla:true},{id:'eli',x:590,fila:0},{id:'felipe',x:690,fila:2,silla:true},{id:'lola',x:820,fila:1,silla:true},{id:'carmen',x:940,fila:2,silla:true},{id:'francisco',x:1060,fila:1,silla:true,izquierda:true},{id:'angel',x:1290,fila:0,izquierda:true},{id:'miguel',x:1190,fila:2,silla:true,izquierda:true},{id:'pepa',x:1400,fila:0,izquierda:true},{id:'marcos',x:1510,fila:0,izquierda:true},{id:'yara',x:1380,fila:2,silla:true,izquierda:true,llega:true}],
        charla:[
          T('eli','El domingo fuimos cuatro gatos. Quiero saber por qué. Y no me vale que la gente no quiere.',{acota:'Eli ha puesto una silla de más. Dice que es costumbre en el sindicato.'}),
          T('felipe','Yo me enteré la noche de antes. Con una noche no te cambian ni un turno.',{falla:'Se avisó tarde'}),
          T('monica','El cartel decía la hora y el sitio. No decía para qué.',{falla:'No se dijo para qué'}),
          T('lola','Y era domingo. En la Casa de la Vila no estaba ni quien la limpia, que soy yo. Le cantamos a una persiana.',{falla:'Nadie nos escuchaba'}),
          T('angel','¿Y si es que la gente ya no se mueve por nada?',{acota:'Ángel lo pregunta sin mirar a nadie.',tono:'asustada'}),
          ELIGE(['A mí también me lo parece a veces.',T('carmen','A todos, hija. Por eso conviene pensarlo en voz alta y con gente delante.')],['Se mueve si se lo pides a la cara.',T('miguel','Conmigo funcionó. Yo iba a comprar el pan.')],['Está cansada, que no es lo mismo.',T('felipe','Eso. Llegas a casa vacío, y lo poco que te queda se lo das a la tele.')],['Tú estás aquí. Ya sois uno.',T('angel','Vaya. No me había contado.')]),
          T('monica','A quien llega a casa sin fuerzas no lo vas a convencer con un papel en el buzón. ¿Cómo llamamos a la gente?',{falla:'No llamamos a las puertas'}),
          DECIDE(['Con un cartel en cada portal.',50,'Carteles en los portales',T('pepa','Los cuelgo esta noche. En el cine se paraba todo el mundo y entraba la mitad.')],['Llamando a su puerta, y escuchando.',100,'Puerta a puerta',T('carmen','Eso es. Primero preguntas qué tal, y luego te callas. Con café, mejor.')],['Con un mensaje al grupo del barrio.',25,'Mensaje al grupo',T('marcos','Lo verán entre un vídeo de gatos y otro de gatos. Alguien lo leerá.')],['Hablando cada cual en su trabajo.',75,'Avisar en el trabajo',T('felipe','En mi turno somos seis. A dos los tengo casi convencidos.')]),
          T('carmen','Cuando la imprenta cerró, la abrimos entre todo el barrio. Barrimos, pintamos y pusimos cuatro sillas. Esa misma noche hubo baile.'),
          T('angel','Ya. Pero el banco trae dinero.',{tono:'asustada'}),
          T('monica','Y nosotros, lo que se hace aquí dentro. Eso es lo que hay que contar.'),
          T('miguel','El pleno vota la venta el jueves 21. Queda una semana.',{acota:'Eli pasa a la otra mitad de la pizarra.',tono:'asustada'}),
          T('eli','Entonces salimos la noche de antes. A las ocho, cuando la gente ya ha soltado el trabajo.',{haremos:'El 20, a las ocho'}),
          T('lola','Del solar al Ministerio de Trabajo, que es la avenida con más ventanas. Y allí se van tarde: me lo cuentan las que limpian.',{haremos:'Del solar al Ministerio'}),
          T('pepa','Y que se entienda el argumento desde la primera escena. ¿Qué contamos?'),
          DECIDE(['Los nombres de quienes la llevan.',75,'Contar quién la lleva',T('miguel','El mío también. Cuesta mirar para otro lado cuando es el de tu vecino.')],['«No a la venta», bien grande.',50,'«No a la venta»',T('lola','Claro es. Pero quien no nos conozca lo tirará, y esa papelera la vacío yo.')],['Lo que pasa aquí cada tarde.',100,'Qué pasa aquí cada tarde',T('monica','Los talleres, los conciertos, el baile. Así ya no es un edificio en venta: es un sitio al que quieres ir.')],['Las siglas del sindicato, y punto.',25,'Las siglas del sindicato',T('francisco','Quien ya nos conoce, vendrá. A los demás les estamos enseñando una puerta cerrada.')]),
          T('angel','Conozco a gente que vendría y no se atreve. ¿Qué hacemos con el miedo?',{tono:'asustada'}),
          DECIDE(['Decirles que no va a pasar nada.',25,'Decir que no pasa nada',T('angel','Eso no lo sabemos. Alguien se lo creerá, pero yo no.')],['Quedar antes, para conocernos.',50,'Quedar un rato antes',T('marcos','Yo pongo la música. Con desconocidos da más miedo todo.')],['Turnos para cuidar de los peques.',75,'Turnos de cuidados',T('carmen','A muchas no las frena el miedo. Las frena que a las ocho hay que dar cenas.')],['Ir a buscarles y volver en grupo.',100,'Nadie vuelve a solas',T('carmen','Y a quien dude, se le escucha. Nadie se vuelve a casa a solas.')]),
          T('felipe','¿Y si volvemos a ser diez?',{acota:'Nadie contesta enseguida.',tono:'asustada'}),
          ELIGE(['Pues seremos diez que no se callaron.',T('francisco','En el 62 despidieron a siete. En unas semanas había parado la cuenca entera.',{tono:'contenta'})],['Volveré a preguntar por qué. Y otra vez.',T('monica','Entonces ya no es una mani. Es una costumbre. Eso les da más miedo.')],['No lo sé. A mí también me asusta.',T('carmen','Mejor dicho que guardado. El miedo pesa menos si se reparte.')],['¿Y si resulta que somos más?',T('felipe','Tampoco sabría qué hacer. Pero me gustaría averiguarlo.',{tono:'contenta'})]),
          T('francisco','Mi padre no salió porque creyera que iba a ganar. Salió porque ya no podía hacer como si nada.'),
          T('monica','Despertarse, se despierta cada cual por su cuenta. Pero cuesta menos si oyes que en el piso de al lado también hay luz.',{tono:'contenta'}),
          T('yara','Me ha dicho Marcos que aquí sobraba una silla. Doy clase en el patio del mercado. Si cae la imprenta, lo siguiente es mi patio.',{acota:'Alguien empuja la puerta del taller.',llega:'yara',animo:'contenta'}),
          T('carmen','Once.',{acota:'Carmen lo dice bajito, como quien cierra una costura.',todos:'palmas',tono:'contenta'})
        ]},
      {dia:'Miércoles',numero:'20',hora:'La víspera del pleno',lugar:'solar',gente:[{id:'marcos',x:470,item:'musica',pose:'music',fila:0},{id:'pepa',x:600,item:'pancarta',fila:0,animo:'canta'},{id:'monica',x:700,animo:'contenta'},{id:'eli',x:830,item:'megafono',fila:2},{id:'carmen',x:960,fila:1,izquierda:true},{id:'yara',x:1070,izquierda:true},{id:'francisco',x:1170,fila:0,item:'bandera',izquierda:true,animo:'canta'},{id:'miguel',x:1290,izquierda:true},{id:'samir',x:1400,fila:0,izquierda:true},{id:'lola',x:360,fila:1,animo:'canta'}],
        texto:'A las ocho empieza a llegar gente al solar. Eli cuenta cabezas dos veces, por si acaso. Son {n}.'}
    ]
  },
  vispera:{
    escenas:[
      {dia:'Miércoles',numero:'20',hora:'Después de la mani',lugar:'sala',noche:true,gente:[{id:'olga',x:560,fila:0,pose:'talk'},{id:'carmen',x:700,fila:2,animo:'contenta'},{id:'marcos',x:860,fila:0,item:'musica',pose:'music'},{id:'yara',x:980,fila:2,silla:true,izquierda:true,animo:'contenta'},{id:'rosa',x:1120,fila:1,pose:'dance'},{id:'francisco',x:1240,fila:1,izquierda:true,pose:'dance'},{id:'pepa',x:1390,fila:2,silla:true,izquierda:true,animo:'contenta'}],
        texto:'Nadie quiere irse a casa. Marcos pone música, Rosa saca a bailar a Francisco y Olga recita unos versos. Mañana vota el pleno.'},
      {dia:'Miércoles',numero:'20',hora:'Cerca de las doce',lugar:'sala',noche:true,
        listas:['QUÉ DICE EL BANCO','QUÉ HAREMOS'],
        gente:[{id:'nadia',x:590,fila:0},{id:'eli',x:450,fila:1},{id:'monica',x:690,fila:2,silla:true},{id:'rosa',x:820,fila:1,silla:true},{id:'carmen',x:940,fila:2,silla:true},{id:'samir',x:1060,fila:1,silla:true,izquierda:true},{id:'yara',x:1190,fila:2,silla:true,izquierda:true},{id:'felipe',x:1290,fila:0,izquierda:true},{id:'miguel',x:1400,fila:0,izquierda:true},{id:'francisco',x:1330,fila:2,silla:true,izquierda:true},{id:'lola',x:1460,fila:2,silla:true,izquierda:true,llega:true}],
        charla:[
          T('nadia','Ha escrito el banco. Dice que la imprenta está vieja, y que con una oficina moderna saldrá ganando todo el barrio.',{acota:'Nadia ha subrayado la hoja en cuatro colores.',falla:'Que está vieja'}),
          T('rosa','Bancos ya hay cuatro en la avenida. Sitio para bailar, uno.',{falla:'Que falta un banco'}),
          T('samir','A ver. El dinero de la venta también le vendría bien al barrio. ¿Qué contestamos a eso?'),
          ELIGE(['Que tienes razón. Sigue.',T('samir','Una plaza con árboles, por ejemplo. Habrá quien lo piense, y no es mala gente.')],['Que el dinero se gasta una vez.',T('rosa','Y la imprenta la usamos cada tarde. Me gusta.')],['Que un sitio así no se compra hecho.',T('carmen','Eso. Tardamos años en que la gente entrara sin llamar.')],['No lo sé todavía.',T('monica','Pues lo pensamos ahora, que para eso hay sillas.')]),
          T('yara','Que vengan a verla. Quien entra aquí por primera vez no pregunta cuánto vale. Pregunta cuándo es el próximo taller.',{falla:'No han venido a verla'}),
          T('nadia','Hay que contestar antes de mañana. ¿Qué les decimos?'),
          DECIDE(['Que vengan a un taller.',75,'Invitarles a un taller',T('carmen','Que traigan ropa vieja, que la tinta no se va.')],['Que si pagan más, hablamos.',25,'Pedir más dinero',T('samir','Alguien lo entenderá. Pero desde ese momento ya solo discutimos el precio.')],['Que no, y firmamos con el nombre.',100,'No, y con nombres',T('monica','Pásame el bolígrafo. Un nombre detrás de otro se lee mejor que un «no» suelto.')],['Que no, y ya está.',50,'Un no y punto',T('nadia','Claro es. Pero no explica por qué, y el porqué es lo bueno.')]),
          T('felipe','Yo vine a arreglar el tejado y acabé en el grupo de teatro. No me pidáis que lo explique.'),
          ELIGE(['¿Qué papel haces?',T('felipe','De árbol. Pero dicen que tengo presencia.',{tono:'contenta'})],['¿Y eso cómo pasó?',T('felipe','Faltaba alguien alto. Ya ves qué criterio.',{tono:'contenta'})],['Eso es lo que hay que contar.',T('miguel','Yo entré a por un cartel y me quedé a aprender a hacerlos. A todo el mundo le ha pasado algo así.')],['Te vi. Estuviste muy bien.',T('francisco','Aplaudí tanto que le tapé la única frase.',{tono:'contenta'})]),
          T('lola','Mañana a las ocho de la tarde vota el pleno. Con la plaza llena, nos van a oír desde dentro. Yo friego ese salón: se oye todo.',{acota:'Lola entra con el abrigo encima de la bata.',llega:'lola',haremos:'A las ocho, al pleno',animo:'contenta'}),
          T('monica','Entonces tenemos un día para que todo el barrio sepa qué se hace aquí. ¿Por dónde empezamos?'),
          DECIDE(['Por la puerta del instituto.',50,'Ir al instituto',T('miguel','Vendrán, y harán ruido. Pero salen a las tres, y habremos perdido la mañana.')],['Por el mercado, a primera hora.',100,'Empezar en el mercado',T('rosa','Allí va todo el mundo, también quien no tiene móvil. Y a las siete ya hay cola.')],['Por la puerta del banco.',25,'Ir a la puerta del banco',T('lola','A esa hora solo hay gente esperando turno. Alguien se vendrá, eso sí.')],['Por los portales, uno a uno.',75,'Ir portal a portal',T('carmen','Me pido el 9. Lo malo es que cada puerta son veinte minutos. Y un café.')]),
          T('eli','¿Y qué llevamos, además de la pancarta?'),
          DECIDE(['Nada, que pesa.',25,'Ir sin nada',T('francisco','Se anda más ligero. Y se nos ve menos.')],['Los carteles del último taller.',75,'Carteles del taller',T('eli','Todavía se están secando. Mejor: así se nota que son nuestros.')],['Unos panfletos.',50,'Repartir panfletos',T('lola','Los leerán. Y luego los barreré yo.')],['Música, baile y teatro. Lo que hacemos.',100,'Llevar los talleres',T('rosa','Entonces no hay que explicar nada. Que miren.')]),
          T('eli','La primera vez no vino nadie. Miradnos ahora.',{acota:'Eli cuenta las sillas. No queda ninguna libre.',tono:'contenta'}),
          T('carmen','Pues apagad la luz al salir, que mañana seremos más.',{tono:'contenta'})
        ]},
      {dia:'Jueves',numero:'21',hora:'Las ocho de la mañana',lugar:'imprenta',gente:[{id:'manuel',x:480,fila:1,item:'cartel'},{id:'samir',x:590,fila:0},{id:'eli',x:760,fila:2,item:'megafono'},{id:'rosa',x:900,fila:2,izquierda:true},{id:'maria',x:1010,fila:1,izquierda:true},{id:'carmen',x:1130,fila:2,izquierda:true},{id:'mauricio',x:1230,fila:0,izquierda:true},{id:'ines',x:1290,fila:2,izquierda:true}],
        texto:'Eli sube la persiana y Manuel reparte los cubos de cola. Esta tarde vota el pleno. En la puerta son {n}.'}
    ]
  }
});
export const FINALES=tr({
  cordon:{
    escenas:[
      {dia:'Viernes',numero:'22',hora:'La imprenta sigue abierta',lugar:'sala',noche:true,boton:'Volver a la portada',gente:[{id:'marcos',x:480,fila:0,item:'musica',pose:'music'},{id:'olga',x:600,fila:1,animo:'contenta'},{id:'rosa',x:720,fila:0,pose:'dance'},{id:'felipe',x:850,fila:0,izquierda:true,pose:'dance'},{id:'monica',x:740,fila:2,pose:'dance',animo:'contenta'},{id:'eli',x:860,fila:2,izquierda:true,pose:'dance',animo:'contenta'},{id:'carmen',x:990,fila:2,izquierda:true,animo:'contenta'},{id:'francisco',x:1040,fila:1,izquierda:true,animo:'canta'},{id:'samir',x:1150,fila:1,izquierda:true,animo:'contenta'},{id:'yara',x:1250,fila:2,izquierda:true,pose:'dance',animo:'contenta'},{id:'lola',x:1310,fila:0,izquierda:true,animo:'contenta'}],
        texto:'El pleno votó que no se vende. Hoy hay baile y no cabe nadie más. La primera vez no vino nadie.'}
    ]
  }
});
const SEGUIR=tr('Seguir');
function charla(id,turnos){
  const nodos={},lista=turnos.filter(t=>t.quien),clave=i=>i?'t'+i:'hola';let n=0;
  const pon=(k,{quien,dice,...mas},ops)=>{nodos[k]=[dice,ops,{quien,...mas,fin:!ops.length}];};
  turnos.forEach((t,i)=>{
    if(!t.quien)return;const k=clave(n++),va=n<lista.length?clave(n):'',o=turnos[i+1]?.opciones,sigue=va?[[SEGUIR,va]]:[];
    pon(k,t,o?o.map(([di],j)=>[di,k+'-'+j]):sigue);o?.forEach(([,r],j)=>pon(k+'-'+j,r,sigue));
  });
  return C(lista[0].quien,nodos,{id:'asamblea-'+id,aparte:true,adios:SEGUIR});
}
registrar(Object.entries(ASAMBLEAS).map(([id,a])=>charla(id,a.escenas.find(e=>e.charla).charla)));
export const decisiones=id=>ASAMBLEAS[id].escenas.flatMap(e=>e.charla||[]).filter(t=>t.opciones?.[0][1].acierto).length;
export const suma=(id,acierto)=>acierto/25*(ASAMBLEAS[id].paso||1);
export const asambleaTras=id=>ASAMBLEAS[id]||null;
