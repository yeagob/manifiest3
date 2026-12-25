import {C} from './dialogo.js';
import {tr} from './idioma.js';
const S=(de,nodos)=>C(de,nodos,{id:'sala-'+de});
export const IMPRENTA=tr([
S('eli',{
  hola:['Los jueves enseño a hacer carteles en la imprenta. La máquina es de 1950 y la gente entra solo por oírla.',[['¿Puede ir cualquiera?','cualquiera'],['¿Y si la compra el banco?','banco']]],
  vuelve:['Vuelve el jueves y te enseño.'],
  cualquiera:['Cualquiera. Hay un banco lleno de delantales. Coges uno, te manchas, y ya eres de la casa.',[],{activa:6}],
  banco:['Pondrán una oficina con una planta de plástico. Por eso estamos en la calle.',[],{activa:8}]
}),
S('monica',{
  hola:['¿No has ido a la imprenta? Cerró, la abrimos entre los vecinos, y ahora no hay una tarde vacía.',[['¿Qué hacéis allí?','haceis'],['¿Por qué vale la pena?','pena']]],
  vuelve:['El viernes hay baile. Avisado queda.'],
  haceis:['Talleres, conciertos, teatro. Y lo que se le ocurra a quien entre por la puerta. Yo llevo el club de lectura.',[],{activa:6}],
  pena:['Porque un barrio donde la gente no se junta es solo un sitio donde se duerme.',[],{activa:8}]
}),
S('carmen',{
  hola:['Yo coso el telón y los trajes. En la última obra, el rey llevaba mis cortinas.',[['¿Y le quedaban bien?','bien'],['¿Estuviste desde el principio?','principio']],{acota:'Hace como que enhebra una aguja.'}],
  vuelve:['¿Qué talla usas? Es para la próxima obra.'],
  bien:['Mejor que en mi salón. Ahora tengo el salón sin cortinas y saludo a todo el mundo.',[],{calma:14}],
  principio:['Desde la primera escoba. Había polvo para llenar tres camiones. Lo barrimos cantando.',[],{activa:6}]
}),
S('felipe',{
  hola:['Fui a la imprenta a arreglar el tejado. Ahora hago de árbol en el grupo de teatro.',[['¿Y qué dice un árbol?','arbol'],['¿El tejado aguanta?','tejado']],{acota:'Abre los brazos como si fueran ramas.'}],
  vuelve:['Este mes tengo una frase. Una entera.'],
  arbol:['Nada. Pero hay que estar. La directora dice que lo difícil es no hacer nada bien.',[],{calma:14}],
  tejado:['Lo arreglamos entre quince. Aguanta más que cualquier banco.',[],{activa:7}]
}),
S('miguel',{
  hola:['En la imprenta me enseñan a imprimir. Yo solo había entrado a pedir un cartel.',[['¿Qué es lo que más te gusta?','gusta'],['¿Y si se vende?','vende']]],
  vuelve:['Ya me sale recto. Casi.'],
  gusta:['Que nadie te pregunta para qué sirve. Pruebas, y si te gusta, vuelves.',[],{activa:6}],
  vende:['Pues me quedo a medias de la Z. No me hagas eso.',[],{activa:7}]
}),
S('marcos',{
  hola:['Los viernes pongo la música del baile en la imprenta. Entran ochenta y se quedan ciento veinte.',[['¿Qué se baila?','baila'],['¿Tocáis en directo?','directo']]],
  vuelve:['Acepto peticiones. Menos la de siempre.'],
  baila:['De todo. A las diez, pasodoble. A las doce, lo que traiga el instituto. Lo bueno es a las once, cuando se mezclan.',[],{calma:14}],
  directo:['Cada sábado toca un grupo distinto. La mitad se ha formado ahí mismo, en el cuarto de las escobas.',[],{activa:6}]
}),
S('pepa',{
  hola:['En el cine vendía entradas. En la imprenta me toca subir el telón, que es mejor.',[['¿Qué obra hacéis ahora?','obra'],['¿Va mucha gente?','gente']]],
  vuelve:['Chsss, que empieza. Es broma.'],
  obra:['Una de un banco que quiere comprar una luna. La escribimos antes de lo del cartel, te lo juro.',[],{calma:14}],
  gente:['El primer día, seis. El último, hubo que abrir la puerta para que lo vieran desde la calle.',[],{activa:7}]
}),
S('rosa',{
  hola:['Conduzco toda la semana sentada. Los viernes me voy a la imprenta y bailo.',[['¿Bailas bien?','bailas'],['¿Por qué allí?','alli']]],
  vuelve:['Guarda fuerzas para el viernes.'],
  bailas:['Fatal. Pero con muchas ganas, y nadie se ha quejado todavía de los pies.',[],{calma:14}],
  alli:['Porque cada semana conozco a alguien nuevo. En el autobús los veo a todos y no conozco a nadie.',[],{activa:6}]
}),
S('olga',{
  hola:['Los domingos hay recital en la imprenta. Cualquiera se sube a la silla y lee lo que ha escrito.',[['¿Y si es malo?','malo'],['¿Los gigantes salen de allí?','gigantes']]],
  vuelve:['Tengo un poema nuevo. Es corto, no huyas.'],
  malo:['Se aplaude igual. El arte empieza siendo malo en algún sitio donde te dejen.',[],{calma:14}],
  gigantes:['De la mesa del fondo. Periódico, cola y muchas tardes. Tuvimos que desmontar la puerta para sacarlos.',[],{activa:7}]
}),
S('samir',{
  hola:['Yo arreglo los altavoces de la imprenta. Me pagan con entradas para todo.',[['¿Y te compensa?','compensa'],['¿Qué pasa si la compra el banco?','banco']]],
  vuelve:['Si suena bien, he sido yo. Si no, el cable.'],
  compensa:['El mes pasado vi tres conciertos, una obra y una clase de tango. No me salen las cuentas, pero salgo contento.',[],{calma:14}],
  banco:['Que tendré los sábados libres. Y no los quiero.',[],{activa:7}]
}),
S('nadia',{
  hola:['He leído la oferta del banco por la imprenta. Muchos números y ni una vez la palabra «gente».',[['¿Se puede parar?','parar'],['¿Tú también vas a los talleres?','vas']]],
  vuelve:['Lo he leído otra vez. Sigue sin salir.'],
  parar:['Sí. El pleno vota si la vende o no. Con la plaza llena, votar que sí cuesta más.',[],{activa:9}],
  vas:['Iba a estudiar, por la calefacción. Ahora toco el bombo. Mi madre aún no lo sabe.',[],{calma:14}]
})
]);
