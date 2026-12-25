import {ALCANCE} from './seccion.js';
import {LEVELS} from './levels.js';
import {RUTAS} from './rutas.js';
import {clamp,bump,deed,log,say,get,pick,able,suena} from './nucleo.js';
import {witness} from './policia.js';
import {tr} from './idioma.js';
export const MARCAS=tr({
  banco:[{id:'ladrillo',name:'Banco Ladrillo'},{id:'comision',name:'Caja Comisión'}],
  multinacional:[{id:'pera',name:'Pera'},{id:'grasa',name:'Rey Grasa'},{id:'trapo',name:'Trapo&Ya'},{id:'espuma',name:'Café Sirenito'}],
  inmobiliaria:[{id:'solaria',name:'Solaria Pisos'},{id:'llave',name:'Tu Llave Fuera'}],
  comercio:[{id:'pan',name:'Panadería Lola'},{id:'libros',name:'Librería El Margen'},{id:'bar',name:'Bar Manolo'},{id:'mercero',name:'Mercería Puri'}]
});
export const CLASES=tr({
  banco:{name:'Banco',pintar:{local:3,tension:2},romper:{local:1,media:6,tension:10},quemar:{local:-8,media:14,tension:24}},
  multinacional:{name:'Multinacional',pintar:{local:2,media:1,tension:3},romper:{local:-1,media:9,tension:12},quemar:{local:-10,media:16,tension:25}},
  inmobiliaria:{name:'Inmobiliaria',pintar:{local:4,tension:2},romper:{local:3,media:5,tension:10},quemar:{local:-6,media:12,tension:22}},
  comercio:{name:'Comercio del barrio',pintar:{local:-4,tension:1},romper:{local:-14,media:6,tension:8,ambient:-8},quemar:{local:-32,media:14,tension:20,ambient:-16}}
});
const MEZCLA=['comercio','banco','comercio','multinacional','inmobiliaria','comercio','multinacional','banco','comercio','inmobiliaria','multinacional'];
const FIJOS={mercado:[36,8],instituto:[22,12],compas:[22,12],solaria:[30,12],corro:[30,12]},SIN=['solar','ministerio','plaza'];
const nuevo=l=>({pintado:false,roto:false,fuego:0,quemado:false,...l});
function abrir(level,g,o,desde,l){
  const L=LEVELS[level],h=[...level+o.id].reduce((a,q)=>(a*31+q.charCodeAt(0))>>>0,5),V=o.via?.cruces||[],f=FIJOS[o.id],fin=Math.min(g.to,(L.cordon||L.plaza.x)-10);if(SIN.includes(o.id))return l;
  const choca=(a,b)=>V.some(c=>b>c.x-(c.w||5)/2-.5&&a<c.x+(c.w||5)/2+.5)||L.walls.some(w=>b>w.x-w.w/2-.6&&a<w.x+w.w/2+.6)||a<L.start+1&&b>L.start-14||f&&b>g.x+f[0]-.6&&a<g.x+f[0]+f[1]+.6;
  for(let x=desde+1;x<fin-7;){
    const n=l.length,w=[5+(h>>>n%13)%3*.6,4.2].find(w=>!choca(x,x+w));if(!w){x+=.25;continue;}
    const tipo=MEZCLA[(n+[...level].length)%MEZCLA.length],k=l.filter(q=>q.tipo===tipo).length+h%3,M=MARCAS[tipo];
    l.push(nuevo({id:n,x,w,tipo,marca:M[k%M.length].id}));x+=w+(V.length?2:7)+(h>>>n%11)%5;
  }
  return l;
}
export function localesDe(level){
  const L=LEVELS[level],l=[];if(L.locales)return L.locales.map((q,id)=>nuevo({...q,id}));
  RUTAS[level].forEach((g,i)=>{if(g.opts.length===1)abrir(level,g,g.opts[0],i?g.x:-64,l);});return l;
}
export function localesDelCruce(s,g,o){if(!LEVELS[s.level].locales)abrir(s.level,g,o,g.x,s.locales);}
export const nombreLocal=l=>MARCAS[l.tipo].find(m=>m.id===l.marca)?.name||l.name||CLASES[l.tipo].name;
export const estadoLocal=l=>l.fuego>0?'ardiendo':l.quemado?'quemado':l.roto?'roto':l.pintado?'pintado':'intacto';
export const localEn=(s,p)=>p.y<ALCANCE+.3?(s.locales||[]).find(l=>p.x>l.x-.3&&p.x<l.x+l.w+.3):null;
function efecto(s,p,l,k){
  for(const [q,n] of Object.entries(CLASES[l.tipo][k]))bump(s,q,n);
  if(k==='pintar')return;
  const barrio=l.tipo==='comercio',cerca=s.people.filter(q=>q!==p&&Math.abs(q.x-p.x)<9);
  for(const q of cerca){if(q.role==='calle')q.support=clamp(q.support-(barrio?45:8),0,100);else if(q.role==='mani')q.fear=clamp(q.fear+(q.kid?10:barrio?9:4),0,100);}
  const q=barrio&&cerca.find(q=>q.role==='calle'||able(q)&&!q.kid);if(q)say(s,q,pick(s,[tr('¡Que ese es del barrio!'),tr('¿Y a esa gente qué le has pedido?'),tr('Ahí compro yo el pan.')]),4);
}
export function pintarLocal(s,p,l){l.pintado=true;efecto(s,p,l,'pintar');log(s,tr('{name} pinta la fachada de {nombreLocal}.',{name:p.name,nombreLocal:nombreLocal(l)}),l.tipo==='comercio'?'bad':'');}
export function romperLocal(s,by,l){
  if(l.roto)return;const p=get(s,by);l.roto=true;suena(s,'cristal',l.x);s.stats.locales=(s.stats.locales||0)+1;deed(s,'escaparate');
  if(p){efecto(s,p,l,'romper');log(s,l.tipo==='comercio'?tr('{name} rompe el escaparate de {nombreLocal}. Era del barrio.',{name:p.name,nombreLocal:nombreLocal(l)}):tr('Cae el escaparate de {nombreLocal}.',{nombreLocal:nombreLocal(l)}),'bad');witness(s,p,20,'cristal');}
}
export function quemarLocal(s,p,l){l.fuego=60;suena(s,'llamas',l.x);s.stats.burned++;deed(s,'incendio');efecto(s,p,l,'quemar');log(s,tr('Arde {nombreLocal}.',{nombreLocal:nombreLocal(l)}),'bad');witness(s,p,24,'fuego');}
export function localesStep(s,dt){for(const l of s.locales||[])if(l.fuego>0){l.fuego-=dt;if(l.fuego<=0){l.fuego=0;l.quemado=true;}}}
