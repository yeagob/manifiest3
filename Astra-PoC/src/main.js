import {fresh,save,load,leader,nearby,followers,command,regroup,takeControl,talk,radio,phase,standing,inSquare,crowdIn,protest,call,PHONES,traits,tick,journal,RULES,MAP,clamp} from './sim.js';
import {createView} from './view.js';
import {appearance} from './crowd.js';
import {makeSound} from './sound.js';
const $=q=>document.querySelector(q);
const city=$('#city'),mini=$('#mini'),title=$('#title'),hud=$('#hud'),dialog=$('#dialog'),modal=$('#modal');
const STORE='manifiest.ast.01',AUDIO='manifiest.ast.audio';
const get=k=>{try{return localStorage.getItem(k);}catch{return null;}};
const set=(k,v)=>{try{localStorage.setItem(k,v);return true;}catch{return false;}};
const remove=k=>{try{localStorage.removeItem(k);}catch{}};
const esc=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]);
const icon=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const action=(name,label,css='')=>'<button class="cut '+css+'" data-act="'+name+'">'+label+icon('arrow')+'</button>';
const timeString=t=>Math.max(0,Math.floor(t/60)).toString().padStart(2,'0')+':'+Math.floor(Math.max(0,t)%60).toString().padStart(2,'0');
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
 refresh();city.focus({preventScroll:true});
}
function mainMenu(){
 if(!game.over)storeGame();
 state='title';game=fresh();rate=1;title.hidden=false;hud.hidden=true;app.tactical(false,game);closeModal();resumeButton();fitMast();
}
function closeModal(){open='';modal.hidden=true;dialog.className='paper';keys.clear();cursor=null;app.settings.drag=null;acc=0;previous=performance.now()/1000;}
function present(name,inner,cl=''){
 open=name;keys.clear();cursor=null;app.settings.drag=null;modal.hidden=false;dialog.className='paper '+cl;
 dialog.innerHTML=(name==='end'?'':'<button data-act="close" class="close" aria-label="Cerrar">'+icon('cross')+'</button>')+inner;
 dialog.scrollTop=0;dialog.querySelector('.cut:not([disabled])')?.focus({preventScroll:true});
}
function phone(){
 const p=phase(game),info=PHONES[p],used=game.contacts[p];
 const lines=['La imprenta','La avenida','El Ministerio'];
 present('phone','<div class="eyebrow">MÓVIL &nbsp; / &nbsp; '+lines[p]+'</div><h2 id="modalHeading">'+info.title+'</h2><div class="phoneText"><b>'+info.from+'</b><p>'+(used?info.done:info.text)+'</p></div><p class="caller">'+(p===0?'Al salir a la avenida tendrás otro contacto.':p===1?'En la plaza podrás emitir en directo.':'Este es el último contacto de la marcha.')+'</p>'+(used?action('close','Volver a la marcha'):action('call',info.button)),'phone');
}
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
function help(){
 present('help','<div class="sectionTag">Guía de bolsillo</div><h2 id="modalHeading">Cómo marchar</h2><p>El Ministerio está al norte. Allí, mantén a 10 personas quietas con las pancartas en alto durante 8 segundos.</p><ul class="keys"><li><b>WASD / ↑↓←→</b>Camina o pulsa el suelo. Mayús acelera.</li><li><b>E · Hablar</b>Habla con la persona más cercana o tócala para acercarte. Puede traer a una amiga.</li><li><b>Q · Música</b>La batucada atrae al barrio y consume energía.</li><li><b>M · Móvil</b>Hay un contacto distinto en cada tramo.</li><li><b>Tab · Táctica</b>Arrastra una selección, pulsa el suelo para dar una orden. Sin selección va todo el grupo.</li><li><b>Mapa</b>La rueda cambia la escala. Toca el minimapa para centrarte. Doble clic en un compañero para llevarlo.</li><li><b>R · Reagrupar</b>Vuelven a seguirte. En la plaza pulsa F para protestar sin moverte.</li><li><b>Esc / 2</b>Pausa o alterna entre velocidad normal y doble.</li></ul>'+action('close','Entendido'));
}
function book(){
 const items=game.news.map(e=>'<li><time>'+timeString(e.time)+'</time>'+esc(e.text)+'</li>').join('');
 present('book','<div class="sectionTag">Objetivo y diario</div><h2 id="modalHeading">La última tirada</h2><p>Consigue que 10 personas mantengan sus pancartas en alto frente al Ministerio durante 8 segundos. Si la radio se hace eco de la marcha, tu historia llegará más lejos.</p><ul class="journal">'+items+'</ul>'+action('close','Volver'));
}
function result(){
 const win=game.won,echo=game.media>=45;
 const headline=win?(echo?'La imprenta se queda':'El Ministerio abre sus puertas'):'La plaza se queda a medias';
 const copy=win?(echo?'El barrio se hizo oír. Con la noticia en la radio, la asamblea consigue que se suspenda el cierre de la imprenta.':'La concentración consigue una reunión. El taller gana tiempo; si convocas a la radio o emites desde la plaza, la próxima portada podría cambiar.'):'Ha terminado el turno. Habla con el barrio, enciende la batucada y reúne al grupo dentro del recuadro dorado. Allí, alza las pancartas.';
 present('end','<div class="newsstamp"><span>San Telmo</span><span>Edición de tarde</span></div><div class="newspaper">La Voz del Barrio</div><h2 id="modalHeading">'+headline+'</h2><p>'+copy+'</p><div class="report"><span>'+game.joinedCount+' personas</span><span>'+Math.round(game.media)+'% repercusión</span><span>'+timeString(game.time)+'</span></div>'+(win?'':action('extra','Seguir sin límite de tiempo'))+action('restart','Otra marcha',win?'':'secondary')+action('menu','Portada','secondary'),'result');
 if(win){sound.cue('win');remove(STORE);resume=null;}
}
function updateSound(){
 document.querySelectorAll('[data-act=sound]').forEach(el=>{el.innerHTML=icon(sound.on()?'sound':'quiet');el.title=sound.on()?'Silenciar':'Activar sonido';el.setAttribute('aria-pressed',String(sound.on()));});
}
function doAction(which){
 if(which==='sound'){set(AUDIO,sound.toggle()?'on':'off');updateSound();return;}
 if(which==='close'&&open!=='end'){closeModal();return;}
 if(which==='help'){help();return;}
 if(which==='menu'){mainMenu();return;}
 if(which==='restart'){start(false);return;}
 if(which==='save'){setText('#saved',storeGame()?'Partida guardada en este navegador.':'El navegador bloquea el guardado local. Puedes seguir jugando.');return;}
 if(which==='extra'){game.over=false;game.unlimited=true;closeModal();return;}
 if(which==='call'&&open==='phone'){call(game);closeModal();refresh();return;}
 if(which==='control'&&open==='person'){takeControl(game,profileId);app.tactical(false,game);closeModal();refresh();return;}
 if(state!=='play'||open||game.over)return;
 sound.unlock();
 switch(which){
  case 'pause':pause();break;
  case 'journal':book();break;
  case 'inspect':portrait();break;
  case 'talk':
   if(app.settings.tactical){game.selected=game.selected.length?[]:followers(game).map(a=>a.id);journal(game,game.selected.length?'Toda la marcha seleccionada.':'Selección vacía. Las órdenes van a todos.');}
   else talk(game);break;
  case 'music':radio(game);break;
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
 if(a.mode==='station')return 'En posición';
 if(a.v>.1)return 'Caminando';
 return game.beat?'En la batucada':'En espera';
}
function refresh(){
 if(state!=='play')return;
 const s=game,a=ctrl(),count=s.joinedCount,zone=crowdIn(s).length,still=standing(s).length,p=phase(s),over=app.settings.tactical;
 let goal,guide,percent;
 if(s.rallied){
  goal=still>=10?'Pancartas arriba · '+Math.max(0,Math.ceil(RULES.hold-s.hold))+' s':'En la plaza · '+still+' / 10 en pie';
  percent=100*s.hold/RULES.hold;
  guide=count<10?'Pulsa R y busca más gente. Necesitas diez.':'No te muevas. Espera a que se reúna todo el grupo.';
 }else if(count<10){
  goal='Suma gente · '+count+' / 10';percent=count*10;
  guide=over?'Marca el grupo y pulsa el suelo. Tab para volver a la calle.':s.beat?'Acércate a la gente. La batucada les invita a unirse.':'WASD o clic para caminar · E para hablar · Q para tocar';
 }else if(!inSquare(a)&&zone<10){
  goal='Llega al Ministerio';percent=100*clamp((23-a.z)/46,0,.96);
  guide=over?'Pulsa el suelo de la plaza dorada para enviar al grupo.':'Avanza al norte con W o ↑. También puedes dar órdenes con Tab.';
 }else{
  goal='Alza las pancartas · '+zone+' en la plaza';percent=Math.min(100,zone*10);
  guide='F · Protestar. El grupo se reunirá a tu alrededor.';
 }
 if(innerWidth<680||matchMedia('(pointer:coarse)').matches){
  if(!s.rallied){
   if(count<10)guide=over?'Toca el suelo para mover al grupo.':'Toca a alguien con +, o usa Música para sumar gente.';
   else if(inSquare(a)||zone>=10)guide='Pulsa Protestar y mantén la posición.';
   else guide=over?'Toca la plaza dorada para enviar al grupo.':'Toca el suelo o usa Táctica para llegar al Ministerio.';
  }else if(count<10)guide='Reagrupa y busca más gente. Necesitas diez.';
 }
 if(over&&!s.rallied&&s.selected.length)guide=s.selected.length+' seleccionados · Pulsa el suelo para moverlos o R para reunir a todos.';
 setText('#phase',['01 / La imprenta','02 / La avenida','03 / La plaza'][p]);setText('#objective',goal);setText('#guide',guide);
 setMeter('#completion',percent);setMeter('#mood',s.morale);setMeter('#awake',s.awareness);setMeter('#press',s.media);
 setText('#meters div:last-child small',innerWidth<570?'Prensa':'Repercusión');setText('#count',count);setText('#clock',s.unlimited?'∞':timeString(Math.ceil(RULES.limit-s.elapsed)));setText('#speed',rate+'×');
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
 if(last&&seen!==s.stamp){seen=s.stamp;setText('#radioLine',last.text);if(['join','phone','phase','order'].includes(last.kind))sound.cue(last.kind);}
 $('#radioLine').style.opacity=last&&s.time-last.time<4.2?'1':'0';
}
function sendOrder(p){
 if(!p)return;
 const s=game;
 if(app.settings.tactical){command(s,s.selected,p.x,p.z);}
 else {if(s.rallied)regroup(s,true);const a=ctrl();a.mode='move';a.resume='follow';a.approach=null;a.target={...p};}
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
 document.addEventListener('click',e=>{const el=e.target.closest('button[data-act]');if(el&&!el.disabled)doAction(el.dataset.act);else if(e.target===modal&&open!=='end')closeModal();});
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.code==='Escape'&&!e.repeat){e.preventDefault();if(open==='end')return;if(open){closeModal();return;}if(state==='play')pause();return;}
  if(open)return;
  if(state==='title'){if(e.code==='Enter'&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();start(!!resume);}return;}
  if(state!=='play')return;
  const commandName={Tab:'map',KeyE:'talk',KeyQ:'music',KeyM:'phone',KeyF:'protest',KeyR:'regroup',Digit2:'speed',KeyP:'pause',KeyH:'help',KeyJ:'journal'}[e.code];
  if(commandName){e.preventDefault();if(!e.repeat)doAction(commandName);return;}
  if(e.code.startsWith('Arrow')||['KeyA','KeyS','KeyW','KeyD','ShiftLeft','ShiftRight'].includes(e.code)){keys.add(e.code);e.preventDefault();}
 });
 document.addEventListener('keyup',e=>keys.delete(e.code));
 const lost=()=>{keys.clear();cursor=null;app.settings.drag=null;if(state==='play'&&!game.over)storeGame();};
 window.addEventListener('blur',lost);window.addEventListener('pagehide',lost);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)lost();previous=performance.now()/1000;acc=0;});
 city.addEventListener('contextmenu',e=>e.preventDefault());
 city.addEventListener('pointerdown',e=>{
  if(state!=='play'||open)return;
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
  const r=mini.getBoundingClientRect();app.tactical(true,game);app.focusMap((e.clientX-r.left)/r.width*50-25,(e.clientY-r.top)/r.height*74-37);refresh();
 });
 window.addEventListener('resize',fitMast);
 if(get(AUDIO)==='off')sound.toggle();updateSound();resumeButton();
}
function frame(milliseconds){
 requestAnimationFrame(frame);const stamp=milliseconds*.001;
 let dt=previous?Math.min(stamp-previous,.18):.016;previous=stamp;
 if(document.hidden)return;
 const paused=!!open||game.over;const front=state==='title';if(!paused)now+=dt;
 if(!front&&!paused){
  const down=(a,b)=>Number(keys.has(a)||keys.has(b));
  let x=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),z=down('KeyS','ArrowDown')-down('KeyW','ArrowUp');
  const len=Math.max(1,Math.hypot(x,z));x/=len;z/=len;
  if(app.settings.tactical){app.pan(x*dt*20,z*dt*20);x=0;z=0;}
  acc+=dt*rate;
  const input={x,z,run:keys.has('ShiftLeft')||keys.has('ShiftRight')};
  while(acc>=RULES.dt){tick(game,RULES.dt,input);acc-=RULES.dt;}
  if(game.time>=autosaveAt&&!game.over)storeGame();
  if(stamp-lastPaint>.085){refresh();lastPaint=stamp;}
  if(game.over){refresh();result();}
 }
 sound.play(game,paused||front);
 app.render(game,dt,now,front,paused);
}
try{
 app=createView(city,$('#marks'),mini);setup();title.hidden=false;fitMast();app.render(game,.016,0,true,false);$('#boot').hidden=true;
 if(location.hash==='#qa'){
  // Read-only observation, never used to move actors or inject mission state.
  window.readMarch=()=>({state,open,phase:phase(game),time:game.time,contacts:[...game.contacts],who:ctrl().name,x:ctrl().x,z:ctrl().z,people:game.joinedCount,held:game.hold,standing:standing(game).length,rally:game.rallied,inside:crowdIn(game).length,won:game.won,mode:app.settings.tactical?'tactical':'street',selected:[...game.selected],energy:ctrl().energy,beat:game.beat,
   peopleScreen:followers(game).map(p=>({id:p.id,...app.projectPoint(p.x,1.15,p.z)})),target:app.projectPoint(0,.1,-26),...app.stats()});
 }
 requestAnimationFrame(frame);
}catch(error){console.error(error);$('#boot').textContent='No se ha podido abrir la vista 3D. Prueba en Chrome o Edge con WebGL 2 y aceleración gráfica activos.';}
