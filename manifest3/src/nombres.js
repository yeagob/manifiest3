import {CIUDADES} from './ciudades.js';
export const NOMBRES='san-telmo';
const FIJOS={valencia:{"Plaça d'Espanya":'Plaza de la Imprenta','Plaça de Tetuan':'Plaza de la Vila','Carrer de Colón':'Avenida de San Telmo',"Avinguda de l'Oest":'Avenida del Mercado','Carrer de Xàtiva':'Calle de las Escuelas','Carrer de Sant Vicent Màrtir':'Calle de la Imprenta',"Plaça de l'Ajuntament":'Plaza del Reloj','Plaça de la Porta de la Mar':'Plaza del Puerto'}};
const DE='de la Tinta|del Plomo|de los Tipos|de la Prensa|del Papel|de las Resmas|del Buril|de la Viñeta|de los Cajistas|del Almanaque|de la Errata|de la Portada|del Folletín|de los Pregones|de las Octavillas|de la Cola|de los Carteles|del Tambor|de los Panderos|de la Dulzaina|de las Gaitas|del Compás|de la Verbena|de los Gigantes|de los Cabezudos|del Olivo|de la Higuera|de los Naranjos|del Romero|de la Hierbabuena|del Laurel|de las Moreras|del Almendro|de la Parra|de los Geranios|del Pozo|de la Noria|del Lavadero|de la Fuente Vieja|de las Tinajas|del Aljibe|de la Acequia|del Molino|de la Harina|del Horno|de los Panaderos|de las Costureras|de los Zapateros|de los Toneleros|de los Cesteros|de las Cigarreras|del Telar|de la Lana|de los Tintes|de las Agujas|del Dedal|de los Botones|del Carbón|de la Fragua|del Yunque|de los Faroles|del Candil|de la Cera|del Gato|de las Golondrinas|de los Vencejos|del Gorrión|de la Lechuza|del Gallo|de las Palomas|de la Tortuga|del Caracol|de la Luna|del Lucero|de la Niebla|del Relente|de los Vientos|de la Solana|de la Umbría|del Chaparrón|de la Barca|del Ancla|de las Redes|de los Remos|de la Sal|del Faro|de la Marea|de las Anguilas|de los Balcones|del Portal|de la Escalera|del Patio|de las Llaves|de la Ropa Tendida|de la Buhardilla|del Zaguán|de la Vecindad|de la Asamblea|del Socorro|de la Huelga|de la Caja Común|de los Jornales|del Pan|de la Alegría|de la Paciencia|del Porvenir|de la Memoria|de las Cartas|del Silbato|de las Pancartas'.split('|');
const CLASES=[[/^(plaça|plaza|placeta|pla) /i,['Plaza','Plazuela','Glorieta','Rincón']],[/^(avinguda|avenida|gran via|gran vía|ronda) /i,['Avenida','Ronda']],[/^(passeig|paseo|rambla|la rambla)/i,['Paseo','Rambla']],[/./,['Calle','Travesía','Callejón','Pasaje','Cuesta','Costanilla','Corredera']]];
const hechos=new Map();
function barrio(id){
  if(hechos.has(id))return hechos.get(id);const m=new Map(Object.entries(FIJOS[id]||{})),usados=new Set(m.values());let i=0;
  for(const n of CIUDADES[id].nombres){
    if(!n||m.has(n))continue;const l=CLASES.find(([r])=>r.test(n))[1];let t='';
    for(let k=0;!t;k++){const q=l[Math.floor(k/DE.length)%l.length]+' '+DE[(i*37+k)%DE.length];if(!usados.has(q))t=q;}
    usados.add(t);m.set(n,t);i++;
  }
  hechos.set(id,m);return m;
}
export const enSanTelmo=(ciudad,nombre)=>NOMBRES==='reales'?nombre:barrio(ciudad).get(nombre)||nombre;
const HITOS={mercado:'Mercado de San Telmo',instituto:'Instituto San Telmo',iglesia:'Parroquia de San Telmo',estacion:'Estación de San Telmo',teatro:'Teatro La Rotativa'};
export function bautizar(ruta,ciudad){
  if(NOMBRES==='reales')return ruta;const cambia=l=>l.map(q=>({...q,name:enSanTelmo(ciudad,q.name)}));
  return ruta.map(g=>({...g,opts:g.opts.map(o=>o.via?{...o,via:{...o.via,inventada:true,calles:cambia(o.via.calles),cruces:cambia(o.via.cruces),plazas:cambia(o.via.plazas),hitos:o.via.hitos.filter((h,i,l)=>h.tipo!=='ayuntamiento'&&l.findIndex(q=>q.tipo===h.tipo)===i).map(h=>({...h,name:HITOS[h.tipo]||h.name}))}}:o)}));
}
