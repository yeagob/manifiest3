import {C} from './dialogo.js';
import {tr} from './idioma.js';
const M=[tr('¿Hay algo que te dé miedo hoy?'),'miedo'];
const miedo={miedo:['{miedo}',[[tr('A mí también me pasa.'),'igual'],[tr('¿Y qué te ayuda?'),'ayuda']],{cuenta:2}],
  igual:[tr('Pues ya somos dos. Es raro, dicho así pesa la mitad.'),[],{calma:24}],
  ayuda:[tr('Mirar a {con} y ver que sigue ahí. Con eso me basta para dar otros cien pasos.'),[],{calma:24}]};
const P=(id,para,nodos)=>C('',{...nodos,...miedo},{id,para});
const K=(id,nodos)=>C('',nodos,{id,para:'peques',adios:tr('¡Luego me sigues contando!')});
export const COMUNES=tr([
P('comun-domingo','trabajo',{
  hola:['{pista}',[['¿Y qué harías si te sobrara tiempo?','tiempo'],['¿Te gusta lo que haces?','gusta'],M]],
  vuelve:['Mira, sigo dándole vueltas a lo de antes.'],
  tiempo:['Me he quedado en blanco. Llevo tanto pidiendo que me dejen descansar que no sé qué viene después de descansar.',[['Eso también nos lo quitan.','quitan'],['Prueba a decir lo primero que se te ocurra.','primero']]],
  quitan:['Las ganas, sí. Primero te quitan la tarde y luego la costumbre de tener tardes. Y al final te sientas delante de una pantalla y lo llamas elegir.',[],{activa:6,cuenta:3}],
  primero:['Aprender a hacer pan. ¿Ves? Era fácil. Lo difícil es que nadie me lo preguntaba, ni siquiera yo.',[],{valor:6,cuenta:3}],
  gusta:['Me gusta hacerlo bien. Lo que no me gusta es que dé igual. Si lo hago bien o mal, lo firma otro y lo cobra otro.',[['Entonces no trabajas para ti.','otro'],['Pero hacerlo bien es tuyo.','tuyo']]],
  otro:['Trabajo para poder trabajar mañana. Dicho así parece un trabalenguas, y es mi vida.',[],{activa:7}],
  tuyo:['Eso me lo guardo. A lo mejor por ahí empieza todo: por una cosa pequeña que no les vendo.',[],{valor:6}]
}),
P('comun-cosas','trabajo',{
  hola:['{pista}',[['¿Y cómo se aguanta?','aguanta'],['¿No has pensado en irte?','irte'],M]],
  vuelve:['Sigo aquí. De momento es lo mejor de mi semana.'],
  aguanta:['Comprándome algo de vez en cuando. Un capricho. Me dura la alegría hasta que llega el recibo.',[['¿Lo necesitabas?','necesitabas'],['Algo hay que darse.','darse']]],
  necesitabas:['No. Creo que necesitaba otra cosa y en la tienda no la tenían. Me la cambiaron por unas zapatillas.',[],{activa:7,cuenta:3}],
  darse:['Eso digo. Pero fíjate en la rueda: trabajo para el capricho y el capricho es para aguantar el trabajo. Alguien está muy a gusto viéndome girar.',[],{activa:7}],
  irte:['¿A dónde? Cambiar de jefe lo he hecho cinco veces. Cambian la silla y el nombre de la reunión.',[['Quizá no sea cosa del jefe.','jefe'],['Una persona sola no puede con eso.','solo']]],
  jefe:['Eso me temo. Uno se cree que ha tenido mala suerte, y cuando ves aquí a miles con la misma mala suerte, igual no se llama suerte.',[],{activa:8}],
  solo:['No. Por eso hoy he venido en vez de actualizar el currículum. Es la primera vez que busco una salida que no sea solo para mí.',[],{valor:7}]
}),
P('comun-portal','barrio',{
  hola:['{pista}',[['¿Y qué se pierde cuando se va la gente?','pierde'],['Dicen que el barrio mejora.','mejora'],M]],
  vuelve:['He visto un balcón con plantas. Aún queda gente.'],
  pierde:['Que alguien sepa que existes. En mi portal, si no bajaba la basura, subían a preguntar. Eso no viene en el anuncio del piso.',[['Eso no tiene precio.','precio'],['A mí me agobiaría tanto vecino.','agobio']]],
  precio:['Y como no tiene precio, no cuenta. Solo sale en los papeles lo que se puede vender. Lo demás se destruye gratis.',[],{activa:8,cuenta:3}],
  agobio:['Y a mí, a ratos. Pero hay dos maneras de estar a solas: porque cierras tu puerta o porque ya no queda nadie detrás de las otras.',[],{valor:5,cuenta:3}],
  mejora:['Las fachadas, sí. Están preciosas. Es como cuando te peinan para la foto y te echan de la familia.',[['¿Mejor para quién?','quien'],['Algo bueno traerá.','bueno']]],
  quien:['Para quien pasa tres noches. Los que pasamos treinta años somos el decorado, y ahora encima les sobramos en la foto.',[],{activa:8}],
  bueno:['Farolas nuevas. Me alegro, de verdad. Pero quería la luz para volver a casa, no para ver cómo me voy.',[],{activa:6}]
}),
P('comun-costumbre','barrio',{
  hola:['{pista}',[['¿Y por qué nadie hacía nada?','nadie'],['¿Siempre has vivido aquí?','siempre'],M]],
  vuelve:['¿Tú también das vueltas a la mani? Así se ve mejor.'],
  nadie:['Porque pasa poco a poco. Cierra la mercería y dices «vaya». Cierra la panadería y dices «vaya». Un día te has quedado sin barrio y solo has dicho «vaya».',[['Nos acostumbramos a todo.','acostumbrar'],['Hoy no estás diciendo «vaya».','hoy']]],
  acostumbrar:['Es lo peor que tenemos y también lo mejor. Si nos hemos acostumbrado a esto, podríamos acostumbrarnos a vivir bien. Digo yo que será cuestión de practicar.',[],{valor:7,cuenta:3}],
  hoy:['Hoy he dicho una palabrota en voz alta delante de quinientas personas. No sabes lo bien que se duerme después.',[],{valor:7,cuenta:3}],
  siempre:['Lo suficiente para que me dé pena. Mi hermana dice que me mude y ya está. Como si yo fuera una lámpara.',[['Se puede empezar en otro sitio.','otro'],['Irse porque te echan no es mudarse.','echan']]],
  otro:['Claro. Hay gente que se encuentra a sí misma yéndose. Pero que me lo pida mi vida, no mi casero.',[],{valor:6}],
  echan:['Eso. Le han puesto nombre de elección a un empujón. «Hemos decidido irnos.» Mentira. Nos decidieron.',[],{activa:8}]
}),
P('comun-vecina','gente',{
  hola:['{pista}',[['¿Por qué te importa, si no eres tú?','importa'],['Una persona sola poco puede hacer.','sola'],M]],
  vuelve:['Te he guardado sitio. Más o menos.'],
  importa:['Porque un día pasé de largo delante de alguien y todavía me acuerdo de su cara. No fue maldad. Llevaba prisa.',[['Todos vamos con prisa.','prisa'],['Hoy te has parado.','parado']]],
  prisa:['Y es muy práctico, ¿no? Nadie prohíbe ayudar. Simplemente te llenan el día hasta que no cabe nadie más que tú.',[],{activa:7,cuenta:3}],
  parado:['Sí. Y no me siento mejor persona. Me siento persona, que ya es bastante novedad.',[],{valor:8,cuenta:3}],
  sola:['Eso pensábamos todos, cada cual en su cocina. Es la mentira mejor repartida que hay: a todo el mundo le ha tocado una.',[['¿Y si mañana todo sigue igual?','manana'],['Aquí hay unas cuantas cocinas.','cocinas']]],
  manana:['Yo no seguiré igual. Eso no sale en las noticias, pero cuando salga al rellano y salude por su nombre a la del cuarto, algo se habrá movido.',[],{valor:7}],
  cocinas:['Y mira, nadie lo sabía. Tantos años creyendo que la rara era mi cabeza. Resulta que era lo que miraba.',[],{calma:20,valor:5}]
}),
P('comun-uno','gente',{
  hola:['{pista}',[['¿Te gusta estar entre tanta gente?','masa'],['¿Qué quieres que cambie?','cambie'],M]],
  vuelve:['Ah, hola. Estaba escuchando. Se aprende mucho de espaldas.'],
  masa:['Desconfío. He visto a mucha gente junta gritar barbaridades. Lo importante no es ir juntos, es si dentro puedes seguir diciendo que no.',[['¿Y aquí puedes?','puedes'],['Hay que ceder un poco.','ceder']]],
  puedes:['He dicho que esa consigna es horrible y nadie me ha echado. Buena señal. El día que tenga que pensar como todos para quedarme, me voy a casa.',[],{valor:8,cuenta:3}],
  ceder:['Ceder el paso, sí. Ceder la cabeza, no. Para eso ya tengo el trabajo.',[],{valor:7,cuenta:3}],
  cambie:['Que no haga falta ser fuerte. Siempre nos animan a ser fuertes. Yo quiero un sitio donde se pueda estar regular y no pase nada.',[['Eso suena a utopía.','utopia'],['Yo firmaría eso.','firmar']]],
  utopia:['Eso dijeron de las vacaciones. La palabra «utopía» la usa mucho quien ya vive en la suya.',[],{activa:9}],
  firmar:['Pues ya hay dos firmas. Otras revoluciones han empezado con menos y con peor letra.',[],{activa:7}]
}),
K('peques-lunes',{
  hola:['¿Por qué la gente mayor trabaja si dice que no le gusta?',[['Porque hay que pagar la casa.','casa'],['No lo sé. ¿Tú qué crees?','crees']],{acota:'Lleva tiza en las manos y en la cara.'}],
  vuelve:['He pensado otra pregunta, pero se me ha olvidado.'],
  casa:['¿Y si las casas fueran de quien vive dentro? Así solo trabajaríais en las cosas que hacen falta. Y en los helados.',[],{cuenta:1,valor:4}],
  crees:['Que se os ha olvidado parar. En el cole suena un timbre. Vosotros necesitáis un timbre.',[],{cuenta:1,valor:4}]
}),
K('peques-gigante',{
  hola:['¿Tú sabes qué hay dentro del gigante?',[['Una persona.','persona'],['¿Otro gigante más pequeño?','pequeno']],{acota:'Te lo pregunta en voz muy baja.'}],
  vuelve:['Ya no me canso. Bueno, un poco. Pero no lo digas.'],
  persona:['Sí. Pero si le dices al gigante que hay una persona dentro, se pone triste. A lo mejor la gente seria también lleva a alguien dentro y no lo sabe.',[],{valor:4}],
  pequeno:['¡Eso he dicho yo! Y dentro otro, y dentro otro, y al final uno pequeñito que es el que manda. Seguro que solo quiere merendar.',[],{valor:4}]
}),
K('peques-mudanza',{
  hola:['Mi mejor amigo se va a mudar y él no quiere. ¿Quién lo ha decidido?',[['Alguien que no le conoce.','conoce'],['Hemos venido a preguntarlo.','preguntar']],{acota:'Aprieta un trozo de pancarta pintada con las manos.'}],
  vuelve:['He gritado tan fuerte que me ha salido otra voz.'],
  conoce:['Pues que venga y le conozca. Corre muy deprisa y sabe hacer el pino. Si le conociera, no podría.',[],{activa:4}],
  preguntar:['Entonces grito más fuerte, para que me oiga desde la ventana. ¿Tú crees que tiene ventana?',[],{activa:4}]
})
]);
