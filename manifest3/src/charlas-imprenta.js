import {C} from './dialogo.js';
import {tr} from './idioma.js';
const S=(de,nodos)=>C(de,nodos,{id:'sala-'+de});
export const IMPRENTA=tr([
C('adela',{
  hola:['Perdona, ¿tú trabajas en la imprenta? Yo entro a las siete.',[['¿Qué hacías allí?','hacias'],['¿Con quién has venido?','venido'],['¿Sabes por qué estamos aquí?','porque']],{acota:'Frota los dedos como si tuviera una letra entre ellos.'}],
  vuelve:['Tu cara me suena. No me digas el nombre, que lo saco.'],
  hacias:['Cajista. Componía al revés, de derecha a izquierda, y salía al derecho. Me sé las letras con los ojos cerrados.',[['¿Todavía te acuerdas?','acuerdas'],['¿Quién te enseñó?','enseno']],{cuenta:1}],
  acuerdas:['Las manos se acuerdan. Yo voy detrás. Me pones una letra aquí y te digo cuál es. Con las caras ya no me sale.',[],{cuenta:2,calma:12,valor:6}],
  enseno:['Remedios, la dueña. Abrió la sala para que aprendiéramos a leer después del turno. Dio una llave y no firmó nada. Así se hacían las cosas que duran.',[],{activa:6}],
  venido:['Con la chica de la tinta. Viene todos los días. Es muy buena conmigo y no sé de qué la conozco.',[['¿Y te gusta que venga?','gusta'],['A lo mejor te quiere mucho.','quiere']],{cuenta:3,con:{eli:'Contigo, ¿no? Tú eres la chica de la tinta. Vienes todos los días. Eres muy buena conmigo y no sé de qué te conozco.'}}],
  gusta:['Cuando se va, me quedo mirando la puerta. Eso será que sí.',[],{calma:20,con:{eli:'Cuando te vas, me quedo mirando la puerta. Eso será que sí.'}}],
  quiere:['Eso se nota en cómo te abrochan el abrigo. Ella me lo abrocha hasta arriba.',[],{calma:22,con:{eli:'Eso se nota en cómo te abrochan el abrigo. Tú me lo abrochas hasta arriba.'}}],
  porque:['Algo de la sala. Que la cierran, dicen. Pero los jueves tengo taller.',[['Volverá a haber taller.','taller'],['La quieren vender.','vender']]],
  taller:['Menos mal. De todos los sitios, a ese sé volver.',[],{calma:26}],
  vender:['¿Vender? Si no es de nadie. Es de todos los que hemos ido. ¿A quién se lo van a comprar?',[],{activa:9}]
}),
S('eli',{
  hola:['Los jueves dejo la E en la caja de letras antes de que llegue mi madre. Ella mete la mano y la encuentra. Siempre.',[['¿Sabe que la dejas tú?','sabe'],['¿Y si cierran la sala?','cierran']],{acota:'Abre la mano. Hay una letra de plomo.',con:{adela:'Los jueves dejo una letra en la caja antes de que llegues. Metes la mano y la encuentras. Siempre.'}}],
  vuelve:['Todavía es de día. Todavía hay jueves.'],
  sabe:['No. Cree que tiene buena mano. Y la tiene: hay cientos de letras en esa caja y ella va a por la mía. No recuerda mi nombre. Recuerda dónde está.',[],{calma:15,valor:6,con:{adela:'No. Pero tú tienes buena mano. Hay cientos de letras en esa caja y vas a por la mía.'}}],
  cierran:['Le pueden dar otra sala, más grande y con calefacción. Pero no sabría llegar. A esta llegan sus pies solos. Si la cierran, no pierde un taller: pierde el camino.',[],{activa:8,con:{adela:'Que te llevaré a otra. Pero a esta llegan tus pies solos, y eso no se lo puede dar un banco a nadie.'}}]
}),
S('monica',{
  hola:['¿Has estado algún viernes en la sala de la imprenta? Hay baile. Gente que no se conoce de nada, y a la tercera canción se están contando la vida.',[['¿Y por eso vale la pena luchar?','pena'],['El banco dice que es suya.','suya']],{acota:'Sonríe como si estuviera oyendo la música.'}],
  vuelve:['Te guardo un baile. El viernes, si todavía hay viernes.'],
  pena:['Dime tú qué recordarás de mayor. ¿Lo que ganaste un mes de marzo, o a quién conociste, qué aprendiste, con quién te reíste? Pues eso es lo que hacen ahí dentro. No sale en ninguna cuenta.',[],{activa:8}],
  suya:['El edificio, sí. Está en el registro. Pero busca en el registro a quién se le quitó allí la pena, y no lo encuentras. Tienen la escritura de la caja y creen que han comprado lo de dentro.',[],{activa:8}]
}),
S('carmen',{
  hola:['A las cinco pongo el café en la imprenta. Doce tazas. Si sobra una, voy a buscar a quien falta.',[['¿Alguna vez faltó alguien de verdad?','falto'],['¿Cuántos años llevas haciéndolo?','anos']],{acota:'Cuenta con los dedos y le sobra uno.'}],
  vuelve:['¿Tú con azúcar o sin? Que ya te cuento.'],
  falto:['Julián. No vino un martes y subí a su casa. Llevaba en el suelo desde el domingo. Vive porque había una taza sin usar. ¿Eso cómo lo ponen en un folleto?',[],{activa:8,valor:5}],
  anos:['Desde que enviudé. La primera tarde fui a llevar unos arreglos y me quedé. Aquella noche cené con ganas por primera vez en un año. No fue el café, hija.',[],{calma:20}]
}),
S('felipe',{
  hola:['Aprendí a leer los lunes, en la sala de la imprenta. Cuarenta y cinco años y me sudaban las manos como a un crío.',[['¿Qué fue lo primero que leíste?','primero'],['Dicen que el edificio está viejo.','viejo']],{acota:'Toca la pancarta con los nudillos.'}],
  vuelve:['Los lunes sigo yendo. Ya sé leer, pero voy.'],
  primero:['El cartel de la pared: «Aquí no se pregunta cuánto tienes». Lo había visto cien veces y creía que era el horario. Me tuve que salir a la calle un rato.',[],{valor:9}],
  viejo:['Viejo, sí. Malo, no. Las vigas las miré yo y aguantan otros cien años. El tejado lo arreglamos entre todos, con una rifa. Los del banco no han subido ni a ver las goteras.',[],{activa:8}]
}),
S('miguel',{
  hola:['Me quedo yo sin trabajo y casi es lo de menos. ¿Tú has visto la cara de la gente que viene por las tardes?',[['¿Qué cara ponen?','cara'],['Tu trabajo también importa.','trabajo']],{acota:'Se le ha quedado un tipo de plomo pegado al dedo.'}],
  vuelve:['Mañana abro yo. Bueno, si se abre.'],
  cara:['La de quien llega a casa. Mi abuela tenía esa cara cuando le abría la puerta. Yo no sabía que se podía tener en un sitio que no es tuyo.',[],{calma:15,activa:5}],
  trabajo:['Somos cuatro en el taller. Si se cierra el taller se acaba el contrato, y si se acaba el contrato, el banco tiene el edificio vacío. Van a por nosotros para sacar a los de atrás.',[],{activa:9}]
}),
S('francisco',{
  hola:['En la sala de la imprenta canto los miércoles. Mal. Y me aplauden igual, que eso no pasa en ningún otro sitio.',[['¿Y qué cantas?','cantas'],['¿Se gana algo peleando con un banco?','banco']],{acota:'Carraspea, por si acaso.'}],
  vuelve:['No me hagas cantar aquí, que se nos va la gente.'],
  cantas:['Lo que cantaba mi padre. Una tarde una muchacha del instituto me pidió la letra. La escribió en el móvil. Fíjate: se iba a morir conmigo y ahora la lleva ella en el bolsillo.',[],{calma:15,valor:6}],
  banco:['No lo sé. Un banco no se cansa, no duerme y no tiene madre. Nosotros sí. Por eso ellos solo pueden contar dinero, y a nosotros nos puede dar por quedarnos.',[],{activa:9}]
}),
S('lola',{
  hola:['Vi al del banco salir del despacho del alcalde. Venía contento. Tres millones, dijo por el teléfono. Como quien dice buenos días.',[['¿Tres millones es mucho para ellos?','mucho'],['¿Y el alcalde qué dijo?','alcalde']],{acota:'Mira a los lados antes de seguir.'}],
  vuelve:['Más cosas no te digo, que luego sueñas.'],
  mucho:['Lo ganan en una mañana, cielo. Lo ponía en el periódico que tiré ese mismo día. Una mañana suya contra toda la vida de la gente de ahí dentro. Y todavía les parece caro el café.',[],{activa:9}],
  alcalde:['Que es un asunto entre particulares. Particular soy yo, que voy los viernes a bailar. A mí no me ha llamado nadie.',[],{activa:8}]
}),
S('marcos',{
  hola:['Los viernes pongo la música en el baile de la imprenta. Hay una pareja que se conoció ahí con setenta y tres años.',[['¿Cómo fue?','fue'],['¿Te pagan por ir?','pagan']],{acota:'Rebobina la cinta con un bolígrafo.'}],
  vuelve:['Tengo una cinta con las que piden siempre. Está gastadísima.'],
  fue:['Ella llevaba un año sentada junto a la puerta, con el abrigo puesto. Él le dijo: «Si te vas a ir, vámonos después de esta». Todavía no se han ido.',[],{calma:22}],
  pagan:['En croquetas. Y una vez, con un abrazo que me arregló el mes. En los demás sitios me piden licencia. Ahí me piden otra.',[],{valor:7}]
}),
S('pepa',{
  hola:['Cuando cerraron el cine me dijeron que era solo un edificio. Ahora dicen lo mismo de la imprenta. Ese guion ya lo he visto.',[['¿Cómo acababa?','acababa'],['Esta vez puede ser distinto.','distinto']],{acota:'Lleva una entrada antigua prendida en el abrigo.'}],
  vuelve:['Silencio, que empieza. Es broma. Dime.'],
  acababa:['Con la gente en su casa, cada cual con su tele, diciendo «qué pena lo del cine». La pena llegó puntual. Lo que no llegó fue la gente. Por eso hoy he venido con tiempo.',[],{activa:9}],
  distinto:['Lo es. Al cine íbamos a mirar una pantalla. En la sala nos miramos entre nosotros. A ver quién apaga eso.',[],{valor:7}]
}),
S('rosa',{
  hola:['El banco regala otra sala, en el polígono. Muy bonita. Dos autobuses, cuarenta minutos y el segundo ya no existe.',[['¿No es mejor que nada?','nada'],['¿Tú vas mucho a la imprenta?','vas']],{acota:'Hace el recorrido con el dedo en el aire.'}],
  vuelve:['He hecho cuentas otra vez. Siguen siendo dos autobuses.'],
  nada:['Eso quieren que pensemos. Te quitan el pan, te ofrecen las migas y todavía tienes que dar las gracias por el mantel. Es legal, ¿eh? Todo muy legal.',[],{activa:9}],
  vas:['Los viernes, si cambio el turno. Doce horas sentada y luego bailo dos sin parar. Allí no soy la conductora. Soy la que pisa.',[],{calma:20,valor:5}]
}),
S('olga',{
  hola:['Los martes coso en la imprenta. Bueno, coser. Una enhebra la aguja y las demás hablan.',[['¿De qué se habla?','habla'],['¿Tu libro se imprimió allí?','libro']],{acota:'Lleva un dedal puesto y no se ha dado cuenta.'}],
  vuelve:['Ah, eres tú. Tengo un verso a medio hilvanar.'],
  habla:['De todo lo que no se dice en casa. Una contó un martes lo de su marido. Nadie dejó de coser. El martes siguiente vino con una maleta, y siete mujeres la acompañamos a la puerta de su hermana.',[],{activa:9}],
  libro:['En la máquina de delante. Y lo leí en la sala de atrás, para once personas. Si un sitio puede guardar una voz, la mía está en esa pared. Ahora quieren poner ahí un ascensor.',[],{activa:8}]
}),
S('samir',{
  hola:['No te voy a mentir: cuando leí la oferta del banco, pensé que no estaba tan mal. Una sala con calefacción.',[['¿Y qué te hizo cambiar?','cambiar'],['Es normal pensarlo.','normal']],{acota:'Lo dice bajito, como una confesión.'}],
  vuelve:['Sigo dudando de muchas cosas. De esta, ya no.'],
  cambiar:['Los miércoles leemos allí las cartas que nadie entiende. Un hombre trajo la del banco de su casa. La leímos entre nueve. Al final me dijo: «Es la primera vez que no tengo miedo de un sobre».',[],{activa:9}],
  normal:['Gracias. La gente cree que en una mani todos lo tienen claro. Yo vengo con mis dudas en el bolsillo, al lado del destornillador. Las dos cosas sirven para arreglar.',[],{calma:20}]
}),
S('nadia',{
  hola:['El banco tiene la ley de su parte. Lo he mirado tres noches. El edificio es suyo y puede venderlo.',[['Entonces, ¿no hay nada que hacer?','hacer'],['¿Y eso te parece justo?','justo']],{acota:'Lleva la carta del banco subrayada en cuatro colores.'}],
  vuelve:['He encontrado otro artículo. Este nos gusta.'],
  hacer:['Sí. El pleno puede proteger para qué se usa. Si dice que ahí hay una sala del barrio, el banco puede vender paredes, pero no puede vaciarlas. Y entonces ya no le salen las cuentas.',[],{activa:10}],
  justo:['No. Remedios hipotecó la casa para no echar a nadie en la crisis. Murió debiendo dinero por ser buena persona. Cobrarle la deuda es legal. Que la paguemos nosotros con la sala, también. Justo es otra palabra.',[],{activa:10}]
}),
S('leo',{
  hola:['Cuando paro la rotativa, a las cinco, se oye a la gente de atrás. Risas, tazas, un piano mal afinado. Yo me quedo a escucharlo.',[['¿Nunca entras?','entras'],['¿Conociste a la dueña?','duena']],{acota:'Ladea la cabeza, como si lo oyera ahora.'}],
  vuelve:['La máquina también lo nota. Los viernes va más suave.'],
  entras:['Tardé once años. Creía que era para gente que estaba sola. Un día entré a pedir una taza y ahí seguía a las nueve. Resulta que era para gente que estaba sola.',[],{calma:22,valor:6}],
  duena:['Remedios. En la crisis nos juntó y dijo: «O cobramos todos o no cobra nadie». Empeñó el edificio y cobramos. El banco no se quedó con una deuda. Se quedó con lo mejor que hizo ella.',[],{activa:10}]
}),
S('jordi',{
  hola:['Mi primo trabajaría en la obra, si hacen los apartamentos. Dieciocho meses seguros. Y me ha preguntado qué hago yo aquí.',[['¿Y qué le has dicho?','dicho'],['Tu primo también tiene que comer.','primo']],{acota:'Dobla y desdobla el papel de afiliación.'}],
  vuelve:['Mi primo me ha escrito otra vez. No está enfadado. Está cansado.'],
  dicho:['Que a mi abuelo le enseñaron en esa sala a firmar. Que lo primero que firmó fue su contrato de alquiler. Y que por eso mi primo y yo nacimos en el barrio. Se ha quedado callado.',[],{activa:9}],
  primo:['Por eso no me sale odiar a nadie. Nos ponen a elegir entre su jornal y la sala, y los tres millones no los ve ninguno de los dos.',[],{activa:10}]
}),
S('consuelo',{
  hola:['Los lunes doy clase en la imprenta, a mayores. En el colegio enseño a leer. Allí veo a gente estrenar los ojos.',[['¿Por qué van tan tarde?','tarde'],['¿Qué se aprende además de leer?','ademas']],{acota:'Lleva una libreta con letra temblorosa que no es la suya.'}],
  vuelve:['¿Has hecho los deberes? Era una broma. O no.'],
  tarde:['Porque de jóvenes no pudieron. Una alumna de ochenta y uno escribió su primera carta. Era para su hermana. Su hermana ya no vivía. La echó al buzón igual, y dijo que tenía que salir de casa.',[],{calma:12,activa:7}],
  ademas:['A no pedir perdón. Llegan diciendo «yo es que soy muy torpe». Al tercer mes ya no lo dicen. Eso no lo pongo en la programación, pero es lo que enseño.',[],{valor:9}]
})
]);
