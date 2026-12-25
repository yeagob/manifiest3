export const IDIOMA='es';
export const DURA=80;
export const PLANOS=[
  [0,'cierre',{negro:1,entra:1}],[4.2,'llena',{rasga:'color'}],[9,'fachada',{negro:1,sello:'NO ES SUYO'}],[12,'sola',{}],
  [15,'diez',{rasga:'rojo'}],[17.2,'treinta',{}],[19.2,'sesenta',{}],[21.4,'cien',{}],
  [24,'sonia',{ficha:0,rasga:'azul'}],[26,'tomas',{ficha:1}],[28,'sergio',{ficha:2}],
  [30,'plano',{verbo:'DESPLIEGA'}],[32.5,'forma',{verbo:'FORMA LA LÍNEA'}],[35,'ordenes',{verbo:'DA LA ORDEN'}],
  [37.5,'habla',{verbo:'HABLA'}],[40,'relevo',{verbo:'RELEVA'}],[42.5,'carga',{verbo:'CARGA',tiembla:.4}],
  [45,'llegada',{rasga:'negro',oscuro:1}],[48.5,'barricada',{oscuro:1}],[51.5,'quemar',{oscuro:.25}],[54,'piedras',{oscuro:1,tiembla:.3}],
  [57,'caido',{oscuro:1}],[59.5,'aguanta',{oscuro:1}],
  [62,'revela',{rasga:'azul'}],
  [70,'fin',{}]
];
export const FICHAS=[
  {id:'m4',nombre:'SONIA VELA',edad:33,dato:'Vive a dos calles de la imprenta'},
  {id:'m3',nombre:'TOMÁS ARCE',edad:51,dato:'Se jubila en marzo'},
  {id:'m14',nombre:'SERGIO PONS',edad:26,dato:'Tiene un hijo de cuatro meses'}
];
export const CUENTAS=[[15.4,17.2,'10','personas'],[17.4,19.2,'30','personas'],[19.4,21.4,'60','personas'],[21.6,24,'100','personas']];
export const CONTADOR=[62.6,66,100,10000,'personas en la calle'];
export const FRASES=[[67,69.8,'Y TÚ, DELANTE']];
export const FRASES_VOZ={
  v1:['La vieja imprenta cerró hace años.',.8,4],
  v2:['Un día, entraron los okupas. Y se quedaron.',4.5,8.8],
  v3:['Ese edificio no es suyo.',9.3,11.7],
  v4:['Y hay orden de desalojarlo.',12.2,14.7],
  v5:['El día uno, eran diez. Parecía fácil. Pero cada día, eran más.',15.4,23.6],
  v6:['Nosotros también tenemos nombre. Familia. Y miedo.',24.2,29.8],
  v7:['De madrugada, fuimos a por la puerta.',45.5,48.3],
  v8:['Levantaron barricadas. Quemaron un banco. Y la línea aguantó.',48.8,56.8],
  v9:['El día uno, eran diez.',57.6,59.6],
  v10:['Miradlos ahora.',60.3,61.9],
  v11:['¿Aguantarás la línea?',71,73.4],
  v12:['Juega ahora en tu navegador. Gratis.',75.8,78.9]
};
export const TITULO='MANIFIEST!',LEMA='LA IMPRENTA SE DESALOJA',MODO='EL TURNO DE FERRER',LLAMADA=[75.8,'JUEGA AHORA EN TU NAVEGADOR, GRATIS'];
