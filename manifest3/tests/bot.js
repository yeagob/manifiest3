import * as G from '../src/sim.js';
import {get,lead,gap,block,able,holds,has,column,mine} from '../src/nucleo.js';
import {MOTIVES} from '../src/cast.js';
import {who} from '../src/gente.js';
import {act,actionsOf} from '../src/acciones.js';
import {sospecha} from '../src/infiltrado.js';
import {pasar,cercanos} from '../src/inventario.js';
import {stage} from '../src/etapas.js';
const M=Object.keys(MOTIVES);
const MIS={cartel:['cartel',p=>holds(p,'cartel')],pintada:['pintada',p=>holds(p,'spray')],panfletos:['panfletos',p=>holds(p,'panfleto')],tambor:['tambor',p=>holds(p,'tambor')],roda:['roda',p=>has(p,'capoeira')],gigantes:['gigantes',p=>has(p,'gigante')],teatro:['teatro',p=>has(p,'teatro')],poema:['poema',p=>holds(p,'poema')],
  clase:['clase',p=>has(p,'docente')],alumnado:['clase',p=>has(p,'docente')],tiza:['tiza',p=>holds(p,'tiza')],filas:['filas',p=>has(p,'orden'),'cola'],foto:['foto',p=>holds(p,'camara')],directo:['directo',p=>has(p,'directo')],micro:['micro',p=>has(p,'camion')]};
export const wise=(s,style='')=>{
  const e=s.ev||s.charla;if(!e)return -1;
  if(e.k==='argue')return M.indexOf(who(e.car||e.id).motive);
  if(e.k==='calm')return e.opts.indexOf(get(s,e.id).doubtWhy);
  if(e.k==='charla')return s.infil.mirada?.t===s.time?(sospecha(s,{id:e.id}).seguro&&e.id===s.infil.id?2:0):sospecha(s,{id:e.id}).seguro&&e.id===s.infil.id?2:1;
  if(e.k==='cruce')return e.i===1?(style==='desvio'||style==='fuego'?1:0):({desvio:2,fuego:1})[style]??0;
  return 0;
};
export function bot(s,style='calma',max=900,until=()=>false){
  const trace=[];let last=-1;
  while(!s.ended&&s.time<max&&!until(s)){
    if(s.stage!==last){last=s.stage;trace.push([stage(s)?.id,Math.round(s.time),column(s).reduce((n,b)=>n+b.n,0),Math.round(s.tension)]);}
    if(s.charla?.k==='dialogo'){G.dejar(s);continue;}
    if(s.ev||s.charla){G.answer(s,wise(s,style));continue;}
    let inp={x:0,y:0};const a=lead(s),id=stage(s)?.id,beat=s.tick%45===0,h=block(s,'cabeza');
    if(!a||s.talk||a.act){G.step(s);continue;}
    const go=(t,r=1.5)=>{const q=lead(s);if(gap(t,q)<r)return true;inp={x:t.x-q.x,y:(t.y-q.y)*1.6,run:true};return false;};
    const be=f=>{const q=lead(s),p=s.people.filter(p=>able(p)&&mine(s,p)&&f(p)).sort((p,r)=>Math.abs(p.x-q.x)-Math.abs(r.x-q.x))[0];if(p&&p.id!==s.ctrl)G.takeControl(s,p.id);return p||null;};
    const zone=k=>{const b=block(s,k);if(b?.on&&!(b.in&&Math.abs(lead(s).x-b.x)<b.len+6))G.jumpTo(s,k);return !!b?.on;};
    const rows=(k,n)=>{const l=column(s).slice(0,n),b=l[Math.floor(s.time/1.5)%l.length];if(b.st!=='sienta'&&G.jumpTo(s,b.id))G.grito(s,k);};
    const doubt=style==='frio'||style==='nada'?null:s.people.find(p=>p.doubt>0&&Math.abs(p.x-a.x)<20),fallen=s.people.find(p=>p.hurt&&!p.helped&&p.role==='mani'&&Math.abs(p.x-a.x)<16);
    if(['tramo1','tramo2','plaza','cruce1','salida'].includes(id)&&!s.pace&&!s.charge){if(beat){G.jumpTo(s,'cabeza');G.grito(s,'vamos');}}
    else if(s.cut){if(beat){G.jumpTo(s,s.cut.b);G.grito(s,'vamos');}}
    else if(doubt&&id!=='carga'){if(go(doubt,2))G.interact(s);}
    else if(fallen&&style!=='frio'&&style!=='nada'&&(id!=='carga'||!s.charge||column(s).slice(0,4).every(b=>b.st==='sienta'))){if(go(fallen))G.interact(s);}
    else if(id==='andar')go(get(s,'monica'),1.4);
    else if(id==='hablar'){if(beat)G.interact(s);}
    else if(id==='cantar'){if(beat&&!s.cancion)G.grito(s,'consigna');}
    else if(id==='megafono'){if(beat){be(p=>holds(p,'megafono'));G.grito(s,'consigna');}}
    else if(id==='parar'){if(beat)G.grito(s,'parad');}
    else if(id==='llegar'){if(beat&&style!=='callado'&&h.x>30&&!h.chant)G.grito(s,'consigna');}
    else if(id==='llevar'){if(beat)G.cycle(s);}
    else if(id==='vamos'){if(beat)G.grito(s,'vamos');}
    else if(id==='gente'){if(beat){be(p=>p.b==='cabeza'&&G.leads(p));G.gente(s,'venid');}}
    else if(id==='bailar'){if(beat){be(p=>holds(p,'musica'));act(s,holds(lead(s),'musica')?'musica':'bailar',lead(s));}}
    else if(id==='mural'){zone('vecindario');const p=be(p=>holds(p,'spray'));if(p&&go({x:s.walls[0].x,y:-2.9},.8))act(s,'mural',p);}
    else if(id==='sumar'){const p=s.people.filter(p=>p.role==='calle'&&s.time-p.talkAt>6).sort((p,q)=>gap(p,a)-gap(q,a))[0];if(p&&go({x:p.x,y:p.y+.4},1.3))G.interact(s);}
    else if(id==='pasear'){G.jumpTo(s,'sindicato');s.flags.salto=true;}
    else if(id==='unisono'){if(beat&&s.uni.share<.75){
      const cam=column(s).find(b=>b.kind==='sindicato'),t=column(s).filter(b=>b.chant!=='¡SE NOS OYE!'&&b.kind!=='cabeza');
      if(cam){if(s.waves.length||s.time-(s.lanzada??-99)<9){G.step(s);continue;}G.jumpTo(s,cam.id);const p=be(p=>has(p,'camion')&&p.b===cam.id);if(p&&!p.micro)act(s,'micro',p);else if(p&&G.grito(s,'consigna',G.chants(s).length-1))s.lanzada=s.time;}
      else if(t.length){G.jumpTo(s,t[0].id);G.grito(s,'consigna',G.chants(s).length-1);}
    }}
    else if(id==='tramo1'||id==='tramo2'){
      if(s.traffic>0&&h.x>s.gate-7){zone('cabeza');if(go({x:s.gate-3,y:3},4))act(s,'parar',lead(s));}
      else if(beat){
        for(const c of ['sindicato','asesoria',...(style==='fuego'?['colectivo']:[]),'radio'])G.call(s,c);
        const n=Math.floor(s.time/6)%5,seg=G.goalNow(s);
        if(n===0){zone('vecindario');be(p=>holds(p,'cacerola'));act(s,'cacerola',lead(s));}
        if(n===1&&zone('artistas')){be(p=>has(p,'teatro'));act(s,'teatro',lead(s));}
        if(n===2){zone('cabeza');be(p=>holds(p,'camara'));act(s,'foto',lead(s));}
        if(n===3&&style==='fuego'&&zone('tapados')){be(p=>holds(p,'mechero')&&p.activism>=70);act(s,'fuego',lead(s));}
        if(n===4){zone('vecindario');be(p=>has(p,'directo'));if(!s.live)act(s,'directo',lead(s));}
        if(n===3&&style!=='fuego'&&seg[0]<seg[1]){zone('vecindario');be(p=>holds(p,'panfleto'));act(s,'panfletos',lead(s));}
      }
      const w=actionsOf(s,lead(s)).find(q=>['cartel','panfletos','pintada'].includes(q.id));
      if(id==='tramo1'&&w&&s.time%20<10){if(w.dis)inp={x:.6,y:-1};else act(s,w.id,lead(s));}
    }
    else if(id==='cordon'){
      if(style==='sentada'||style==='fuego'){if(beat&&s.sitT<=0)rows('sentaos',6);}
      else {zone('cabeza');const f=s.npcs.find(n=>n.id==='ferrer');if(go(f,2.4)&&beat)G.interact(s);}
    }
    else if(MIS[id]&&beat){const [acc,f,z]=MIS[id];if(z)zone(z);const p=be(f);if(!p){}else if(['cartel','pintada','panfletos'].includes(acc)&&p.y>-1.6){inp={x:0,y:-1};s.walk=30;}else act(s,acc,p);}
    else if(['cartel','pintada','panfletos'].includes(id))inp=lead(s).y>-1.6?{x:.05,y:-1}:{x:.9,y:0};
    else if(id==='pasar'&&beat){const q=lead(s),k=q.items.find(k=>['cartel','panfleto','pancarta','cacerola','spray','bandera'].includes(k));if(k){const c=cercanos(s,k)[0];if(c)pasar(s,k,c.id);}else be(p=>p.items.some(k=>['cartel','panfleto','pancarta','cacerola'].includes(k)));}
    else if(id==='consigna'&&beat)G.grito(s,'consigna',0);
    else if(id==='mitad'&&beat){const t=column(s).filter(b=>b.chant!=='¡SE NOS OYE!');G.grito(s,'consigna',G.chants(s).length-1);}
    else if(id==='eco'&&beat){const n=Math.floor(s.time/12)%2;be(p=>has(p,n?'gigante':'teatro'));act(s,n?'gigantes':'teatro',lead(s));}
    else if(id==='juntas'&&beat){zone('cola');G.grito(s,'vamos');}
    else if(id==='infiltrado'){const p=get(s,s.infil.id);if(p&&go(p,.5)&&beat)G.interact(s,p.id);}
    else if(id==='calma'&&beat){G.grito(s,'sentaos');}
    else if(id==='entrar'&&beat)G.grito(s,'vamos');
    else if(id==='barricada'&&beat){if(!G.following(s))G.gente(s,'venid');const o=s.objects.filter(o=>o.k==='contenedor').sort((p,q)=>Math.abs(p.x-a.x)-Math.abs(q.x-a.x))[0];s.go=o;act(s,'barricada',lead(s));}
    else if(id==='barricada'&&s.go)go({x:s.go.x,y:1.6},1.4);
    else if(id==='pitada'){const c=s.cars.filter(c=>!c.honk&&s.time-(c.talkAt??-9)>6).sort((p,q)=>Math.abs(p.x-a.x)-Math.abs(q.x-a.x))[0];if(c&&go({x:c.x,y:1.2},2))G.interact(s);}
    else if(s.desalojo&&style!=='nada'){if(beat&&!G.following(s))G.gente(s,'venid');if(go({x:53,y:2.2},2)&&beat&&!s.cancion)G.grito(s,'consigna');}
    else if(id==='carga'&&beat&&s.final.go&&style!=='nada')rows('sentaos',4);
    G.step(s,inp);
  }
  return trace;
}
