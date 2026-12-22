// The only clock is the fixed simulation tick. Cameras and menus never own a person.
import {
  MAP, RULES, leader, followers, crowdIn, standing, inSquare, phase, busy, angleToward, lineZ,
  clamp, dist, journal, beginGait, finishGait, move, go, separate, constrain
} from './route.js';
import {PHONES, narrative, startDispersal, runDispersal} from './story.js';
export * from './route.js';
export * from './story.js';

const names = [
  'Eli','Marcos','Mónica','Manuel','Inés','Luis','Elsa','Nico','Mar','Pau','Lidia','Darío',
  'Julia','Tomás','Nora','Roc','Eva','Nil','Ale','Cris','Rafa','Luz','Joan','Ada','Lola',
  'Amir','Lina','Toni','Sira','Júlia','Olga','Carla','Jairo','Pablo','Sara','Lila','Abel',
  'Simón','Rita','Pilar','Mario','Olívia','Álex','Jan','Nai','Isma','Mina','Teo','Yuri',
  'Leire','Aleix','Mauro','Lucía','Isa','Dani','Juan','Alba','Lara','Toni','Blanca'
];
const jobs = ['tipógrafa','músico','librera','impresor','vecina','maestro','estudiante','repartidor','florista','librero','fotógrafa','vecino'];
const first = [
  [0,93],[-1.95,93.7],[1.9,93.55],[-3.4,92.75],
  [1.35,90.45],[-1.5,89.5],[-5.4,90.7],[4.3,88.3],[6.4,90.2],[-2.9,86.3],
  [4,84],[1,81.5],[-5.6,82.5],[7.4,82.4],[-3.6,77.75],[3.3,76.15],
  [0,72.8],[-7,70.2],[4.1,65.8],[-2,63.3],[2.5,60],[-7.8,58.8],[-6.3,56.2],[-1.2,54.2],
  [2.4,52.5],[-3.5,49],[4.4,46],[-.65,44],[-8,39],[7.7,40],
  [-7,36],[7.6,32],[-7,30],[7,28],[7.6,24],[-8,23],
  [7.6,18.8],[-6.2,15.9],[-6.9,11],[8.2,9.3],[6.9,7.4],[-8.9,4.4],
  [-2.4,2.4],[2.3,1.3],[4,-4.4],[-6,-6.5],
  [5.4,-23.3],[-1.8,-20.4],[-6,-26],[4.6,-31],[-5.2,-34],
  [8.2,-37.4],[2,-41],[-4,-44],[5.3,-45],[-7.8,-49],[8.5,-50]
];
const social = [[4,5],[6,9],[7,8],[11,12],[13,15],[16,19],[18,21],[20,23],[24,27],[26,29],[30,31],[34,40],[35,37],[38,28],[42,43],[46,47],[52,53],[54,56]];
const buddyId = id => {
  const pair = social.find(pair => pair.includes(id));
  return pair ? pair[0] + pair[1] - id : null;
};
export const traits = ['Le mueve la música','Prefiere conversar','Se anima en compañía'];

function person(id, x, z, joined = false){
  return {
    id, name:names[id] || ('Vecino ' + id), job:jobs[id % jobs.length], x, z, ox:x, oz:z,
    joined, mode:joined ? 'follow' : 'walk', energy:78 + (id * 19) % 23, heat:0,
    trait:id % 3, friend:buddyId(id), walk:0, v:0, gait:0, angle:joined ? 0 : (id % 2 ? Math.PI : 0),
    target:null, approach:null, rest:(id * .19) % 2.45, visits:0, sign:joined && id !== 1,
    side:x < 0 ? -1 : 1, joinedAt:joined ? 0 : -1, away:false
  };
}

export function fresh(){
  const people = first.map(([x,z],i) => person(i,x,z,i < 4));
  return {
    ...narrative(), version:RULES.version, people, controlled:0, time:0, elapsed:0,
    farthest:MAP.start, morale:62, awareness:8, media:0, hold:0, beat:false,
    contacts:[false,false,false,false], rallied:false, won:false, over:false, unlimited:false,
    links:[], news:[], joinedCount:4, selected:[], walking:0, stamp:0, paused:false
  };
}

export function nearby(s, limit = RULES.talk){
  let min = limit, best = null;
  const a = leader(s);
  for(const b of s.people){
    if(b.joined || b.away || b.z < lineZ(s)) continue;
    const d = dist(a,b);
    if(d < min){ min = d; best = b; }
  }
  return best;
}

function join(s, b, by, how){
  if(!b || b.joined || b.away || b.z < lineZ(s)) return;
  b.joined = true;
  b.mode = 'follow';
  b.target = null;
  b.heat = 0;
  b.joinedAt = s.time;
  b.sign = b.id % 3 !== 1;
  s.joinedCount++;
  s.morale = clamp(s.morale + 2, 0, 100);
  s.awareness = clamp(s.awareness + 3, 0, 100);
  s.links.push({from:by.id, to:b.id, life:1.75});
  if(how === 'pair') journal(s, by.name + ' se une con ' + b.name + '.', 'join');
  else if(how === 'song') journal(s, b.name + ' reconoce el ritmo y se une.', 'join');
  else journal(s, b.name + ' se ha unido a la marcha.', 'join');
}

export function talk(s,id=null){
  if(busy(s)) return false;
  const a = leader(s), b = id === null ? nearby(s) : s.people[id];
  if(!b || b.joined || b.away || b.z < lineZ(s)){
    journal(s, 'Acércate a alguien con el símbolo + para hablar.');
    return false;
  }
  if(s.rallied) regroup(s, true);
  if(dist(a,b) > RULES.talk){
    a.approach = b.id;
    a.target = {x:b.x,z:b.z};
    a.mode = 'move';
    return true;
  }
  a.target = null;
  a.approach = null;
  a.mode = 'follow';
  a.energy = clamp(a.energy - 2, 0, 100);
  join(s, b, a, 'talk');
  const friend = b.friend !== null ? s.people[b.friend] : null;
  if(friend && !friend.joined && dist(b,friend) < 8.7) join(s, friend, b, 'pair');
  return true;
}

export function radio(s){
  if(busy(s)) return;
  s.beat = !s.beat;
  journal(s, s.beat ? 'La batucada atrae al barrio.' : 'La batucada descansa. El grupo recupera energía.', s.beat ? 'song' : 'info');
}

export function call(s){
  if(busy(s)) return false;
  const i = phase(s);
  if(s.contacts[i]) return false;
  s.contacts[i] = true;
  if(i === 0){
    for(const [j,n] of ['Lía','Leo','Ana'].entries()){
      const p = person(s.people.length,-10.9+j*.75,89.9+j*1.35,true);
      p.job = 'turno de tarde'; p.name = n; p.joinedAt = s.time;
      s.people.push(p);
      s.joinedCount++;
      s.links.push({from:s.controlled,to:p.id,life:1.35});
    }
    s.morale = clamp(s.morale + 7, 0, 100);
    s.awareness = clamp(s.awareness + 7, 0, 100);
  } else if(i === 1){
    s.media = clamp(s.media + 20, 0, 100);
  } else if(i === 2){
    s.trust = clamp(s.trust + 10, 0, 100);
  } else {
    s.media = clamp(s.media + 12, 0, 100);
  }
  journal(s, PHONES[i].done, 'phone');
  return true;
}

export function command(s,ids,x,z){
  if(busy(s) || !Number.isFinite(x+z)) return;
  const group = ids.length ? ids.map(id=>s.people[id]).filter(p=>p?.joined) : followers(s);
  if(!group.length) return;
  if(s.rallied) regroup(s,true);
  const home = Math.abs(x) <= MAP.half && z <= MAP.plaza;
  if(home){ x=clamp(x,-5,5); z=clamp(z,-54,-48); }
  const includeLead = group.some(b=>b.id===s.controlled);
  const slots = Math.min(6,Math.ceil(Math.sqrt(group.length)*1.3));
  let i=0;
  for(const b of group){
    const u=b.id===s.controlled;
    const dx=u?0:(i%slots-(Math.min(slots,group.length)-1)/2)*1.55,dz=u?0:(Math.floor(i/slots)+1)*1.3;
    b.target = {x:clamp(x+dx,MAP.left+.1,MAP.right-.1),z:clamp(z+dz,MAP.north+.25,home?MAP.plaza-.4:MAP.south-.25)};
    constrain(b.target,MAP.north);
    if(!u) i++;
    b.approach = null;
    b.mode = 'move';
    b.resume = includeLead ? 'follow' : 'station';
  }
  journal(s, group.length+' en marcha '+(home?'hacia el Ayuntamiento.':'hacia el punto marcado.'), 'order');
}

export function regroup(s,silent=false){
  if(busy(s)) return;
  for(const p of s.people) if(p.joined){
    p.mode='follow'; p.target=null; p.approach=null; p.resume='follow';
  }
  s.selected=[];
  s.rallied=false;
  s.hold=0;
  if(!silent) journal(s, 'El grupo vuelve a seguir a '+leader(s).name+'.');
}

export function takeControl(s,id){
  const p=s.people[id];
  if(busy(s)||!p?.joined) return false;
  s.controlled=id;
  regroup(s,true);
  journal(s,'Ahora caminas como '+p.name+'.','order');
  return true;
}

export function protest(s){
  if(busy(s)) return false;
  if(s.rallied){regroup(s);return false;}
  if(!s.route || !inSquare(leader(s))){
    journal(s,'Entra en la plaza del Ayuntamiento para alzar las pancartas.');
    return false;
  }
  if(s.joinedCount < RULES.goal){
    journal(s,'Faltan voces. Habla con el barrio o pon música en la plaza.');
    return false;
  }
  s.rallied=true;
  s.dancing=false;
  let i=0;
  for(const p of s.people){
    if(!p.joined) continue;
    const row=Math.floor(i/7),lane=i%7-3;
    p.target=inSquare(p)?null:{x:clamp(lane*1.75,-8,8),z:clamp(-50+row*1.65,-53,-43)};
    p.approach=null;p.sign=true;p.mode=p.target?'jog':'protest';i++;
  }
  journal(s,'¡Pancartas arriba! Ocho segundos sin moveros.','order');
  return true;
}

function passers(s,a,p,dt,minZ){
  const d=dist(p,a);
  if(p.away){
    if(dist(p,{x:p.ox,z:p.oz})>.25) move(p,p.ox,p.oz,1.45,dt,MAP.north);
    return;
  }
  const attracted=(s.beat||s.dancing) && d<RULES.music && s.joinedCount<RULES.musicLimit && p.z>=minZ && !s.rallied;
  if(attracted){
    const ratio=[.84,.18,.39][p.trait]*(s.beat?1:.52)*(s.dancing?1.18:1);
    p.heat+=dt*ratio;
    if(p.heat>=1){join(s,p,a,'song');return;}
    p.angle=angleToward(p.angle,Math.atan2(a.x-p.x,p.z-a.z),dt*6);
    return;
  }
  p.heat=Math.max(0,p.heat-dt*.17);
  if(d<3.65){
    p.angle=angleToward(p.angle,Math.atan2(a.x-p.x,p.z-a.z),dt*6);
    return;
  }
  if(p.rest>0){p.rest-=dt;return;}
  if(!p.target){
    p.visits++;
    const t=p.visits*2.35+p.id*8.15;
    p.target={x:p.ox+2.35*Math.sin(t),z:p.oz+2.5*Math.cos(t*.72)};
    constrain(p.target,MAP.north);
  }
  move(p,p.target.x,p.target.z,1.15,dt,MAP.north);
  if(dist(p,p.target)<.26){p.target=null;p.rest=1.5+(p.id%5)*.49;}
}

function routeEvents(s,a){
  const old=phase(s);
  s.farthest=Math.min(s.farthest,a.z);
  if(phase(s)!==old) journal(s,['','La radio del barrio te escribe.','La asociación vecinal ofrece apoyo.','Ya puedes emitir desde la plaza.'][phase(s)],'phase');
  if(!s.marketSeen && a.z<=MAP.market){
    s.marketSeen=true;
    journal(s,'Mercado. Abre Acciones para dejar tu huella aquí.','phase');
  }
  if(!s.split && a.z<=MAP.bandstand){
    s.split=a.x<0?'books':'music';
    if(s.split==='books'){
      s.awareness=clamp(s.awareness+10,0,100);
      journal(s,'En la feria del libro leen vuestro manifiesto. +10 conciencia.','join');
    }else{
      s.morale=clamp(s.morale+10,0,100);
      journal(s,'Los músicos os acompañan por la derecha. +10 ambiente.','song');
    }
  }
  if(!s.route && a.z<=MAP.trigger){
    s.event='line';
    s.beat=false;
    s.dancing=false;
    journal(s,'El cordón cierra la avenida. La marcha se detiene.','hush');
  }
}

export function tick(s,dt=RULES.dt,input={x:0,z:0}){
  if(s.over||s.paused||s.event) return;
  const a=leader(s);
  s.time+=dt;
  if(s.cinematic){runDispersal(s,dt);return;}
  if(s.opening>0){
    s.opening=Math.max(0,s.opening-dt);
    for(const p of s.people){beginGait(p);finishGait(p,dt);}
    if(s.opening===0) journal(s,'La avenida se abre. El Ayuntamiento está al fondo.','phase');
    return;
  }
  s.elapsed+=dt;
  if(!s.unlimited&&s.elapsed>=RULES.limit){s.over=true;s.won=false;return;}
  const minZ=lineZ(s);
  for(const p of s.people) beginGait(p);
  const driving=Math.hypot(input.x,input.z)>.1;
  if(driving&&s.rallied) regroup(s,true);
  if(driving){a.target=null;a.approach=null;a.mode='follow';}
  const stride=3.45*(input.run?1.38:1);
  const troops=followers(s);
  if((s.beat||s.dancing)&&a.energy<4){
    s.beat=false;s.dancing=false;
    journal(s,'La música se detiene para recobrar fuerzas.');
  }
  if(a.approach!==null){
    const b=s.people[a.approach];
    if(b&&!b.joined&&!b.away&&b.z>=minZ){
      a.target={x:b.x,z:b.z};
      if(dist(a,b)<RULES.talk*.76) talk(s,b.id);
    }else{a.approach=null;a.target=null;}
  }
  if(driving) move(a,a.x+input.x*10,a.z+input.z*10,stride,dt,minZ);
  else if(a.target) go(a,stride,dt,minZ);
  if(!driving&&!a.target&&a.mode!=='protest') a.angle=angleToward(a.angle,0,dt*3);
  let index=0;
  for(const p of troops){
    if(p.mode==='protest') p.angle=angleToward(p.angle,0,dt*4);
    else if(p.id!==a.id){
      if(p.target) go(p,4.55*(.76+p.energy*.003),dt,minZ);
      else if(p.mode==='follow'){
        const lane=index%5,row=Math.floor(index/5);
        const fx=a.x+[-1.7,1.7,-3.3,3.3,0][lane]+Math.sin(p.id*81)*.22;
        const fz=a.z+1.25+row*1.42+(lane===4?.65:0)+Math.cos(p.id*19)*.17;
        const dest={x:fx,z:fz};
        constrain(dest,minZ);
        const gap=dist(p,dest);
        const speed=Math.min(5.35,Math.max(1.45,.95*gap+1.8))*(.84+p.energy*.0028);
        if(gap>.35) move(p,dest.x,dest.z,speed,dt,minZ);
        else p.angle=angleToward(p.angle,0,dt*4);
        index++;
      }
    }
  }
  for(const p of s.people) if(!p.joined) passers(s,a,p,dt,minZ);
  separate(s.people,a,minZ);
  for(const p of s.people){
    finishGait(p,dt);
    if(!p.joined) continue;
    const drain=(p.v>.1?.45:-1.42)+(s.beat?(p===a?1.48:.47):0)+(s.dancing?.9:0)+(p.mode==='protest'?.27:0);
    p.energy=clamp(p.energy-dt*drain,0,100);
  }
  s.walking+=dt*a.v;
  for(const link of s.links) link.life-=dt;
  s.links=s.links.filter(link=>link.life>0);
  const stance=standing(s).length;
  const together=troops.filter(p=>dist(p,a)<10).length/troops.length;
  s.morale=clamp(s.morale+dt*((s.beat?.87:-.12)+.54*(together-.65)+(stance>5?.6:0)+(s.dancing?.8:0)),0,100);
  s.awareness=clamp(s.awareness+dt*(troops.length*.013+(s.beat?.33:0)),0,100);
  s.media=clamp(s.media+dt*((s.beat?.11:0)+stance*.12*(1+Number(s.contacts[1])+Number(s.contacts[3]))),0,100);
  s.hold=stance>=RULES.goal?Math.min(RULES.hold,s.hold+dt):0;
  routeEvents(s,a);
  if(s.hold>=RULES.hold) startDispersal(s);
}

export function save(s){
  return JSON.stringify({...s,selected:[],links:[],paused:false});
}

export function load(str){
  try{
    const s=JSON.parse(str);
    if(!s||s.version!==RULES.version||!Array.isArray(s.people)||s.people.length<first.length||
      s.people.length>first.length+3||!s.people[s.controlled]?.joined||s.over||
      !Array.isArray(s.contacts)||s.contacts.length!==4||!Array.isArray(s.news)||
      !['','line','aftermath'].includes(s.event)||!['','quiet','shout'].includes(s.route)||
      ![s.time,s.morale,s.awareness,s.media,s.hold,s.elapsed,s.farthest,s.opening,s.codaTime,s.trust,s.tension].every(Number.isFinite)) return null;
    if(!s.people.every((p,i)=>p.id===i&&typeof p.name==='string'&&typeof p.job==='string'&&
      [p.x,p.z,p.energy,p.angle,p.walk,p.gait].every(Number.isFinite)&&(!p.target||Number.isFinite(p.target.x+p.target.z))&&
      p.x>=MAP.left&&p.x<=MAP.right&&p.z>=MAP.north&&p.z<=MAP.south)) return null;
    s.selected=[];s.links=[];s.paused=false;s.joinedCount=followers(s).length;
    return s;
  }catch{return null;}
}