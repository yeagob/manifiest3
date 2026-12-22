import {stages,GOAL,start,advance,act} from './game.js';
import {draw} from './view.js';
const $=s=>document.querySelector(s), panel=$('#panel'), cv=$('canvas'), ctx=cv.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let game=start(), timer=null, raf=0, shown=-1, previousPhase='';
const btn=(label,action,hint='',extra='')=>`<button data-action="${action}" ${extra}>${label}${hint?`<b>${hint}</b>`:''}</button>`;
function show(force=false){
 const s=game;
 $('#people').textContent=s.people; $('#energy').textContent=Math.round(s.energy)+'%'; $('#trust').textContent=Math.floor(s.trust);
 $('#district').textContent=`0${s.stage+1} · ${stages[s.stage].name}`; $('#distance').textContent=`${s.steps} / 72 pasos`;
 $('.track').setAttribute('aria-valuenow',s.steps);$('.track i').style.width=(s.steps/72*100)+'%';
 if($('#feedback').textContent!==s.note)$('#feedback').textContent=s.note;
 if(s.phase==='march'&&previousPhase==='march'&&!force){syncPace();return;}
 previousPhase=s.phase;
 const scene=stages[s.stage];
 if(s.phase==='ready')panel.innerHTML=`<p class="label">TU OBJETIVO</p><h2>Que el barrio llegue contigo</h2><p>Alcanza la plaza con al menos ${GOAL.people} personas, ${GOAL.trust} de apoyo y ${GOAL.energy}% de energía.</p>${btn('Empezar la marcha →','start','','class="primary"')}`;
 if(s.phase==='march')panel.innerHTML=`<p class="label">EN MARCHA · 0${s.stage+1}/03</p><h2>${s.stage===2?scene.title:'Encuentra tu paso'}</h2><p>Caminar suma apoyo. Acelerar recorre la calle antes, pero agota al grupo. También puedes pulsar 1 o 2.</p>${btn('1 · Caminar','walk','+ apoyo · poco desgaste','aria-pressed="false"')}${btn('2 · Acelerar','fast','+ velocidad · más desgaste','aria-pressed="false"')}`;
 if(s.phase==='choice')panel.innerHTML=`<p class="label">DECISIÓN · 0${s.stage+1}/02</p><h2>${scene.title}</h2><p>${scene.text}</p>${scene.options.map((o,i)=>btn((i+1)+' · '+o.title,'pick'+i,o.hint)).join('')}`;
 if(s.phase==='end'){
   const [title,copy]={win:['El huerto sigue abierto','La asamblea ve cuánta gente llega y concede una temporada más para que el barrio gestione el huerto.'],partial:['La plaza os escucha','La asamblea abre un turno de palabra, pero aún no se compromete a mantener el huerto.'],fallback:['Una marcha no acaba aquí','La plaza se vacía antes de que podáis presentar la propuesta. Ya sabes dónde perdiste energía o apoyo.']}[s.outcome];
   const missing=[s.people<GOAL.people?'personas':'',s.trust<GOAL.trust?'apoyo':'',s.energy<GOAL.energy?'energía':''].filter(Boolean).join(', ');
   panel.innerHTML=`<p class="label">FINAL · PLAZA DEL HUERTO</p><h2>${title}</h2><p>${copy}${missing?' Para conseguir el acuerdo te faltó: '+missing+'.':''}</p>${btn('Volver a marchar ↻','reset','','class="primary"')}`;
 }
 syncPace();
 if(s.phase==='choice'||s.phase==='end'||s.phase==='ready')panel.querySelector('button')?.focus({preventScroll:true});
}
function syncPace(){
 if(game.phase!=='march')return;
 panel.querySelector('[data-action=walk]').setAttribute('aria-pressed',String(game.pace==='walk'));
 const fast=panel.querySelector('[data-action=fast]');fast.setAttribute('aria-pressed',String(game.pace==='fast'));fast.disabled=game.energy<12;
}
function execute(action){
 if(action==='walk'||action==='fast'){game=act(game,'pace',action);show();return;}
 if(action.startsWith('pick'))game=act(game,'choose',Number(action.slice(4)));
 else game=act(game,action);
 show(true);paint();
}
panel.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b)execute(b.dataset.action);});
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return; const n=Number(e.key);if(game.phase==='choice'&&n>=1&&n<=3)execute('pick'+(n-1));if(game.phase==='march'&&n>=1&&n<=2)execute(n===1?'walk':'fast');});
function paint(t=performance.now()){
 draw(ctx,game,reduced?0:t/1000,reduced);
}
function tick(t){
 raf=requestAnimationFrame(tick);
 if(t-shown>33){shown=t;paint(t);}
}
function syncVisibility(){
 clearInterval(timer);cancelAnimationFrame(raf);
 if(document.hidden)return;
 timer=setInterval(()=>{if(game.phase==='march'){game=advance(game);show();if(reduced)paint();}},410);
 if(!reduced)raf=requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange',syncVisibility);
show();paint();syncVisibility();