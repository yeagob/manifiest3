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
      {dia:'Jueves',numero:'7',hora:'Taller de la memoria',lugar:'sala',gente:[{id:'adela',x:760,fila:2,silla:true},{id:'eli',x:930,fila:1,izquierda:true},{id:'carmen',x:1180,fila:1,silla:true,izquierda:true,animo:'contenta'},{id:'francisco',x:1330,fila:1,silla:true,izquierda:true},{id:'olga',x:560,fila:0}],
        texto:'Adela no recuerda cómo se llama su hija. Pero mete la mano en la caja de letras y saca siempre la misma: la E. Eli la deja ahí cada jueves, antes de que llegue su madre.'},
      {dia:'Jueves',numero:'7',hora:'A la salida',lugar:'imprenta',gente:[{id:'adela',x:1150,fila:2,izquierda:true},{id:'eli',x:1260,fila:2,izquierda:true}],
        texto:'Hay un cartel en la persiana. El Banco Ladrillo vende el edificio y quiere las llaves el jueves 21. Adela pregunta si ese jueves habrá taller.'},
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
          T('carmen','Remedios abrió esta sala con una llave. Y para pagar nóminas en la crisis, empeñó el edificio. Por eso ahora es de un banco.',{acota:'Carmen mira la silla donde se sentaba Remedios.'}),
          T('angel','Entonces la ley les da la razón.',{tono:'asustada'}),
          T('monica','En lo de las paredes, sí. Lo que pasa aquí dentro no está en ninguna escritura.'),
          T('miguel','Quieren las llaves el jueves 21. Queda una semana.',{acota:'Eli pasa a la otra mitad de la pizarra.',tono:'asustada'}),
          T('eli','Entonces salimos la noche de antes. A las ocho, cuando la gente ya ha soltado el trabajo.',{haremos:'El 20, a las ocho'}),
          T('lola','Del solar al Ministerio de Trabajo. Si firman el cierre del taller, el banco tiene el edificio vacío. Y allí se van tarde: me lo cuentan las que limpian.',{haremos:'Del solar al Ministerio'}),
          T('pepa','Y que se entienda el argumento desde la primera escena. ¿Qué contamos?'),
          DECIDE(['Los nombres de quienes van a la calle.',75,'Contar quién se va',T('miguel','El mío también. Cuesta mirar para otro lado cuando es el de tu vecino.')],['«No al cierre», bien grande.',50,'«No al cierre»',T('lola','Claro es. Pero quien no nos conozca lo tirará, y esa papelera la vacío yo.')],['Lo que pasa aquí cada tarde.',100,'Qué pasa aquí cada tarde',T('monica','El café, las letras, el baile de los viernes. Así ya no es un edificio en venta: es la tarde de tu madre.')],['Las siglas del sindicato, y punto.',25,'Las siglas del sindicato',T('francisco','Quien ya nos conoce, vendrá. A los demás les estamos enseñando una puerta cerrada.')]),
          T('angel','Conozco a gente que vendría y no se atreve. ¿Qué hacemos con el miedo?',{tono:'asustada'}),
          DECIDE(['Decirles que no va a pasar nada.',25,'Decir que no pasa nada',T('angel','Eso no lo sabemos. Alguien se lo creerá, pero yo no.')],['Quedar antes, para conocernos.',50,'Quedar un rato antes',T('marcos','Yo pongo la música. Con desconocidos da más miedo todo.')],['Turnos para cuidar de los peques.',75,'Turnos de cuidados',T('carmen','A muchas no las frena el miedo. Las frena que a las ocho hay que dar cenas.')],['Ir a buscarles y volver en grupo.',100,'Nadie vuelve a solas',T('carmen','Y a quien dude, se le escucha. Nadie se vuelve a casa a solas.')]),
          T('felipe','¿Y si volvemos a ser diez?',{acota:'Nadie contesta enseguida.',tono:'asustada'}),
          ELIGE(['Pues seremos diez que no se callaron.',T('francisco','En el 62 despidieron a siete. En unas semanas había parado la cuenca entera.',{tono:'contenta'})],['Volveré a preguntar por qué. Y otra vez.',T('monica','Entonces ya no es una mani. Es una costumbre. Eso les da más miedo.')],['No lo sé. A mí también me asusta.',T('carmen','Mejor dicho que guardado. El miedo pesa menos si se reparte.')],['¿Y si resulta que somos más?',T('felipe','Tampoco sabría qué hacer. Pero me gustaría averiguarlo.',{tono:'contenta'})]),
          T('francisco','Mi padre no salió porque creyera que iba a ganar. Salió porque ya no podía hacer como si nada.'),
          T('monica','Despertarse, se despierta cada cual por su cuenta. Pero cuesta menos si oyes que en el piso de al lado también hay luz.',{tono:'contenta'}),
          T('yara','Me ha dicho Marcos que aquí sobraba una silla. Doy clase en el patio del mercado. Si cae la imprenta, lo siguiente es mi patio.',{acota:'Alguien empuja la puerta del taller.',llega:'yara',animo:'contenta'}),
          T('carmen','Once.',{acota:'Carmen lo dice bajito, como quien cierra una costura.',todos:'palmas',tono:'contenta'})
        ]},
      {dia:'Miércoles',numero:'20',hora:'La víspera del cierre',lugar:'solar',gente:[{id:'marcos',x:470,item:'musica',pose:'music',fila:0},{id:'pepa',x:600,item:'pancarta',fila:0,animo:'canta'},{id:'monica',x:700,animo:'contenta'},{id:'eli',x:830,item:'megafono',fila:2},{id:'carmen',x:960,fila:1,izquierda:true},{id:'yara',x:1070,izquierda:true},{id:'francisco',x:1170,fila:0,item:'bandera',izquierda:true,animo:'canta'},{id:'miguel',x:1290,izquierda:true},{id:'samir',x:1400,fila:0,izquierda:true},{id:'lola',x:360,fila:1,animo:'canta'}],
        texto:'A las ocho empieza a llegar gente al solar. Eli cuenta cabezas dos veces, por si acaso. Son {n}.'}
    ]
  },
  vispera:{
    escenas:[
      {dia:'Miércoles',numero:'20',hora:'Después de la mani',lugar:'sala',noche:true,gente:[{id:'olga',x:560,fila:0},{id:'carmen',x:700,fila:2,pose:'talk'},{id:'marcos',x:860,fila:0,item:'musica',pose:'music'},{id:'adela',x:980,fila:2,silla:true,izquierda:true,animo:'contenta'},{id:'rosa',x:1120,fila:1,pose:'dance'},{id:'francisco',x:1240,fila:1,izquierda:true,pose:'dance'},{id:'pepa',x:1390,fila:2,silla:true,izquierda:true,animo:'contenta'}],
        texto:'Nadie quiere irse a casa. Carmen reparte mantas, Olga calienta caldo y Marcos pone la canción que siempre le piden. Si mañana se llevan la sala, esta es la última noche.'},
      {dia:'Miércoles',numero:'20',hora:'Cerca de las doce',lugar:'sala',noche:true,
        listas:['QUÉ OFRECEN','QUÉ HAREMOS'],
        gente:[{id:'nadia',x:590,fila:0},{id:'eli',x:450,fila:1},{id:'monica',x:690,fila:2,silla:true},{id:'rosa',x:820,fila:1,silla:true},{id:'carmen',x:940,fila:2,silla:true},{id:'samir',x:1060,fila:1,silla:true,izquierda:true},{id:'adela',x:1190,fila:2,silla:true,izquierda:true},{id:'felipe',x:1290,fila:0,izquierda:true},{id:'miguel',x:1400,fila:0,izquierda:true},{id:'francisco',x:1330,fila:2,silla:true,izquierda:true},{id:'lola',x:1460,fila:2,silla:true,izquierda:true,llega:true}],
        charla:[
          T('nadia','Ha escrito el banco. Nos dejan una sala en el polígono, martes y jueves de diez a doce. A cambio, mañana entregamos las llaves sin hacer ruido.',{acota:'Nadia ha subrayado la hoja en cuatro colores.',falla:'Sala en el polígono'}),
          T('rosa','Al polígono se va en dos autobuses, y el segundo lo han quitado. Lo sé porque lo conducía yo.',{falla:'A dos autobuses'}),
          T('samir','A ver. Tiene calefacción y no tiene goteras. ¿Y si es lo mejor que vamos a sacar?',{acota:'Samir lo dice mirando al suelo.',tono:'asustada'}),
          ELIGE(['Puede ser. Sigue, que te escucho.',T('samir','Que aquí hay gente mayor pasando frío. No quiero ganar una pelea y que alguien coja una pulmonía.')],['¿Y quién podrá ir hasta allí?',T('rosa','Quien tenga coche y buenas piernas. O sea, quien menos lo necesita.')],['Nadie baila en un polígono.',T('carmen','Yo sí, hija. Pero luego no me quedarían fuerzas para volver.')],['Será otra sala. No será esta.',T('monica','Y eso es lo más difícil de explicar por escrito.')]),
          T('adela','Perdonad. ¿Esto es la imprenta? Es que los jueves tengo taller.',{acota:'Adela mira la puerta, y después las caras.',tono:'asustada'}),
          T('eli','Sí, Adela. Esto es la imprenta. Y mañana es jueves.',{acota:'Eli le acerca la caja de letras. No le dice mamá.'}),
          T('carmen','De todos los sitios del mundo, sabe volver a este. Si la cambias de sala, no le das otra. La pierdes.',{falla:'Adela no sabría llegar'}),
          T('nadia','Hay que contestar antes de las ocho. ¿Qué les decimos?'),
          DECIDE(['Que vengan a las cinco y lo vean.',75,'Invitarles a un café',T('carmen','Les guardo dos sillas. Si no vienen, que se sepa quién las dejó vacías.')],['Que si pagan más, hablamos.',25,'Pedir más dinero',T('samir','Alguien lo entenderá. Pero desde ese momento ya solo discutimos el precio.')],['Que no, y firmamos con el nombre.',100,'No, y con nombres',T('monica','Pásame el bolígrafo. Con el mío debajo me cuesta más tener miedo.')],['Que será legal, pero no es justo.',50,'Legal no es justo',T('nadia','Es verdad y es honrado. Pero habrá quien solo lea la primera mitad.')]),
          T('felipe','En la obra me dijeron que esto trae trabajo. Veintidós apartamentos son muchos jornales. Y yo he vivido de eso.'),
          ELIGE(['¿Y quién vivirá luego en ellos?',T('felipe','Yo, no. Ya me pasó con la avenida: la levanté y no pude quedarme.')],['El trabajo hace falta. Es verdad.',T('miguel','Aquí también hay cuatro trabajos. Uno es el mío, y es el primero que tengo.')],['¿Y arreglar esto no da jornales?',T('felipe','Pues mira, sí. El tejado, la luz, la fachada. Me sale casi un año.',{tono:'contenta'})],['No sé qué contestarte a eso.',T('francisco','Dilo así mañana. Me fío más de quien duda que de quien vende.')]),
          T('lola','Mañana a las ocho de la tarde hay pleno. Si protegen la sala como bien del barrio, el banco no puede vaciarla. El borrador estaba en la papelera.',{acota:'Lola entra con el abrigo encima de la bata.',llega:'lola',haremos:'A las ocho, al pleno',animo:'contenta'}),
          T('monica','Entonces tenemos un día para que el barrio entero sepa qué se hace aquí. ¿Por dónde empezamos?'),
          DECIDE(['Por la puerta del instituto.',50,'Ir al instituto',T('miguel','Vendrán, y harán ruido. Pero salen a las tres, y habremos perdido la mañana.')],['Por el mercado, a primera hora.',100,'Empezar en el mercado',T('rosa','Allí va todo el mundo, también quien no tiene móvil. Y a las siete ya hay cola.')],['Por la puerta del banco.',25,'Ir a la puerta del banco',T('lola','A esa hora solo hay gente esperando para pedir un aplazamiento. Alguien se vendrá, eso sí.')],['Por las casas de la gente mayor.',75,'Subir a ver a mayores',T('carmen','Me pido el portal 9. Lo malo es que cada puerta son veinte minutos. Y un café.')]),
          T('eli','¿Y si vienen esta noche a por las llaves?',{tono:'asustada'}),
          DECIDE(['Cerramos y no abrimos a nadie.',25,'Cerrar con llave',T('francisco','Aguantaríamos. Pero una sala donde no entra nadie ya nos la han quitado.')],['Dormimos aquí por turnos.',75,'Dormir por turnos',T('rosa','De turnos entiendo. Me pido el de las cinco, que a esa hora ya estoy despierta.')],['Llamamos a Lidia y a su cámara.',50,'Avisar a la prensa',T('lola','Que venga. Pero una cámara cuenta lo que pasa, no lo para.')],['Puerta abierta y café hecho.',100,'Puerta abierta y café',T('carmen','Eso. A ver quién echa a alguien con la taza en la mano.')]),
          T('adela','Esta es la E.',{acota:'Adela abre la mano. Dentro hay una letra de plomo.'}),
          T('eli','Sí. Es la E.',{acota:'Eli tarda un poco en contestar.'}),
          T('carmen','Apagad la luz del fondo, que hay quien se ha dormido. Mañana seremos más.',{tono:'contenta'})
        ]},
      {dia:'Jueves',numero:'21',hora:'Las ocho de la mañana',lugar:'imprenta',gente:[{id:'manuel',x:480,fila:1,item:'cartel'},{id:'samir',x:590,fila:0},{id:'eli',x:760,fila:2,item:'megafono'},{id:'adela',x:900,fila:2,izquierda:true},{id:'maria',x:1010,fila:1,izquierda:true},{id:'carmen',x:1130,fila:2,izquierda:true},{id:'mauricio',x:1230,fila:0,izquierda:true},{id:'ines',x:1290,fila:2,izquierda:true}],
        texto:'Nadie ha entregado las llaves. Eli sube la persiana, como cualquier jueves, y Manuel reparte los cubos de cola. En la puerta son {n}.'}
    ]
  }
});
export const FINALES=tr({
  cordon:{
    escenas:[
      {dia:'Jueves',numero:'28',hora:'La sala abre a su hora',lugar:'sala',gente:[{id:'marcos',x:480,fila:0,item:'musica',pose:'music'},{id:'olga',x:600,fila:1,silla:true,animo:'contenta'},{id:'rosa',x:720,fila:0,pose:'dance'},{id:'felipe',x:850,fila:0,izquierda:true,pose:'dance'},{id:'monica',x:760,fila:2,silla:true,animo:'contenta'},{id:'carmen',x:910,fila:2,pose:'talk',animo:'contenta'},{id:'francisco',x:1020,fila:1,silla:true,izquierda:true,animo:'canta'},{id:'samir',x:1150,fila:1,silla:true,izquierda:true,animo:'contenta'},{id:'consuelo',x:1240,fila:2,silla:true,izquierda:true,animo:'contenta'},{id:'lola',x:1310,fila:0,izquierda:true,animo:'contenta'}],
        texto:'El banco conserva las paredes. El barrio, la llave. Carmen cuenta doce tazas y pone una silla de más.'},
      {dia:'Jueves',numero:'28',hora:'Taller de la memoria',lugar:'sala',gente:[{id:'adela',x:740,fila:2,silla:true},{id:'eli',x:900,fila:2,izquierda:true}],
        texto:'Adela mete la mano en la caja y saca la E. La mira mucho rato. Después mira a la chica de la tinta.'},
      {dia:'Jueves',numero:'28',hora:'Taller de la memoria',lugar:'sala',boton:'Volver a la portada',gente:[{id:'adela',x:740,fila:2,silla:true,animo:'contenta'},{id:'eli',x:850,fila:2,izquierda:true,animo:'contenta'}],
        texto:'«Eli», dice.'}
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
