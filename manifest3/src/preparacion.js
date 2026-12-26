import {tr} from './idioma.js';
import {LEVELS} from './levels.js';
import {AGENTES} from './agentes.js';
import {NPC} from './cast.js';
import {PREVIAS,DECIDES,opcionesDe,porDefecto} from './preparaciones.js';
import {efectosDe} from './campana.js';
import {crearEscenario} from './escenario.js';
import {boton,esc} from './ficha.js';
import {caraDe,nombreDe} from './caras.js';
import {ic} from './iconos.js';
export const EFECTO=tr({animo:['animo','Ánimo',1],miedo:['miedo','Miedo',-1],cansancio:['cansancio','Cansancio',-1],rabia:['rabia','Rabia',-1],ira:['tension','Tensión en la calle',-1],confianza:['confianza','Delegación',1],barrio:['barrio','El barrio',1]});
export const efectosHtml=e=>'<div class="efectos">'+Object.entries(e).filter(([k,n])=>n&&EFECTO[k]).map(([k,n])=>{const [i,t,s]=EFECTO[k];return '<span class="'+(n*s>0?'bien':'mal')+'" title="'+t+'">'+ic(i)+'<b>'+(n>0?'+':'−')+Math.abs(n)+'</b><small>'+t+'</small></span>';}).join('')+'</div>';
export const consignaHtml=(level,q,pide=Object.keys(DECIDES))=>'<div class="consigna">'+pide.map(k=>{const o=q[k]&&opcionesDe(level,k).find(o=>o.id===q[k]);return '<span class="'+(o?'puesta':'')+'" title="'+DECIDES[k].name+(o?': '+o.t:'')+'">'+ic(o?o.i:DECIDES[k].i)+'<small>'+(o?o.t:DECIDES[k].name)+'</small></span>';}).join('')+'</div>';
export function abrirPrevia({level,s,indice=0,consigna={},calma=()=>false,guardar=()=>{},sonar=()=>{},alSalir}){
  const P=PREVIAS[level],raiz=document.createElement('section'),q={...consigna},pide=P.escenas.flatMap(e=>e.pasos.filter(p=>p.decide).map(p=>p.decide));let i=-1,j=0,tras=null,viva=true,ultimo=-1,estado={};
  raiz.id='asamblea';raiz.className='previa';raiz.setAttribute('role','dialog');raiz.setAttribute('aria-modal','true');raiz.setAttribute('aria-label',tr('La preparación'));
  raiz.innerHTML='<canvas aria-hidden="true"></canvas><div class="as-dia"></div><button class="as-saltar" data-b="saltar">'+tr('Saltar')+'</button><div class="as-panel papel" aria-live="polite" tabindex="-1"></div>';document.body.append(raiz);
  const $=k=>raiz.querySelector(k),lienzo=$('canvas'),panel=$('.as-panel'),escenario=crearEscenario(lienzo),ultima=()=>i===P.escenas.length-1&&j===P.escenas[i].pasos.length-1;
  const quien=(id,dice,sub='')=>'<div class="habla"><img src="'+caraDe(id)+'" alt=""><div class="texto"><p class="nombre"><b>'+esc(nombreDe(id))+'</b> '+esc(sub||(NPC[id]?.job??''))+'</p><p class="dice">'+esc(dice)+'</p></div></div>';
  function pintar(){
    const e=P.escenas[i],p=e.pasos[j],k=p.decide,sigue='<div class="choices row">'+boton('sigue',ultima()?tr('Salir a la calle'):tr('Seguir')).replace('data-a=','data-b=')+'</div>';let h;
    if(k&&!tras)h='<h2 class="pv-pregunta">'+ic(DECIDES[k].i)+'<span>'+DECIDES[k].pregunta+'</span></h2><div class="pv-ops">'+opcionesDe(level,k).map((o,n)=>'<button data-b="ans:'+n+'">'+ic(o.i)+'<b>'+o.t+'</b><small>'+tr('«{x}»',{x:o.dice})+'</small></button>').join('')+'</div>';
    else if(tras)h=quien(tras.quien,tras.dice,AGENTES[tras.quien]?tr('Agente'):'')+efectosHtml(tras.e)+sigue;
    else h=quien(p.quien,p.dice)+sigue;
    panel.innerHTML=consignaHtml(level,q,pide)+h;panel.scrollTop=0;panel.classList.toggle('decide',!!k&&!tras);panel.focus({preventScroll:true});estado.habla=tras?.quien||p.quien;ultimo=-1;
  }
  function ir(n,m=0){
    i=n;j=m;tras=null;const e=P.escenas[i];estado={};escenario.poner(e,estado);$('.as-dia').innerHTML='<div class="as-hoja" aria-hidden="true"><i></i><small>'+P.dia+'</small><b>'+P.numero+'</b><span>'+e.hora+'</span></div>';guardar(i,q);sonar('paper');pintar();
  }
  function salir(){if(!viva)return;viva=false;document.removeEventListener('keydown',tecla,true);raiz.remove();alSalir({...porDefecto(level),...q});}
  function hacer(b){
    if(b==='saltar')return salir();const e=P.escenas[i],p=e.pasos[j];
    if(p.decide&&!tras){
      const o=opcionesDe(level,p.decide)[+b.split(':')[1]];if(!o)return;q[p.decide]=o.id;const otros=e.gente.filter(g=>g.id!==p.quien),r=otros.find(g=>AGENTES[g.id]?.temple===o.temple)||otros[0];
      tras={quien:r.id,dice:o.r,e:efectosDe(s,p.decide,o.id)};sonar('talk');pintar();return;
    }
    if(ultima())return salir();sonar('paper');if(j<e.pasos.length-1){j++;tras=null;pintar();}else ir(i+1);
  }
  function tecla(ev){
    const l=[...panel.querySelectorAll('[data-b]')],n=+ev.key;
    if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();if(!ev.repeat)salir();}
    else if(l.length>1&&l[n-1]){ev.preventDefault();ev.stopPropagation();hacer('ans:'+(n-1));}
    else if((ev.key==='Enter'||ev.key===' ')&&document.activeElement===panel){ev.preventDefault();ev.stopPropagation();if(!ev.repeat&&l.length===1)hacer('sigue');}
    else if(ev.key==='Tab'){const t=[...l,$('.as-saltar')],k=t.indexOf(document.activeElement);ev.preventDefault();ev.stopPropagation();t[(k+(ev.shiftKey?t.length-1:1)+t.length)%t.length].focus();}
    else {if(ev.repeat&&(ev.key==='Enter'||ev.key===' '))ev.preventDefault();ev.stopPropagation();}
  }
  raiz.addEventListener('click',ev=>{const b=ev.target.closest('[data-b]');ev.stopPropagation();if(b)hacer(b.dataset.b);});document.addEventListener('keydown',tecla,true);
  function tapado(){const a=lienzo.getBoundingClientRect(),b=panel.getBoundingClientRect();return b.left<a.right-4&&b.top<a.bottom?a.bottom-b.top:0;}
  function cuadro(t){if(!viva)return;requestAnimationFrame(cuadro);const g=Math.floor(t/50);if(g===ultimo||document.hidden)return;ultimo=g;escenario.pintar(t/1000,calma(),tapado());}
  ir(Math.min(indice,P.escenas.length-1));requestAnimationFrame(cuadro);
}
export const hayPrevia=level=>!!PREVIAS[level]&&!!LEVELS[level];
