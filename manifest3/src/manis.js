import {sanear,nuevaMani,multitud} from './formato.js';
import {tr} from './idioma.js';
const b=(id,kind,n,named,name)=>({id,kind,n,...(named?{named}:{}),...(name?{name}:{})});
const h=(k,n=1)=>({t:'hacer',k,n}),t=(t,o={})=>({t,...o}),e=(id,name,foco,lead,objetivos)=>({id,name,foco,lead,objetivos});
const lugar=(id,name,theme,text='',ok=true)=>({id,name,theme,text,ok});
const FIN={x:0,to:60,opts:[lugar('plaza',tr('Casa de la Vila'),'plaza')]};
const tres=()=>{const d=nuevaMani('varios');d.id='c-trespulsos';d.nivel.kicker=tr('En compañía');return sanear(d);};
const barrio=()=>sanear({id:'c-barrioentero',nivel:{name:tr('El barrio entero'),kicker:tr('En compañía'),text:tr('Cinco grupos, una avenida y un cordón al final.'),cordon:true,tension:16,
  blocks:[b('cabeza','cabeza',56,['eli','monica','francisco','angel','felipe','miguel','carmen','lidia']),b('batucada','batucada',52,['bruno','yara'],tr('Batucada La Rotativa')),b('familias','familias',84,['ines','luis','rosa']),b('vecindario','vecindario',108,['vicente','lola','pepa','manuel','samir','vera'],tr('Vecindario de San Telmo')),b('artistas','artistas',56,['olga'],tr('Taller de gigantes')),b('sindicato','sindicato',104,['ana','lia','leo','paco','jordi'],tr('Sindicato de Artes Gráficas')),b('cola','cola',70,['noa','teo','ioana'])],
  objects:[60,85,110,140,165].map(x=>({k:'contenedor',x})),walls:[72,96,120,150].map(x=>({x})),police:{flank:20,tail:14,reserve:20,vans:[1,1]},peds:[0,0,34]},
  ruta:[{x:0,to:70,opts:[lugar('imprenta',tr('La imprenta'),'manana')]},{x:0,to:110,ask:tr('La calle se abre en dos. Lo que elijáis valdrá para todos los grupos.'),opts:[lugar('avenida',tr('La avenida'),'avenida',tr('La ruta acordada. Tráfico parado y todo el mundo mirando.')),lugar('solaria',tr('La sede de Solaria'),'cristal',tr('Fuera de lo acordado. Aquí tiene sus oficinas quien compra el barrio.'),false)]},FIN],
  equipos:[e('cabecera',tr('La cabecera'),['cabeza'],'eli',[h('consigna',2),h('foto'),t('cordon'),t('llegar')]),e('ritmo',tr('La batucada'),['batucada'],'bruno',[h('tambor',2),h('roda'),t('voz',{parte:'mitad',seg:4})]),e('cuidados',tr('Familias y cuidados'),['familias','cola'],'ines',[h('tiza',2),t('duda'),t('caida'),t('hueco')]),e('acera',tr('El vecindario'),['vecindario'],'manuel',[h('cartel',3),h('panfletos',2),h('sumar',2),h('mural')]),e('oficio',tr('Gigantes y sindicato'),['artistas','sindicato'],'olga',[h('teatro'),h('gigantes'),h('micro'),h('consigna')])]});
const enorme=()=>{const d=barrio();d.id='c-cincomil';Object.assign(d.nivel,{name:tr('Cinco mil'),text:tr('Los mismos cinco grupos, dentro de una mani que no se acaba.')});return sanear(multitud(d,5000));};
export const MANIS=[tres,barrio,enorme].map(f=>{const doc=f();return {id:doc.id,name:doc.nivel.name,text:doc.nivel.text||tr('Un vecindario, una batucada y un sindicato que tienen que llegar a la vez.'),doc};});
export const maniDe=id=>structuredClone(MANIS.find(m=>m.id===id)?.doc||null);
