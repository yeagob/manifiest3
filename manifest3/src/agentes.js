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
  {id:'ruiz',corto:'Ruiz',name:tr('Equipo de Ruiz'),gente:[A('Inma Ruiz','fem',38,'temple',tr('Su primo Luis va en la mani, con las niñas.')),A('Óscar Peral','masc',29,'mecha',tr('Lleva tres turnos seguidos.')),A('Nerea Gil','fem',24,'nervios',tr('Es su primera mani.')),A('Tomás Arce','masc',51,'oficio',tr('Se jubila en marzo.')),A('Sonia Vela','fem',33,'dudas',tr('Vive a dos calles de la imprenta.')),A('Hugo Mena','andro',27,'temple',tr('Quería ser profesor de música.'))]},
  {id:'soto',corto:'Soto',name:tr('Equipo de Soto'),gente:[A('Nuria Soto','fem',45,'oficio',tr('Conoce a Vicente del mercado.')),A('Iván Luque','masc',31,'mecha',tr('Le abrieron la ceja en la última.')),A('Marta Coll','fem',28,'dudas',tr('Su madre fue tipógrafa.')),A('Raúl Benet','masc',40,'temple',tr('Cuenta baldosas para no pensar.')),A('Alba Rico','fem',25,'nervios',tr('No ha dicho en casa que hoy trabajaba.')),A('Dani Ferrán','andro',35,'oficio',tr('Reparte caramelos de menta.'))]},
  {id:'vidal',corto:'Vidal',name:tr('Equipo de Vidal'),gente:[A('Pablo Vidal','masc',47,'oficio',tr('Prefiere hablar a empujar.')),A('Lucía Mora','fem',30,'temple',tr('Corre maratones.')),A('Sergio Pons','masc',26,'nervios',tr('Tiene un hijo de cuatro meses.')),A('Elena Bru','fem',39,'mecha',tr('No soporta que la graben.')),A('Joan Marí','masc',34,'dudas',tr('Votó en contra del cierre.')),A('Teresa Lago','fem',50,'oficio',tr('Lleva el botiquín del equipo.'))]},
  {id:'luna',corto:'Luna',name:tr('Equipo de Luna'),gente:[A('Carla Luna','fem',36,'temple',tr('Canta en un coro los jueves.')),A('Mario Ochoa','masc',23,'nervios',tr('Hace un año estudiaba con Nadia.')),A('Pilar Cano','fem',44,'oficio',tr('Siempre es la última en subir al furgón.')),A('Andrés Roig','masc',32,'mecha',tr('Discutió esta mañana y no se le pasa.')),A('Irene Sanz','fem',29,'dudas',tr('Se sabe la consigna de memoria.')),A('Víctor Plaza','masc',41,'temple',tr('Hace fotos de pájaros.'))]},
  {id:'pena',corto:'Peña',name:tr('Equipo de Peña'),gente:[A('Julio Peña','masc',49,'oficio',tr('Estuvo en las cargas del puerto.')),A('Rocío Vera','fem',27,'mecha',tr('La insultaron a la salida del colegio.')),A('Noel Prats','andro',30,'dudas',tr('Escribe cartas que no manda.')),A('Clara Font','fem',35,'temple',tr('Es la que cuenta los chistes.')),A('Bruno Salas','masc',25,'nervios',tr('Le tiemblan las manos con el escudo.')),A('Amaya Ortiz','fem',42,'oficio',tr('Tiene la rodilla mal y no lo dice.'))]}
];
export const AGENTES=Object.fromEntries(EQUIPOS.flatMap((e,i)=>e.gente.map((g,j)=>{const id='m'+(i*6+j);return [id,{id,equipo:e.id,...g}];})));
