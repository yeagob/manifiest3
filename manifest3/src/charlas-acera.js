import {C} from './dialogo.js';
import {tr} from './idioma.js';
const A=(id,para,nodos)=>C('',nodos,{id,para,adios:tr('Aquí estamos, por si te animas.')});
export const ACERA=tr([
A('acera-turno','trabajo',{
  hola:['No es por eso. Mira, entro en una hora y si llego tarde me lo descuentan.',[['¿Y quién te descuenta a ti la vida?','vida'],['¿En tu trabajo estáis bien?','bien'],['Solo son cien metros.','metros']]],
  vuelve:['Sigo teniendo que entrar a trabajar. Pero sigo aquí, ya ves.'],
  vida:['Nadie. Me pagan las horas que estoy, no las que me faltan luego. Llego a casa y ya no soy yo, soy lo que ha sobrado.',[['Hoy podrías estar aquí antes de sobrar.','antes'],['Eso nos pasa a todos.','todos']]],
  antes:['Una hora mía, entera, antes de fichar. Hace años que no hago nada que no estuviera apuntado en algún sitio.',[],{apoyo:26}],
  todos:['Pues que nos pase a todos no lo arregla. Lo hace más raro. ¿Cómo aguantamos tanta gente a la vez?',[],{apoyo:18}],
  bien:['Tenemos fruta los jueves. Pedimos cobrar las horas extra y pusieron fruta.',[['¿Y os la comisteis?','fruta'],['¿Y no dijisteis nada?','nada']]],
  fruta:['Claro. Estaba buena. Ese es el problema: te dan algo rico para que se te olvide lo que habías pedido.',[],{apoyo:24}],
  nada:['En el grupo de mensajes, muchísimo. Delante de la jefa, silencio. Aquí por lo menos se dice en voz alta.',[],{apoyo:22}],
  metros:['Siempre son cien metros. Luego alguien te da una pancarta y acabas saliendo en una foto.',[],{apoyo:8}]
}),
A('acera-pantalla','trabajo',{
  hola:['Yo ya firmé una cosa por internet. ¿No sirve?',[['Sirve de poco si nadie se ve la cara.','cara'],['¿Qué firmaste?','firma']]],
  vuelve:['He mirado el móvil tres veces y no me ha dicho qué hacer.'],
  cara:['Ya. Firmo, comparto, me enfado y me acuesto. Y al día siguiente entro a trabajar como si me hubiera desahogado para ellos.',[['A lo mejor para eso está pensado.','pensado'],['Aquí te cansas de otra manera.','cansas']]],
  pensado:['Qué rabia, ¿no? Que hasta mi enfado les venga bien. Que quepa en una pantalla y no moleste a nadie.',[],{apoyo:26}],
  cansas:['Se os ve cansancio, sí. Pero os reís. En mi oficina el cansancio no hace ruido.',[],{apoyo:22}],
  firma:['No me acuerdo. Algo de los contratos. ¿Ves? Le di a un botón y ya no era cosa mía.',[['Pues hoy sí puede serlo.','hoy'],['Es normal, van muy deprisa.','deprisa']]],
  hoy:['Hoy tendría que dar la cara. Me da apuro. Y también me apetece, no sé cuál de las dos gana.',[],{apoyo:24}],
  deprisa:['Tan deprisa que no te da tiempo a saber si estás de acuerdo contigo.',[],{apoyo:16}]
}),
A('acera-maleta','barrio',{
  hola:['Yo no me meto en eso. Además, a final de mes me mudo.',[['¿Te vas porque quieres?','quieres'],['¿Y quién viene a tu piso?','piso']]],
  vuelve:['Aún no me he mudado, no. Todavía soy de aquí.'],
  quieres:['Me voy porque me han subido el alquiler. Pero digo que me mudo, que suena a que lo he decidido yo.',[['Puedes decirlo tal cual.','tal'],['En otro barrio pasará lo mismo.','otro']]],
  tal:['Me echan. Ya está. Me echan de mi casa y encima hago yo las cajas. Dicho en voz alta da menos vergüenza de la que pensaba.',[],{apoyo:28}],
  otro:['Lo sé. Me iré corriendo delante de la misma cosa, cada vez un poco más lejos del trabajo.',[],{apoyo:20}],
  piso:['Nadie. Vienen maletas. Cada tres días, unas distintas. El buzón ya no tiene nombre, tiene un código.',[['Tu nombre todavía está.','nombre'],['Alguna dará los buenos días.','dias']]],
  nombre:['Escrito a boli, sí. No lo pienso quitar yo. Que lo quite quien quiera quedarse con la pared.',[],{apoyo:24}],
  dias:['Las maletas, no. Y no les tengo manía, eh. También ellas van a un sitio que se quedó sin vecinas.',[],{apoyo:14}]
}),
A('acera-tienda','barrio',{
  hola:['Con esto se me van los clientes. Bueno, los que quedan.',[['¿Cuántos te quedan?','cuantos'],['¿Quién te los está quitando?','quien']]],
  vuelve:['Tampoco ha entrado nadie mientras tanto. Eso no es culpa vuestra.'],
  cuantos:['Los de siempre. Uno viene a por pan y se queda media hora. No compra casi nada. Si un día no viene, le llamo.',[['Eso no lo hace un supermercado.','super'],['No parece un gran negocio.','negocio']]],
  super:['No. Allí te cobras tú y te vas sin que nadie note si estabas. Muy cómodo. Muy triste.',[],{apoyo:26}],
  negocio:['Pésimo. Pero si solo cuenta lo que da dinero, a ese hombre no lo echaría nadie de menos. Y yo sí.',[],{apoyo:24}],
  quien:['El casero. El supermercado. Las prisas. Vosotros no, la verdad. Vosotros solo hacéis ruido un rato.',[['Es el ruido de quien se queda.','queda'],['Podemos bajar la voz aquí delante.','voz']]],
  queda:['Mira, eso lo pondría en el escaparate. Mejor que «liquidación por cierre».',[],{apoyo:24}],
  voz:['No, no. Si por una vez pasa gente por la puerta. Que se oiga que esta calle no está vacía.',[],{apoyo:20}]
}),
A('acera-total','gente',{
  hola:['¿Y para qué? Si van a hacer lo que quieran.',[['¿Siempre lo has pensado?','siempre'],['Puede. ¿Y si no?','sino'],['Entonces, ¿qué haces mirando?','mirando']]],
  vuelve:['Sigo pensando que no sirve. Pero me he quedado a ver el final.'],
  siempre:['No. Antes creía en todo. Me llevé un chasco y me hice una persona realista, que es como llaman a cansarse.',[['Se puede creer con cuidado.','cuidado'],['Yo también tengo ese cansancio.','cansancio']]],
  cuidado:['Creer con cuidado. Como quien vuelve a montar en bici después de caerse. Eso igual sí sabría hacerlo.',[],{apoyo:26}],
  cansancio:['¿Y vienes igual? Vaya. Pensaba que aquí solo estaba la gente convencida.',[],{apoyo:24}],
  sino:['Pues tendría que reconocer que me quedé en la acera por comodidad y no por inteligencia. Eso duele más.',[],{apoyo:24}],
  mirando:['Buena pregunta. Iba a por el pan. Llevo diez minutos aquí con la bolsa vacía.',[],{apoyo:20}]
}),
A('acera-rebano','gente',{
  hola:['A mí esto de ir en rebaño no me va. Yo pienso por mi cuenta.',[['Aquí nadie piensa igual.','igual'],['¿Y en qué has pensado hoy?','pensado']]],
  vuelve:['Os sigo mirando por separado. Es más interesante.'],
  igual:['Lleváis todos la misma pancarta.',[['La sujetamos entre varios, pesa mucho.','pesa'],['Léela y dime qué quitarías.','quitar']]],
  pesa:['Eso no se me había ocurrido. Creía que ir en grupo era para no pensar, no porque pesa.',[],{apoyo:24}],
  quitar:['Quitaría… Bueno. Ahora que la leo entera, no sé si quitaría nada. Qué fastidio.',[],{apoyo:22}],
  pensado:['En lo de siempre: qué me pongo, qué me falta, qué ha dicho no sé quién. Me lo dan todo pensado por la mañana, ahora que lo dices.',[['Entonces eso no era por tu cuenta.','cuenta'],['A mí también me pasa.','pasa']]],
  cuenta:['No. Eso era otro rebaño, uno en el que cada oveja va sola en su casa. Me has fastidiado la tarde. Gracias, creo.',[],{apoyo:28}],
  pasa:['¿Y cómo se sale? No me digas que gritando. Pero si es andando un rato, puedo probar.',[],{apoyo:24}]
})
]);
