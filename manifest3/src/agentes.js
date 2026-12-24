export const TEMPLES={
  temple:{name:'Templanza',miedo:.6,rabia:.6,ayuda:'Aguanta los insultos mejor que nadie.'},
  nervios:{name:'Nervios',miedo:1.5,rabia:1,ayuda:'Se asusta deprisa.'},
  mecha:{name:'Mecha corta',miedo:.7,rabia:1.6,ayuda:'Le cuesta no contestar.'},
  oficio:{name:'Oficio',miedo:.8,rabia:.8,ayuda:'Ha estado en muchas.'},
  dudas:{name:'Dudas',miedo:1,rabia:.7,ayuda:'No quiere pegar a nadie.'}
};
const A=(name,aire,age,temple,frase)=>({name,aire,age,temple,frase,fem:aire!=='masc'});
export const EQUIPOS=[
  {id:'ruiz',name:'Equipo de Ruiz',gente:[A('Inma Ruiz','fem',38,'temple','Su primo Luis va en la mani, con las niñas.'),A('Óscar Peral','masc',29,'mecha','Lleva tres turnos seguidos.'),A('Nerea Gil','fem',24,'nervios','Es su primera mani.'),A('Tomás Arce','masc',51,'oficio','Se jubila en marzo.'),A('Sonia Vela','fem',33,'dudas','Vive a dos calles de la imprenta.'),A('Hugo Mena','andro',27,'temple','Quería ser profesor de música.')]},
  {id:'soto',name:'Equipo de Soto',gente:[A('Nuria Soto','fem',45,'oficio','Conoce a Vicente del mercado.'),A('Iván Luque','masc',31,'mecha','Le abrieron la ceja en la última.'),A('Marta Coll','fem',28,'dudas','Su madre fue tipógrafa.'),A('Raúl Benet','masc',40,'temple','Cuenta baldosas para no pensar.'),A('Alba Rico','fem',25,'nervios','No ha dicho en casa que hoy trabajaba.'),A('Dani Ferrán','andro',35,'oficio','Reparte caramelos de menta.')]},
  {id:'vidal',name:'Equipo de Vidal',gente:[A('Pablo Vidal','masc',47,'oficio','Prefiere hablar a empujar.'),A('Lucía Mora','fem',30,'temple','Corre maratones.'),A('Sergio Pons','masc',26,'nervios','Tiene un hijo de cuatro meses.'),A('Elena Bru','fem',39,'mecha','No soporta que la graben.'),A('Joan Marí','masc',34,'dudas','Votó en contra del cierre.'),A('Teresa Lago','fem',50,'oficio','Lleva el botiquín del equipo.')]},
  {id:'luna',name:'Equipo de Luna',gente:[A('Carla Luna','fem',36,'temple','Canta en un coro los jueves.'),A('Mario Ochoa','masc',23,'nervios','Hace un año estudiaba con Nadia.'),A('Pilar Cano','fem',44,'oficio','Siempre es la última en subir al furgón.'),A('Andrés Roig','masc',32,'mecha','Discutió esta mañana y no se le pasa.'),A('Irene Sanz','fem',29,'dudas','Se sabe la consigna de memoria.'),A('Víctor Plaza','masc',41,'temple','Hace fotos de pájaros.')]},
  {id:'pena',name:'Equipo de Peña',gente:[A('Julio Peña','masc',49,'oficio','Estuvo en las cargas del puerto.'),A('Rocío Vera','fem',27,'mecha','La insultaron a la salida del colegio.'),A('Noel Prats','andro',30,'dudas','Escribe cartas que no manda.'),A('Clara Font','fem',35,'temple','Es la que cuenta los chistes.'),A('Bruno Salas','masc',25,'nervios','Le tiemblan las manos con el escudo.'),A('Amaya Ortiz','fem',42,'oficio','Tiene la rodilla mal y no lo dice.')]}
];
export const AGENTES=Object.fromEntries(EQUIPOS.flatMap((e,i)=>e.gente.map((g,j)=>{const id='m'+(i*6+j);return [id,{id,equipo:e.id,...g}];})));
