// The simulation is independent of Three, the DOM, audio, and the wall clock.
// All world distances are metres. Positive z points towards the print shop.
export const MAP = Object.freeze({left:-11.6,right:11.6,north:-33,south:32, gate:14, plaza:-19, centre:-27, half:10.4});
export const RULES = Object.freeze({goal:10,hold:8,limit:210,dt:1/30,talk:4.4,music:7.8,version:1});
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const inside=(a)=>a.z<=MAP.plaza && a.z>=MAP.north && Math.abs(a.x)<=MAP.half;
export const inSquare=inside;
export const leader=s=>s.people[s.controlled];
export const followers=s=>s.people.filter(a=>a.joined);
export const phase=s=>s.farthest<=MAP.plaza?2:s.farthest<=MAP.gate?1:0;
export const PHONES=[
  {from:'Taller de impresión',title:'Avisar al turno de tarde',text:'Lía, Leo y Ana saldrán del taller para unirse al grupo. Su llegada también da ánimos a quienes ya están aquí.',button:'Llamar a tres compañeros',done:'El turno de tarde viene de camino.'},
  {from:'Radio del barrio',title:'Contar por dónde vais',text:'Una periodista cubrirá vuestra llegada a la plaza. Si ve las pancartas en alto, la marcha también se oirá fuera del barrio.',button:'Invitar a la radio',done:'La periodista os espera en la plaza.'},
  {from:'Canal de la imprenta',title:'Abrir una emisión en directo',text:'La plaza podrá verse desde todo el barrio. La repercusión crecerá más rápido mientras mantengáis la concentración.',button:'Empezar el directo',done:'La asamblea se está transmitiendo.'}
];
const names=['Eli','Marcos','Mónica','Manuel','Inés','Luis','Elsa','Nico','Mar','Pau','Lidia','Darío','Julia','Tomás','Nora','Roc','Eva','Nil','Leo','Cris','Rafa','Luz','Joan','Ada','Lola','Amir','Lina','Toni','Sira','Júlia','Olga','Carla','Jairo','Pablo','Sara','Lila','Abel','Simón','Rita','Pilar','Mario','Olívia','Álex','Jan','Nai','Isma','Mina','Teo'];
const jobs=['tipógrafa','músico','librera','impresor','vecina','maestro','estudiante','repartidor','florista','librero','fotógrafa','vecino'];
const first=[
 [0,23],[-1.95,23.7],[1.9,23.55],[-3.4,22.75],
 [1.35,20.45],[-1.5,19.5],[-5.4,20.7],[4.3,18.3],[6.4,20.2],[-2.9,16.3],
 [4,14],[1,11.5],[-5.6,12.5],[7.4,12.4],[-3.6,8.75],[3.3,7.15],[0,3.8],[-7,1],
 [4.1,-.8],[-2,1.3],[2.5,-4],[7.8,-6.8],[-6.3,-4.2],[-1.2,-8.25],
 [2.4,-12.5],[-3.5,-12],[4.4,-16.3],[-.65,-17.2],[-8,-17.8],[5.7,-21.5],
 [-5,-23.9],[2.1,-24.3],[-2,-28],[7,-28],[8.6,6.3],[-8,21.4],
 [7.6,26.8],[-6.2,25.9],[-6.9,-12],[8.2,-1.3],[6.9,10.4],[-8.9,6.4]
];
const social=[[4,5],[6,9],[7,8],[11,12],[13,15],[16,19],[18,21],[20,23],[24,27],[26,29],[30,31],[34,40],[35,37],[38,28],[39,17]];
const buddyId=id=>{const pair=social.find(pair=>pair.includes(id));return pair?pair[0]+pair[1]-id:null;};
export const traits=['Le mueve la música','Prefiere conversar','Se anima en compañía'];
function person(id,x,z,joined=false){
 return {id,name:names[id]??('Vecino '+id),job:jobs[id%jobs.length],x,z,ox:x,oz:z,joined,mode:joined?'follow':'walk',energy:78+(id*19)%23,heat:0,trait:id%3,friend:buddyId(id),walk:0,v:0,angle:joined?0:(id%2?Math.PI:0),target:null,approach:null,rest:0,sign:joined&&id!==1,joinedAt:joined?0:-1};
}
export function fresh(){
 const people=first.map(([x,z],i)=>person(i,x,z,i<4));
 return {version:RULES.version,people,controlled:0,time:0,elapsed:0,farthest:23,morale:62,awareness:8,media:0,hold:0,beat:false,contacts:[false,false,false],rallied:false,won:false,over:false,unlimited:false,links:[],news:[],joinedCount:4,ordered:0,selected:[],walking:0,stamp:0,callCooldown:0,lastCall:-1,lastSong:-1,paused:false};
}
export const selectedPeople=s=>s.people.filter(a=>a.joined&&s.selected.includes(a.id));
export const crowdIn=s=>s.people.filter(a=>a.joined&&inside(a));
export const standing=s=>s.people.filter(a=>a.joined&&a.mode==='protest'&&a.v<.28&&inside(a));
export function journal(s,text,kind='info'){
 s.news.unshift({id:++s.stamp,time:s.time,text,kind});if(s.news.length>7)s.news.length=7;
}
export function nearby(s,limit=RULES.talk){
 let min=limit,best=null;const a=leader(s);
 for(const b of s.people){if(b.joined)continue;const d=dist(a,b);if(d<min){min=d;best=b;}}
 return best;
}
function join(s,b,by,how){
 if(!b||b.joined)return;
 b.joined=true;b.mode='follow';b.target=null;b.heat=0;b.joinedAt=s.time;b.sign=b.id%3!==1;
 s.joinedCount++;s.morale=clamp(s.morale+2,0,100);s.awareness=clamp(s.awareness+3,0,100);
 s.links.push({from:by.id,to:b.id,life:1.75});
 if(how==='pair')journal(s,by.name+' se une con '+b.name+'.','join');
 else if(how==='song')journal(s,b.name+' reconoce la canción y se une.','join');
 else journal(s,b.name+' se ha unido a la marcha.','join');
}
export function talk(s,id=null){
 const a=leader(s),b=id===null?nearby(s):s.people[id];
 if(s.over||!b||b.joined){journal(s,'Acércate a alguien con el símbolo + para hablar.');return false;}
 if(dist(a,b)>RULES.talk){a.approach=b.id;a.target={x:b.x,z:b.z};a.mode='move';return true;}
 a.target=null;a.approach=null;a.mode='follow';
 a.energy=clamp(a.energy-2,10,100);
 join(s,b,a,'talk');
 const friend=b.friend!==null?s.people[b.friend]:null;
 if(friend&&!friend.joined&&dist(b,friend)<8.7)join(s,friend,b,'pair');
 return true;
}
export function radio(s){
 if(s.over)return;
 s.beat=!s.beat;s.lastSong=s.time;
 journal(s,s.beat?'Suena la batucada. Quien reconoce el ritmo se acerca.':'La batucada descansa. El grupo recupera energía.',s.beat?'song':'info');
}
export function call(s){
 if(s.over)return false;
 const i=phase(s);if(s.contacts[i])return false;
 s.contacts[i]=true;
 if(i===0){
  for(const [j,n] of ['Lía','Leo','Ana'].entries()){
   const p=person(s.people.length,-10.9+j*.75,19.9+j*1.35,true);
   p.job='turno de tarde';p.name=n;p.joinedAt=s.time;s.people.push(p);s.joinedCount++;
   s.links.push({from:s.controlled,to:p.id,life:1.35});
  }
  s.morale=clamp(s.morale+7,0,100);s.awareness=clamp(s.awareness+7,0,100);
 } else if(i===1){s.media=clamp(s.media+20,0,100);}
 else {s.media=clamp(s.media+12,0,100);}
 journal(s,PHONES[i].done,'phone');return true;
}
export function command(s,ids,x,z){
 if(s.over||!Number.isFinite(x+z))return;
 const group=ids.length?ids.map(id=>s.people[id]).filter(p=>p?.joined):followers(s);
 const home=x>=-MAP.half&&x<=MAP.half&&z<=MAP.plaza;
 if(home){x=clamp(x,-5,5);z=clamp(z,-30,-24);}
 const includeLead=group.some(b=>b.id===s.controlled);
 const slots=Math.min(6,Math.ceil(Math.sqrt(group.length)*1.3));
 let i=0;
 for(const b of group){
  const u=b.id===s.controlled;
  const dx=u?0:(i%slots-(Math.min(slots,group.length)-1)/2)*1.55,dz=u?0:(Math.floor(i/slots)+1)*1.3;
  b.target={x:clamp(x+dx,MAP.left+.1,MAP.right-.1),z:clamp(z+dz,MAP.north+.25,home?MAP.plaza-.4:MAP.south-.25)};
  if(!u)i++;
  b.approach=null;b.mode='move';b.resume=includeLead?'follow':'station';
 }
 s.ordered++;journal(s,group.length+' en marcha '+(home?'hacia el Ministerio.':'hacia el punto marcado.'),'order');
}
export function regroup(s,silent=false){
 if(s.over)return;
 for(const p of s.people)if(p.joined){p.mode='follow';p.target=null;p.approach=null;p.resume='follow';}
 s.selected=[];s.rallied=false;
 if(!silent)journal(s,'El grupo vuelve a seguir a '+leader(s).name+'.');
}
export function takeControl(s,id){
 const p=s.people[id];if(s.over||!p?.joined)return false;s.controlled=id;
 regroup(s,true);journal(s,'Ahora caminas como '+p.name+'.','order');return true;
}
export function protest(s){
 if(s.over)return false;
 if(!inside(leader(s))&&crowdIn(s).length===0){journal(s,'Llega a la plaza marcada frente al Ministerio.'); return false;}
 if(s.rallied){regroup(s);return false;}
 s.rallied=true;
 let i=0;
 for(const p of s.people){
  if(!p.joined)continue;
  const controlled=p.id===s.controlled;
  const row=Math.floor(i/7);const lane=(i%7===0?0:Math.ceil((i%7)/2)*(i%2===0?-1:1));
  p.target=inside(p)?null:{x:clamp(lane*1.55,-8,8),z:clamp(-25+row*1.45,-31,-20.3)};
  p.approach=null;p.sign=true;p.mode=p.target?'jog':'protest';if(!controlled)i++;
 }
 journal(s,'¡Pancartas arriba! Mantén unidas a diez personas durante ocho segundos.','order');return true;
}
export function tick(s,dt=RULES.dt,input={x:0,z:0}){
 if(s.over||s.paused)return;
 const a=leader(s);s.time+=dt;s.elapsed+=dt;
 if(!s.unlimited&&s.elapsed>=RULES.limit){s.over=true;s.won=false;return;}
 const driving=Math.hypot(input.x,input.z)>.1;
 if(driving&&s.rallied)regroup(s,true);
 if(driving){a.target=null;a.approach=null;a.mode='follow';}
 const stride=3.45*(input.run?1.38:1);
 const troops=followers(s);
 if(s.beat&&a.energy<4){radio(s);journal(s,'La música se detiene para recobrar fuerzas.');}
 if(a.approach!==null){const b=s.people[a.approach];if(b&&!b.joined){a.target={x:b.x,z:b.z};if(dist(a,b)<RULES.talk*.76)talk(s,b.id);}else {a.approach=null;a.target=null;}}
 if(driving)move(a,a.x+input.x*10,a.z+input.z*10,stride,dt);
 else if(a.target)go(a,stride,dt);
 else a.v=0;
 const newZ=Math.min(a.z,...troops.map(p=>p.z));
 if(newZ<s.farthest){const pre=phase(s);s.farthest=newZ;if(phase(s)!==pre)journal(s,phase(s)===1?'La radio del barrio acaba de escribirte al móvil.':'Ya estáis en la plaza. Alzad las pancartas.','phase');}
 if(!driving&&a.v<.1&&a.mode!=='protest')a.angle=angleToward(a.angle,0,dt*3);
 if(a.v>.1)s.walking+=dt*a.v;
 let index=0;
 for(const p of troops){
  if(p.mode==='protest'){p.v=0;p.angle=angleToward(p.angle,0,dt*4);}
  else if(p.id!==a.id){
   if(p.target){go(p,4.55*(.76+p.energy*.003),dt);}
   else if(p.mode==='follow'){
    const lane=index%5,row=Math.floor(index/5);
    const fx=a.x+[-1.7,1.7,-3.3,3.3,0][lane]+Math.sin(p.id*81)*.22;
    const fz=a.z+1.25+row*1.42+(lane===4?.65:0)+Math.cos(p.id*19)*.17;
    const tx=clamp(fx,MAP.left,MAP.right),tz=clamp(fz,MAP.north,MAP.south);
    const gap=Math.hypot(tx-p.x,tz-p.z);
    const speed=Math.min(5.35,Math.max(1.45,.95*gap+1.8))*(.84+p.energy*.0028);
    if(gap>.22)move(p,tx,tz,speed,dt);else {p.v=0;p.angle=angleToward(p.angle,0,dt*4);}
    index++;
   } else p.v=0;
  }
  const drain=(p.v>.1?.52:-1.42)+(s.beat?(p===a?2.16:.66):0)+(p.mode==='protest'?.27:0);
  p.energy=clamp(p.energy-dt*drain,0,100);
 }
 for(const p of s.people)if(!p.joined){
  const d=dist(p,a);
  if(s.beat&&d<RULES.music){
   const ratio=[.84,.18,.39][p.trait];
   p.heat+=dt*ratio;
   if(p.heat>=1&&!s.rallied){join(s,p,a,'song');continue;}
   p.angle=angleToward(p.angle,Math.atan2(a.x-p.x,p.z-a.z),dt*6);p.v=0;
  } else {
   p.heat=Math.max(0,p.heat-dt*.17);
   if(d<3.65){p.v=0;p.angle=angleToward(p.angle,Math.atan2(a.x-p.x,p.z-a.z),dt*6);}
   else {
    const t=s.time*.29+p.id*8.15;
    const x=clamp(p.ox+1.65*Math.sin(t),MAP.left,MAP.right),z=clamp(p.oz+1.6*Math.cos(t*.72),MAP.north,MAP.south);
    if(Math.hypot(x-p.x,z-p.z)>.15)move(p,x,z,.88,dt);else p.v=0;
   }
  }
 }
 separate(s.people,a);
 for(const link of s.links)link.life-=dt;s.links=s.links.filter(link=>link.life>0);
 const stance=standing(s).length;
 const together=troops.filter(p=>dist(p,a)<10).length/troops.length;
 s.morale=clamp(s.morale+dt*((s.beat?.87:-.12)+.54*(together-.65)+(stance>5?.6:0)),0,100);
 s.awareness=clamp(s.awareness+dt*(troops.length*.013+(s.beat?.33:0)),0,100);
 s.media=clamp(s.media+dt*((s.beat?.11:0)+stance*.12*(1+Number(s.contacts[1])+Number(s.contacts[2]))),0,100);
 s.hold=stance>=RULES.goal?Math.min(RULES.hold,s.hold+dt):0;
 if(s.hold>=RULES.hold){s.over=true;s.won=true;journal(s,'¡La asamblea os recibe!','win');}
}
function angleToward(a,b,t){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*clamp(t,0,1);}
function move(p,x,z,v,dt){
 const dx=x-p.x,dz=z-p.z;const len=Math.hypot(dx,dz);const k=Math.min(v*dt,len)/(len||1);
 p.x=clamp(p.x+dx*k,MAP.left,MAP.right);p.z=clamp(p.z+dz*k,MAP.north,MAP.south);
 p.v=k*len/dt;p.walk+=k*len*2.35;if(len>.025)p.angle=angleToward(p.angle,Math.atan2(dx,-dz),dt*11);
}
function go(p,v,dt){
 move(p,p.target.x,p.target.z,v,dt);
 if(p.target&&dist(p,p.target)<.2){p.target=null;p.v=0;p.mode=p.mode==='jog'?'protest':p.resume||'follow';}
}
// Uniform-grid contact resolution. Two-neighbour rings suffice at this cell size.
function separate(people,hero){
 const bins=new Map(),cell=1.1;
 for(const b of people){
  const x=Math.floor(b.x/cell),z=Math.floor(b.z/cell);
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const list=bins.get((x+i)*256+z+j);if(!list)continue;
   for(const a of list){
    const dx=b.x-a.x,dz=b.z-a.z,q=dx*dx+dz*dz;
    if(q>.85*.85||q<.0000001)continue;
    const d=Math.sqrt(q),f=(.85-d)/d*.48;
    if(a!==hero){a.x=clamp(a.x-dx*f,MAP.left,MAP.right);a.z=clamp(a.z-dz*f,MAP.north,MAP.south);}
    if(b!==hero){b.x=clamp(b.x+dx*f,MAP.left,MAP.right);b.z=clamp(b.z+dz*f,MAP.north,MAP.south);}
   }
  }
  const key=x*256+z;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(b);
 }
}
export function save(s){return JSON.stringify({...s,selected:[],links:[],paused:false});}
export function load(str){
 try{
 const s=JSON.parse(str);if(!s||s.version!==RULES.version||!Array.isArray(s.people)||s.people.length<first.length||s.people.length>first.length+3||!s.people[s.controlled]?.joined||s.over||!Array.isArray(s.contacts)||s.contacts.length!==3||!Array.isArray(s.news)||![s.time,s.morale,s.awareness,s.media,s.hold,s.elapsed,s.farthest].every(Number.isFinite))return null;
 if(!s.people.every((p,i)=>p.id===i&&typeof p.name==='string'&&typeof p.job==='string'&&[p.x,p.z,p.energy,p.angle,p.walk].every(Number.isFinite)&&p.x>=MAP.left&&p.x<=MAP.right&&p.z>=MAP.north&&p.z<=MAP.south))return null;
 s.selected=[];s.links=[];s.paused=false;s.joinedCount=followers(s).length;return s;
 }catch{return null;}
}