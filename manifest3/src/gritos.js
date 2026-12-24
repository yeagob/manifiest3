import {KINDS,LEMAS,COMMON} from './gente.js';
import {LEVELS} from './levels.js';
import {log,bump,deed,lemaOf,block,kindOf,say,enMeta,coro} from './nucleo.js';
import {tr} from './idioma.js';
export const GRITOS=tr([
  {id:'vamos',name:'¡Vamos!',say:'¡VAMOS!',hint:'La cabeza echa a andar. Un bloque parado te sigue.'},
  {id:'parad',name:'¡Parad!',say:'¡PARAD!',hint:'Quien te oiga se detiene.'},
  {id:'corred',name:'¡Corred!',say:'¡CORRED, TODOS JUNTOS!',hint:'Unos segundos a la carrera. Cansa.'},
  {id:'sentaos',name:'¡Sentaos!',say:'¡AL SUELO, SENTAOS!',hint:'Baja la tensión y protege.'},
  {id:'ruido',name:'¡Ruido!',say:'¡QUE SE OIGA!',hint:'Cacerolas, silbatos y palmas.'},
  {id:'consigna',name:'Consigna',say:'',hint:'Lanza la consigna de tu bloque. Repite para cambiarla.'}
]);
export const consignaDe=q=>tr('¡{x}!',{x:q.text});
const creados=s=>LEVELS[s.level]?.canticos?.map(consignaDe)||[];
export const chantsOf=(s,b)=>[...new Set([...creados(s),...(b.kind==='cabeza'?[consignaDe(lemaOf(s)),...KINDS.cabeza.chants]:[...KINDS[b.kind].chants,COMMON[0]])])];
export function canto(s,b,n=-1){
  const l=chantsOf(s,b);if(!enMeta(s))return l[n>=0?n%l.length:(l.indexOf(b.chant)+1)%l.length];
  const quedan=l.filter(c=>!s.cantados.includes(c));return n<0?quedan[0]||'':quedan.includes(l[n])?l[n]:'';
}
export function obey(s,b,w){
  const k=w.k;if(k==='consigna')b.heard=1;
  if(k==='vamos'){if(b.kind==='cabeza'&&b.v<.1&&s.pace===0&&LEVELS[s.level].calma)s.arranque=2;b.hueco=false;b.st='anda';if(b.act)b.act.t=99;if(b.kind==='cabeza'){s.pace=1;s.flags.go=true;}if(s.cut&&s.cut.b===b.id)s.cut.hold-=9;}
  else if(k==='parad'){b.st='para';b.run=0;if(b.kind==='cabeza')s.pace=0;}
  else if(k==='corred'){b.st='anda';b.run=6;if(b.kind==='cabeza'){s.pace=2;s.paceT=6;}}
  else if(k==='sentaos'){b.st='sienta';b.run=0;if(b.kind==='cabeza')s.pace=0;}
  else if(k==='ruido')b.noise=13;
  else if(k==='consigna'){b.chant=w.ch;b.ct=LEVELS[s.level].canto||40;}
}
export function finishWave(s,w){
  const n=w.n;
  if(!n){log(s,tr('Nadie te ha oído. Acércate a la gente.'),'');return;}
  if(w.k==='consigna'){deed(s,'consigna');const l=s.blocks.filter(b=>w.done.includes(b.id)),si=l.reduce((t,b)=>t+coro(s,b),0),de=l.reduce((t,b)=>t+b.n,0);log(s,si<de?tr('Cantan {si} de {de}. Al repetir se anima más gente.',{si,de}):tr('Canta todo el mundo.'),'join');bump(s,'local',2);}
  else {if(w.k==='ruido')deed(s,'ruido');if(w.k==='sentaos'){deed(s,'sentada');}if(w.head&&w.k!=='consigna')deed(s,'gritar');log(s,(w.head&&(w.k==='vamos'||w.k==='parad'||w.k==='corred')?tr('La cabeza te oye y arrastra a toda la mani.'):tr('{n} personas te han oído.',{n})),'');}
}
