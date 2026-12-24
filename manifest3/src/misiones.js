import {who} from './gente.js';
import {LEVELS} from './levels.js';
import {OBJETOS} from './objetos.js';
import {lead,gap,block,column,able,log,mine,holds,has,dar,isActivist} from './nucleo.js';
import {tr} from './idioma.js';
export const NEED={mural:{item:'spray'},musica:{item:'musica'},ovni:{item:'ovni'},discurso:{item:'megafono'},bocina:{item:'bocina'},ruido:{item:'cacerola'},barricada:{tag:'tapado'},fuego:{item:'mechero',fuerte:true},escaparate:{item:'piedra',fuerte:true},incendio:{item:'mechero',fuerte:true},cartel:{item:'cartel'},megafono:{item:'megafono'},pintada:{item:'spray'},panfletos:{item:'panfleto'},pasar:{item:'cartel'},tambor:{item:'tambor'},tiza:{item:'tiza'},foto:{item:'camara'},poema:{item:'poema'},clase:{tag:'docente'},
  roda:{tag:'capoeira'},gigantes:{tag:'gigante'},teatro:{tag:'teatro'},filas:{tag:'orden'},directo:{tag:'directo'},micro:{tag:'camion'},llegan:{tag:'directo'}};
const RELEVO={docente:n=>tr('{name} recoge la tiza y sigue la clase.',{name:n}),capoeira:n=>tr('{name} se sabe los pasos. Puede abrir la roda.',{name:n}),gigante:n=>tr('{name} se mete dentro del gigante.',{name:n}),teatro:n=>tr('{name} se pone la careta del alcalde.',{name:n}),orden:n=>tr('{name} se pone un peto.',{name:n}),directo:n=>tr('{name} saca el móvil y sigue el directo.',{name:n}),camion:n=>tr('{name} se queda a cargo del camión.',{name:n}),tapado:n=>tr('{name} se cubre la cara.',{name:n})};
export function relevo(s,n){
  if(!n||s.tick%60)return;const l=s.people.filter(p=>p.role==='mani'&&mine(s,p)&&able(p)),sirve=p=>n.item?holds(p,n.item)&&(!n.fuerte||isActivist(p)):has(p,n.tag);if(!l.length||l.some(sirve))return;
  const a=lead(s),q=l.filter(p=>p!==a&&(!p.kid||n.item==='tiza')).sort((p,r)=>gap(p,a)-gap(r,a))[0]||a;
  if(n.fuerte)q.activism=Math.max(70,q.activism);if(n.item){dar(q,n.item);log(s,tr('{name} llevaba en la mochila: {name2}.',{name:q.name,name2:OBJETOS[n.item].name.toLowerCase()}),'goal');}else {q.tag=n.tag;log(s,RELEVO[n.tag](q.name),'goal');}
}
export const S=(id,text,done,prog,enter,guide)=>({id,text,done,prog,enter,guide,need:NEED[id]});
export const H=(k,n,text,guide,enter)=>S(k,text,s=>(s.deeds[k]||0)>=n,s=>(s.deeds[k]||0)/n,enter,guide);
const focus=s=>s.people.filter(p=>LEVELS[s.level].foco.includes(p.b)&&able(p)&&p.id!==s.ctrl);
export function duda(s,p,t=90){p.doubt=t;p.doubtWhy=who(p.id).fear;p.pose='';p.raised=false;s.speech.push({id:p.id,text:who(p.id).fearText,t:9});log(s,tr('{name} duda. Acércate y escucha.',{name:p.name}),'bad');}
const cerca=(s,f)=>focus(s).filter(f).sort((a,b)=>gap(a,lead(s))-gap(b,lead(s)))[0];
export const MISIONES=tr({
  papel:[
    H('cartel',2,'Pega dos carteles','Pulsa los carteles en tu tarjeta y elige dónde. Llevas unos cuantos y se gastan.'),
    H('pasar',1,'Pasa un objeto a alguien de tu gente','Arrástralo desde tu tarjeta hasta quien tengas al lado.'),
    S('pintada','Haced una pintada o un mural',s=>s.deeds.pintada||s.deeds.mural,null,null,'Quien lleve el espray, junto a la pared.'),
    S('gente','Pide a tu gente que venga contigo',s=>s.deeds.gente)
  ],
  compas:[
    S('pasear','Abre el mapa y mira otra zona de la mani',s=>s.flags.salto),
    H('tambor',1,'Cambia el ritmo de la batucada','Con un tambor en las manos, cambia el ritmo. Todo el bloque te sigue.'),
    H('roda',1,'Abrid una roda','Yara y su gente saben cómo. El bloque se detiene mientras dura.'),
    S('mitad','Que media mani cante lo mismo',s=>s.hold>=4,s=>s.uni.share/.5,null,'El tambor hace saltar las consignas de un bloque a otro. Insiste con la misma frase.')
  ],
  leccion:[
    H('tiza',1,'Escribe la lección en el suelo','Quien lleve tizas. La pizarra de hoy es la calle.'),
    H('clase',1,'Da una clase en mitad de la calle','Consuelo, Nil o cualquiera de la escuela puede abrir el corro.'),
    H('sumar',1,'Que alguien de la acera se quede a la clase','Escucha lo que dice y elige el motivo que le mueve.'),
    S('alumnado','Que el instituto salga a la calle',s=>block(s,'instituto').on,s=>(s.deeds.clase||0)/2,null,'Otra clase más y os oirán desde las aulas.'),
    H('consigna',1,'Que canten lo que habéis enseñado','Grita una consigna. Quien acaba de llegar la aprende enseguida.')
  ],
  corro:[
    H('gigantes',1,'Haz bailar a un gigante','Hay tres personas dentro de los gigantes. Camina como una de ellas.'),
    H('teatro',1,'Abre un teatro en mitad de la calle','Quien hace teatro puede abrir un corro. Espera a que haya gente alrededor.'),
    H('poema',1,'Olga lee su poema','Vuelve con Olga y busca el silencio.'),
    S('eco','Que la función se oiga lejos',s=>s.local>=34,s=>s.local/34,null,'Más teatro, más gigantes y más baile. Cada corro acerca a quien mira.')
  ],
  cuidar:[
    H('tiza',2,'Que las criaturas pinten el suelo','Camina como alguien pequeño con tizas.'),
    H('calmar',1,'Escucha a quien duda','Ve con quien lleva la señal roja y busca la frase que calma ese miedo.',s=>{const p=cerca(s,p=>!p.kid&&gap(p,lead(s))>2&&gap(p,lead(s))<9)||focus(s)[0];if(p)duda(s,p);}),
    H('cuidar',1,'Alguien ha tropezado. Ayuda','Teo y la gente de cuidados están en la cola, pero puede ayudar cualquiera.',s=>{const p=cerca(s,p=>!p.kid&&!p.doubt&&gap(p,lead(s))>2.5&&gap(p,lead(s))<10)||focus(s)[1];if(p){p.hurt=true;p.pose='';p.ord='sola';log(s,tr('{name} ha tropezado con un bordillo.',{name:p.name}),'bad');}}),
    H('filas',1,'La cola se queda atrás. Cierra filas','Salta a la cola desde el mapa. Quien lleva peto puede avisar a los bloques.',s=>{const c=block(s,'cola');c.st='para';c.hueco=true;log(s,tr('La cola se ha parado. Se está abriendo un hueco.'),'bad');}),
    S('juntas','Que la cola alcance al resto',s=>{const l=column(s),i=l.findIndex(b=>b.kind==='cola');return l[i-1].x-l[i-1].len-l[i].x<2;},s=>0,null,'Grita «¡Vamos!» desde la cola si hace falta.')
  ],
  directo:[
    H('foto',1,'Haz una foto','Lidia lleva la cámara. La mejor de hoy irá en portada.'),
    H('directo',1,'Vera emite en directo','Llévala donde pasen cosas. Los gigantes van detrás.'),
    H('pitada',3,'Que piten tres coches','Acércate a quien está en el atasco y dale un motivo.'),
    S('llegan','Que quien os ve en casa baje a la calle',s=>block(s,'seguidores').on,s=>s.viewers/1500,null,'Un directo con teatro, gigantes o baile cerca sube mucho más deprisa.')
  ],
  tapadas:[
    H('gente',1,'Reúne a tu gente','Pide a quienes vienen contigo que te sigan.'),
    H('barricada',1,'Levantad una barricada','Junto a un contenedor y con dos personas más del bloque.'),
    H('infiltrado',1,'Descubre quién es la persona infiltrada','No canta, no lleva a nadie y pregunta por los nombres. Reúne tres pistas de la misma persona antes de señalar.'),
    S('calma','Que la tensión baje de treinta',s=>s.tension<30,s=>1-(s.tension-30)/40,null,'Una sentada la baja deprisa. También el tiempo.')
  ],
  desalojo:[
    S('reunir','Reúne a tu gente ante la imprenta',s=>s.desalojo.oleada>0,s=>1-s.desalojo.t/26),
    ...['Aguantad la primera carga','Aguantad la segunda carga','Aguantad la tercera carga'].map((t,i)=>S('puerta'+(i+1),t,s=>s.desalojo.hechas>i,s=>s.desalojo.puerta/100)),
    S('puerta4','Aguantad la última carga',s=>s.desalojo.fase==='retirada'&&s.desalojo.t<=0,s=>s.desalojo.puerta/100)
  ],
  cordon:[
    H('micro',1,'Sube al micro del camión','Ana o alguien del sindicato, cerca del camión.'),
    H('consigna',1,'Que toda la mani oiga una consigna','Con el micro en la mano, lo próximo que grites llega a todas partes.'),
    S('cordon','Consigue que el cordón se abra',s=>s.open,s=>s.sitT/8,null,'Habla con la capitana, busca una flor, sentaos o juntad a seis activistas.'),
    S('entrar','Que el sindicato entre en la plaza',s=>block(s,'sindicato').x>LEVELS.cordon.plaza.x,s=>0,null,'Grita «¡Vamos!» si tu bloque se ha quedado parado.')
  ]
});
