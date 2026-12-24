import {lead,able,has,holds,block,gap,log,bump,deed,rnd,pick,clamp} from './nucleo.js';
import {directoStep,calor,encuadre,ojo} from './prensa.js';
import {who} from './gente.js';
import {tr,region} from './idioma.js';
export const RED={name:tr('Corrillo'),lema:tr('Lo que se habla en el barrio'),efecto:{local:1,media:1}};
const DICE=tr({
  carga:'Están cargando. Repito: están cargando.',detencion:'Se llevan a alguien. Que alguien apunte la hora.',flor:'Un agente ha cogido la flor. Lo he visto yo.',ayuda:'Se ha caído alguien y ya hay cinco personas ayudando.',teatro:'El alcalde de cartón ha prometido lo mismo que el otro.',roda:'Hay una roda de capoeira en mitad de la avenida.',gigantes:'Un gigante me acaba de saludar. Creo.',
  fuego:'Arde un contenedor. Yo me he ido más adelante.',barricada:'La cola se ha parapetado. No se pasa.',cordon:'Tengo un cordón entero delante. Nadie se mueve.',mural:'Mirad qué muro. Ayer era gris.',sentada:'Nos hemos sentado. Se está bien, aquí en el suelo.',pitada:'Los coches pitan a favor. A favor.',baile:'Estoy viendo bailar a gente que no baila.',cabecera:'La pancarta va delante y yo la sigo.',pared:'Las paredes dicen más que el telediario.',multitud:'No veo el final. De verdad que no lo veo.',
  'incendio-barrio':'Está ardiendo una tienda de aquí. De las de toda la vida.',incendio:'Arde el local. Arriba vive gente, que alguien llame a los timbres.','escaparate-barrio':'Han roto el cristal de una tienda del barrio. Me da vergüenza.',escaparate:'Se ha oído el cristal desde el final de la calle.'
});
const MOTIVO=tr({
  trabajo:['Hoy no he ido a trabajar. He venido a que mañana haya trabajo.','Llevo años fichando a mi hora. Hoy ficho aquí.','Si cierran la imprenta, luego viene el taller de al lado.','A mi lado va gente con la que nunca había hablado en el turno.','Me duelen los pies como cualquier lunes. Hoy me da igual.'],
  barrio:['Este es mi barrio y pienso seguir viviendo en él.','Los viernes hay baile en la imprenta. Quiero que lo siga habiendo.','La panadera ha cerrado un rato para venir. Eso es un barrio.','Me han saludado desde un balcón. No sé quién era. He saludado.','Aquí aprendí a montar en bici. No pienso irme.'],
  gente:['He venido con mi gente. Y he encontrado a más.','Venía a acompañar y ya no me quiero ir.','Alguien me ha dado agua sin preguntarme nada.','Mi madre aprendió a leer en la imprenta. Hoy he venido por ella.','Si te lo estás pensando, vente. Yo también me lo pensé.']
});
export const AQUI=tr('Estamos aquí ahora mismo. Baja, que se te oiga.');
const propia=(s,p)=>{const l=MOTIVO[who(p.id).motive]||MOTIVO.gente;return l[(suma(p.id)+redes(s).n)%l.length];};
export function frases(s,p,f=null){
  const k=f?f.k:encuadre(s,{...ojo(p,0),campo:7}).id;
  return [...(f?[f.cap+'.']:[]),...(DICE[k]?[DICE[k]]:[]),propia(s,p),AQUI];
}
export const CUENTAS=tr({
  voz:{name:'La Voz del Barrio',user:'@lavozdelbarrio',medio:true,color:'#25201f'},
  portal9:{name:'Carmen, portal 9',user:'@portal9',color:'#8a4a56'},radio:{name:'Radio San Telmo',user:'@radiosantelmo',medio:true,color:'#2d5b80'},insti:{name:'Insti San Telmo',user:'@instisantelmo',color:'#8a9f4a'},
  mercado:{name:'Mercado de San Telmo',user:'@mercadosantelmo',color:'#7d8b4d'},linea7:{name:'La línea 7 vive',user:'@lalinea7vive',color:'#46647d'},orden:{name:'Vecino tranquilo',user:'@vecinotranquilo',color:'#54585a'},solaria:{name:'Solaria Inversiones',user:'@solaria',color:'#5f7f8a'},ladrillo:{name:'Banco Ladrillo',user:'@bancoladrillo',color:'#8a5a34'}
});
export const ECOS=tr({
  sumar:[['mercado','He cerrado el puesto un rato. Bajo.'],['linea7','Otra persona que baja del autobús y se queda.']],
  consigna:[['portal9','Se oye desde mi cocina. Ya me la sé.'],['insti','En el recreo la estamos cantando también.']],
  unisono:[['portal9','El coro de los miércoles nunca ha sonado así.']],
  bailar:[['portal9','A mi edad y con estas rodillas. Pues he bailado.'],['orden','Eso es una fiesta, no una protesta.']],
  teatro:[['insti','El alcalde de cartón habla mejor que el de verdad.']],roda:[['mercado','La profe de mi patio, en mitad de la calle.']],gigantes:[['linea7','Hay un gigante mirando por mi ventana. Segundo piso.']],
  mural:[['mercado','Ese muro llevaba once años gris.'],['solaria','Lamentamos los daños a una fachada en proceso de mejora.']],pintada:[['orden','¿Y quién limpia eso?'],['insti','La letra es buena, hay que decirlo.']],cartel:[['mercado','El mercado ha amanecido empapelado.'],['ladrillo','La vida cultural del barrio nos importa. Por eso la trasladamos.']],
  pitada:[['linea7','He pitado yo también. Que me abran otro parte.']],trafico:[['orden','Llevo media hora parado.'],['linea7','Llevamos un año sin autobús y nadie pitaba.']],
  flor:[['portal9','Yo vendía esas flores. Pues mira dónde han acabado.']],
  fuego:[['orden','Lo sabía. Lo dije.'],['mercado','Así no. Ahí trabaja gente.']],barricada:[['solaria','Pedimos a las autoridades que garanticen la normalidad.']],rescate:[['insti','Lo han rodeado sin tocar a nadie. Lo he visto.']],cuidar:[['portal9','Se ha caído alguien y han parado diez. Así, sí.']],
  escaparate:[['portal9','A mí esos me cobran hasta por preguntar. No digo más.'],['orden','Eso lo pagamos todos.'],['solaria','Condenamos los hechos. Los precios no cambian.']],
  'escaparate-barrio':[['mercado','Ese cristal lo paga una vecina, no un banco.'],['portal9','Ahí me fían a mí. ¿Quién ha sido?'],['insti','Mañana vamos a ayudar a barrer.']],
  incendio:[['portal9','Vivo dos portales más allá. He bajado con el gato en brazos.'],['solaria','Exigimos firmeza. Y un presupuesto de reforma.']],
  'incendio-barrio':[['mercado','Treinta años levantando esa persiana. Hoy no bajo.'],['portal9','Yo iba con vosotros. Ya no.'],['linea7','Esa tienda nos guardaba los paquetes a todos.']]
});
export const NOTICIAS=tr({
  sumar:['radio','Vecinas y vecinos que miraban desde la acera se suman a la marcha de San Telmo.'],consigna:['radio','La marcha de San Telmo avanza entre consignas. Se oyen a varias calles.'],unisono:['radio','Toda la marcha canta lo mismo. Hemos abierto el micro a la ventana y es una sola voz.'],
  bailar:['voz','La protesta de San Telmo se arranca a bailar.'],teatro:['voz','Un alcalde de cartón da explicaciones en plena calle.'],roda:['voz','Una roda de capoeira se abre en mitad de la marcha.'],gigantes:['voz','Los gigantes de cartón salen a bailar con la mani.'],
  mural:['voz','Un muro gris del barrio amanecerá mañana con un mural.'],pintada:['voz','Aparecen pintadas al paso de la marcha.'],cartel:['voz','San Telmo se llena de carteles contra el cierre de la imprenta.'],
  pitada:['radio','Quienes conducen pitan en apoyo a la marcha.'],trafico:['radio','Tráfico cortado al paso de la marcha. Se recomienda ir a pie.'],sentada:['radio','La marcha se ha sentado en la calzada. Seguimos informando.'],flor:['voz','Un agente acepta una flor en mitad de la marcha.'],
  fuego:['radio','Arde mobiliario urbano en el recorrido de la marcha.'],barricada:['radio','Una barricada corta el paso en el recorrido de la marcha.'],rescate:['voz','Varias personas rodean a la policía e impiden una detención.'],cuidar:['voz','La marcha se para a levantar a una persona que había caído.'],discurso:['radio','Un discurso detiene la marcha. Lo emitimos entero mañana a primera hora.'],
  escaparate:['radio','Rompen el escaparate de una gran marca durante la marcha.'],'escaparate-barrio':['radio','Rompen el escaparate de una tienda del barrio durante la marcha.'],incendio:['radio','Hay fuego en un local. Encima hay viviendas.'],'incendio-barrio':['radio','Arde una tienda del barrio. La marcha sigue a pocos metros.']
});
const VIVO=tr({carga:['¡Que corren!','Graba, no pares.','¿Estáis bien?'],corro:['¿Eso es un gigante?','Subid el sonido.','Qué maravilla.'],detencion:['¿Cómo se llama? Apuntad el nombre.','Esto se tiene que ver.'],baile:['Mi madre está bailando en el salón.','Bajo. Me habéis convencido.'],'':['¿Por qué calle vais?','No sabía que era hoy.','Se corta un poco.','Yo vivo ahí al lado.','¿Cuánta gente hay?','Lo pongo en el grupo del cole.']});
function hechos(s){
  const n={...s.deeds},de=(k,f)=>{if(!n[k])return;const l=(s.locales||[]).filter(f),b=l.filter(q=>q.tipo==='comercio').length;n[k]=l.length-b;n[k+'-barrio']=b;};
  de('escaparate',l=>l.roto);de('incendio',l=>l.fuego>0||l.quemado);return n;
}
export const redes=s=>s.red||(s.red={segs:{},posts:[],n:0,vistos:{},cola:[],eco:4,vivo:3,coment:[],publicadas:[],pubT:0,convT:0,leido:{}});
export const publica=p=>has(p,'directo');
const DE_CASA={vera:11000,lidia:2600};
const suma=t=>{let n=7;for(const c of t)n=(n*31+c.charCodeAt(0))%9973;return n;};
export const siguen=(s,id)=>redes(s).segs[id]??DE_CASA[id]??60+suma(id)%420;
const peso=n=>clamp(Math.log10(n)/4,.3,1.05);
export const esNoticia=q=>!!CUENTAS[q.by]?.medio;
function anuncia(s,o){const r=redes(s);r.posts.unshift({n:++r.n,t:Math.round(s.time),likes:0,...o});r.posts=r.posts.filter((q,i)=>i<30||esNoticia(q));}
export function compartirComo(s,p,n=0,texto=0){
  const r=redes(s),f=n?s.photos.find(q=>q.n===n):null;if(!p||!able(p)||!holds(p,'movil')||s.ended||n&&!f||n&&r.publicadas.includes(n))return false;
  const l=frases(s,p,f),dicho=l[texto];if(!dicho)return false;
  const mio=p.id===s.ctrl,seg=siguen(s,p.id),v=peso(seg)*(mio?1:.4),fuerza=(f?f.score:14)*v,vista=Math.round(seg*(.3+(f?f.score/110:.12)));
  if(f)r.publicadas.push(n);r.segs[p.id]=seg+Math.round(vista*.05);s.viewers+=vista*.02;
  for(const [q,m] of Object.entries(RED.efecto))bump(s,q,fuerza*.09*m);
  if(dicho===AQUI){for(const q of s.people)if(q.role==='calle'&&gap(q,p)<16)q.support=clamp(q.support+12*v,0,100);bump(s,'tension',3*v);}
  anuncia(s,{by:p.id,text:dicho,foto:f?n:0,tope:Math.max(2,Math.round(vista*.18))});
  if(mio){deed(s,'publicar');if(dicho===AQUI)deed(s,'convocar');log(s,f?tr('{name} comparte una foto en {red}. Lo ven {n} personas.',{name:p.name,red:RED.name,n:vista.toLocaleString(region())}):tr('{name} comparte un mensaje en {red}. Lo ven {n} personas.',{name:p.name,red:RED.name,n:vista.toLocaleString(region())}),'join');}
  return true;
}
export function compartir(s,n=0,texto=0){
  const p=lead(s),r=redes(s);if(!p||s.ev||r.pubT>0)return false;const aqui=frases(s,p,n?s.photos.find(q=>q.n===n):null)[texto]===AQUI;if(aqui&&r.convT>0||!compartirComo(s,p,n,texto))return false;
  r.pubT=12;if(aqui)r.convT=45;return true;
}
export function redesStep(s,dt,enlist){
  const r=redes(s);r.pubT=Math.max(0,r.pubT-dt);r.convT=Math.max(0,r.convT-dt);
  if(directoStep(s,dt))enlist(s,'seguidores',tr('Lo estaban viendo en las redes.'));
  if(s.tick%30===0){
    for(const q of r.posts)if(q.likes<q.tope)q.likes=Math.min(q.tope,q.likes+Math.ceil((q.tope-q.likes)*.12));
    const h=hechos(s);for(const k in NOTICIAS)if((h[k]||0)>(r.vistos[k]||0)){if(!r.vistos[k]&&r.cola.length<4)r.cola.push(k);r.vistos[k]=h[k];}
  }
  r.eco-=dt;if(r.eco<=0&&r.cola.length){r.eco=7+rnd(s)*6;const k=r.cola.shift();anuncia(s,{by:NOTICIAS[k][0],text:NOTICIAS[k][1]});if(ECOS[k]){const [by,text]=pick(s,ECOS[k]);anuncia(s,{by,text,tope:Math.round(20+s.media*9+rnd(s)*90)});}}
  if(s.live){r.segs[s.live]=siguen(s,s.live)+dt*(calor(s)?9:2);r.vivo-=dt;if(r.vivo<=0){r.vivo=2.5+rnd(s)*2.5;r.coment.push(pick(s,VIVO[calor(s)]));if(r.coment.length>4)r.coment.shift();}}else if(r.coment.length)r.coment=[];
}
const pestana=q=>esNoticia(q)?'noticias':'red';
export const sinLeer=(s,k='')=>s.red?s.red.posts.filter(q=>q.by!==s.ctrl&&(!k||pestana(q)===k)&&q.n>(s.red.leido[pestana(q)]||0)).length:0;
export const leer=(s,k='')=>{const r=redes(s);for(const w of ['red','noticias'])if(!k||w===k)r.leido[w]=r.n;return true;};
export const cuenta=id=>CUENTAS[id]||{name:who(id).name,user:'@'+who(id).name.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'')+(id==='vera'?'.santelmo':''),color:'#8a4a78',id};
export const llevaMovil=s=>{const p=lead(s);return !!p&&holds(p,'movil');};
export const quedan=s=>{const b=block(s,'seguidores');return b&&!b.on?clamp(s.viewers/1500,0,1):null;};
