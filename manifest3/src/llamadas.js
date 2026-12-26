import {tr} from './idioma.js';
const O=(i,t,dice,r,e)=>({i,t,dice,r,e});
export const TIPOS=tr({cuidar:'Cuidado',vigilar:'Vigilancia',seguir:'Seguimiento',equipo:'Tu gente',arriba:'Delegación'});
export const LLAMADAS=tr({
  cruzar:{tipo:'cuidar',de:'delante',texto:'Central, una señora con el carro de la compra quiere cruzar y viene la mani.',ops:[
    O('parar','Pararlos un momento','Pídeles que esperen y que cruce.','Ha cruzado. Los de la pancarta le han dado las gracias.',{barrio:6,animo:2}),
    O('cuidar','Cruzar con ella','Dale el brazo y cruza con ella.','Ya está en la otra acera. Me ha dado un caramelo.',{barrio:7,animo:4}),
    O('tiempo','Que espere','Que espere a que pasen.','Ha esperado. Se ha ido protestando.',{barrio:-4})]},
  diez:{tipo:'seguir',de:'detras',texto:'Central, los he contado. Son diez y cantan como si fueran cien. ¿Qué apunto?',ops:[
    O('gente','Cuántos y a qué hora','Apunta cuántos son y la hora. Nada más.','Apuntado. Diez personas, sin incidentes.',{confianza:3,animo:2}),
    O('seguir','Nada, sigue con ellos','No apuntes nada. Sigue detrás y ya está.','Recibido. Buen domingo, central.',{animo:4,confianza:-2}),
    O('documento','Los nombres','Quiero los nombres de los diez.','Los tengo. No les ha hecho ninguna gracia.',{confianza:6,barrio:-6,animo:-2,ira:6})]},
  nino:{tipo:'cuidar',de:'detras',texto:'Central, hay un niño solo. Dice que su padre va en la mani y no lo encuentra.',ops:[
    O('megafono','Avisar por megáfono','Quédate con él y avisa por el megáfono.','Aquí está el padre. Venía corriendo.',{barrio:8,animo:4,ira:-4}),
    O('hablar','Buscarlo con la mani','Llévalo a la cabeza y pregunta a quien convoca.','Lo han llamado por el micro. Ya está con su padre.',{barrio:9,ira:-8}),
    O('confianza','Llevarlo a comisaría','Tráelo a comisaría y que vengan a por él.','El padre está aquí gritando. Tardará en olvidarlo.',{confianza:2,barrio:-9,ira:8})]},
  balcon:{tipo:'vigilar',de:'detras',texto:'Central, un vecino les grita desde el balcón y le están contestando.',ops:[
    O('hablar','Subir a hablar con él','Que suba alguien y le pida que cierre la ventana.','Ha cerrado. Dice que mañana madruga.',{barrio:4,ira:-5}),
    O('acompanar','Que la mani siga andando','Pídeles que no se paren ahí.','Siguen. Se ha quedado en unos silbidos.',{ira:-2}),
    O('vigilar','Mirar sin hacer nada','Mira y avisa si va a más.','Ha caído un cubo de agua. Ha ido a más.',{ira:8,barrio:-3})]},
  reparto:{tipo:'cuidar',de:'cruce',texto:'Central, un repartidor quiere pasar por la calle que hemos cortado. Lleva medicinas.',ops:[
    O('libre','Dejarlo pasar','Aparta la valla, que pase él solo.','Ha pasado. Ha tocado el claxon para dar las gracias.',{barrio:6,animo:2}),
    O('cuidar','Llevarlas vosotros','Que las lleve a pie uno de los tuyos.','Entregadas. Son para una vecina del tercero.',{barrio:8,cansancio:2}),
    O('cruce','No pasa nadie','La calle está cortada para todo el mundo.','Ha dado la vuelta. Llegará tarde.',{confianza:2,barrio:-6})]},
  carteles:{tipo:'vigilar',de:'detras',texto:'Central, están pegando carteles por todo el mercado. «La imprenta no se cierra».',ops:[
    O('libre','Dejarlos','Es papel. Déjalos.','Recibido. Me han ofrecido uno.',{ira:-5,barrio:4,confianza:-4}),
    O('documento','Pedirles el DNI','Identifica a quien lleva la cola.','Identificado. Se llama Manuel y me ha dado las buenas tardes.',{confianza:5,ira:6,barrio:-2}),
    O('mal','Quitar los carteles','Arrancadlos según los pongan.','Los quitamos y vuelven a ponerlos. Esto no se acaba.',{confianza:5,ira:12,barrio:-6,cansancio:5})]},
  puesto:{tipo:'cuidar',de:'delante',texto:'Central, un puesto de fruta se ha quedado en medio. La dueña teme que se lo tiren.',ops:[
    O('cuidar','Ayudarla a moverlo','Moved el puesto entre todos.','Movido. Pesaba más de lo que parecía.',{barrio:8,cansancio:3}),
    O('linea','Poneros delante','Poneos delante del puesto hasta que pasen.','Han pasado todos por el otro lado.',{barrio:5}),
    O('mal','Que lo quite ella','Que lo aparte, tiene cinco minutos.','Se le han caído dos cajas de naranjas. Las recoge la gente de la mani.',{barrio:-7,animo:-3})]},
  pintada:{tipo:'vigilar',de:'detras',texto:'Central, alguien está pintando la persiana del banco. Lleva la cara tapada.',ops:[
    O('documento','Identificar','Acércate y pídele el DNI.','Identificada. Ha dejado el bote en el suelo.',{confianza:5,ira:5}),
    O('prensa','Hacer una foto','Haz una foto y no te acerques.','Hecha. Se lee «Aquí no se compra un barrio».',{confianza:2,ira:-2}),
    O('detener','Detener','Detenedla.','Se han puesto delante diez personas. La hemos tenido que soltar.',{confianza:3,ira:16,barrio:-6,rabia:6})]},
  camara:{tipo:'vigilar',de:'detras',texto:'Central, una periodista nos graba muy de cerca. A mi gente no le gusta.',ops:[
    O('prensa','Que grabe','Tiene derecho. Seguid a lo vuestro.','Recibido. Nos hemos puesto rectos.',{barrio:5,animo:-1}),
    O('hablar','Pedirle distancia','Pídele por favor un par de metros.','Se ha apartado. Sigue grabando.',{barrio:2,animo:3}),
    O('mal','Taparle la cámara','Tápale el objetivo.','Eso también lo ha grabado.',{barrio:-11,rabia:-4,ira:8})]},
  cansados:{tipo:'equipo',de:'detras',texto:'Central, llevamos seis horas de pie. ¿Podemos turnarnos?',ops:[
    O('agua','Turnos para beber agua','Id de dos en dos a por agua y a sentaros.','Gracias, central. Hacía falta.',{cansancio:-14,animo:6}),
    O('mal','Aguantar hasta la plaza','Queda poco. Aguantad.','Recibido. Queda poco desde hace seis horas.',{cansancio:5,animo:-7}),
    O('vitaminas','Tomar vitaminas','Que se tomen algo y sigan.','Tomado. Ahora no se está quieto nadie.',{cansancio:-20,rabia:12,animo:-3})]},
  desmayo:{tipo:'cuidar',de:'detras',texto:'Central, una mujer se ha mareado en mitad de la mani. No hay hueco para llegar.',ops:[
    O('viaje','Abrir paso a la ambulancia','Abrid paso a la ambulancia, sin empujar.','La gente se ha apartado sola. Ya va en la ambulancia.',{barrio:9,ira:-9}),
    O('brazos','Sacarla vosotros','Entrad cuatro y sacadla en brazos.','Está sentada en el furgón, con agua. Han aplaudido.',{barrio:9,cansancio:3,animo:4}),
    O('mal','Que la atiendan ellos','Que se ocupe su gente.','Se ha ocupado su gente. Nos miran de otra manera.',{barrio:-9,ira:8,animo:-5})]},
  insulto:{tipo:'equipo',de:'detras',texto:'Central, le han escupido a uno de los míos. Está a punto de saltar.',ops:[
    O('relevar','Cambiarlo de sitio','Sácalo de ahí y que respire.','Está en el furgón. Se le va pasando.',{rabia:-14,animo:4}),
    O('firme','Que aguante','Que aguante. Para eso estamos.','Aguanta. No le quita ojo.',{rabia:7,miedo:-2}),
    O('dura','Ir a por quien ha sido','Buscad a quien ha sido.','Lo hemos cogido y se nos ha venido todo el mundo encima.',{rabia:-6,ira:16,confianza:2,barrio:-6,miedo:6})]},
  prisa:{tipo:'arriba',de:'delegacion',texto:'Capitana, no quiero esos tambores en la plaza a la hora de comer. ¿Me entiende?',ops:[
    O('orden','Decir que sí','Entendido. Haré lo que pueda.','Eso espero.',{confianza:5}),
    O('paz','Decir que la mani es legal','La mani está comunicada y va tranquila.','Usted sabrá. Quedará por escrito.',{confianza:-6,animo:5}),
    O('disolver','Pedir la orden por escrito','Mándeme la orden por escrito y con su firma.','Ahora se la mando. No hacía falta ponerse así.',{confianza:-2,animo:2})]},
  primo:{tipo:'equipo',de:'delante',eq:'ruiz',texto:'Central, mi primo va ahí con las niñas. No quiero estar delante si pasa algo.',ops:[
    O('detras','Pasar a la última fila','Ponte en la última fila. No pasa nada.','Gracias, central.',{animo:6}),
    O('hablar','Hablar con él','Habla con él y que saque a las niñas a un lado.','Están en la acera, comiendo pipas. Todo bien.',{animo:5,ira:-6,barrio:4}),
    O('dura','Hoy no hay primos','Con el casco puesto no hay primos.','Recibido.',{animo:-9,confianza:2})]},
  imagen:{tipo:'arriba',de:'delegacion',texto:'Capitana, ya están las cámaras. Unos contenedores ardiendo nos vendrían bien.',ops:[
    O('paz','Negarse','Aquí no va a arder nada si puedo evitarlo.','Tomo nota, capitana.',{confianza:-10,animo:7}),
    O('radio','No contestar a eso','No la oigo bien. Repita.','Me ha oído perfectamente.',{confianza:-3}),
    O('rabia','Adelantar a los más nerviosos','Que se acerquen los más nerviosos.','Muy bien. Así se hace.',{confianza:10,ira:16,rabia:9,animo:-8,barrio:-8})]},
  abogada:{tipo:'seguir',de:'delante',texto:'Central, una abogada pide ver la orden antes de que hagamos nada.',ops:[
    O('orden','Enseñársela','Enséñasela entera, con calma.','La ha leído dos veces. Dice que está bien y que es una pena.',{barrio:6,ira:-8}),
    O('megafono','Decir que se leerá','Dile que la leeremos en alto para todo el mundo.','Dice que esperará a oírla.',{ira:-3}),
    O('mal','Que vaya al juzgado','Que la pida en el juzgado.','Lo está contando por teléfono. A mucha gente.',{confianza:3,ira:9,barrio:-4})]},
  mayores:{tipo:'cuidar',de:'delante',texto:'Central, en la puerta hay gente mayor con frío. Llevan aquí toda la noche.',ops:[
    O('cuidar','Darles mantas','Saca las mantas del furgón y dáselas.','Repartidas. Una señora se ha ido a casa con la nuestra.',{barrio:9,ira:-9,animo:5}),
    O('viaje','Llevarlos a casa','Ofréceles llevarlos a casa en coche.','Tres han dicho que sí. Ana les ha guardado el sitio.',{barrio:7,ira:-5,animo:3}),
    O('tiempo','Que decidan','Si tienen frío, que se vayan.','No se ha ido nadie.',{barrio:-7,ira:6})]},
  dentro:{tipo:'cuidar',de:'delante',texto:'Central, la puerta está abierta. Dentro quedan seis personas sentadas alrededor de la rotativa.',ops:[
    O('tiempo','Que recojan sus cosas','Dales diez minutos para recoger.','Han salido con las cajas de letras. Nos han pedido cuidado con la máquina.',{barrio:8,ira:-10,animo:5}),
    O('brazos','Sacarlos en brazos','Sacadlos de uno en uno, en brazos.','Fuera los seis. No se ha resistido nadie, tampoco han ayudado.',{cansancio:8,animo:-3}),
    O('detener','Detenerlos','Detenedlos y al furgón.','Van seis al furgón. Uno tiene ochenta años.',{confianza:5,barrio:-12,animo:-8,ira:12})]}
});
