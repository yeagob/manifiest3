import {tr} from './idioma.js';
const O=(id,name,kind,text,uses=0)=>({id,name,kind,text,uses});
export const OBJETOS=tr(Object.fromEntries([
  O('dni','DNI','personal','Quien lo lleva puede identificarse y marcharse. Quien no, pasa la noche en comisaría.'),
  O('movil','Móvil','personal','Para llamar, hacer fotos y emitir. Toda persona adulta lleva el suyo y nadie lo presta.'),
  O('camara','Cámara','personal','La de Lidia. Tiene una correa de bodas.'),
  O('poema','Cuaderno','personal','Está escrito a lápiz, por si acaso.'),
  O('panfleto','Panfletos','reparto','Se reparten en la acera.',8),
  O('cartel','Carteles y cola','reparto','Cubo, brocha y un rollo de papel.',6),
  O('spray','Espray','reparto','Para pintadas y murales.',6),
  O('tiza','Tizas','reparto','Se borran con la lluvia. Por eso las dejan pasar.',5),
  O('pancarta','Pancarta','reparto','Pesa más de lo que parece.'),
  O('bandera','Bandera','reparto','Se pasa por turnos.'),
  O('megafono','Megáfono','reparto','Hace que un grito llegue el doble de lejos.'),
  O('bocina','Bocina','reparto','Un toque y mira todo el mundo.',10),
  O('cacerola','Cacerola','reparto','Con su cuchara.'),
  O('tambor','Tambor','reparto','Va atado a la cintura.'),
  O('musica','Radiocasete','reparto','Solo funciona una pletina.'),
  O('flor','Flor','reparto','Alguien la compró esta mañana.',1),
  O('ovni','OVNI de cartón','reparto','Nadie sabe muy bien por qué funciona.'),
  O('mechero','Mechero','reparto','Pequeño y con consecuencias.'),
  O('liquido','Líquido inflamable','reparto','Un fuego prende antes y dura más. También se ve antes.',2),
  O('piedra','Piedras','reparto','Salen de los escombros de la calle.',1),
  O('palo','Palo','reparto','Una pata de silla que alguien tiró anoche. Aguanta pocos golpes.',3),
  O('trasto','Botellas y latas','reparto','Salen de los contenedores. Hacen más ruido que daño.',2),
  O('botiquin','Botiquín','reparto','Vendas, suero y agua. Atiende sin tener que cargar con nadie.',4)
].map(o=>[o.id,o])));
export const compartible=k=>OBJETOS[k].kind==='reparto';
export const PELIGROSOS=['mechero','liquido','piedra','spray','palo','trasto'];
const FUEGO=['mechero','liquido','piedra'];
export const DOTACION={
  cabeza:{siempre:[],posibles:{pancarta:3,megafono:2,bandera:3},reparto:.56,nunca:FUEGO,infancia:{},dni:.94},
  batucada:{siempre:['tambor'],posibles:{bocina:1},reparto:.12,nunca:FUEGO,infancia:{tambor:1},dni:.94},
  familias:{siempre:[],posibles:{tiza:3,pancarta:2,bocina:2},reparto:.56,nunca:PELIGROSOS,infancia:{tiza:7,pancarta:5},dni:.94},
  vecindario:{siempre:[],posibles:{cacerola:4,panfleto:2,cartel:2,bandera:2},reparto:.56,nunca:['liquido','piedra'],infancia:{tiza:1},dni:.94},
  artistas:{siempre:[],posibles:{pancarta:2,musica:2,ovni:1},reparto:.5,nunca:FUEGO,infancia:{tiza:1},dni:.94},
  sindicato:{siempre:[],posibles:{bandera:4,cartel:2,bocina:2,megafono:1},reparto:.56,nunca:['liquido','piedra'],infancia:{pancarta:1},dni:.94},
  instituto:{siempre:[],posibles:{pancarta:3,bocina:2,spray:2},reparto:.45,nunca:['liquido'],infancia:{tiza:1},dni:.94},
  maestros:{siempre:[],posibles:{tiza:4,pancarta:5,cacerola:3,bocina:1,panfleto:2,cartel:1,megafono:1},reparto:.62,nunca:PELIGROSOS,infancia:{tiza:1},dni:.98},
  tapados:{siempre:[],posibles:{spray:3,cartel:3,mechero:2,liquido:1,piedra:1},reparto:.85,nunca:[],infancia:{},dni:.22},
  seguidores:{siempre:[],posibles:{flor:1},reparto:.3,nunca:FUEGO,infancia:{},dni:.94},
  cola:{siempre:[],posibles:{botiquin:3,flor:1,bocina:2,panfleto:1},reparto:.56,nunca:FUEGO,infancia:{tiza:1},dni:.94},
  calle:{siempre:[],posibles:{},reparto:0,nunca:FUEGO,infancia:{},dni:.94}
};
export const DOTACION_GRUPO={
  batucada:{posibles:{bocina:3,musica:1},reparto:.2},
  artistas:{posibles:{pancarta:3,musica:2,ovni:1,tiza:1}},
  sindicato:{posibles:{cartel:4,bandera:3,panfleto:3,megafono:1,bocina:1}},
  instituto:{posibles:{pancarta:3,spray:2,bocina:2,ovni:1}},
  plazavieja:{posibles:{cacerola:2,bandera:4,flor:1}},
  portales:{posibles:{cacerola:1},reparto:.8},
  prensa:{siempre:[],posibles:{panfleto:2,flor:1},reparto:.25}
};
export const dotacionDe=(tipo,grupo='')=>({...(DOTACION[tipo]||DOTACION.calle),...(DOTACION_GRUPO[grupo]||{})});
export const EQUIPO=Object.fromEntries(Object.entries(DOTACION).map(([k,d])=>[k,[...d.siempre,...Object.keys(d.posibles)]]));
function sortear(pesos,n){let t=0;for(const k in pesos)t+=pesos[k];n*=t;for(const k in pesos){n-=pesos[k];if(n<0)return k;}return '';}
export function equipar(tipo,grupo,persona,r){
  const d=dotacionDe(tipo,grupo),kid=!!persona.kid,cae=r(),cual=r(),dni=r();
  const l=kid?[]:[...d.siempre],k=cae<(kid?.6:d.reparto)?sortear(kid?d.infancia:d.posibles,cual):'';
  if(k)l.push(k);if(!kid)l.push('movil');if(!kid&&dni<d.dni)l.unshift('dni');
  return [...new Set(l)].filter(q=>OBJETOS[q]&&!d.nunca.includes(q)&&!(kid&&PELIGROSOS.includes(q)));
}
const CALLES=tr(['Calle de la Tinta','Plaza Vieja','Calle del Molino','Pasaje de las Llaves','Calle Mayor','Calle del Horno','Cuesta de la Sal']),LETRAS='TRWAGMYFPDXBNJZSQVHLCKE';
export function dni(id,c){
  let h=17;for(const q of id)h=(h*31+q.charCodeAt(0))>>>0;const n=10000000+h%89999999,y=2026-c.age;
  return {num:'ST-'+String(n).slice(0,8)+'-'+LETRAS[n%23],dir:CALLES[h%7]+', '+(1+h%60)+', '+(1+h%6)+'.º',nace:(1+h%28)+' · '+(1+(h>>>5)%12)+' · '+y,cad:(1+(h>>>3)%28)+' · '+(1+(h>>>8)%12)+' · '+(2027+h%8)};
}
