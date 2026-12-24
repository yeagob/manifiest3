import {CAST,byId} from './cast.js';
import {equipar,PELIGROSOS} from './objetos.js';
const code = t => {let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h;};
const seeded = n => {let a=(n*2654435761)>>>0||1;return ()=>{a^=a<<13;a>>>=0;a^=a>>>17;a^=a<<5;a>>>=0;return a/4294967296;};};
export const LEMAS = [
  {id:'imprenta',text:'LA IMPRENTA NO SE CIERRA',motive:'trabajo',note:'El sindicato se vuelca y quien lucha por su trabajo se suma antes.'},
  {id:'barrio',text:'SAN TELMO NO SE VENDE',motive:'barrio',note:'El vecindario se asoma y quien lucha por el barrio se suma antes.'},
  {id:'gente',text:'AQUÍ VIVE GENTE',motive:'gente',note:'El miedo sube más despacio y quien lucha por los demás se suma antes.'}
];
export const COMMON = ['¡SE NOS OYE!','¡BARRIO EN PIE!'];
export const KINDS = {
  cabeza:{name:'Cabecera',sector:'Cabeza',chants:['¡DE AQUÍ NO NOS MUEVEN!','¡ESTO NO ES EL FIN, ES EL PRINCIPIO!'],about:'Lleva la pancarta grande y marca el paso. Si la cabeza para, para todo.'},
  batucada:{name:'Batucada',sector:'Cuerpo',chants:['¡TINTA, TINTA, TAM, TAM!','¡QUIEN NO BOTE, DESAHUCIA!'],about:'Mueve la energía. Con el tambor cerca, las consignas saltan de una zona a otra.'},
  familias:{name:'Familias',sector:'Cuerpo',chants:['¡MI COLE, MI CASA, MI PLAZA!','¡QUEREMOS QUEDARNOS!'],about:'Criaturas, mayores y tizas. Mientras están, la calle respira. Si hay tensión, se apartan.'},
  vecindario:{name:'Vecindario',sector:'Cuerpo',chants:['¡BARRIO SÍ, HOTELES NO!','¡VECINA, BAJA, QUE ESTA ES TU CASA!'],about:'El grueso de la mani. Quien mira desde la acera se suma por aquí.'},
  artistas:{name:'Gigantes y teatro',sector:'Cuerpo',chants:['¡GIGANTE ES EL BARRIO!','¡QUE BAILE EL ALCALDE!'],about:'Gigantes de cartón, disfraces y teatro. Abren corro y paran el tráfico sin tocarlo.'},
  sindicato:{name:'Sindicato y camión',sector:'Cuerpo',chants:['¡NI UN DESPIDO MÁS!','¡MANOS QUE IMPRIMEN, MANOS QUE DECIDEN!'],about:'Un camioncito con altavoz. Desde su micro te oye toda la mani.'},
  instituto:{name:'Bloque estudiantil',sector:'Cuerpo',chants:['¡MENOS LADRILLO, MÁS PUPITRE!','¡AQUÍ ESTUDIO, AQUÍ ME QUEDO!'],about:'Corre, salta y corea más alto que nadie. Se cansa pronto.'},
  maestros:{name:'Maestras y maestros',sector:'Cuerpo',chants:['¡LA EDUCACIÓN NO SE VENDE, SE DEFIENDE!','¡LA PROFE LUCHANDO TAMBIÉN ESTÁ ENSEÑANDO!','¡MENOS HORAS Y MÁS ORIENTADORAS!'],about:'Enseñan aunque el aula sea el asfalto. Donde abren una clase, la gente se para a escuchar.'},
  tapados:{name:'Bloque tapado',sector:'Cola',chants:['¡LA CALLE ES NUESTRA!','¡SI TOCAN A UNA, NOS TOCAN A TODAS!'],about:'Van con la cara cubierta y se atreven a lo que nadie más hace. Su presencia tensa a la policía.'},
  seguidores:{name:'Quienes llegan por el directo',sector:'Cola',chants:['¡LO HE VISTO Y HE VENIDO!','¡APAGA EL MÓVIL Y BAJA!'],about:'Estaban mirando el móvil en casa. Ahora están aquí.'},
  cola:{name:'Cola y cuidados',sector:'Cola',chants:['¡NADIE SE QUEDA ATRÁS!','¡DESPACIO, QUE LLEGAMOS!'],about:'Sanitarias, asesoría y gente mayor. Cierra la mani y avisa de los huecos.'}
};
const F=['Aitana','Amparo','Begoña','Berta','Blanca','Candela','Celia','Chelo','Clara','Dolores','Elena','Elsa','Emma','Fátima','Gloria','Greta','Irene','Isabel','Jimena','Julia','Karima','Laura','Leire','Lidón','Lourdes','Lucía','Luz','Mar','Marga','Marina','Marta','Mercedes','Mireia','Nerea','Nieves','Nora','Nuria','Paloma','Patricia','Pilar','Raquel','Rocío','Sagrario','Salma','Sandra','Sara','Silvia','Sofía','Sonia','Susana','Tamara','Tere','Valeria','Virginia','Wendy','Ximena','Yolanda','Zoe'];
const M=['Abel','Adrián','Alberto','Álvaro','Andrés','Antonio','Arturo','Asier','Basilio','Borja','César','Cristian','Damián','David','Diego','Eduardo','Emilio','Enrique','Ernesto','Esteban','Fabián','Fermín','Gonzalo','Guillermo','Hamid','Héctor','Hugo','Ibrahim','Ignacio','Iker','Ismael','Iván','Jacinto','Javier','Joaquín','Jorge','Julián','Lamine','Lorenzo','Lucas','Mario','Martín','Mateo','Mohamed','Nicolás','Óscar','Pablo','Pedro','Rafael','Ramón','Raúl','Rubén','Santi','Sergio','Tomás','Unai','Víctor','Wilson','Yago'];
const JOBS={
  maestro:[['Magisterio en Infantil',1890],['Magisterio en Primaria',1920],['Profesorado de Matemáticas',2140],['Profesorado de Lengua',2140],['Interinidad, tercer colegio este curso',1780],['Pedagogía terapéutica',1930],['Audición y lenguaje',1930],['Profesorado de Música, en dos centros',2010],['Dirección de un colegio de línea uno',2260]],
  escuela:['Tiene veintinueve en clase y tres necesitan a alguien al lado.','Corrige de noche y rellena informes de madrugada.','Lleva seis cursos cambiando de colegio cada septiembre.','Su escuela perdió una línea y el barrio perdió la escuela.','Da clase en un barracón que iba a durar un año. Van once.','Ve quién llega sin desayunar y no puede dejar de verlo.','Da clase con el abrigo puesto en enero y a treinta y tres grados en junio.','Espera desde octubre a una especialista que no llega.','Lleva dos meses de huelga y dos nóminas que no salen.'],
  adulto:[['Limpieza de oficinas',860],['Carpintería',1180],['Cuidado de mayores',790],['Conducción de taxi',1090],['Panadería',1120],['Dependencia de zapatería',980],['Peluquería',940],['Recepción de hotel',1050],['Fontanería',1310],['Auxiliar de enfermería',1240],['Cajera o cajero de supermercado',960],['Jardinería municipal',1190],['Teleoperación',890],['Cocina de menú del día',1080],['Mensajería',990],['Sin empleo desde marzo',0],['Costura en casa',610],['Biblioteca del barrio',1330],['Mecánica de barrio',1150],['Ilustración',720],['Taller de bicicletas',870],['Portería de finca',1010]],
  joven:[['Estudia Historia',0],['Estudia y reparte pizzas',420],['Formación profesional de electricidad',0],['Segundo de bachillerato',0],['Prácticas sin cobrar',0],['Monitor de comedor',390],['Estudia Enfermería',0],['Canguro por horas',260]],
  mayor:[['Jubilación de astilleros',910],['Pensión de viudedad',640],['Jubilación de la enseñanza',1390],['Jubilación de la imprenta',870],['Pensión no contributiva',480]]
};
const WHY={
  trabajo:['Le deben dos nóminas.','Su taller cerró en otoño y nadie dio explicaciones.','Encadena contratos de quince días.','Le ofrecieron el despido o la mitad del sueldo.','Trabajó en la imprenta y aún sueña con el ruido.','Le han cambiado el turno once veces este año.'],
  barrio:['Su portal es ahora un hostal con caja de llaves.','Le suben el alquiler en enero y no puede pagarlo.','Han cerrado el ambulatorio de su calle.','Creció en San Telmo y quiere envejecer allí.','Su padre solo sale de casa para ir a la sala de la imprenta.','La plaza donde jugaba será un aparcamiento.'],
  gente:['Vino por una amiga a la que van a desahuciar.','No quiere que sus hijos aprendan a callarse.','Su madre aprendió a leer en la sala de la imprenta.','Le echaron una mano una vez. Hoy la devuelve.','Cree que sola no se puede, y aquí hay mucha gente.','Prometió venir a alguien que ya no puede.']
};
const HINT={
  trabajo:['Me deben dos meses y encima doy las gracias.','A mí ya me han puesto fecha en el calendario.','Hoy trabajo. Mañana, quién sabe.'],
  barrio:['Ya no conozco a nadie en mi escalera.','En mi calle hay más maletas que carritos de la compra.','Si cierran la sala, ¿a dónde va a ir mi padre por las tardes?'],
  gente:['La del cuarto lleva tres noches sin dormir.','Mi vecina solo habla con alguien cuando baja a la imprenta.','No es por mí. Es que no hay derecho.']
};
const FTEXT={
  police:['Son muchísimos. No esperaba tantos cascos.','Con el uniforme delante se me olvida andar.'],crowd:['Me falta el aire aquí dentro.','Me empujan sin querer y me agobio.'],
  fire:['Huele a quemado. Yo me voy de aquí.','Ese humo no me gusta nada.'],shout:['Esto se está poniendo feo.','No he venido a ver peleas.'],
  alone:['He perdido a mi gente. No veo a nadie.','¿Dónde se han metido los míos?'],camera:['No quiero salir en ningún vídeo.','Me están grabando y en mi trabajo miran esas cosas.'],
  noise:['Me va a estallar la cabeza.','No oigo ni lo que pienso.'],papers:['Si me identifican, tengo un problema.','Hoy no llevo la documentación.'],
  time:['Tendría que haberme ido hace media hora.','Me esperan en casa.'],charge:['Van a correr. Lo noto.','La última vez acabé contra una persiana.'],tired:['Ya no puedo con los pies.','Me duele todo. Me siento aquí mismo.']
};
const PAST=['Guarda las entradas de todos los conciertos a los que fue con su hermano.','Aprendió a nadar a los cuarenta y lo cuenta siempre.','Tiene una planta que ha sobrevivido a cuatro mudanzas.','Cocina para seis aunque viva en soledad.','Perdió el acento a propósito y ahora lo echa de menos.','Sabe silbar con dos dedos y hoy le va a servir.','Escribe cartas al periódico. Le han publicado dos.','De pequeña participó en un anuncio de galletas. Nadie le cree.','Colecciona llaves de casas donde ha vivido.','Habla con los perros del parque por su nombre.','Dejó los estudios por cuidar a su abuela.','Tocaba el clarinete en la banda del barrio.','Se casó en la Casa de la Vila, bajo ese mismo reloj.','Ha votado siempre y nunca ha ganado.','Se enamoró un viernes, en el baile de la imprenta.'];
const SECRET=['Es la primera mani de su vida. No se lo ha dicho a nadie.','La última vez salió corriendo y dejó atrás a alguien.','Ha llamado al trabajo fingiendo fiebre.','Lleva en la mochila la foto de quien no pudo venir.','En casa creen que está en el dentista.','Quiso darse la vuelta tres veces antes de llegar.','Se ha pintado una consigna en la camiseta y lleva la chaqueta cerrada.','Prometió no volver a gritar en público. Va a romper la promesa.','Tiene una entrevista mañana en la empresa que compra los edificios.','Ha traído bocadillos de más, por si alguien no lleva.'];
const FK=Object.keys(FTEXT);
export const PANDA={};
const MAY={cabeza:.24,familias:.12,vecindario:.24,sindicato:.12,cola:.45,batucada:.05,artistas:.12};
const of=(r,l)=>l[Math.floor(r()*l.length)];
function make(id,b,r,o={}){
  const fem=r()>.47,kid=!!o.kid,young=b==='instituto'||b==='seguidores'&&r()>.4,old=b!=='maestros'&&!young&&!kid&&r()<(MAY[b]||.1);
  const age=kid?6+Math.floor(r()*6):young?16+Math.floor(r()*8):old?63+Math.floor(r()*18):b==='tapados'?19+Math.floor(r()*15):25+Math.floor(r()*36);
  const motive=o.motive||of(r,['trabajo','barrio','gente']),fear=kid?of(r,['noise','crowd','tired']):b==='tapados'?of(r,['alone','charge','papers','camera']):of(r,FK);
  const job=kid?['Va a '+(age<7?'infantil':['primero','segundo','tercero','cuarto','quinto'][Math.min(4,age-7)]+' de primaria'),0]:of(r,JOBS[b==='maestros'?'maestro':young?'joven':old?'mayor':'adulto']);
  const why=kid?of(r,['Quiere que su mejor amigo no se mude.','Ha pintado media pancarta con las manos.','Dice que el gigante es suyo.','Viene porque hay tambores.']):of(r,b==='maestros'&&r()<.7?JOBS.escuela:WHY[motive]);
  const q=o.kit&&!kid?o.kit.filter(k=>!PELIGROSOS.includes(k)||b!=='familias'):[],base=equipar(b,o.grupo||'',{kid},r),items=q.length?[...base.filter(k=>['dni','movil','tambor'].includes(k)),...(r()<.6?[of(r,q)]:[])]:base;
  return {id,name:of(r,fem?F:M),fem,age,kid,job:job[0],salary:job[1],belief:kid?'En los gigantes':of(r,['En su gente','En hacer las cosas despacio','En lo que se toca','En casi nada','En las segundas oportunidades','En el barrio','En llegar a tiempo']),motive,mate:null,fear,
    valor:Math.round((b==='tapados'?66:kid?70:38)+r()*28),activism:Math.round((b==='tapados'?72:b==='sindicato'?52:b==='cabeza'?48:kid?20:22)+r()*24),cerrado:!kid&&r()<.2,items,tags:[],why,hint:of(r,HINT[motive]),
    fearText:kid?of(r,['¿Podemos ir donde los tambores no suenen tanto?','Me aburro. ¿Falta mucho?','Quiero ir con mi madre.']):of(r,FTEXT[fear]),story:kid?[of(r,['Se sabe todas las consignas y las canta al revés.','Le ha puesto nombre a cada policía.']),'Quiere ser conductora de gigantes.','Mañana lo contará en clase, con dibujos.']:[of(r,PAST),of(r,SECRET),''],extra:true};
}
function pandilla(ids,id){
  PANDA[id]=ids;ids.forEach((q,i)=>{const c=byId[q];c.pan=id;c.lid=i===0&&ids.length>1;if(!c.mate||c.extra)c.mate=ids.length>1?ids[i?0:1]:null;});
}
const DEFS={},CREWS=new Map();
export function reunir(l){
  CREWS.clear();for(const k of Object.keys(byId))if(byId[k].extra&&k.includes('.'))delete byId[k];register(l);l.forEach(d=>d.named?.length&&crew(d));
}
export const register = l => l.forEach(d=>{DEFS[d.id]=d;});
export const defOf = id => DEFS[id];
const give=(l,tag,items)=>l.forEach(i=>{byId[i].tags=[tag];if(items)byId[i].items=[...byId[i].items.filter(q=>q==='dni'||q==='movil'),...items];});
export function crew(d){
  const key=d.id+d.n;if(CREWS.has(key))return CREWS.get(key);
  const b=d.kind,named=d.named||[],r=seeded(code(d.id)),ids=[...named];let k=0;
  while(ids.length<d.n){const id=d.id+'.'+k,c=byId[id]||(byId[id]=make(id,b,seeded(code(id)),{kid:b==='familias'&&k%3===1,kit:d.kit,grupo:d.id}));if(c.extra)c.tags=[];ids.push(id);k++;}
  const free=ids.filter(i=>byId[i].extra),out=[];let j=0,g=0;const van=d.juntos||[];
  if(van.length){const n=Math.max(0,(d.cuantos||0)-van.length),l=[...van,...free.slice(0,n)];j=n;pandilla(l,d.id+'-'+g++);out.push(...l);}
  for(const lead of named.filter(i=>!van.includes(i))){const n=2+Math.floor(r()*4),l=[lead,...free.slice(j,j+n)];j+=n;pandilla(l,d.id+'-'+g++);out.push(...l);}
  while(j<free.length){const q=r(),n=q<.12?1:q<.4?2:q<.7?3:q<.88?4:5,l=free.slice(j,j+n).sort((x,y)=>(byId[x].kid?1:0)-(byId[y].kid?1:0));j+=l.length;pandilla(l,d.id+'-'+g++);out.push(...l);}
  out.forEach(i=>{const c=byId[i];if(c.extra)c.story[2]=c.mate?'Ha venido con '+byId[c.mate].name+'. '+(code(i)%2?'Llevan años sin faltar a una.':'Hacía meses que no se veían.'):'Ha venido por su cuenta. Se fija en quién más va sin compañía.';});
  const x=out.filter(i=>byId[i].extra);
  if(b==='artistas'){give(x.slice(0,3),'gigante',[]);x.slice(0,3).forEach((i,k)=>{byId[i].giant=k;});give(x.slice(3,11),'teatro');}
  if(b==='batucada')give(named.includes('yara')?x.filter(i=>byId[i].pan===byId.yara.pan):x.slice(-6),'capoeira',[]);
  if(b==='cabeza')give(x.slice(0,8-named.filter(i=>byId[i].tags.includes('cabecera')).length),'cabecera',[]);
  if(b==='cola')give(x.slice(0,8),'orden');
  if(b==='tapados')give(x,'tapado');
  if(b==='seguidores')give(x.slice(0,2),'directo');
  CREWS.set(key,out);return out;
}
export const who = id => {if(!byId[id]){const d=DEFS[id.split('.')[0]];if(d)crew(d);}return byId[id];};
export const STREET=[];
{const r=seeded(777);let k=0;for(let g=0;g<44;g++){const n=1+Math.floor(r()*2.6),l=[],m=of(r,['trabajo','barrio','gente']);for(let i=0;i<n;i++){const c=make('calle'+k++,'calle',r,{motive:m});c.story[2]='Iba a otra cosa cuando pasó la mani.';byId[c.id]=c;l.push(c.id);}pandilla(l,'calle-'+g);STREET.push(l);}}
export const DRIVERS=[];
{const r=seeded(555);for(let i=0;i<16;i++){const c=make('coche'+i,'calle',r);c.job=['Conduce un taxi','Vuelve del turno de noche','Reparte congelados','Lleva a su madre al médico','Llega tarde a trabajar'][i%5];c.story[2]='Se quedó en el atasco y bajó la ventanilla.';byId[c.id]=c;pandilla([c.id],'coche-'+i);DRIVERS.push(c.id);}}
const LX=.86,LN=9,LY=.58;
export const aHombros = id => {const c=byId[id];return !!c?.extra&&!c.kid&&c.age<66&&Math.floor((Math.imul(code('hombros'+id),2654435761)>>>0)/42949673)<22;};
function adelantar(ids,out){
  const plano=i=>byId[i].kid?0:aHombros(i)?1:2;
  for(let a=0;a<ids.length;a+=LN*3){
    const l=ids.slice(a,a+LN*3),libres=l.map((_,i)=>out[a+i]).sort((p,q)=>q[1]-p[1]);let n=0;
    for(const g of [0,1,2]){const quien=l.map((_,i)=>i).filter(i=>plano(l[i])===g),sitio=libres.slice(n,n+=quien.length).sort((p,q)=>p[0]-q[0]);quien.forEach((i,k)=>{out[a+i]=sitio[k];});}
  }
}
export function slots(d,extra=0){
  const ids=crew(d),n=ids.length+extra,out=[],b=d.kind,busy=[];let i=0,car=0,len=1;
  if(b==='sindicato')busy.push([.8,6.4,2.1,4.7]);
  const tight=b==='batucada'?1.16:1;
  ids.forEach((id,k)=>{
    const c=byId[id];if(c.tags.includes('cabecera')){out[k]=[.3,.95+car*.63];car=(car+1)%8;}
    else if(c.giant!==undefined&&b==='artistas'){const g=[1.6+c.giant*2.1,[1.4,3.3,5][c.giant]];out[k]=g;busy.push([g[0]-.75,g[0]+.75,g[1]-.55,g[1]+.55]);}
  });
  const start=b==='cabeza'?1.15:.35;
  for(let k=0;k<n;k++){
    if(out[k])continue;let x,y,ok;
    do{const col=Math.floor(i/LN),q=i%LN,h=((i*7919+13)%97)/97,j=((i*5113+31)%89)/89;x=start+col*LX*tight+(h-.5)*.34;y=.9+(col%2?LN-1-q:q)*LY+(j-.5)*.2;ok=!busy.some(z=>x>z[0]&&x<z[1]&&y>z[2]&&y<z[3]);i++;}while(!ok);
    out[k]=[x,y];
  }
  if(b==='familias')adelantar(ids,out);
  for(const q of out)len=Math.max(len,q[0]+.6);
  return {at:out,len};
}
