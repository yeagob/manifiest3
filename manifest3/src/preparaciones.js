import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
export const DECIDES=tr({
  objetivo:{i:'objetivo',name:'Objetivo',pregunta:'¿Qué les dices que hemos venido a hacer?'},
  actitud:{i:'firme',name:'Actitud',pregunta:'¿Con qué actitud salimos?'},
  fuerza:{i:'contener',name:'Fuerza',pregunta:'¿Hasta dónde se puede llegar?'},
  vitaminas:{i:'vitaminas',name:'Vitaminas',pregunta:'Hay quien toma «vitaminas» para aguantar el turno. ¿Qué les dices?'}
});
const O=(i,t,dice,temple,r)=>({i,t,dice,temple,r});
export const OPCIONES=tr({
  objetivo:{
    acompanar:O('paz','Acompañarla en paz','Es una mani legal. La acompañamos y volvemos todos a casa.','dudas','Menos mal. Así da gusto.'),
    vigilar:O('vigilar','Que no se escape nada','Miradlo todo y contádmelo por la radio.','oficio','Ojos abiertos. Entendido.'),
    cerrar:O('cruce','Que nadie pase','Nadie entra en la plaza. Esa es la orden.','nervios','¿Y si empujan?'),
    disolver:O('disolver','Que se disuelva','Nos piden que se acabe antes de llegar a la plaza.','oficio','Pues dejadles por dónde salir. Si no, corren hacia nosotros.'),
    desalojar:O('precinto','Vaciar el edificio','El edificio es municipal y hay una orden. Salimos de allí con la puerta cerrada.','dudas','Mi madre trabajó ahí dentro. Pero la orden es la orden.'),
    violencia:O('rabia','Que haya violencia','Arriba quieren jaleo. Si empieza, no lo paréis.','dudas','¿Nos pides que miremos a otro lado?')
  },
  actitud:{
    calma:O('hablar','Con calma','Hablad, saludad y que no corra nadie.','mecha','Vale. Saludaré hasta a quien me insulte.'),
    firme:O('firme','Con firmeza','Serios y en nuestro sitio. Ni un paso atrás.','temple','En nuestro sitio. Hecho.'),
    dura:O('dura','Con dureza','Que se note desde el principio quién manda.','mecha','Ya era hora.')
  },
  fuerza:{
    sinfuerza:O('sinfuerza','Ninguna','Las manos abiertas. Hoy no se toca a nadie.','nervios','¿Y si nos tocan a nosotros?'),
    contener:O('contener','Solo contener','Escudos y brazos. La porra se queda en el cinto.','oficio','Contener cansa más, pero se duerme mejor.'),
    porras:O('porras','Porras','Si se os echan encima, porra.','temple','Solo si se nos echan encima. Entendido.'),
    todo:O('todo','Todo lo que haya','Usad lo que haga falta para acabar pronto.','dudas','¿Todo? ¿Seguro?')
  },
  vitaminas:{
    agua:O('agua','Agua y bocadillo','Hoy nadie toma nada raro. Hay bocadillos en el furgón.','oficio','De tortilla, espero.'),
    quien:O('vitaminas','Quien quiera','Yo no he visto nada. Cada cual sabrá.','mecha','Pues yo sí. Llevo dos turnos.'),
    todos:O('veloz','Para todo el mundo','Una cada uno antes de salir. Va a ser largo.','dudas','Yo prefiero que no, capitana.')
  }
});
const QUE={acompanar:['acompanar','vigilar'],vigilar:['acompanar','vigilar','disolver'],disolver:['acompanar','disolver','violencia'],cerrar:['acompanar','cerrar','violencia'],desalojar:['acompanar','desalojar','violencia']};
export const opcionesDe=(level,k)=>(k==='objetivo'?QUE[LEVELS[level].pide]:Object.keys(OPCIONES[k])).map(id=>({id,...OPCIONES[k][id],...(id==='acompanar'&&LEVELS[level].precinto?EN_LA_PUERTA:{})}));
const EN_LA_PUERTA=tr({t:'Que nadie salga herido',dice:'Hay una orden, pero lo primero es que nadie se haga daño.',r:'Menos mal. Hay gente mayor en esa puerta.'});
export const porDefecto=level=>({objetivo:LEVELS[level].pide,actitud:'firme',fuerza:'contener',vitaminas:'agua'});
const en=(id,x,o={})=>({id,x,...o});
const FILA=(ids,x0,paso,o={})=>ids.map((id,i)=>en(id,x0+i*paso,{fila:i%2,izquierda:true,...o}));
const LIDERES5=['m0','m6','m12','m18','m24'];
const equipo=k=>[1,2,3,4,5].map(i=>'m'+(k*6+i));
const S=(lugar,hora,gente,pasos,o={})=>({lugar,hora,gente,pasos,...o});
const D=(k,quien='ferrer')=>({quien,decide:k});
const T=(quien,dice)=>({quien,dice});
const ENCARGO=tr({
  vigilar:['Esta vez vienen más. Que la mani llegue bien, pero hay una calle que no pueden usar.','Delegación la ha marcado en el mapa. Ciérrela antes de que pasen.'],
  papel:['Van al mercado, a la hora de más gente. Quieren llenarlo de carteles.','Usted decide a quién se identifica. Luego me lo explica.'],
  disolver:['A mediodía quiero la plaza vacía. Esa mani no puede llegar.','La mani está comunicada, delegada. Es legal.','Y yo le estoy dando una orden, capitana. Busque la manera.'],
  cerrar:['El pleno vota esta tarde. No quiero a nadie en la plaza.','Si alguien tira algo, mejor. Que se vea en las noticias.','Yo no le pido tanto, Ferrer. Que vuelva todo el mundo entero.'],
  puerta:['El edificio es municipal. Quienes están dentro no tienen permiso y hay una orden.','Lea la orden, vacíelo y precinte la puerta. A las ocho tiene que estar cerrado.','Hágalo bien, Ferrer. Ahí dentro hay gente que conocemos.'],
  grande:['Hay diez mil personas en la calle y me miran a mí. No entran en la plaza.','Tiene a todo el mundo disponible. Úselo.','Son muchos agentes. Hable con quien manda cada escuadrón y que ellos hablen con los suyos.']
});
const BAJA=tr({
  jefes:'Yo hablo con vosotros y vosotros con vuestra gente. Que llegue igual hasta la última fila.',
  suyo:'La capitana lo ha dejado claro. Ahora os lo cuento yo.',
  radio:'Yo me quedo en la central. Os pido cosas por la radio y me contáis lo que veis.',
  oigo:'Aquí central. Os oigo a todos. Cuando queráis.'
});
const V=tr({pocos:'¿Diez personas? ¿Y vamos seis?',rapido:'Sois pocos, así que os lo cuento yo y salimos.',calle:'¿Y si alguien vive en esa calle?',vive:'Si vive ahí, pasa. Usad la cabeza.',mercado:'Mi madre compra ahí los jueves. Me va a ver.',turno:'Llevamos en pie desde ayer. Hay quien no ha dormido.',imprenta:'Vivo a dos calles. Mañana los veré en la panadería.',tipografa:'Mi madre fue tipógrafa ahí. No le he dicho que venía.',jefa:'¿Todos los escuadrones con lo mismo?',igual:'Todos con lo mismo. Si uno se sale, lo pagamos todos.'});
const N={vigilar:ENCARGO.vigilar,papel:ENCARGO.papel,disolver:ENCARGO.disolver,cerrar:ENCARGO.cerrar,puerta:ENCARGO.puerta,grande:ENCARGO.grande};
const grande={dia:tr('Sábado'),numero:'30',escenas:[
  S('despacho',tr('Ocho de la mañana'),[en('delegada',560),en('comisaria',820,{izquierda:true}),en('ferrer',1040,{izquierda:true})],[T('delegada',N.grande[0]),T('delegada',N.grande[1]),T('comisaria',N.grande[2])]),
  S('comisaria',tr('Nueve de la mañana'),[en('ferrer',420),...FILA(['m0','m6','m12','m18','m24','m30','m36'],690,125)],[T('ferrer',BAJA.jefes),D('objetivo'),D('fuerza'),T('m6',V.jefa),T('ferrer',V.igual)]),
  S('garaje',tr('Diez de la mañana'),[en('m0',520),...FILA(equipo(0),760,135)],[T('m0',BAJA.suyo),D('actitud','m0'),D('vitaminas','m0')])]};
export const PREVIAS={
  poligatos:{dia:tr('Domingo'),numero:'3',escenas:[
    S('comisaria',tr('Once y media'),[en('ferrer',470),...FILA(['m0','m1','m6','m7','m12','m13'],720,130)],[T('m0',V.pocos),T('ferrer',V.rapido),D('objetivo'),D('actitud')]),
    S('central',tr('Doce menos cinco'),[en('ferrer',800)],[T('ferrer',BAJA.radio),T('ferrer',BAJA.oigo)])]},
  polivispera:{dia:tr('Miércoles'),numero:'20',escenas:[
    S('comisaria',tr('Siete de la tarde'),[en('comisaria',600),en('ferrer',960,{izquierda:true})],[T('comisaria',N.vigilar[0]),T('comisaria',N.vigilar[1])]),
    S('garaje',tr('Ocho menos cuarto'),[en('ferrer',470),...FILA(['m0','m2','m6','m8','m12','m13','m14'],700,118)],[D('objetivo'),D('actitud'),T('m8',V.calle),T('ferrer',V.vive),D('fuerza')],{noche:true})]},
  polipapel:{dia:tr('Jueves'),numero:'21',escenas:[
    S('comisaria',tr('Nueve de la mañana'),[en('comisaria',420),en('ferrer',700,{izquierda:true}),...FILA(['m0','m6','m12'],960,170)],[T('comisaria',N.papel[0]),T('comisaria',N.papel[1]),D('objetivo'),D('fuerza'),T('ferrer',BAJA.jefes)]),
    S('garaje',tr('Diez menos diez'),[en('m12',500),...FILA(equipo(2),740,135)],[T('m12',BAJA.suyo),T('m14',V.mercado),D('actitud','m12'),D('vitaminas','m12')])]},
  policompas:{dia:tr('Jueves'),numero:'21',escenas:[
    S('despacho',tr('Once de la mañana'),[en('delegada',560),en('ferrer',980,{izquierda:true})],[T('delegada',N.disolver[0]),T('ferrer',N.disolver[1]),T('delegada',N.disolver[2])]),
    S('comisaria',tr('Once y media'),[en('ferrer',440),...FILA(LIDERES5,720,150)],[D('objetivo'),D('fuerza')]),
    S('garaje',tr('Doce menos diez'),[en('m18',500),...FILA(equipo(3),740,135)],[T('m18',BAJA.suyo),T('m20',V.turno),D('actitud','m18'),D('vitaminas','m18')])]},
  turno:{dia:tr('Jueves'),numero:'21',escenas:[
    S('despacho',tr('Cuatro de la tarde'),[en('delegada',540),en('comisaria',860,{izquierda:true}),en('ferrer',1080,{izquierda:true})],[T('delegada',N.cerrar[0]),T('delegada',N.cerrar[1]),T('comisaria',N.cerrar[2])]),
    S('comisaria',tr('Cinco menos cuarto'),[en('ferrer',440),...FILA(LIDERES5,720,150)],[T('ferrer',BAJA.jefes),D('objetivo'),D('fuerza')]),
    S('garaje',tr('Cinco y media'),[en('m0',500),...FILA(equipo(0),740,135)],[T('m0',BAJA.suyo),T('m4',V.imprenta),D('actitud','m0'),D('vitaminas','m0')])]},
  polidesalojo:{dia:tr('Viernes'),numero:'22',escenas:[
    S('despacho',tr('Cuatro de la madrugada'),[en('delegada',540),en('comisaria',860,{izquierda:true}),en('ferrer',1080,{izquierda:true})],[T('delegada',N.puerta[0]),T('delegada',N.puerta[1]),T('comisaria',N.puerta[2])],{noche:true}),
    S('comisaria',tr('Cinco menos cuarto'),[en('ferrer',440),...FILA(LIDERES5,720,150)],[D('objetivo'),D('fuerza')],{noche:true}),
    S('garaje',tr('Cinco y media'),[en('m6',500),...FILA(equipo(1),740,135)],[T('m6',BAJA.suyo),T('m8',V.tipografa),D('actitud','m6'),D('vitaminas','m6')],{noche:true})]},
  diezmil:grande,diezmilmadrid:grande
};
