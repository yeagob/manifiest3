import {alrededor} from './alrededor.js';
import {foto,esc,estado,llevaHtml,icono} from './ficha.js';
import {cosasCerca,lugar} from './cosas.js';
import {iconosDe} from './estados.js';
import {guia} from './guia.js';
import {clamp,get,lead} from './nucleo.js';
import {tr} from './idioma.js';
const ENTRA=.26,SALE=.3,VUELO=1.25,GIRO=2.2,FRENTE=-Math.PI/2;
const vuelta=a=>Math.atan2(Math.sin(a),Math.cos(a)),suave=n=>n*n*(3-2*n);
const ALCANCE=9,COSAS=6;
const entorno=s=>{const a=lead(s),l=alrededor(s);const n=l.findIndex(q=>!q.mio&&!q.urge),i=n<0?l.length:n;return !a||a.held||a.hurt||a.act?l:[...l.slice(0,i),...cosasCerca(s,ALCANCE,COSAS).map(w=>{const q=lugar(s,w.q);return {id:w.clave,cosa:w.q,en:q,nombre:w.name,sitio:'A '+Math.max(1,Math.round(w.d))+' m',icono:w.icono,ops:w.ops,sub:w.sub,d:w.d,ang:Math.atan2(q.y-a.y,q.x-a.x)};}),...l.slice(i)];};
export function crearOjos({escena,hacer,v,ocupado=()=>false,sonar=()=>{}}){
  const e=document.createElement('div');e.id='ojos';e.hidden=true;
  e.innerHTML='<div class="oj-nombres" aria-hidden="true"></div><button class="oj-salir" data-a="ojos:sal">'+tr('Volver a la calle')+'<kbd>'+tr('Esc')+'</kbd></button><div class="oj-bajo"><div class="oj-lleva papel"></div><section class="oj-pie papel" aria-label="'+tr('Qué hay a tu alrededor')+'"><div class="oj-carta" aria-live="polite"></div><div class="oj-caras"></div></section></div>';
  document.body.append(e);
  const $=q=>e.querySelector(q),carta=$('.oj-carta'),caras=$('.oj-caras'),nombres=$('.oj-nombres'),mochila=$('.oj-lleva'),r={ang:FRENTE,alto:-.07,meta:null},teclas=new Set(),letreros=new Map();
  let s=null,fase='',t=0,lista=[],elige='',dedo=null,replica=null,sigo=true,yo='',vuelo=null,llevo='',apuntado='',repaso=0;
  const abierta=()=>['entra','mira','habla','vuela'].includes(fase),de=id=>lista.find(q=>q.id===id),quien=id=>get(s,id)||s.npcs.find(q=>q.id===id)||s.cars.find(q=>q.id===id);
  const foco=()=>{const w=innerWidth,h=innerHeight;return Math.max(Math.min(h*.75,w*1.05),w*.486);};
  const hacia=y=>Math.atan((y-innerHeight/2)/foco()),libre=()=>Math.max(-.42,Math.min(-.07,hacia($('.oj-bajo').getBoundingClientRect().top*.68)));
  function bajo(){const q=document.getElementById('charla'),y=q&&!q.hidden?q.getBoundingClientRect().bottom:0;return y?Math.min(.3,Math.max(-.07,hacia(y+(innerHeight-y)*.2))):-.07;}
  function pon(){
    const habla=fase==='habla';
    const abre=1-.22*(1-suave(Math.min(1,t/.3))),campo=2*Math.atan(innerWidth/2/(foco()*abre));r.ang=vuelta(r.ang);r.alto=clamp(r.alto,-.42,.3);
    v.giro={id:s.ctrl,ang:r.ang,alto:r.alto,campo,selfie:false,ojos:true,miran:!habla,elige:apuntado||(habla?'':elige),mios:new Set(habla?[s.charla.id]:lista.filter(q=>q.mio).map(q=>q.id)),foco:new Set(habla?[s.charla.id,...apuntado?[apuntado]:[]]:lista.map(q=>q.id)),puntos:habla?[]:lista.filter(q=>['local','muro'].includes(q.cosa?.k)).map(q=>({id:q.id,x:q.en.x,y:q.en.y}))};
  }
  function pintaLleva(){
    const p=get(s,yo),h=!p?'':'<span class="oj-soy">'+foto(p.id)+'<b><i>'+tr('Manejas a')+'</i>'+esc(p.name)+'</b></span><div class="lleva" aria-label="'+tr('Lo que lleva')+'">'+llevaHtml(s,p)+'</div>';
    if(h!==llevo){llevo=h;mochila.innerHTML=h;}
  }
  function pintaPie(){
    const q=de(elige),p=q?.p,g=guia(s)?.quien;
    carta.innerHTML=!lista.length?'<div class="oj-quien"><b>'+tr('No tienes nada ni a nadie cerca')+'</b></div>':!q?'<div class="oj-quien"><b>'+tr('¿Qué quieres hacer?')+'</b><small>'+tr('Elige a alguien o algo.')+'</small></div>':q.cosa?'<div class="oj-quien"><b>'+esc(q.nombre)+'</b><small>'+esc(q.sitio)+'</small>'+(q.sub?'<q>'+esc(q.sub)+'</q>':'')+'</div><div class="oj-botones">'+q.ops.map((o,i)=>'<button class="'+(i?'':'main')+'" data-a="'+o.a+'">'+esc(o.name)+(i?'':'<kbd>E</kbd>')+'</button>').join('')+'</div>':
      '<div class="oj-quien"><b>'+esc(q.nombre)+'</b><small>'+(q.mio?'<i>'+tr('De tu grupo')+'</i>':esc(q.sitio.charAt(0).toUpperCase()+q.sitio.slice(1)))+(p?' · '+esc(estado(s,p)):'')+'</small>'+(p?iconosDe(s,p):'')+(q.motivo||replica?.id===q.id?'<q>'+esc(q.motivo||replica.text)+'</q>':'')+'</div>'+
      '<div class="oj-botones">'+(q.verbo?'<button class="main'+(g===q.id?' senalado':'')+'" data-a="ojos:habla:'+q.id+'">'+q.verbo+'<kbd>E</kbd></button>':'')+(q.llevar?'<button data-a="llevar:'+q.id+'">'+tr('Manejar')+'</button>':'')+(q.dni?'<button data-a="ficha:'+q.id+'">'+tr('DNI')+'</button>':'')+'</div>';
    caras.innerHTML=lista.map(w=>'<button data-a="ojos:mira:'+w.id+'" class="'+(w.cosa?'cosa ':'')+(w.mio?'mio ':'')+(w.id===elige?'on ':'')+(w.urge?'urge ':'')+(g===w.id&&w.id!==elige?'senalado':'')+'" aria-pressed="'+(w.id===elige)+'">'+(w.cosa?icono(w.icono):foto(w.cara))+'<span>'+esc(w.nombre)+'</span></button>').join('');
    caras.querySelector('.on')?.scrollIntoView({block:'nearest',inline:'center'});
  }
  function mira(id,gira=true){elige=id;const q=de(id);if(q&&gira)r.meta=q.ang;pintaPie();}
  function abre(q,id=''){
    if(abierta()||q.ev||q.ended||q.talk)return false;
    s=q;yo=s.ctrl;replica=null;v.mira=null;lista=entorno(s);const g=guia(s)?.quien;elige=(de(id)||lista.find(q=>q.id===g&&(q.verbo||q.llevar))||lista[0])?.id||'';
    r.ang=FRENTE;r.alto=-.07;r.meta=null;teclas.clear();dedo=null;t=0;fase='entra';sonar('paper');if(v.calma)corta();return true;
  }
  function corta(){llevo='';pintaLleva();if(s.charla){conversa();return;}fase='mira';t=v.calma?1:0;v.asoma=0;r.meta=null;const q=de(elige);if(q){if(v.calma)r.ang=q.ang;else r.meta=q.ang;}e.hidden=false;document.body.classList.add('oj-mirando');pintaPie();r.alto=libre();pon();}
  function conversa(){fase='habla';lista=entorno(s);t=1;v.asoma=0;sigo=true;teclas.clear();dedo=null;for(const q of letreros.values())q.remove();letreros.clear();e.hidden=false;e.classList.add('oj-hablando');document.body.classList.add('oj-mirando');pon();}
  function cierra(seco=false){
    if(!fase||fase==='sale'&&!seco)return;const via=fase;fase=seco||v.calma?'':'sale';t=via==='entra'?SALE*(1-v.asoma):0;v.giro=null;v.asoma=fase?via==='entra'?v.asoma:1:0;
    e.hidden=true;e.classList.remove('oj-hablando','oj-volando');vuelo=null;apuntado='';teclas.clear();dedo=null;for(const q of letreros.values())q.remove();letreros.clear();document.body.classList.remove('oj-mirando');
  }
  function habla(id=elige){const q=de(id);if(fase==='mira'&&q?.cosa){carta.querySelector('.oj-botones button')?.click();return true;}if(fase!=='mira'||!q?.verbo)return false;sonar('talk');const vale=hacer(q.k==='dario'?'hablar':'conversar',id);
    if(s.charla){conversa();return true;}if(vale||s.ev||s.talk){cierra();return true;}
    const dicho=s.speech.filter(b=>b.id===id).at(-1);replica={id,text:dicho?.text||tr('Ahora no puede hablar.')};pintaPie();return false;
  }
  function salta(id){
    const a=get(s,yo),b=get(s,id);if(fase!=='mira'||!a||!b)return false;
    if(!hacer('controlar',id)){const d=s.speech.filter(b=>b.id===id).at(-1);replica={id,text:d?.text||tr('Ahora no puede.')};pintaPie();return false;}
    yo=id;replica=null;teclas.clear();dedo=null;r.meta=null;for(const q of letreros.values())q.remove();letreros.clear();const antes=lista;lista=entorno(s);sonar('paper');
    const vuelta180=Math.atan2(a.y-b.y,a.x-b.x);elige=de(a.id)?a.id:lista[0]?.id||'';llevo='';pintaLleva();pintaPie();
    if(v.calma){r.ang=vuelta180;r.alto=libre();pon();return true;}
    const giro=vuelta(vuelta180-r.ang);vuelo={a:a.id,b:id,x:a.x,y:a.y,ang:r.ang,alto:r.alto,fin:libre(),giro:Math.abs(giro)>3?Math.abs(giro):giro,foco:new Set([...antes,...lista].map(q=>q.id))};fase='vuela';t=0;e.classList.add('oj-volando');vuela();return true;
  }
  function vuela(){
    const u=Math.min(1,t/VUELO),p=get(s,yo),m=suave(u),g=suave(clamp((u-.08)/.84,0,1)),h=Math.sin(Math.PI*u)**2;
    r.ang=vuelo.ang+vuelo.giro*g;r.alto=vuelo.alto+(vuelo.fin-vuelo.alto)*m;const alto=r.alto-.2*h,campo=2*Math.atan(innerWidth/2/(foco()*(1-.14*h)));
    v.giro={id:yo,ang:r.ang,alto,campo,selfie:false,ojos:true,miran:true,elige:'',mios:new Set(),foco:vuelo.foco,x:vuelo.x+(p.x-vuelo.x)*m,y:vuelo.y+(p.y-vuelo.y)*m,sube:1.9*h,oculta:u<.5?vuelo.a:vuelo.b};
    if(u>=1){vuelo=null;fase='mira';e.classList.remove('oj-volando');pon();}
  }
  function sigue(n){const l=[...lista].sort((a,b)=>vuelta(a.ang-FRENTE)-vuelta(b.ang-FRENTE)),i=l.findIndex(q=>q.id===elige);if(l.length)mira(l[(i+n+l.length)%l.length].id);}
  function rotula(){
    const vistos=escena.mirados().sort((a,b)=>(b.id===elige)-(a.id===elige)||a.z-b.z),usados=new Set(),puestos=[],W=innerWidth;
    for(const m of vistos){
      const q=de(m.id);if(!q||!q.mio&&!q.urge&&!q.cosa&&q.id!==elige||m.X<0||m.X>W)continue;
      let b=letreros.get(q.id);if(!b){b=document.createElement('span');b.textContent=q.nombre;letreros.set(q.id,b);nombres.append(b);}
      usados.add(q.id);b.className=(q.cosa?'cosa ':'')+(q.id===elige?'on':'');const w=b.offsetWidth,h=b.offsetHeight,x=clamp(m.X,w/2+6,W-w/2-6)-w/2;let y=m.Y-m.k*(q.cosa?q.en.alto+.1:2.08)-h;for(let i=0;i<puestos.length;i++){const o=puestos[i];if(x<o.x+o.w+4&&x+w+4>o.x&&y<o.y+o.h+3&&y+h+3>o.y){y=o.y-h-3;i=-1;}}puestos.push({x,y,w,h});b.style.transform='translate('+Math.round(x)+'px,'+Math.round(Math.max(8,y))+'px)';
    }
    for(const [id,b] of letreros)if(!usados.has(id)){b.remove();letreros.delete(id);}
  }
  function platica(dt){
    const p=s.charla&&quien(s.charla.id),a=get(s,yo);if(!p){cierra();return;}
    const x=(teclas.has('ArrowRight')?1:0)-(teclas.has('ArrowLeft')?1:0),y=(teclas.has('ArrowUp')?1:0)-(teclas.has('ArrowDown')?1:0);
    if(x||y){sigo=false;r.ang+=x*GIRO*dt;r.alto+=y*.8*dt;}
    if(sigo){const k=v.calma?1:Math.min(1,dt*9);r.ang+=vuelta(Math.atan2(p.y-a.y,p.x-a.x)-r.ang)*k;r.alto+=(bajo()-r.alto)*k;}pon();
  }
  function entrada(){
    const k=c=>teclas.has(c)?1:0,f=k('KeyW')-k('KeyS'),l=k('KeyD')-k('KeyA'),c=Math.cos(r.ang),n=Math.sin(r.ang);
    return fase==='habla'&&(f||l)?{x:c*f-n*l,y:n*f+c*l,run:!!(k('ShiftLeft')||k('ShiftRight'))}:{x:0,y:0,run:false};
  }
  function pinta(q,dt){
    if(!fase)return;s=q;t+=dt;
    if(fase==='sale'){v.asoma=Math.max(0,1-suave(Math.min(1,t/SALE)));if(t>=SALE){fase='';v.asoma=0;}return;}
    if(s.ended||s.ev||s.ctrl!==yo||!get(s,yo)){cierra(true);return;}
    if(fase==='vuela'){vuela();return;}pintaLleva();
    if(fase==='habla'){repaso-=dt;if(repaso<=0){repaso=.4;lista=entorno(s);}platica(dt);return;}
    if(fase==='entra'){v.asoma=suave(Math.min(1,t/ENTRA));if(t>=ENTRA)corta();return;}
    const k=(...l)=>l.some(c=>teclas.has(c))?1:0,x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),y=k('KeyW','ArrowUp')-k('KeyS','ArrowDown');
    if(x||y){r.meta=null;r.ang+=x*GIRO*dt;r.alto+=y*.8*dt;}
    if(r.meta!==null){const d=vuelta(r.meta-r.ang);if(Math.abs(d)<.004||v.calma){r.ang=r.meta;r.meta=null;}else r.ang+=d*Math.min(1,dt*9);}
    pon();rotula();
  }
  function toca(X,Y){
    let b=null,m=1e9;for(const q of escena.mirados()){if(!de(q.id))continue;const g=q.k*(de(q.id).cosa?.9:.36)+(v.tactil?8:0),d=Math.abs(X-q.X);if(d>g||Y<q.Y-q.k*2.05||Y>q.Y+8)continue;const n=(d/g+q.z*.7)*(q.id===elige?.6:1);if(n<m){m=n;b=q;}}return b?.id||'';
  }
  e.addEventListener('pointerdown',q=>{if(dedo||fase==='vuela'||q.target.closest('button,.oj-pie,.oj-lleva')||q.pointerType==='mouse'&&q.button)return;e.setPointerCapture(q.pointerId);v.tactil=q.pointerType!=='mouse';dedo={id:q.pointerId,X:q.clientX,Y:q.clientY,x:q.clientX,y:q.clientY,mueve:false};});
  e.addEventListener('pointermove',q=>{
    if(!dedo){if(q.pointerType==='mouse')e.style.cursor=fase==='mira'&&toca(q.clientX,q.clientY)?'pointer':'grab';return;}if(dedo.id!==q.pointerId)return;
    if(!dedo.mueve&&Math.hypot(q.clientX-dedo.X,q.clientY-dedo.Y)>(q.pointerType==='mouse'?7:12))dedo.mueve=true;
    if(dedo.mueve){r.meta=null;sigo=false;r.ang-=(q.clientX-dedo.x)/foco();r.alto+=(q.clientY-dedo.y)/foco();}dedo.x=q.clientX;dedo.y=q.clientY;
  });
  const suelta=(q,vale)=>{if(dedo?.id!==q.pointerId)return;const d=dedo;dedo=null;if(!vale||d.mueve||fase!=='mira')return;const id=toca(q.clientX,q.clientY);id?mira(id,false):cierra();};
  e.addEventListener('pointerup',q=>suelta(q,true));e.addEventListener('pointercancel',q=>suelta(q,false));
  addEventListener('blur',()=>{teclas.clear();dedo=null;});addEventListener('keyup',q=>teclas.delete(q.code));
  addEventListener('keydown',q=>{
    if(!abierta()||ocupado()||q.ctrlKey||q.metaKey||q.altKey)return;const c=q.code,boton=document.activeElement?.closest?.('#ojos button,#charla button');
    if(fase==='habla'&&/^(Digit|Numpad)\d$/.test(c)||c==='Tab'&&fase==='habla')return;
    if((c==='Enter'||c==='Space')&&boton){q.stopImmediatePropagation();return;}
    q.preventDefault();q.stopImmediatePropagation();if(q.repeat)return;
    if(c==='Escape'){cierra();return;}if(fase==='habla'){teclas.add(c);return;}if(fase!=='mira')return;
    if(c==='KeyE'||c==='Enter'||c==='Space')habla();else if(c==='Tab')sigue(q.shiftKey?-1:1);else teclas.add(c);
  },true);
  return {abre,cierra,pinta,habla,mira,entrada,salta,e,
    apunta:(q,X,Y)=>q===e||nombres.contains(q)?toca(X,Y):'',destaca(id){apuntado=id&&de(id)?id:'';},recibe(id){if(fase!=='mira'||!de(id))return;const d=s.speech.filter(b=>b.id===id).at(-1);lista=entorno(s);mira(id);if(d){replica={id,text:d.text};pintaPie();}},
    get tocable(){return fase==='mira'||fase==='habla';},get volando(){return fase==='vuela';},get para(){return ['entra','mira','vuela'].includes(fase);},get hablando(){return fase==='habla';},manda(k,id){if(k==='sal')cierra();else if(k==='mira')mira(id);else if(k==='habla')habla(id);},gira(a){r.meta=null;r.ang=a;},get abierta(){return abierta();},get lista(){return lista;},get elige(){return elige;}};
}
