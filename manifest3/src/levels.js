import {ACERA,APARCA} from './seccion.js';
import {tr} from './idioma.js';
export const THEMES = {
  solar: {sky:'#3c3a4e',sky2:'#514b66',far:'#453f55',ground:'#565e4a',ground2:'#666a52',walls:['#6a5a66','#574f68','#7a6a62','#4f5a66'],roof:'#2e2a33',tint:'#ded0b0'},
  noche: {sky:'#3c3a4e',sky2:'#55506a',far:'#4a4458',ground:'#5a5468',ground2:'#6b6170',walls:['#6a5a66','#574f68','#7a6a62','#4f5a66'],roof:'#2e2a33',tint:'#ded0b0'},
  manana: {sky:'#d9ab5b',sky2:'#cfa050',far:'#a8775a',ground:'#8f8458',ground2:'#a38d68',walls:['#c9b98d','#b06a41','#8a5a50','#7a7a48','#96603f'],roof:'#5c4630',tint:'#efe2bd'},
  escuelas: {sky:'#c9c08a',sky2:'#b9b382',far:'#8f9a78',ground:'#7f8562',ground2:'#96926c',walls:['#b98a3a','#8f9a6a','#c9b98d','#a05a45'],roof:'#4a4a36',tint:'#f0e6c4'},
  avenida: {sky:'#7f9796',sky2:'#a9ad9c',far:'#8f9689',ground:'#5b5d5a',ground2:'#75736a',walls:['#4f6a70','#a3987a','#6b7880','#7d7b66','#586c78'],roof:'#4a5458',tint:'#efe4c2'},
  callejon: {sky:'#7a6a78',sky2:'#8f7a78',far:'#5d4f5d',ground:'#5d534f',ground2:'#6d605a',walls:['#7a5a50','#5a4a56','#8a6a50','#645a5a'],roof:'#3a2f30',tint:'#e6d2a8'},
  cristal: {sky:'#8fa3a8',sky2:'#b3b5a8',far:'#7c8c92',ground:'#6a6d70',ground2:'#7d7f7c',walls:['#5f7f8a','#7f95a0','#9aa39a','#4f6a78'],roof:'#3d4a52',tint:'#eee6cc'},
  plaza: {sky:'#8b332e',sky2:'#a24a3f',far:'#6d2c2c',ground:'#7d6c62',ground2:'#6a5663',walls:['#8c7a68','#5a4a56','#4c475c','#9a8a6d'],roof:'#3a2f30',tint:'#f0dcae'}
};
const B=(id,kind,n,o={})=>({id,kind,n,...o});
const BARRIOS=['San Telmo',tr('El Puerto'),tr('La Cantera'),tr('Las Eras'),tr('Vallehondo'),tr('El Carmen'),tr('Tejares'),tr('La Estación'),tr('Los Olmos'),tr('Barrionuevo'),tr('La Marina'),tr('El Molino'),tr('Santa Rita'),tr('Las Cocheras'),tr('El Ensanche'),tr('La Alameda')];
const gran=[B('cabeza','cabeza',64,{named:['eli','monica','francisco','angel','felipe','miguel','carmen','lidia']}),B('batucada','batucada',52,{named:['bruno','yara'],name:tr('Batucada La Rotativa')}),
  B('familias','familias',90,{named:['ines','luis','rosa']}),B('vecindario','vecindario',108,{named:['vicente','marcos','lola','pepa','mauricio','maria','samir','carlos','vera'],name:tr('Vecindario de San Telmo')}),
  B('artistas','artistas',56,{named:['olga']}),B('sindicato','sindicato',108,{named:['ana','lia','leo','paco','jordi'],name:tr('Sindicato de Artes Gráficas')}),B('instituto','instituto',108,{named:['juan','nadia','alexis'],name:tr('Instituto San Telmo')}),B('maestros','maestros',108,{named:['consuelo','nil'],name:tr('Escuela pública de San Telmo')})];
{const K=['vecindario','maestros','instituto','vecindario','familias','sindicato','vecindario','batucada','vecindario','artistas','vecindario','sindicato'];let i=0,t=gran.reduce((a,b)=>a+b.n,0);
  while(t<9780){const k=K[i%K.length],z=BARRIOS[(i*5+1)%BARRIOS.length],n=k==='batucada'?48:k==='artistas'?54:108;gran.push(B('g'+i,k,n,{name:({vecindario:tr('Vecindario de {barrio}',{barrio:z}),instituto:tr('Estudiantes de {barrio}',{barrio:z}),maestros:tr('Escuelas de {barrio}',{barrio:z}),familias:tr('Familias de {barrio}',{barrio:z}),sindicato:tr('Trabajadores de {barrio}',{barrio:z}),batucada:tr('Batucada de {barrio}',{barrio:z}),artistas:tr('Gigantes de {barrio}',{barrio:z})})[k]}));t+=n;i++;}}
gran.push(B('portales','vecindario',96,{name:tr('Vecinas de los portales'),off:true}),B('tapados','tapados',84,{named:['sira','dani','manuel'],off:true}),B('seguidores','seguidores',90,{off:true}),B('cola','cola',90,{named:['noa','teo','ioana']}));
const TODO=['eli','monica','francisco','angel','felipe','miguel','carmen'];
const CAB=(n,o={})=>B('cabeza','cabeza',n,{named:TODO,...o}),COLA=(n,o={})=>B('cola','cola',n,{named:['noa','teo','ioana'],...o});
const calle=(xs,k='contenedor')=>xs.map((x,i)=>({k:i%4===3?'escombros':k,x,y:APARCA}));
const obra=(...xs)=>xs.map(x=>({k:'obra',x,y:APARCA})),cubos=(...xs)=>xs.map(x=>({k:'contenedor',x,y:APARCA})),pales=(...xs)=>xs.map(x=>({k:'pales',x,y:APARCA})),papeleras=(...xs)=>xs.map(x=>({k:'papelera',x,y:ACERA}));
const zona=x=>[...obra(x-1.9,x+1.9),{k:'escombros',x,y:APARCA}];
const M=(id,name,foco,o)=>({id,name,kicker:tr('El primer día'),foco,auto:true,length:230,start:58,cordon:0,objects:[...calle([64,107]),...cubos(134,158,190),...zona(143.7),...zona(124),...pales(76,114),...papeleras(67.5,90,130)],walls:[{x:70,w:6},{x:96,w:6},{x:122,w:6}],police:{tail:26,reserve:12,rx:222,vans:[-5,-12],park:[216]},plaza:{x:196,to:226},peds:[20,200,34],calls:[],...o});
export const LEVELS = tr({
  gatos:{id:'gatos',calma:true,tension:0,name:'Cuatro gatos',kicker:'La última vez',group:'Los de siempre',text:'Una mani a la que no vino nadie.',foco:['cabeza'],length:92,start:16,lead:'eli',at:[7,3],cierre:'mision',parar:{x:64,to:82},canto:14,oyentes:2,centro:'monica',paseo:true,lleva:{eli:['cacerola']},
    blocks:[B('cabeza','cabeza',10,{name:'los de siempre',named:[...TODO,'marcos','lola','pepa'],juntos:['eli','monica']})],
    objects:[{k:'contenedor',x:24,y:APARCA},...cubos(56)],walls:[{x:28,w:5}],cordon:0,police:{tail:1,reserve:0,rx:84,vans:[],park:[88]},plaza:{x:62,to:80},peds:[18,80,9],calls:[]},
  vispera:{id:'vispera',calma:true,tension:6,name:'La víspera',kicker:'Prólogo',group:'Eli y su gente',text:'Esta vez ha venido alguien más.',refuerzo:6,foco:['cabeza','vecindario'],length:120,start:26,lead:'eli',at:[23.5,2.6],cierre:'vispera',lleva:{monica:['panfleto']},
    blocks:[CAB(7,{juntos:['eli','monica','miguel']}),B('vecindario','vecindario',4,{named:['lola','marcos','pepa','yara'],name:'Vecindario de San Telmo'})],
    objects:[{k:'contenedor',x:23,y:APARCA},...cubos(60.5,78),...obra(54.5,56.2)],walls:[{x:40,w:5}],cordon:0,police:{tail:2,reserve:2,rx:110,vans:[],park:[114]},plaza:{x:90,to:110},peds:[20,92,14],calls:[]},
  papel:M('papel','Papel y cola',['vecindario'],{group:'La cuadrilla de Manuel',lead:'manuel',text:'Que el mercado sepa qué se pierde si un banco compra la imprenta.',kicker:'El día del pleno, por la mañana',theme:'manana',calma:true,refuerzo:6,police:{tail:3,reserve:3,rx:222,vans:[-5],park:[216]},
    blocks:[CAB(10),B('vecindario','vecindario',12,{refuerza:true,juntos:['manuel','samir','maria','mauricio'],named:['manuel','samir','maria','mauricio','lola','pepa'],name:'Vecindario de San Telmo'}),B('familias','familias',8,{named:['ines','luis','rosa']})],objects:[...calle([58,104]),{k:'puesto',x:84,y:APARCA},{k:'puesto',x:91,y:APARCA},...cubos(130,168,186),...zona(149.7),...papeleras(70,118)]}),
  compas:M('compas','El compás',['batucada'],{group:'Batucada La Rotativa',lead:'bruno',text:'Que toda la mani diga lo mismo de la imprenta.',kicker:'El día del pleno, a mediodía',theme:'escuelas',calma:true,police:{tail:5,reserve:4,rx:222,vans:[-5],park:[216]},
    blocks:[CAB(12),B('vecindario','vecindario',16,{named:['vicente','lola','pepa'],name:'Vecindario de San Telmo'}),B('batucada','batucada',14,{named:['bruno','yara'],juntos:['bruno','yara'],cuantos:5,name:'Batucada La Rotativa'}),B('instituto','instituto',10,{named:['juan','nadia','alexis'],name:'Instituto San Telmo'}),B('familias','familias',8,{named:['ines','luis','rosa']})]}),
  leccion:M('leccion','La lección de hoy',['maestros'],{group:'Maestras y maestros de San Telmo',lead:'consuelo',text:'Hoy la clase se da en la calle.',theme:'escuelas',
    blocks:[CAB(44),B('familias','familias',72,{named:['ines','luis','rosa']}),B('maestros','maestros',96,{named:['consuelo','nil'],name:'Escuela pública de San Telmo'}),B('batucada','batucada',42,{named:['bruno','yara'],name:'Batucada La Rotativa'}),B('vecindario','vecindario',90,{named:['vicente','lola','pepa'],name:'Vecindario de San Telmo'}),B('instituto','instituto',98,{named:['juan','nadia','alexis'],name:'Instituto San Telmo',off:true,trae:{k:'clase',n:2,text:'El instituto entero ha salido por la puerta de atrás.'}}),COLA(50)]}),
  corro:M('corro','El alcalde de cartón',['artistas'],{group:'Gigantes y teatro',lead:'olga',text:'Un teatro delante de quien compra el barrio.',theme:'cristal',
    blocks:[CAB(44),B('familias','familias',60,{named:['ines','luis','rosa']}),B('artistas','artistas',64,{named:['olga'],name:'Taller de gigantes'}),B('batucada','batucada',46,{named:['bruno','yara'],name:'Batucada La Rotativa'}),B('vecindario','vecindario',96,{named:['vicente','lola','pepa'],name:'Vecindario de San Telmo'}),COLA(50)]}),
  cuidar:M('cuidar','Que no se suelte nadie',['familias','cola'],{group:'Familias y cuidados',lead:'ines',text:'Llegar es importante. Llegar todos, más.',theme:'callejon',
    blocks:[CAB(44),B('vecindario','vecindario',90,{named:['vicente','lola','pepa'],name:'Vecindario de San Telmo'}),B('familias','familias',84,{named:['ines','luis','rosa']}),B('sindicato','sindicato',92,{named:['ana','lia','leo','paco','jordi'],name:'Sindicato de Artes Gráficas'}),COLA(72)]}),
  directo:M('directo','Lo que no se ve no ha pasado',['prensa'],{group:'Lidia, Vera y su gente',lead:'lidia',text:'Una foto, un directo y una avenida entera pitando.',theme:'avenida',cars:true,
    blocks:[CAB(44),B('prensa','vecindario',34,{named:['lidia','vera'],juntos:['lidia','vera'],cuantos:5,name:'Prensa y redes'}),B('artistas','artistas',54,{named:['olga'],name:'Taller de gigantes'}),B('vecindario','vecindario',96,{named:['vicente','lola','pepa'],name:'Vecindario de San Telmo'}),B('batucada','batucada',42,{named:['bruno','yara'],name:'Batucada La Rotativa'}),B('seguidores','seguidores',70,{off:true}),COLA(50)]}),
  tapadas:M('tapadas','Alguien pregunta demasiado',['tapados'],{group:'Bloque tapado',lead:'sira',text:'Proteger la cola y descubrir quién no es quien dice.',theme:'solar',infiltrado:'tapados',tension:46,
    blocks:[CAB(44),B('vecindario','vecindario',96,{named:['vicente','lola','pepa'],name:'Vecindario de San Telmo'}),B('sindicato','sindicato',92,{named:['ana','lia','leo','paco','jordi'],name:'Sindicato de Artes Gráficas'}),B('tapados','tapados',64,{named:['sira','dani'],juntos:['sira','dani'],cuantos:6}),COLA(40)],objects:[...calle([31,64,88,46.5,128,150,184,100]),...zona(107.7),...pales(79,93),...papeleras(44.5,70)],police:{front:5,tail:36,reserve:16,rx:222,vans:[-5,-12,-19],park:[216]}}),
  cordon:M('cordon','La fila azul',['sindicato'],{group:'Sindicato de Artes Gráficas',lead:'ana',text:'El pleno vota hoy si vende la imprenta al banco. Delante hay una fila de escudos.',kicker:'El día del pleno, por la tarde',cierre:'conseguido',theme:'plaza',cordon:86,plaza:{x:100,to:126},length:142,police:{tail:8,reserve:8,rx:130,line:14,vans:[-5],park:[91,98,136]},peds:[10,80,18],objects:[...calle([40,60]),...cubos(80),...zona(67.2),...pales(46),...papeleras(56.5,77)],walls:[{x:52,w:6}],
    blocks:[CAB(14),B('sindicato','sindicato',34,{juntos:['ana','lia','leo','paco','jordi'],cuantos:6,named:['ana','lia','leo','paco','jordi'],name:'Sindicato de Artes Gráficas'}),B('vecindario','vecindario',22,{named:['vicente','lola','pepa'],name:'Vecindario de San Telmo'}),B('batucada','batucada',14,{named:['bruno','yara'],name:'Batucada La Rotativa'}),B('instituto','instituto',16,{named:['juan','nadia','alexis'],name:'Instituto San Telmo'})]}),
  desalojo:M('desalojo','El desalojo',['cabeza'],{group:'Quienes guardan la puerta',lead:'eli',text:'Vienen a cerrar la imprenta y estáis delante. Aguantar, ir contra el banco o sacar a quien tiene miedo: tú decides.',kicker:'De madrugada',cierre:'resiste',theme:'callejon',desalojo:true,tope:59,salida:25,tension:32,lleva:{leo:['liquido']},length:142,plaza:{x:100,to:126},police:{tail:0,reserve:20,rx:122,vans:[],park:[128,134]},peds:[20,40,5],objects:[{k:'contenedor',x:41,y:APARCA},{k:'escombros',x:62.5,y:APARCA},...pales(47.5),...papeleras(55.2),...zona(29.9)],walls:[{x:33,w:5},{x:62,w:5}],
    locales:[{x:37.5,w:5,tipo:'comercio',marca:'pan'},{x:66,w:6.2,tipo:'banco',marca:'ladrillo'}],
    blocks:[CAB(16,{named:['eli','monica','manuel','leo','lidia','francisco','angel','felipe','miguel','carmen'],juntos:['eli','monica','manuel','leo','lidia'],name:'Quienes guardan la puerta'}),B('sindicato','sindicato',26,{named:['ana','lia','paco','jordi'],name:'Sindicato de Artes Gráficas'}),B('vecindario','vecindario',20,{named:['vicente','lola','pepa','maria'],name:'Vecindario de San Telmo'})]}),
  grande:{id:'grande',name:'Diez mil',kicker:'Final',group:'Toda la mani',foco:null,text:'Ahora sí: todos los grupos a la vez.',length:262,start:44,lead:'eli',at:[42.4,3],blocks:gran,
    objects:[{k:'escombros',x:57,y:APARCA},{k:'puesto',x:62,y:APARCA},{k:'contenedor',x:65,y:APARCA},{k:'puesto',x:85,y:APARCA},{k:'escombros',x:128.5,y:APARCA},{k:'contenedor',x:131,y:APARCA},{k:'escombros',x:147.5,y:APARCA},{k:'contenedor',x:151.5,y:APARCA},...cubos(48,111,178),...zona(42.2),...pales(79,143),...papeleras(53,94,156)],
    walls:[{x:36,w:5},{x:80.5,w:6},{x:121.5,w:6},{x:147,w:6},{x:160,w:3.6}],cordon:200,police:{front:5,tail:40,reserve:45,rx:252,line:40,vans:[-5,-12,-19,-26],park:[204.5,212,256]},plaza:{x:220,to:246},peds:[4,216,44],
    calls:[
      {id:'colectivo',seg:0,from:'Colectivo La Mecha',title:'Convocar al bloque tapado',text:'Hacen lo que nadie más se atreve a hacer. La policía también lo sabe.',block:'tapados'},
      {id:'asesoria',seg:0,from:'Asesoría legal',title:'Pedir asistencia legal',text:'Si detienen a alguien, pasará menos horas dentro.'},
      {id:'radio',seg:1,from:'Radio San Telmo',title:'Conectar con la radio',text:'Todo lo que se cante en la calle se oirá en las casas.'}
    ]}
});
LEVELS.turno={...LEVELS.cordon,id:'turno',name:tr('El turno de Ferrer'),group:tr('La policía de San Telmo'),foco:null,mando:true,lead:'eli',start:20,cierre:'paso',text:tr('La misma tarde de «La fila azul», desde detrás de los escudos.'),
  blocks:LEVELS.cordon.blocks.map(b=>({...b}))};
{const {length,start,at,objects,walls,cordon,police,plaza,peds}=LEVELS.grande;
LEVELS.diezmil={...LEVELS.turno,id:'diezmil',name:tr('Diez mil en Barcelona'),text:tr('Mandas hasta 1.300 agentes, en escuadrones de cincuenta o más.'),policias:1300,kicker:LEVELS.grande.kicker,length,start,at,objects,walls,cordon,police,plaza,peds,blocks:LEVELS.grande.blocks.map(b=>({...b}))};
LEVELS.diezmilmadrid={...LEVELS.diezmil,id:'diezmilmadrid',name:tr('Diez mil en Madrid'),text:tr('Mandas hasta 1.000 agentes, en escuadrones de cincuenta o más.'),policias:1000,blocks:LEVELS.grande.blocks.map(b=>({...b})),objects:LEVELS.grande.objects,walls:LEVELS.grande.walls.map(w=>({...w}))};}
const espejo=(id,de,o)=>{const {parar,centro,canto,oyentes,paseo,lleva,at,desalojo,salida,...L}=LEVELS[de];LEVELS[id]={...L,id,espejo:de,mando:true,group:tr('La policía de San Telmo'),foco:null,lead:'eli',cierre:'acompanada',blocks:L.blocks.map(b=>({...b})),...o};};
espejo('poligatos','gatos',{name:tr('Servicio ordinario'),kicker:tr('Domingo, a las doce'),text:tr('Diez personas van a la plaza. Seguir, cuidar y vigilar.'),pide:'acompanar',ordenes:['acompanar','retirar'],tutorial:true,prohibe:[],llaman:[[.12,'cruzar'],[.62,'diez']]});
espejo('polivispera','vispera',{name:tr('Corte de calle'),kicker:tr('Miércoles, por la noche'),text:tr('Vienen más y hay una calle que no pueden usar.'),pide:'vigilar',ordenes:['acompanar','linea','retirar'],charla:true,prohibe:[1],llaman:[[.08,'nino'],[.42,'balcon'],[.74,'reparto']]});
espejo('polipapel','papel',{name:tr('Ojos en el mercado'),kicker:tr('Jueves, por la mañana'),text:tr('Carteles, pintadas y mucha gente. Decides qué se identifica y qué no.'),start:88,pide:'vigilar',ordenes:['acompanar','linea','retirar','relevar','detener'],charla:true,prohibe:[4,6],llaman:[[.05,'carteles'],[.28,'puesto'],[.52,'pintada'],[.78,'camara']]});
espejo('policompas','compas',{name:tr('Relevo'),kicker:tr('Jueves, a mediodía'),text:tr('Sesenta personas, tambores y un turno que se alarga. Cuida a tu gente.'),start:88,pide:'disolver',ordenes:['acompanar','linea','retirar','relevar','detener','cargar'],charla:true,disuelve:true,prohibe:[4,6],llaman:[[.05,'cansados'],[.28,'desmayo'],[.52,'insulto'],[.78,'prisa']]});
Object.assign(LEVELS.turno,{kicker:tr('Jueves, por la tarde'),pide:'cerrar',llaman:[[.15,'primo'],[.5,'imagen'],[.9,'insulto']]});
Object.assign(LEVELS.diezmil,{pide:'cerrar',llaman:[[.05,'nino'],[.2,'camara'],[.38,'desmayo'],[.55,'imagen'],[.72,'insulto'],[.88,'cansados']]});
Object.assign(LEVELS.diezmilmadrid,{pide:'cerrar',llaman:LEVELS.diezmil.llaman});
espejo('polidesalojo','desalojo',{name:tr('La llave'),kicker:tr('Viernes, de madrugada'),text:tr('El edificio es municipal y hay orden de vaciarlo. Dentro y fuera hay gente.'),cierre:'precintada',cordon:73,precinto:true,charla:true,pide:'desalojar',prohibe:[],llaman:[[14,'abogada'],[60,'mayores']],police:{...LEVELS.desalojo.police,vans:[]}});
const reforzados=new Map();
export const bloquesDe=(id,n=0)=>{
  const l=LEVELS[id].blocks;if(!n)return l;const k=id+n;if(reforzados.get(k)?.de!==l){const i=l.findIndex(b=>b.refuerza),j=i<0?l.findLastIndex(b=>!b.off&&!b.wait):i;reforzados.set(k,{de:l,blocks:l.map((b,q)=>q===j?{...b,n:b.n+n}:b)});}
  return reforzados.get(k).blocks;
};
export const personasDe=id=>LEVELS[id].blocks.reduce((n,b)=>n+(b.off||b.wait?0:b.n),0);
export const ORDEN=['gatos','vispera','papel','compas','cordon'];
export const ORDEN_POLICIA=['poligatos','polivispera','polipapel','policompas','turno','polidesalojo'];
export const OTRO_LADO=['diezmil','diezmilmadrid'];
export const APARTE=['leccion','corro','cuidar','directo','tapadas','desalojo','grande'];
export const GRAFFITI = [
  {id:'tinta',lines:[tr('LA TINTA'),tr('NO SE BORRA')],color:'#1f4f52'},
  {id:'oye',lines:[tr('SE NOS'),tr('OYE')],color:'#b7392f'},
  {id:'barrio',lines:[tr('BARRIO'),tr('EN PIE')],color:'#2d5b80'},
  {id:'vuelta',lines:[tr('VOLVEREMOS'),tr('A IMPRIMIR')],color:'#59405f'},
  {id:'casa',lines:[tr('ESTA ES'),tr('MI CASA')],color:'#5d7045'}
];
export const SIGNS = [tr('SE NOS OYE'),tr('EN LA CALLE'),tr('BARRIO'),tr('NO SE CIERRA'),tr('LA TINTA MANDA'),tr('AQUÍ VIVO'),tr('NI UN PISO MÁS'),tr('¿Y MI CASA?')];
