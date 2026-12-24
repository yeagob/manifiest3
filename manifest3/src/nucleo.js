import {FEARS} from './cast.js';
import {who,defOf,KINDS,LEMAS,PANDA} from './gente.js';
import {LEVELS} from './levels.js';
import {OBJETOS} from './objetos.js';
import {tr} from './idioma.js';
export const DT=1/30;
export const VERSION=11;
export const Y0=.75;
export const Y1=5.6;
export const ALREDEDOR=4;
export const A_VOCES=6;
export const CORTE=8;
export const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
export const gap=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.1);
export function rnd(s){s.seed=(s.seed*1664525+1013904223)>>>0;return s.seed/4294967296;}
export const pick=(s,l)=>l[Math.floor(rnd(s)*l.length)];
export const mani=s=>s.people.filter(p=>p.role==='mani');
export const get=(s,id)=>{const l=s.people;for(let i=0;i<l.length;i++)if(l[i].id===id)return l[i];};
export const lead=s=>get(s,s.ctrl);
export const block=(s,id)=>s.blocks.find(b=>b.id===id);
export const column=s=>s.blocks.filter(b=>b.on);
export const total=s=>s.blocks.reduce((n,b)=>n+(b.on?b.n:0),0);
export const kindOf=b=>KINDS[b.kind];
export const nameOf=b=>defOf(b.id).name||KINDS[b.kind].name;
export const hablando=(s,id)=>s.talk?.id===id||s.charla?.id===id;
export const mid=b=>b.x-b.len/2;
export const free=p=>p.role==='mani'&&!p.held&&!p.hurt;
export const able=p=>free(p)&&!p.doubt;
export const isActivist=p=>p.activism>=70;
export const enFachada=m=>m.k!=='tiza'&&m.k!=='suelo'&&m.o===undefined;
export const elegido=(s,p)=>p.en?.[0]==='o'?s.objects[+p.en.slice(1)]:null;
export const holds=(p,k)=>p.items.includes(k);
export const has=(p,t)=>who(p.id).tags.includes(t)||p.tag===t;
export const deMision=(s,p)=>{const f=LEVELS[s.level].foco;return !f||f.includes(p.b);};
export const mine=(s,p)=>{const a=lead(s);return !!a&&p.role==='mani'&&(p.id===a.id||grupo(a).includes(p.id));};
export const queda=(p,k)=>OBJETOS[k].uses?p.cant[k]??OBJETOS[k].uses:0;
export function gastar(s,p,k){if(!OBJETOS[k].uses)return;const n=queda(p,k)-1;p.cant[k]=n;if(n<=0){delete p.cant[k];p.items=p.items.filter(i=>i!==k);if(OBJETOS[k].uses>1)log(s,tr('A {name} se le ha acabado: {objeto}.',{name:p.name,objeto:OBJETOS[k].name.toLowerCase()}),'');}}
export function dar(p,k,n){if(p.items.includes(k)){if(OBJETOS[k].uses)p.cant[k]=queda(p,k)+(n??OBJETOS[k].uses);return;}p.items.push(k);if(n!==undefined&&OBJETOS[k].uses)p.cant[k]=n;}
export const grupo=p=>PANDA[who(p.id).pan]||[p.id];
export const lemaOf=s=>LEMAS.find(l=>l.id===s.lema)||LEMAS[0];
export function log(s,text,kind=''){s.log.unshift({n:++s.stamp,t:Math.round(s.time),text,kind});if(s.log.length>40)s.log.length=40;}
export function say(s,p,text,dur=3.4){s.speech=s.speech.filter(b=>b.id!==p.id);s.speech.push({id:p.id,text,t:dur});}
export function suena(s,id,x=null,dato=''){const l=s.sonidos??=[];s.sonidoN=(s.sonidoN||0)+1;l.push({n:s.sonidoN,id,x,dato});if(l.length>12)l.shift();}
export const bump=(s,k,n)=>{s[k]=clamp(s[k]+n,0,100);};
export function deed(s,k,n=1){
  const first=!s.deeds[k];s.deeds[k]=(s.deeds[k]||0)+n;s.segDeeds[k]=(s.segDeeds[k]||0)+n;
  if(first&&DEEDS[k])log(s,tr('[Descubierto] {name}.',{name:DEEDS[k].name}),'done');
}
export const DEEDS=tr({
  hablar:{name:'Escuchar una historia',how:'Acércate a alguien de la mani y habla.'},sumar:{name:'Sumar a alguien de la acera',how:'Habla con quien mira y acierta por qué lucharía.'},
  calmar:{name:'Calmar un miedo',how:'Ve con quien lleva la señal roja.'},gente:{name:'Mover a tu gente',how:'Quien lleva un grupo puede pedirle que le siga.'},
  gritar:{name:'Mover la mani a gritos',how:'Grita «¡Vamos!» desde la cabeza.'},consigna:{name:'Lanzar una consigna',how:'Grita una consigna y mira hasta dónde llega.'},unisono:{name:'Toda la mani a una voz',how:'Que tres de cada cuatro canten lo mismo.'},
  publicar:{name:'Compartir en las redes',how:'Desde el móvil de cualquier persona adulta.'},convocar:{name:'Llamar a la gente desde las redes',how:'Desde el móvil, con «Estamos aquí».'},
  pasar:{name:'Pasar un objeto',how:'Desde tu ficha, a quien tengas al lado.'},bocina:{name:'Tocar la bocina',how:'Un toque y mira todo el mundo.'},filas:{name:'Cerrar filas',how:'Quien lleva peto avisa de bloque en bloque.'},infiltrado:{name:'Descubrir a alguien infiltrado',how:'Fíjate en quién no canta.'},
  bailar:{name:'Atreverse a bailar',how:'Con música cerca. Se contagia.'},ruido:{name:'Una cacerolada',how:'Grita «¡Ruido!» o usa una cacerola.'},tambor:{name:'Cambiar el ritmo de la batucada',how:'Camina como alguien con tambor.'},
  panfletos:{name:'Repartir panfletos',how:'Cerca de la acera, a quien mira.'},cartel:{name:'Pegar un cartel',how:'En una fachada, un contenedor o una valla.'},pintada:{name:'Hacer una pintada',how:'Con espray, en una fachada, un contenedor o el suelo.'},mural:{name:'Pintar un mural',how:'Con espray, en un muro libre.'},tiza:{name:'Pintar el suelo con tiza',how:'Las criaturas llevan tizas.'},
  trafico:{name:'Parar el tráfico',how:'En la avenida, alguien tiene que ponerse delante.'},
  pitada:{name:'Que pite un coche',how:'Habla con quien conduce en el atasco.'},clase:{name:'Una clase en la calle',how:'Cualquiera de la escuela pública puede darla.'},teatro:{name:'Teatro en mitad de la calle',how:'El bloque de artistas sabe abrir corro.'},roda:{name:'Una roda de capoeira',how:'Yara y su gente.'},gigantes:{name:'Bailar un gigante',how:'Alguien tiene que ir dentro.'},
  micro:{name:'Hablar desde el camión',how:'Alguien del sindicato, cerca del camión.'},foto:{name:'Hacer una foto',how:'Con el móvil de cualquiera o con la cámara de Lidia.'},directo:{name:'Emitir en directo',how:'Vera sabe cómo.'},sentada:{name:'Una sentada',how:'Grita «¡Sentaos!».'},
  flor:{name:'Dar una flor a un agente',how:'Ángel la compró esta mañana.'},poema:{name:'Leer un poema',how:'Olga lleva un cuaderno.'},ovni:{name:'Hacer volar un OVNI',how:'Es de cartón. Pregunta en el instituto.'},discurso:{name:'Dar un discurso',how:'Con un megáfono.'},musica:{name:'Poner música',how:'Con un radiocasete.'},
  barricada:{name:'Levantar una barricada',how:'Empuja dos contenedores o vallas de obra a la calzada, uno junto a otro.'},rebuscar:{name:'Rebuscar en un contenedor',how:'Con la calle revuelta, junto a un contenedor.'},escaparate:{name:'Romper un escaparate',how:'Con una piedra, o con el palo de una pancarta.'},incendio:{name:'Quemar un local',how:'Con el cristal roto, mechero y líquido.'},fuego:{name:'Quemar algo en la calle',how:'Solo quien tiene mucho activismo. Tiene un precio.'},rescate:{name:'Rodear a quien detienen',how:'Con tres personas al lado.'},cuidar:{name:'Levantar a quien cae',how:'Acércate y ayuda.'},sacar:{name:'Sacar a alguien del peligro',how:'En un desalojo, acompaña a quien tiene miedo hasta la salida.'}
});
export const LEN=s=>LEVELS[s.level].length;
export const edge=s=>{const L=LEVELS[s.level];return s.open||!L.cordon?L.length-2:L.cordon-1;};
export const headMax=s=>{const L=LEVELS[s.level];return L.tope||L.parar?L.tope||L.length-2:s.open||!L.cordon?L.plaza.to:L.cordon-3.4;};
export const llegada=s=>{const L=LEVELS[s.level],b=block(s,'cabeza');return (s.open||!L.cordon)&&!!b&&b.on&&b.x>=headMax(s)-.5;};
export const ATREVE=60;
export const ABUCHEO=tr('¡SOLTADLE!');
export const animo=p=>Math.min(100,p.activism+(p.brio||0));
export const canta=(s,p)=>p.id===s.ctrl||animo(p)>=ATREVE;
export function coro(s,b){if(b.chant===ABUCHEO)return b.n;if(!b.in)return Math.round(b.n*.6);let n=0;for(const p of s.people)if(p.b===b.id&&p.role==='mani'&&canta(s,p))n++;return n;}
export const meta=s=>{const L=LEVELS[s.level],{x,to}=L.parar||L.plaza,h=block(s,'cabeza').x;return {x,to,faltan:Math.max(0,x-h),dentro:h>=x&&h<=to,pasada:h>to};};
export const plantada=s=>s.pace===0&&block(s,'cabeza').v<.1;
export const enMeta=s=>!!LEVELS[s.level].parar&&meta(s).dentro&&plantada(s);
export function crowdNear(s,x,r){let n=0;for(const b of s.blocks){if(!b.on)continue;const a=Math.max(b.x-b.len,x-r),c=Math.min(b.x,x+r);if(c>a)n+=b.n*(c-a)/b.len;}return Math.round(n);}
export const atHead=(s,p)=>{const b=block(s,'cabeza');return !!p&&b&&p.b==='cabeza'&&Math.abs(p.x-(b.x-2))<6&&p.y>.7;};
export const separada=s=>{const a=lead(s),b=a&&block(s,a.b);return !!b&&a.ord==='sola'&&(a.x>b.x+4||a.x<b.x-b.len-4);};
export const haySon=(s,p)=>s.people.some(q=>q.pose==='music'&&gap(q,p)<7)||s.blocks.some(b=>b.on&&b.kind==='batucada'&&b.st!=='sienta'&&p.x<b.x+10&&p.x>b.x-b.len-10)||s.shows.some(q=>q.k==='roda'&&Math.abs(q.x-p.x)<q.r+4);
export const disturbio=s=>!LEVELS[s.level].calma&&(!!s.charge||s.tension>=45);
export const puedeAtacar=(s,p)=>!p.kid&&!LEVELS[s.level].calma&&(isActivist(p)||disturbio(s)&&p.activism>=45);
export const nearTruck=(s,p)=>s.blocks.some(b=>b.on&&b.kind==='sindicato'&&p.x>b.x-b.len-1&&p.x<b.x+2);
export function voice(s,p){
  let r=5+p.activism*.05+p.valor*.02;if(holds(p,'megafono'))r*=2.3;if(atHead(s,p))r+=7;
  if(p.micro)r=900;return r;
}
export const FEARNAME=f=>FEARS[f].name;
