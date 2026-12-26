import {ESTADOS} from './estados.js';
const DE_ESTADO={corred:'corre',sentaos:'sentada',ruido:'palmas',bailad:'baila',bailar:'baila',cantar:'canta',foto:'foto',directo:'directo',arrastrar:'empuja',empujar:'empuja',rebuscar:'rebusca',micro:'micro',teatro:'teatro',roda:'roda',gigantes:'gigante',barricada:'barricada',escaparate:'rompe',fuego:'fuego',cartel:'pega',tiza:'pinta',panfletos:'reparte',botiquin:'cuida',tambor:'toca',ovni:'ovni',musica:'musica',alzar:'pancarta',rescue:'detencion',help:'cuida',calm:'duda'};
const PROPIOS={
  vamos:'<path d="M3.5 3.5L10 10l-6.5 6.5M10 3.5l6.5 6.5-6.5 6.5"/>',
  parad:'<path d="M7 2.5h6L17.5 7v6L13 17.5H7L2.5 13V7zM6.5 10h7"/>',
  venid:'<circle cx="5.5" cy="6" r="2.3"/><path d="M1.5 16c0-7 8-7 8 0M18.5 10h-6M15 6.5L11.5 10l3.5 3.5"/>',
  volved:'<circle cx="5.5" cy="6" r="2.3"/><path d="M1.5 16c0-7 8-7 8 0M11.5 10h6M15 6.5l3.5 3.5-3.5 3.5"/>',
  coger:'<path d="M10 2v9M6.5 7.5L10 11l3.5-3.5M3 12v5h14v-5"/>',
  parar:'<path d="M6 2h8v13H6zM10 15v3.5"/><circle cx="10" cy="5.6" r="1.4"/><circle cx="10" cy="11" r="1.4"/>',
  sacar:'<path d="M11 3H3v14h8M7.5 10H18M14.5 6.5L18 10l-3.5 3.5"/>',
  discurso:'<path d="M2.5 3h15v10H10l-4 4v-4H2.5zM6 6.5h8M6 9.5h5"/>',
  clase:'<path d="M2.5 3h15v10h-15zM6 17.5l2-4.5M14 17.5L12 13M5.5 6.5h5M5.5 9.5h8"/>',
  filas:'<path d="M10 3v14M1.5 10H7M4.5 7l3 3-3 3M18.5 10H13M15.5 7l-3 3 3 3"/>',
  incendio:'<path d="M2.5 17.5V8L10 2.5 17.5 8v9.5zM10 8c.6 2.2 2.7 2.8 2.7 5a2.7 2.7 0 0 1-5.4 0c0-1.7 1.1-2.4 2.7-5z"/>',
  piedra:'<path d="M3 13l2.5-6.5 6-2.5L17 8l-1.5 6.5-8 2zM5.5 6.5L10 10l7-2M10 10l-2.5 6.5"/>',
  mural:'<path d="M2.5 3h11v4h-11zM13.5 5H17v5h-8v3M7 13h4v5H7z"/>',
  pintada:'<path d="M4 8h7v10H4zM5.5 8V4.5h4V8M13 5h.1M16 3h.1M16 7h.1M13 9h.1"/>',
  bocina:'<path d="M7 10h6v7.5H7zM10 10V7.5M2.5 3.5L16 4.5v3L2.5 8z"/>',
  cacerola:'<path d="M2.5 8h11v6c0 2-1.5 3.5-3 3.5h-5c-1.5 0-3-1.5-3-3.5zM13.5 10H19M5.5 5l1-2.5M10 5l1-2.5"/>',
  poema:'<path d="M10 5C8 3.5 5 3.3 2.5 4v11.5C5 14.8 8 15 10 16.5c2-1.5 5-1.7 7.5-1V4C15 3.3 12 3.5 10 5zM10 5v11.5"/>',
  flor:'<circle cx="10" cy="6" r="1.6"/><path d="M10 4.4c-1.5-3.4 1.5-3.4 0 0M11.6 6c3.4-1.5 3.4 1.5 0 0M8.4 6C5 4.5 5 7.5 8.4 6M10 7.6V18M10 14c1.5-3 4-3 5.5-3"/>'
};
const DE_ID=Object.fromEntries(ESTADOS.map(e=>[e.id,e.dibujo]));
export const trazoDe=k=>PROPIOS[k]||DE_ID[DE_ESTADO[k]]||'';
export const dibujo=k=>'<svg class="dib" viewBox="0 0 20 20" aria-hidden="true">'+(trazoDe(k)||DE_ID.hace)+'</svg>';
export const MEGAFONO='<svg class="mega" viewBox="0 0 40 28" aria-hidden="true"><path class="lleno" d="M3 10h6L22 3v20L9 17H3zM9 17.5l2 7h4l-2-5.5"/><path d="M26 9c2 2.5 2 6 0 8.5"/><path class="mas" d="M31.5 7H38M31.5 13H38M31.5 19H38"/></svg>';
