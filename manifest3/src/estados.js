import {holds} from './nucleo.js';
import {poseOf} from './sim.js';
import {tr} from './idioma.js';
const en=(...l)=>(s,p,q)=>l.includes(q),hace=(...l)=>(s,p)=>!!p.act&&l.includes(p.act.k);
const monta=k=>(s,p)=>s.shows.some(q=>q.k===k&&q.by===p.id);
const abre=(s,p)=>!!s.porta?.includes(p.id);
export const ESTADOS=tr([
  {id:'suelo',name:'En el suelo',tono:'mal',si:en('ko'),dibujo:'<path d="M10 3v14M3 10h14"/>'},
  {id:'detencion',name:'Le están deteniendo',tono:'mal',si:en('held'),dibujo:'<circle cx="5.5" cy="11" r="3.5"/><circle cx="14.5" cy="11" r="3.5"/><path d="M9 11h2"/>'},
  {id:'duda',name:'Duda',tono:'mal',si:(s,p)=>p.doubt>0,dibujo:'<path d="M6 7a4 4 0 1 1 5.6 3.7C10.5 11.2 10 11.8 10 13M10 16.5v.8"/>'},
  {id:'pinta',name:'Pintando',si:hace('mural','pintada','tiza'),dibujo:'<path d="M3 17c1-3 1-5 4-5l8-9 2.5 2-8 9c0 3-3 3-6.5 3z"/>'},
  {id:'pega',name:'Pegando un cartel',si:hace('cartel'),dibujo:'<path d="M5 3h10v14H5zM8 7h4M8 10h4"/>'},
  {id:'reparte',name:'Repartiendo panfletos',si:hace('panfletos'),dibujo:'<path d="M3 5h9v12H3zM7 5V2h10v12h-5M6 9h3M6 12h3"/>'},
  {id:'foto',name:'Haciendo una foto',si:hace('foto'),dibujo:'<path d="M3 6h4l1.5-2h3L13 6h4v10H3z"/><circle cx="10" cy="11" r="2.7"/>'},
  {id:'directo',name:'En directo',tono:'mal',si:(s,p)=>p.id===s.live||hace('directo')(s,p),dibujo:'<circle cx="10" cy="10" r="2.5"/><path d="M5.5 5a7 7 0 0 0 0 10M14.5 5a7 7 0 0 1 0 10"/>'},
  {id:'empuja',name:'Empujando',si:(s,p)=>!!p.empuja||hace('empujar','arrastrar')(s,p),dibujo:'<path d="M2 10h10M8 6l4 4-4 4M16.5 3v14"/>'},
  {id:'barricada',name:'Levantando una barricada',si:hace('barricada','filas','parar'),dibujo:'<path d="M2 6h16v5H2zM5 11v6M15 11v6M6 6l-2 5M11 6l-2 5M16 6l-2 5"/>'},
  {id:'fuego',name:'Quemando algo',tono:'mal',si:hace('fuego','incendio'),dibujo:'<path d="M10 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2 2 2 1-3 0-5 1-8z"/>'},
  {id:'rompe',name:'Rompiendo un escaparate',tono:'mal',si:hace('escaparate'),dibujo:'<path d="M3 3h14v14H3zM10 9L7 3M10 9l7-3M10 9l3 8M10 9l-7 4"/>'},
  {id:'rebusca',name:'Rebuscando en un contenedor',si:hace('rebuscar'),dibujo:'<path d="M3 8h14l-1.5 9h-11zM2 8l8-3 8 3M10 1v3"/>'},
  {id:'cuida',name:'Cuidando a alguien',si:(s,p)=>hace('botiquin')(s,p)||p.id===s.ctrl&&s.talk?.k==='help',dibujo:'<path d="M3 6h14v11H3zM7 6V3h6v3M10 9v5M7.5 11.5h5"/>'},
  {id:'ovni',name:'Volando el OVNI',si:en('ufo'),dibujo:'<ellipse cx="10" cy="11" rx="8" ry="3"/><path d="M6 9c0-6 8-6 8 0M6 16.5l1-1.5M14 16.5l-1-1.5"/>'},
  {id:'gigante',name:'Bailando el gigante',si:monta('gigantes'),dibujo:'<path d="M7 2h6v4H7zM10 6l6 11H4zM5 9l3 1M15 9l-3 1"/>'},
  {id:'teatro',name:'Haciendo teatro',si:monta('teatro'),dibujo:'<path d="M4 3h12v7c0 9-12 9-12 0zM7 7.5h1.5M11.5 7.5H13M7.5 11c1 2 4 2 5 0"/>'},
  {id:'micro',name:'Hablando a la gente',si:(s,p,q)=>['speech','poem'].includes(q)||hace('micro','clase','discurso','poema')(s,p),dibujo:'<path d="M7.5 3h5v7.5h-5zM4.5 9c0 6.5 11 6.5 11 0M10 14v3.5"/>'},
  {id:'charla',name:'Conversando',si:en('talk'),dibujo:'<path d="M3 4h14v9H9l-4 4v-4H3z"/>'},
  {id:'hace',name:'En plena acción',si:(s,p)=>!!p.act,dibujo:'<path d="M10 2v5M10 13v5M2 10h5M13 10h5M4.5 4.5l3 3M12.5 12.5l3 3M15.5 4.5l-3 3M7.5 12.5l-3 3"/>'},
  {id:'baila',name:'Bailando',si:en('dance'),dibujo:'<circle cx="10" cy="3.5" r="1.8"/><path d="M3 5l7 4 7-5M10 9v4l-4 4.5M10 13l4 1v3.5"/>'},
  {id:'roda',name:'En la roda',si:en('capoeira','capoeira2'),dibujo:'<circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="6" r="1.3"/><path d="M6 9l4 1 4-2M10 10l-2 4M10 10l3 3.5"/>'},
  {id:'musica',name:'Poniendo música',si:en('music'),dibujo:'<path d="M3 5h14v11H3z"/><circle cx="7" cy="10.5" r="2"/><circle cx="13" cy="10.5" r="2"/>'},
  {id:'toca',name:'Tocando',si:en('tambor','cacerola'),dibujo:'<ellipse cx="10" cy="9" rx="6.5" ry="2.3"/><path d="M3.5 9v5.5c0 3 13 3 13 0V9M4 2l4 5M16 2l-4 5"/>'},
  {id:'palmas',name:'Haciendo ruido',si:en('palmas','grito'),dibujo:'<path d="M3 8v4h3l5 4V4L6 8zM14 7.5c1.5 1.5 1.5 3.5 0 5M16.5 5c3 3 3 7 0 10"/>'},
  {id:'canta',name:'Coreando',si:en('chant'),dibujo:'<path d="M7.5 15V4.5L16 3v10"/><circle cx="5.5" cy="15" r="2"/><circle cx="14" cy="13" r="2"/>'},
  {id:'sentada',name:'En la sentada',si:en('sit'),dibujo:'<circle cx="7" cy="3.8" r="1.8"/><path d="M7 7v6h7v4.5M3 13h4M7 9l5 1"/>'},
  {id:'cabecera',name:'Lleva la pancarta de cabeza',si:abre,dibujo:'<path d="M2 4h16v8H2zM5 12v5M15 12v5M5 8h10"/>'},
  {id:'pancarta',name:'Levanta su pancarta',si:(s,p)=>holds(p,'pancarta')&&(!!p.raised||poseOf(s,p)==='chant'),dibujo:'<path d="M4 2.5h12v8H4zM10 10.5v7M7 6.5h6"/>'},
  {id:'bandera',name:'Agita su bandera',si:(s,p)=>holds(p,'bandera')&&(!!p.raised||poseOf(s,p)==='chant'),dibujo:'<path d="M5 2v16M5 3.5h12l-3 3.5 3 3.5H5"/>'},
  {id:'corre',name:'Corriendo',si:(s,p)=>p.v>3.4,dibujo:'<circle cx="13" cy="3.5" r="1.8"/><path d="M5 8l5-2 3 3.5 4 .5M10 6.5L8.5 12l3.5 2v4M8.5 12L7 15H3"/>'},
  {id:'camina',name:'Caminando',si:(s,p)=>p.v>.1&&p.v<=3.4,dibujo:'<circle cx="10" cy="3.5" r="1.8"/><path d="M10 6.5V12l-3.5 5.5M10 12l3.5 5.5M6 10.5l4-3 4 3"/>'},
  {id:'quieta',name:'En pie',si:(s,p)=>p.v<=.1,dibujo:'<circle cx="10" cy="3.5" r="1.8"/><path d="M10 6.5v11M7 8v4.5M13 8v4.5"/>'}
]);
export function estadosDe(s,p,n=3){
  if(p.role!=='mani')return [];const q=poseOf(s,p),l=[];
  for(const e of ESTADOS)if(e.si(s,p,q)&&!(e.id==='hace'&&l.length)&&!(e.id==='quieta'&&l.length)){l.push(e);if(l.length===n)break;}
  return l;
}
export const iconoEstado=e=>'<i class="estado '+(e.tono||'')+'" role="img" title="'+e.name+'" aria-label="'+e.name+'"><svg viewBox="0 0 20 20" aria-hidden="true">'+e.dibujo+'</svg></i>';
export const iconosDe=(s,p,n=3)=>{const l=estadosDe(s,p,n);return l.length?'<span class="estados">'+l.map(iconoEstado).join('')+'</span>':'';};
