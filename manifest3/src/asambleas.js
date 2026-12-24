import {C,registrar} from './dialogo.js';
const T=(quien,dice,o={})=>({quien,dice,...o});
const ELIGE=(...opciones)=>({opciones});
const DECIDE=(...l)=>ELIGE(...l.map(([di,acierto,haremos,r])=>[di,{...r,acierto,haremos}]));
export const ASAMBLEAS={
  gatos:{
    escenas:[
      {dia:'Domingo',numero:'3',hora:'Por la noche',lugar:'portal',gente:[{id:'eli',x:760,item:'pancarta',pose:'doubt'}],
        texto:'Eli vuelve a casa con la pancarta a cuestas. En el portal nadie pregunta de dónde viene.'},
      {dia:'Lunes',numero:'4',hora:'A la hora de cenar',lugar:'telefono',gente:[{id:'monica',x:560,item:'movil',pose:'talk'},{id:'eli',x:1040,item:'movil',pose:'talk',izquierda:true}],
        texto:'Solo llama una persona. Mónica no pregunta qué tal fue. Pregunta cuándo es la siguiente.'},
      {dia:'Jueves',numero:'7',hora:'Antes de abrir',lugar:'imprenta',gente:[{id:'miguel',x:545,fila:2,pose:'doubt'},{id:'eli',x:1110,fila:2,izquierda:true}],
        texto:'La imprenta amanece con un cartel en la persiana. Cierra el jueves 21. Quedan dos semanas.'},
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
          T('miguel','Cierran el jueves 21. Queda una semana.',{acota:'Eli pasa a la otra mitad de la pizarra.',tono:'asustada'}),
          T('eli','Entonces salimos la noche de antes. A las ocho, cuando la gente ya ha soltado el trabajo.',{haremos:'El 20, a las ocho'}),
          T('lola','Del solar al Ministerio de Trabajo. Allí está el expediente del cierre, y allí se van tarde. Entre limpiadoras nos lo contamos todo.',{haremos:'Del solar al Ministerio'}),
          T('pepa','Y que se entienda el argumento desde la primera escena. ¿Qué contamos?'),
          DECIDE(['Los nombres de quienes van a la calle.',75,'Contar quién se va',T('miguel','El mío también. Cuesta mirar para otro lado cuando es el de tu vecino.')],['«No al cierre», bien grande.',50,'«No al cierre»',T('lola','Claro es. Pero quien no nos conozca lo tirará, y esa papelera la vacío yo.')],['A quién le pasará lo mismo después.',100,'¿Y quién será después?',T('monica','La librería, el bar, el alquiler. Así ya no es nuestra imprenta: es su barrio.')],['Las siglas del sindicato, y punto.',25,'Las siglas del sindicato',T('francisco','Quien ya nos conoce, vendrá. A los demás les estamos enseñando una puerta cerrada.')]),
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
  }
};
const SEGUIR='Seguir';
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
