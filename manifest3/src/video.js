import {tr} from './idioma.js';
import {DT} from './nucleo.js';
import {crearPase,guion,objetivo} from './cinta.js';
import {encuadra,alargado,compensa,giroDe,vistaDe} from './vuelo.js';
import {ordenar} from './ordenes.js';
const PAUSA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',SIGUE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l14 9-14 9z"/></svg>';
export function crearVideo({escena,calma=()=>false,alCerrar=()=>{}}){
  const e=document.createElement('div');e.id='video';e.hidden=true;
  e.innerHTML='<div class="vd-alto"><b></b><button data-vd="salir">'+tr('Cerrar')+'<kbd>'+tr('Esc')+'</kbd></button></div><div class="vd-fin" hidden><button data-vd="otra">'+tr('Verlo otra vez')+'</button><button data-vd="salir">'+tr('Volver')+'</button></div><div class="vd-pie"><button data-vd="para" aria-label="'+tr('Parar el vídeo')+'"></button><div class="vd-tiras"></div></div>';document.body.append(e);
  const $=q=>e.querySelector(q),tiras=$('.vd-tiras'),para=$('[data-vd=para]'),fin=$('.vd-fin'),v={zoom:1,mira:null,sobre:'',marca:null,limpio:true,giro:null,calma:false};
  let pase=null,plan=[],abierto=false,quieto=false,acabado=false,acc=0,toma=0,base=null,reloj=0,veces=0;
  const pinta=()=>{para.innerHTML=quieto?SIGUE:PAUSA;para.setAttribute('aria-label',quieto?tr('Seguir'):tr('Parar el vídeo'));para.hidden=acabado;fin.hidden=!acabado;};
  function corta(k){
    const seguido=k===pase.k+1&&pase.seguido(k);if(!pase.pon(k)){termina();return;}acc=0;if(!seguido||!base){toma=++veces;base=null;}enfoca(0);
  }
  function enfoca(dt){
    const g=plan[pase.k],p=pase.planos[pase.k],s=pase.s,o=objetivo(s,p,g.toma);if(!base)base={...o};const m=1-Math.exp(-dt*2.2);base.x+=(o.x-base.x)*m;base.y+=(o.y-base.y)*m;base.largo+=(o.largo-base.largo)*m;
    const W=innerWidth,H=innerHeight,c=compensa(encuadra(g.toma,(g.de+pase.u)/g.partes,base,{lado:g.lado,mas:alargado(W,H)}),W,H);if(!calma()){c.sube+=Math.sin(reloj*1.1)*.04;c.ang+=Math.sin(reloj*.6)*.006;}v.giro=giroDe(c,W,H,toma);ordenar(s,'mirar',vistaDe(c));
  }
  function termina(){acabado=true;pinta();if(matchMedia('(hover:hover)').matches)fin.querySelector('button').focus();}
  function abre(planos,nombre){
    pase=crearPase(planos);if(!pase.planos.length)return false;plan=guion(pase.planos,pase.seguido);abierto=true;$('.vd-alto b').textContent=nombre;tiras.innerHTML=pase.planos.map(()=>'<i><b></b></i>').join('');e.hidden=false;document.body.classList.add('vd-viendo');desde();return true;
  }
  function desde(){pase=crearPase(pase.planos);acabado=quieto=false;base=null;v.calma=calma();corta(0);pinta();}
  function cierra(){if(!abierto)return;abierto=false;v.giro=null;pase=null;e.hidden=true;document.body.classList.remove('vd-viendo');alCerrar();}
  function pasa(dt){
    if(!abierto)return null;const anda=!quieto&&!acabado&&escena.cargando>=1;if(anda){reloj+=dt;acc=Math.min(.25,acc+dt);let sigue=true;while(acc>=DT&&sigue){sigue=pase.avanza();acc-=DT;}if(!sigue){const k=pase.k+1;k<pase.planos.length?corta(k):termina();}else enfoca(dt);}
    [...tiras.children].forEach((q,i)=>{q.firstChild.style.width=(i<pase.k||acabado?100:i>pase.k?0:Math.round(pase.u*100))+'%';});return {s:pase.s,v,reloj,anda};
  }
  const manda={salir:cierra,otra:desde,para(){if(acabado)return;quieto=!quieto;pinta();}};
  e.addEventListener('click',q=>{const b=q.target.closest('[data-vd]');if(b){q.stopPropagation();b.blur();manda[b.dataset.vd]();}else manda.para();});
  addEventListener('keydown',q=>{
    if(!abierto||q.ctrlKey||q.metaKey||q.altKey||q.code==='Tab')return;if((q.code==='Enter'||q.code==='Space')&&e.contains(document.activeElement)){q.stopImmediatePropagation();return;}
    q.preventDefault();q.stopImmediatePropagation();if(q.repeat)return;if(q.code==='Escape')cierra();else if(q.code==='Space')manda.para();
  },true);
  return {abre,cierra,pasa,salta:corta,get abierto(){return abierto;},get acabado(){return acabado;},get pase(){return pase;},get plan(){return plan;}};
}
