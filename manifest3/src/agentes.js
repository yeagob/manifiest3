import {tr} from './idioma.js';
export const TEMPLES=tr({
  temple:{name:'Templanza',miedo:.6,rabia:.6,ayuda:'Aguanta los insultos mejor que nadie.'},
  nervios:{name:'Nervios',miedo:1.5,rabia:1,ayuda:'Se asusta deprisa.'},
  mecha:{name:'Mecha corta',miedo:.7,rabia:1.6,ayuda:'Le cuesta no contestar.'},
  oficio:{name:'Con oficio',miedo:.8,rabia:.8,ayuda:'Ha estado en muchas.'},
  dudas:{name:'Dudas',miedo:1,rabia:.7,ayuda:'No quiere pegar a nadie.'}
});
const A=(name,aire,age,temple,frase)=>({name,aire,age,temple,frase,fem:aire!=='masc'});
export const EQUIPOS=[
  {id:'ruiz',corto:'Ruiz',gente:[A('Inma Ruiz','fem',38,'temple',tr('Su primo Luis va en la mani, con las niñas.')),A('Óscar Peral','masc',29,'mecha',tr('Lleva tres turnos seguidos.')),A('Nerea Gil','fem',24,'nervios',tr('Es su primera mani.')),A('Tomás Arce','masc',51,'oficio',tr('Se jubila en marzo.')),A('Sonia Vela','fem',33,'dudas',tr('Vive a dos calles de la imprenta.')),A('Hugo Mena','andro',27,'temple',tr('Quería ser profesor de música.'))]},
  {id:'soto',corto:'Soto',gente:[A('Nuria Soto','fem',45,'oficio',tr('Conoce a Vicente del mercado.')),A('Iván Luque','masc',31,'mecha',tr('Le abrieron la ceja en la última.')),A('Marta Coll','fem',28,'dudas',tr('Su madre fue tipógrafa.')),A('Raúl Benet','masc',40,'temple',tr('Cuenta baldosas para no pensar.')),A('Alba Rico','fem',25,'nervios',tr('No ha dicho en casa que hoy trabajaba.')),A('Dani Ferrán','andro',35,'oficio',tr('Reparte caramelos de menta.'))]},
  {id:'vidal',corto:'Vidal',gente:[A('Pablo Vidal','masc',47,'oficio',tr('Prefiere hablar a empujar.')),A('Lucía Mora','fem',30,'temple',tr('Corre maratones.')),A('Sergio Pons','masc',26,'nervios',tr('Tiene un hijo de cuatro meses.')),A('Elena Bru','fem',39,'mecha',tr('No soporta que la graben.')),A('Joan Marí','masc',34,'dudas',tr('Votó en contra del cierre.')),A('Teresa Lago','fem',50,'oficio',tr('Lleva el botiquín del equipo.'))]},
  {id:'luna',corto:'Luna',gente:[A('Carla Luna','fem',36,'temple',tr('Canta en un coro los jueves.')),A('Mario Ochoa','masc',23,'nervios',tr('Hace un año estudiaba con Nadia.')),A('Pilar Cano','fem',44,'oficio',tr('Siempre es la última en subir al furgón.')),A('Andrés Roig','masc',32,'mecha',tr('Discutió esta mañana y no se le pasa.')),A('Irene Sanz','fem',29,'dudas',tr('Se sabe la consigna de memoria.')),A('Víctor Plaza','masc',41,'temple',tr('Hace fotos de pájaros.'))]},
  {id:'pena',corto:'Peña',gente:[A('Julio Peña','masc',49,'oficio',tr('Estuvo en las cargas del puerto.')),A('Rocío Vera','fem',27,'mecha',tr('La insultaron a la salida del colegio.')),A('Noel Prats','andro',30,'dudas',tr('Escribe cartas que no manda.')),A('Clara Font','fem',35,'temple',tr('Es la que cuenta los chistes.')),A('Bruno Salas','masc',25,'nervios',tr('Le tiemblan las manos con el escudo.')),A('Amaya Ortiz','fem',42,'oficio',tr('Tiene la rodilla mal y no lo dice.'))]}
];
const APELLIDOS=['Rojas','Ibarra','Cuesta','Robles','Serra','Molina','Duarte','Navas','Ferrer','Prieto','Galán','Miró','Lozano','Vives','Aranda','Campos','Esteve','Quiles','Montes','Reyes','Tormo','Bernal','Cid','Pardo','Nadal','Solís','Beltrán','Oliva','Rueda','Sales','Casas','Trujillo','Vergara','Blasco','Crespo','Ramos','Gallego'];
const PILAS=[['Laura','fem'],['Diego','masc'],['Eva','fem'],['Rubén','masc'],['Cristina','fem'],['Álvaro','masc'],['Noa','andro'],['Jorge','masc'],['Silvia','fem'],['Marcos','masc'],['Yolanda','fem'],['Adrián','masc'],['Ariel','andro'],['Mónica','fem'],['Fermín','masc'],['Raquel','fem'],['Guille','andro'],['Emilio','masc'],['Olga','fem'],['Samuel','masc'],['Berta','fem'],['Nacho','masc'],['Celia','fem']];
const FRASES=tr(['Ha doblado turno para cambiar las vacaciones.','Lleva la foto de su perra en la cartera.','Vino de un pueblo donde nunca hubo una mani.','Estudia por las noches.','Le aprieta el casco y no lo dice.','Fue a una mani antes de llevar uniforme.','Le debe un café a media furgoneta.','Apunta en una libreta lo que ve cada día.','Hoy cumple años y nadie se ha acordado.','Reconoce a alguien de su calle en la tercera fila.','Se ha dejado la comida en el furgón.','Prefiere el turno de noche.','Sabe primeros auxilios y espera no usarlos.','Tararea lo que canta la mani sin darse cuenta.','No ha dormido más de cuatro horas.','Ha pedido el traslado dos veces.','Su abuela hizo huelga en la textil.','Cree que hoy no va a pasar nada.','Siempre se pone en la punta de la fila.','Colecciona cromos de fútbol antiguos.','Tiene cita en el banco por la hipoteca.','Le gustaría saber cómo acaba el manifiesto.','Nunca se quita los guantes.','Habla poco y mira mucho.']);
const EDADES=[23,47,31,38,27,52,35,29,44,26,41,33];
const ES_LIDER=i=>i<144&&i%6===0,usados=new Set(Array.from({length:19},(_,k)=>PILAS[(k*6+30)%PILAS.length][0]+k));
const generado=i=>{
  const [pila,aire]=PILAS[i%PILAS.length],j=i-30;let k=ES_LIDER(i)?i/6-5:i%APELLIDOS.length;while(!ES_LIDER(i)&&usados.has(pila+k))k=(k+1)%APELLIDOS.length;usados.add(pila+k);
  return A(pila+' '+APELLIDOS[k],aire,EDADES[(i*5+Math.floor(i/12))%12],Object.keys(TEMPLES)[(i*3+Math.floor(i/5))%5],FRASES[(j*5+Math.floor(j/24))%FRASES.length]);
};
const A_MANO=EQUIPOS.flatMap(e=>e.gente);
export const LIDERES=Object.fromEntries(Array.from({length:24},(_,k)=>k<5?[EQUIPOS[k].id,EQUIPOS[k].corto]:['g'+k,APELLIDOS[k-5]]));
export const AGENTES=Object.fromEntries(Array.from({length:500},(_,i)=>['m'+i,{id:'m'+i,...(A_MANO[i]||generado(i))}]));
