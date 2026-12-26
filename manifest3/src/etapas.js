import {who} from './gente.js';
import {LEVELS} from './levels.js';
import {get,lead,gap,block,total,log,able,isActivist,meta,enMeta} from './nucleo.js';
import {MISIONES,S,H,relevo} from './misiones.js';
import {startCharge} from './policia.js';
import {tr} from './idioma.js';
const plaza=s=>LEVELS[s.level].plaza;
export const inPlaza=(s,b)=>b.x>plaza(s).x+4;
const head=s=>block(s,'cabeza').x,to=(s,x,from)=>(head(s)-from)/(x-from);
const UNI=t=>[S('plaza',tr('Lleva la cabeza a la plaza'),s=>head(s)>=plaza(s).x+10,s=>to(s,plaza(s).x+10,plaza(s).x-20)),S('unisono',tr('Que toda la mani cante lo mismo'),s=>s.hold>=t,s=>s.hold/t)];
export const CANTICOS=3;
export const STAGES=tr({
  ...MISIONES,
  diezmil:[S('diezmil','Estás al mando de los escuadrones',()=>false)],
  diezmilmadrid:[S('diezmilmadrid','Estás al mando de los escuadrones',()=>false)],
  turno:[S('turno','Estás al mando del cordón',()=>false)],
  poligatos:[S('poligatos','Estás en la central',()=>false)],
  polivispera:[S('polivispera','Estás en la central',()=>false)],
  polipapel:[S('polipapel','Estás en la central',()=>false)],
  policompas:[S('policompas','Estás en la central',()=>false)],
  polidesalojo:[S('polidesalojo','Estás en la central',()=>false)],
  gatos:[
    S('andar','Acércate a Mónica',s=>gap(lead(s),get(s,'monica'))<2),
    S('hablar','Habla con quien tengas al lado',s=>s.deeds.hablar),
    S('llevar','Ponte en el lugar de Mónica',s=>s.flags.swap),
    S('vamos','Pide a tu gente que eche a andar',s=>s.flags.go),
    S('llegar','Haced el recorrido hasta la plaza de la Vila',s=>meta(s).dentro,s=>to(s,meta(s).x,LEVELS.gatos.start)),
    S('parar','Para la mani en la plaza de la Vila',enMeta,s=>to(s,meta(s).to,meta(s).x),s=>{log(s,tr('Estáis en la plaza de la Vila. Pide que paren.'),'goal');}),
    S('cantar','Haced los tres cánticos en la plaza',s=>s.cantados.length>=CANTICOS,s=>(s.cantados.length+(s.cancion?s.cancion.t/s.cancion.dur:0))/CANTICOS)
  ],
  vispera:[
    S('vamos','Pon la mani en marcha',s=>s.flags.go),
    H('panfletos',2,'Reparte panfletos en la acera'),
    S('sumar','Convence a alguien de la acera',s=>s.deeds.sumar),
    S('megafono','Pide un cántico con el megáfono',s=>s.flags.megafono),
    S('duda','Escucha a quien duda',s=>s.deeds.calmar||!s.people.some(p=>p.doubt>0)),
    ...UNI(5)
  ],
  grande:[
    S('salida','Pon la mani en marcha',s=>head(s)>47,s=>(head(s)-44)/3),
    S('pasear','Abre el mapa y salta a otra zona de la mani',s=>s.flags.salto),
    S('cruce1','Llega a la primera esquina',s=>s.route[1],s=>to(s,61,44)),
    S('tramo1','Haced algo en este tramo antes del cruce',s=>s.route[2],s=>to(s,121,62)),
    S('tramo2','Llega al cordón con la mani entera',s=>head(s)>=LEVELS.grande.cordon-5,s=>to(s,195,122)),
    S('cordon','Consigue que el cordón se abra',s=>s.open,s=>s.sitT/8),
    ...UNI(8),
    S('carga','Aguantad. Sentaos, ayudad, grabad',s=>s.final?.done,s=>s.final?s.final.t/24:0)
  ]
});
export const stage=s=>STAGES[s.level][s.stage]||null;
export function stages(s,dt){
  const st=stage(s);if(!st||s.ended)return;
  if(LEVELS[s.level].parar&&meta(s).pasada){end(s,'largo');return;}
  if(st.id==='unisono')s.hold=s.uni.share>=.75?s.hold+dt:Math.max(0,s.hold-dt*.4);
  if(st.id==='mitad')s.hold=s.uni.share>=.5?s.hold+dt:0;
  if(st.id==='carga'){
    const f=s.final;f.t+=dt;
    if(f.t>4&&!f.go){f.go=true;startCharge(s,18,true);}
    if(f.t>24&&!s.charge&&!s.ev){f.done=true;const l=s.people.filter(p=>p.role==='mani'),h=l.find(p=>p.hurt)||l.filter(p=>!p.kid&&p.id!==s.ctrl).sort((a,b)=>b.fear-a.fear)[0];if(h)s.ev={k:'after',id:h.id};else end(s,'final');}
    return;
  }
  relevo(s,st.need);
  if(!st.done(s))return;
  log(s,tr('[Conseguido] {text}.',{text:st.text}),'done');s.stage++;s.stageT=0;const n=stage(s);
  if(!n){end(s,LEVELS[s.level].cierre||(LEVELS[s.level].auto?'mision':'final'));return;}
  s.hold=0;n.enter?.(s);
  if(n.id==='duda'){const p=get(s,'felipe');if(p&&able(p)&&p.id!==s.ctrl){p.doubt=90;p.doubtWhy=who(p.id).fear;s.speech.push({id:p.id,text:who(p.id).fearText,t:9});log(s,tr('{name} duda. Acércate y escucha.',{name:p.name}),'bad');}}
  if(n.id==='carga'){s.final={t:0};const f=block(s,'familias');if(f&&f.on){f.on=false;f.in=false;f.safe=true;s.people=s.people.filter(p=>p.b!=='familias'||p.id===s.ctrl);log(s,tr('La cola saca a las familias por la calle lateral. Están a salvo.'),'goal');}log(s,tr('La plaza se queda quieta.'),'goal');}
}
export function end(s,why){
  if(s.ended)return;const st=s.stats,safe=block(s,'familias')?.safe?block(s,'familias').n:0,standing=total(s)+safe-st.hurt.filter(i=>!st.helped.includes(i)).length;
  const lost=st.hurt.filter(i=>!st.helped.includes(i)).length+st.arrested.length*(s.legal?.5:1),reach=(s.local+s.media)/2;let kind=why;
  if(why==='final')kind=lost<=3&&reach>=60?'oye':reach<30||lost>=12?'negro':'aguanta';
  const score=Math.max(0,Math.round(standing/Math.max(1,st.peak)*1000+Object.keys(s.deeds).length*45+st.faced.length*60+st.helped.length*35+st.rescued*30+s.local*5+s.media*5-lost*45-st.left.length*20-st.burned*40));
  s.ended={kind,score,standing,lost,reach:Math.round(reach)};s.charge=null;
}
export function fate(s,p){
  const st=s.stats,id=p.id;
  if(st.arrested.includes(id))return s.legal?tr('Salió esa misma noche, con asistencia legal.'):tr('Ha pasado la noche en comisaría.');
  if(st.hurt.includes(id))return st.helped.includes(id)?tr('Alguien le acompañó a casa.'):tr('Volvió a casa sin ayuda.');
  if(st.left.includes(id))return tr('Se fue antes de llegar. Ha escrito para preguntar.');
  if(s.desalojo?.salvadas.includes(id))return tr('Salió de allí del brazo de alguien.');
  if(p.faced)return tr('Se quedó hasta el final, con su miedo al lado.');return isActivist(p)?tr('Ya pregunta por la próxima.'):tr('Estuvo hasta el final.');
}
