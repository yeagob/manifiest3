import {C,registrar} from './dialogo.js';
const T=(quien,dice,o={})=>({quien,dice,...o});
const ELIGE=(...opciones)=>({opciones});
export const ASAMBLEAS={
  gatos:{
    escenas:[
      {dia:'Domingo',numero:'3',hora:'Por la noche',lugar:'portal',gente:[{id:'eli',x:760,item:'pancarta',pose:'doubt'}],
        texto:'Eli vuelve a casa con la pancarta a cuestas. En el portal nadie pregunta de dónde viene.'},
      {dia:'Lunes',numero:'4',hora:'A la hora de cenar',lugar:'telefono',gente:[{id:'monica',x:560,item:'movil',pose:'talk'},{id:'eli',x:1040,item:'movil',pose:'talk',izquierda:true}],
        texto:'Solo llama una persona. Mónica no pregunta qué tal fue. Pregunta cuándo es la siguiente.'},
      {dia:'Jueves',numero:'7',hora:'Antes de abrir',lugar:'imprenta',gente:[{id:'miguel',x:545,fila:2,pose:'doubt'},{id:'eli',x:1110,fila:2,izquierda:true}],
        texto:'La imprenta amanece con un cartel en la persiana. Cierra el jueves 21. Quedan dos semanas.'},
      {dia:'De viernes a martes',numero:'8–12',hora:'Puerta a puerta',lugar:'calle',gente:[{id:'manuel',x:330,item:'spray',pose:'paint',izquierda:true},{id:'vicente',x:810,pose:'talk'},{id:'carmen',x:960,pose:'talk',izquierda:true},{id:'marcos',x:1330,item:'musica',pose:'music'}],
        texto:'Manuel vuelve a rotular a mano. Vicente repasa los nombres que ya no están en su instituto. Carmen corre la voz: «Asamblea el miércoles, en la imprenta. Trae silla».'},
      {dia:'Miércoles',numero:'13',hora:'Asamblea en la imprenta',lugar:'taller',
        listas:['QUÉ FALLÓ','QUÉ HAREMOS'],
        gente:[{id:'monica',x:450,fila:2,silla:true},{id:'eli',x:590,fila:0},{id:'felipe',x:690,fila:2,silla:true},{id:'vicente',x:820,fila:1,silla:true},{id:'carmen',x:940,fila:2,silla:true},{id:'francisco',x:1060,fila:1,silla:true,izquierda:true},{id:'angel',x:1290,fila:0,izquierda:true},{id:'miguel',x:1190,fila:2,silla:true,izquierda:true},{id:'manuel',x:1400,fila:0,izquierda:true},{id:'marcos',x:1510,fila:0,izquierda:true},{id:'yara',x:1380,fila:2,silla:true,izquierda:true,llega:true}],
        charla:[
          T('eli','Salimos diez. Quiero saber por qué. Y no me vale que la gente no quiere.',{acota:'Eli ha puesto una silla de más. Dice que es costumbre en el sindicato.'}),
          T('felipe','Yo me enteré la noche de antes. Con una noche no te cambian ni un turno.',{falla:'Se avisó tarde'}),
          T('monica','El cartel decía la hora y el sitio. No decía para qué.',{falla:'No se dijo para qué'}),
          T('vicente','Y era domingo. En la Casa de la Vila no había nadie. Le gritamos a una persiana.',{falla:'Nadie nos escuchaba'}),
          ELIGE(['Fue culpa mía. Quise hacerlo deprisa.',T('carmen','La culpa no reúne a nadie, hija. Las tareas, sí.')],['A lo mejor es que la gente ya no se mueve por nada.',T('miguel','A mí me movió que me lo pidieras a la cara.')],['Yo volvería a salir, aunque saliéramos diez.',T('angel','Y yo contigo. Pero prefiero que esta vez alguien se entere.')]),
          T('felipe','No es que no quieran. Llegas a casa vacío. Lo poco que te queda se lo das a la tele, que para eso la ponen: para que no pienses en el turno.'),
          T('monica','Pues a quien llega vacío no se le puede dejar un papel en el buzón. Hay que llamar a su puerta.',{falla:'No llamamos a las puertas'}),
          T('miguel','Cierran el jueves 21. Queda una semana.',{acota:'Eli pasa a la otra mitad de la pizarra.'}),
          T('eli','Entonces salimos la noche de antes. A las ocho, cuando la gente ya ha soltado el trabajo.',{haremos:'El 20, a las ocho'}),
          T('vicente','Del solar al Ministerio de Trabajo. Allí tienen el expediente del cierre, y allí sí hay alguien hasta tarde.',{haremos:'Del solar al Ministerio'}),
          T('manuel','El cartel lo pinto yo. El motivo, en grande. La hora, debajo.',{haremos:'Un cartel con motivo'}),
          T('carmen','Y cada cual, a tres puertas. Sin prisa y con café.',{haremos:'Tres puertas cada cual'}),
          T('miguel','Tres por diez, treinta. Y nosotros, cuarenta.',{acota:'Miguel cuenta con los dedos azules de tinta.'}),
          T('angel','¿Y si alguien se asusta a mitad de camino?'),
          T('carmen','Se le escucha. Nadie se vuelve a casa a solas.',{haremos:'Escuchar a quien dude'}),
          T('felipe','¿Y si volvemos a ser diez?',{acota:'Nadie contesta enseguida.'}),
          T('francisco','En el 62 despidieron a siete. En unas semanas había parado la cuenca entera.'),
          T('francisco','No salieron porque creyeran que iban a ganar. Salieron porque ya no podían hacer como si nada.'),
          T('monica','Despertarse, se despierta cada cual por su cuenta. Pero cuesta menos si oyes que en el piso de al lado también hay luz.'),
          T('yara','Me ha dicho Marcos que aquí sobraba una silla. Doy clase en el patio del mercado. Si cae la imprenta, lo siguiente es mi patio.',{acota:'Alguien empuja la puerta del taller.',llega:'yara'}),
          T('carmen','Once.',{acota:'Carmen lo dice bajito, como quien cierra una costura.'}),
          ELIGE(['El miércoles, que se nos oiga.',T('marcos','De eso me encargo yo. Nadie va a marchar en silencio.',{todos:'palmas'})],['No sé si bastará. Pero ya no me voy a casa a esperar.',T('francisco','Eso es lo que decía mi padre. El miedo pesa menos si se reparte.',{todos:'palmas'})])
        ]},
      {dia:'Miércoles',numero:'20',hora:'La víspera del cierre',lugar:'solar',gente:[{id:'marcos',x:470,item:'musica',pose:'music',fila:0},{id:'vicente',x:600,item:'bandera',fila:0},{id:'monica',x:700},{id:'eli',x:830,item:'megafono',fila:2},{id:'carmen',x:960,fila:1,izquierda:true},{id:'yara',x:1070,izquierda:true},{id:'francisco',x:1170,fila:0,item:'bandera',izquierda:true},{id:'miguel',x:1290,izquierda:true},{id:'samir',x:1400,fila:0,izquierda:true},{id:'lola',x:360,fila:1}],
        texto:'A las ocho empieza a llegar gente al solar. Vienen de tres en tres, con la persona que llamó a su puerta. Son cuarenta.'}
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
export const asambleaTras=id=>ASAMBLEAS[id]||null;
