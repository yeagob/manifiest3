import {
  fresh, save, load, leader, followers, command, regroup, takeControl, talk, radio,
  phase, standing, inSquare, crowdIn, protest, call, traits, tick, journal, RULES, MAP, clamp,
  atMarket, act, resolveLine, aftermath, busy, constrain
} from './sim.js';
import {
  esc, action, icon, timeString, phonePanel, actsPanel, confirmPanel, encounter, ending,
  helpPanel, logPanel, brief, cut
} from './panels.js';
import {createView} from './view.js';
import {appearance} from './crowd.js';
import {makeSound} from './sound.js';
const $=q=>document.querySelector(q);
const city=$('#city'),mini=$('#mini'),title=$('#title'),hud=$('#hud'),dialog=$('#dialog'),modal=$('#modal');
const STORE='manifiest.nivel1.02',AUDIO='manifiest.nivel1.audio';
const get=k=>{try{return localStorage.getItem(k);}catch{return null;}};
const set=(k,v)=>{try{localStorage.setItem(k,v);return true;}catch{return false;}};
const remove=k=>{try{localStorage.removeItem(k);}catch{}};
const keys=new Set(),sound=makeSound(),evtState={when:-100,id:-1};let app,game=fresh(),state='title',open='',rate=1,now=0,seen=0,cursor=null,previous=0,acc=0,lastPaint=-1,autosaveAt=0,shownPortrait='';
let resume=load(get(STORE));
const ctrl=()=>leader(game);
function setText(selector,t){const el=$(selector);if(el.textContent!==String(t))el.textContent=t;}
function setMeter(selector,n){$(selector).style.width=clamp(n,0,100)+'%';}
function fitMast(){
 if(title.hidden)return;const m=$('.mast');m.style.transform='none';const range=document.createRange();range.selectNodeContents(m);
 const width=range.getBoundingClientRect().width;m.style.transform='scaleX('+(m.clientWidth/(width||1))+')';
}
function resumeButton(){
 $('#resume').hidden=!resume;
 $('#start').classList.toggle('secondary',!!resume);
 $('#start').innerHTML=(resume?'Nueva partida':'Salir a la calle')+icon('arrow');
}
function storeGame(){
 if(state==='title'||game.over)return false;
 const raw=save(game);resume=load(raw);autosaveAt=game.time+6;return set(STORE,raw);
}
function start(cont){
 game=cont&&resume?resume:fresh();game.paused=false;game.selected=[];rate=1;seen=game.stamp;autosaveAt=game.time+6;
 if(!cont)remove(STORE);
 state='play';cursor=null;keys.clear();app.tactical(false,game);closeModal();title.hidden=true;hud.hidden=false;
 sound.unlock();sound.cue('phase');journal(game,cont?'Vuelves a la marcha.':'Habla con Inés o toca la batucada para sumar gente.','start');
 refresh();storyBeat();city.focus({preventScroll:true});
}
function mainMenu(){
 if(!game.over)storeGame();
 state='title';game=fresh();rate=1;title.hidden=false;hud.hidden=true;app.tactical(false,game);closeModal();resumeButton();fitMast();
}
function closeModal(){open='';modal.hidden=true;dialog.className='paper';keys.clear();cursor=null;app.settings.drag=null;acc=0;previous=performance.now()/1000;}
function mandatory(){return ['end','line','aftermath'].includes(open);}
function present(name,inner,cl=''){
 open=name;keys.clear();cursor=null;app.settings.drag=null;modal.hidden=false;dialog.className='paper '+cl;
 modal.className=name==='line'||name==='aftermath'?'story':'';
  dialog.innerHTML=(mandatory()?'':'<button data-act="close" class="close" aria-label="Cerrar">'+icon('cross')+'</button>')+inner;
 dialog.scrollTop=0;dialog.querySelector('.cut:not([disabled])')?.focus({preventScroll:true});
}
function phone(){present('phone',phonePanel(game),'phone');}
function selected(){
 const id=game.selected.length?game.selected[0]:game.controlled;return game.people[id]||ctrl();
}
let profileId=0;
function portrait(){
 const p=selected(),buddy=p.friend!==null?game.people[p.friend]:null;
 profileId=p.id;
 present('person','<div class="sectionTag">Ficha de la marcha</div><h2 id="modalHeading">'+esc(p.name)+'</h2><p>'+esc(p.job)+' · '+traits[p.trait]+'</p><ul class="keys"><li><b>Energía</b>'+Math.round(p.energy)+' %</li><li><b>Estado</b>'+status(p)+'</li><li><b>Conoce a</b>'+(buddy?esc(buddy.name)+(buddy.joined?' · ya en la marcha':' · en la calle'):'La gente del barrio')+'</li></ul>'+(p.id!==game.controlled&&p.joined?action('control','Caminar como '+esc(p.name)):'')+action('close','Volver','secondary'));
}
function pause(){
 present('pause','<div class="sectionTag">Tiempo detenido</div><h2 id="modalHeading">Pausa</h2>'+action('close','Continuar')+action('save','Guardar partida','secondary')+action('restart','Volver a empezar','secondary')+action('menu','Portada','secondary')+'<span class="note" id="saved">La partida se guarda también de forma automática en este navegador.</span>');
}
function help(){present('help',helpPanel());}
function book(){present('book',logPanel(game));}
function result(){
 present('end',ending(game),'result');
 if(game.won){sound.cue('win');remove(STORE);resume=null;}
}
function spotlight(id){
 if(act(game,id)){
  if(['face','fire','paint'].includes(id))app.preview(id);
  storeGame();
 }
 closeModal();
 refresh();
}
function updateCut(){
 const card=state==='play'?cut(game,app.settings.preview):null;
 $('#cinema').hidden=!card;
 hud.hidden=state!=='play'||!!card||!!game.event||game.over;
 if(card){setText('#cinemaLabel',card[0]);setText('#cinemaText',card[1]);}
}
function storyBeat(){
 if(!game.event||open)return;
 game.selected=[];
 app.tactical(false,game);
 keys.clear();cursor=null;
 storeGame();
 present(game.event,encounter(game));
}
function updateSound(){
 document.querySelectorAll('[data-act=sound]').forEach(el=>{el.innerHTML=icon(sound.on()?'sound':'quiet');el.title=sound.on()?'Silenciar':'Activar sonido';el.setAttribute('aria-pressed',String(sound.on()));});
}
function doAction(which){
 if(which==='sound'){set(AUDIO,sound.toggle()?'on':'off');updateSound();return;}
 if(which==='close'&&!mandatory()){closeModal();return;}
 if(open==='line'&&which.startsWith('line_')){
  resolveLine(game,which.slice(5));
  closeModal();refresh();storeGame();return;
 }
 if(open==='aftermath'&&which.startsWith('end_')){
  aftermath(game,which.slice(4));
  closeModal();result();return;
 }
 if(which==='actions'&&state==='play'&&!busy(game)){
  present('actions',actsPanel(game));return;
 }
 if(open==='actions'&&which.startsWith('act_')){
  const id=which.slice(4);
  if(['fire','face'].includes(id)){present('confirm',confirmPanel(id));return;}
  spotlight(id);return;
 }
 if(open==='confirm'&&which.startsWith('yes_')){spotlight(which.slice(4));return;}
 if(which==='help'){help();return;}
 if(which==='menu'){mainMenu();return;}
 if(which==='restart'){start(false);return;}
 if(which==='save'){setText('#saved',storeGame()?'Partida guardada en este navegador.':'El navegador bloquea el guardado local. Puedes seguir jugando.');return;}
 if(which==='extra'){game.over=false;game.unlimited=true;closeModal();storeGame();return;}
 if(which==='call'&&open==='phone'){call(game);closeModal();refresh();storeGame();return;}
 if(which==='control'&&open==='person'){takeControl(game,profileId);app.tactical(false,game);closeModal();refresh();return;}
 if(state!=='play'||open||game.over)return;
 if(busy(game)&&which!=='pause')return;
 sound.unlock();
 switch(which){
  case 'pause':pause();break;
  case 'journal':book();break;
  case 'inspect':portrait();break;
  case 'talk':
   if(app.settings.tactical){game.selected=game.selected.length?[]:followers(game).map(a=>a.id);journal(game,game.selected.length?'Toda la marcha seleccionada.':'Selección vacía. Las órdenes van a todos.');}
   else talk(game);break;
  case 'music':radio(game);break;
  case 'dance':act(game,'dance');break;
  case 'map':
   app.tactical(!app.settings.tactical,game,true);keys.clear();cursor=null;game.selected=[];break;
  case 'regroup':regroup(game);break;
  case 'phone':phone();break;
  case 'protest':protest(game);break;
  case 'speed':rate=rate===1?2:1;break;
 }
 refresh();
}
function status(a){
 if(a.mode==='protest')return 'Protestando';
 if(game.dancing)return 'Bailando';
 if(a.mode==='station')return 'En posición';
 if(a.v>.1)return 'Caminando';
 return game.beat?'En la batucada':'En espera';
}
function refresh(){
 if(state!=='play')return;
 const s=game,a=ctrl(),count=s.joinedCount,p=phase(s),over=app.settings.tactical;
 const {goal,guide,percent,sector}=brief(s,over,innerWidth<680||matchMedia('(pointer:coarse)').matches);
 setText('#phase',sector);setText('#objective',goal);setText('#guide',guide);
 setMeter('#completion',percent);setMeter('#mood',s.morale);setMeter('#awake',s.awareness);setMeter('#press',s.media);
 setMeter('#tension',s.tension);
 setText('#count',count);
 setText('#clock',s.unlimited?'∞':timeString(Math.ceil(RULES.limit-s.elapsed)));
 setText('#speed',rate+'×');
 $('#dance').classList.toggle('on',s.dancing);
 $('#choices').classList.toggle('on',atMarket(s)&&!s.rallied);
 const person=selected(), portraitKey=person.id+':'+s.controlled;
 if(shownPortrait!==portraitKey){
  shownPortrait=portraitKey;
  const {face,hair,shade}=appearance(person.id,person.id===s.controlled);
  const avatar=$('#avatar').style;
  avatar.setProperty('--skin',face);avatar.setProperty('--hair',hair);
  avatar.setProperty('--shirt',shade);avatar.setProperty('--band',person.id===s.controlled?'#de4634':hair);
 }
 setText('#role',person.id===s.controlled?'A tu cargo':'Compañía');setText('#personName',person.name);setText('#state',status(person)+' · '+Math.round(person.energy)+'%');setMeter('#energy',person.energy);
 $('#music').classList.toggle('on',s.beat);$('#phone .dot').classList.toggle('used',s.contacts[p]);
 $('#raise').classList.toggle('ready',s.rallied||inSquare(a));setText('#raise span',s.rallied?'Seguir':'Protestar');
 if($('#switch').classList.contains('on')!==over){
  $('#switch').classList.toggle('on',over);$('#switch svg use').setAttribute('href',over?'#i-walk':'#i-map');
  $('#interact svg use').setAttribute('href',over?'#i-group':'#i-talk');
  setText('#switch span',over?'Calle':'Táctica');
 }
 setText('#interact span',over?(s.selected.length?'Soltar':'Todos'):'Hablar');
 const last=s.news[0];
 if(last&&seen!==s.stamp){seen=s.stamp;setText('#radioLine',last.text);if(['join','phone','phase','order','shock','hush','art','song'].includes(last.kind))sound.cue(last.kind);}
 $('#radioLine').style.opacity=last&&s.time-last.time<4.2?'1':'0';
}
function sendOrder(p){
 if(!p)return;
 const s=game;
 if(app.settings.tactical){command(s,s.selected,p.x,p.z);}
  else {if(s.rallied)regroup(s,true);const a=ctrl();a.mode='move';a.resume='follow';a.approach=null;a.target={...p};constrain(a.target,MAP.north);}
 app.pointAt(s,p.x,p.z);refresh();
}
function pick(x,y,shift=false,right=false){
 const over=app.settings.tactical;const a=!right?app.hit(game,x,y):null;
 if(a?.joined){
  if(evtState.id===a.id&&now-evtState.when<.48){takeControl(game,a.id);app.tactical(false,game);evtState.id=-1;}
  else {
   evtState.id=a.id;evtState.when=now;
   if(shift){game.selected=game.selected.includes(a.id)?game.selected.filter(id=>id!==a.id):[...game.selected,a.id];}
   else game.selected=[a.id];
   if(!over){portrait();game.selected=[];}
  }
 }else if(a&&!over){if(game.rallied)regroup(game,true);talk(game,a.id);}
 else {sendOrder(app.ground(x,y));}
 refresh();
}
function setup(){
 $('#person').addEventListener('click',e=>{if(!e.target.closest('button'))doAction('inspect');});
 $('#start').addEventListener('click',()=>start(false));$('#resume').addEventListener('click',()=>start(true));
 document.addEventListener('click',e=>{const el=e.target.closest('button[data-act]');if(el&&!el.disabled)doAction(el.dataset.act);else if(e.target===modal&&!mandatory())closeModal();});
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.code==='Escape'&&!e.repeat){e.preventDefault();if(mandatory())return;if(open){closeModal();return;}if(state==='play')pause();return;}
  if(open||app.settings.preview)return;
  if(state==='title'){if(e.code==='Enter'&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();start(!!resume);}return;}
  if(state!=='play')return;
  const commandName={Tab:'map',KeyE:'talk',KeyQ:'music',KeyB:'dance',KeyX:'actions',KeyM:'phone',KeyF:'protest',KeyR:'regroup',Digit2:'speed',KeyP:'pause',KeyH:'help',KeyJ:'journal'}[e.code];
  if(commandName){e.preventDefault();if(!e.repeat)doAction(commandName);return;}
  if(e.code.startsWith('Arrow')||['KeyA','KeyS','KeyW','KeyD','ShiftLeft','ShiftRight'].includes(e.code)){keys.add(e.code);e.preventDefault();}
 });
 document.addEventListener('keyup',e=>keys.delete(e.code));
 const lost=()=>{keys.clear();cursor=null;app.settings.drag=null;if(state==='play'&&!game.over)storeGame();};
 window.addEventListener('blur',lost);window.addEventListener('pagehide',lost);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)lost();previous=performance.now()/1000;acc=0;});
 city.addEventListener('contextmenu',e=>e.preventDefault());
 city.addEventListener('pointerdown',e=>{
  if(state!=='play'||open||busy(game)||app.settings.preview)return;
  cursor={x:e.clientX,y:e.clientY,endX:e.clientX,endY:e.clientY,button:e.button,turn:app.settings.rotate,id:e.pointerId};
  city.setPointerCapture(e.pointerId);
 });
 city.addEventListener('pointermove',e=>{
  if(!cursor||cursor.id!==e.pointerId||open)return;
  cursor.endX=e.clientX;cursor.endY=e.clientY;
  if(app.settings.tactical&&cursor.button===0)app.settings.drag=cursor;
  else if(cursor.button===2)app.settings.rotate=clamp(cursor.turn+(cursor.endX-cursor.x)*.004,-1.16,1.16);
 });
 city.addEventListener('pointerup',e=>{
  if(!cursor||open||e.pointerId!==cursor.id)return;
  const d=cursor;cursor=null;app.settings.drag=null;
  const moved=Math.hypot(e.clientX-d.x,e.clientY-d.y)>9;
  if(app.settings.tactical&&moved&&d.button===0){game.selected=app.selectBox(game,d);refresh();}
  else if(!moved||!app.settings.tactical&&d.button===0)pick(e.clientX,e.clientY,e.shiftKey,d.button===2);
  if(!app.settings.tactical&&d.button===2)app.settings.rotate=0;
 });
 city.addEventListener('pointercancel',()=>{cursor=null;app.settings.drag=null;app.settings.rotate=0;});
 city.addEventListener('wheel',e=>{if(app.settings.tactical){e.preventDefault();app.changeZoom(-e.deltaY*.0012);}},{passive:false});
 mini.addEventListener('pointerdown',e=>{
  const r=mini.getBoundingClientRect();
  app.tactical(true,game);app.focusMap((e.clientX-r.left)/r.width*48-24,(e.clientY-r.top)/r.height*168-61);refresh();
 });
 window.addEventListener('resize',fitMast);
 if(get(AUDIO)==='off')sound.toggle();updateSound();resumeButton();
}
function frame(milliseconds){
 requestAnimationFrame(frame);const stamp=milliseconds*.001;
 let dt=previous?Math.min(stamp-previous,.18):.016;previous=stamp;
 if(document.hidden)return;
 const paused=!!open||game.over;const front=state==='title';if(!paused)now+=dt;
 const preview=!!app.settings.preview;
 if(!front&&!paused&&!preview){
  const down=(a,b)=>Number(keys.has(a)||keys.has(b));
  let x=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),z=down('KeyS','ArrowDown')-down('KeyW','ArrowUp');
  const len=Math.max(1,Math.hypot(x,z));x/=len;z/=len;
  if(app.settings.tactical){app.pan(x*dt*28,z*dt*28);x=0;z=0;}
  acc+=dt*(game.cinematic||game.opening?1:rate);
  const input={x,z,run:keys.has('ShiftLeft')||keys.has('ShiftRight')};
  while(acc>=RULES.dt){
   tick(game,RULES.dt,input);
   acc-=RULES.dt;
   if(game.event||game.over){acc=0;break;}
  }
  if(game.cinematic&&app.settings.tactical)app.tactical(false,game);
  storyBeat();
  if(game.time>=autosaveAt&&!game.over)storeGame();
  if(stamp-lastPaint>.085){refresh();lastPaint=stamp;}
  if(game.over){refresh();result();}
 }
 updateCut();
 sound.play(game,paused||front);
 app.render(game,dt,now,front,paused);
}
try{
 app=createView(city,$('#marks'),mini);setup();title.hidden=false;fitMast();app.render(game,.016,0,true,false);$('#boot').hidden=true;
 if(location.hash==='#qa'){
  // Read-only observation, never used to move actors or inject mission state.
  window.readMarch=()=>({state,open,phase:phase(game),time:game.time,contacts:[...game.contacts],
   who:ctrl().name,x:ctrl().x,z:ctrl().z,people:game.joinedCount,held:game.hold,standing:standing(game).length,
   rally:game.rallied,inside:crowdIn(game).length,won:game.won,mode:app.settings.tactical?'tactical':'street',
   selected:[...game.selected],energy:ctrl().energy,beat:game.beat,gait:ctrl().gait,walk:ctrl().walk,
   route:game.route,opening:game.opening,dance:game.dancing,paint:game.painted,fire:game.fire,
   face:game.argued,trust:game.trust,tension:game.tension,split:game.split,
   cine:game.cinematic,shot:app.settings.preview,coda:game.codaTime,
   affected:game.affected,departures:game.departures,response:game.response,archive:game.archive,
   peopleScreen:followers(game).map(p=>({id:p.id,...app.projectPoint(p.x,1.15,p.z)})),
   target:app.projectPoint(0,.1,MAP.centre),market:app.projectPoint(-5,.1,MAP.mural),
   ...app.stats()});
 }
 requestAnimationFrame(frame);
}catch(error){console.error(error);$('#boot').textContent='No se ha podido abrir la vista 3D. Prueba en Chrome o Edge con WebGL 2 y aceleración gráfica activos.';}

