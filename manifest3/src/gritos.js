import {KINDS,LEMAS,COMMON} from './gente.js';
import {LEVELS} from './levels.js';
import {log,bump,deed,lemaOf,block,kindOf,say} from './nucleo.js';
export const GRITOS=[
  {id:'vamos',name:'¡Vamos!',say:'¡VAMOS!',hint:'La cabeza echa a andar. Un bloque parado te sigue.'},
  {id:'parad',name:'¡Parad!',say:'¡PARAD!',hint:'Quien te oiga se detiene.'},
  {id:'corred',name:'¡Corred!',say:'¡CORRED, TODOS JUNTOS!',hint:'Unos segundos a la carrera. Cansa.'},
  {id:'sentaos',name:'¡Sentaos!',say:'¡AL SUELO, SENTAOS!',hint:'Baja la tensión y protege.'},
  {id:'ruido',name:'¡Ruido!',say:'¡QUE SE OIGA!',hint:'Cacerolas, silbatos y palmas.'},
  {id:'consigna',name:'Consigna',say:'',hint:'Lanza la consigna de tu bloque. Repite para cambiarla.'}
];
export const consignaDe=q=>'¡'+q.text+'!';
const creados=s=>LEVELS[s.level]?.canticos?.map(consignaDe)||[];
export const chantsOf=(s,b)=>[...new Set([...creados(s),...(b.kind==='cabeza'?['¡'+lemaOf(s).text+'!',...KINDS.cabeza.chants]:[...KINDS[b.kind].chants,COMMON[0]])])];
export function obey(s,b,w){
  const k=w.k;if(k==='consigna')b.heard=1;
  if(k==='vamos'){b.hueco=false;b.st='anda';if(b.act)b.act.t=99;if(b.kind==='cabeza'){s.pace=1;s.flags.go=true;}if(s.cut&&s.cut.b===b.id)s.cut.hold-=9;}
  else if(k==='parad'){b.st='para';b.run=0;if(b.kind==='cabeza')s.pace=0;}
  else if(k==='corred'){b.st='anda';b.run=6;if(b.kind==='cabeza'){s.pace=2;s.paceT=6;}}
  else if(k==='sentaos'){b.st='sienta';b.run=0;if(b.kind==='cabeza')s.pace=0;}
  else if(k==='ruido')b.noise=13;
  else if(k==='consigna'){b.chant=w.ch;b.ct=40;}
}
export function finishWave(s,w){
  const n=w.n;
  if(!n){log(s,'Nadie te ha oído. Acércate a la gente.','');return;}
  if(w.k==='consigna'){deed(s,'consigna');log(s,n+' personas cantan contigo.','join');bump(s,'local',2);}
  else {if(w.k==='ruido')deed(s,'ruido');if(w.k==='sentaos'){deed(s,'sentada');}if(w.head&&w.k!=='consigna')deed(s,'gritar');log(s,(w.head&&(w.k==='vamos'||w.k==='parad'||w.k==='corred')?'La cabeza te oye y arrastra a toda la mani.':n+' personas te han oído.'),'');}
}
