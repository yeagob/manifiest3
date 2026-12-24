import {lead,get,able} from './nucleo.js';
import {OBJETOS,compartible} from './objetos.js';
import {noPasa} from './inventario.js';
import {foto,boton,esc} from './ficha.js';
import {tr} from './idioma.js';
export const UMBRAL={dedo:12,raton:7};
export const objetoDe=a=>/^usar:/.test(a||'')?a.split('|')[1]:'';
export const aviso=(s,k,id)=>{const p=get(s,id),no=noPasa(s,k,p);return {vale:!no,texto:!p?'':no?p.name+': '+no.charAt(0).toLowerCase()+no.slice(1):tr('Dárselo a {name}',{name:p.name})};};
export const confirmar=(s,k,id,dibujo)=>'<div class="entrega"><img src="'+dibujo+'" alt=""><i aria-hidden="true"></i>'+foto(id)+'</div><h2>'+tr('¿Se lo das a {name}?',{name:esc(get(s,id).name)})+'</h2><p>'+esc(OBJETOS[k].name)+'</p><div class="choices row">'+boton('dar:'+k+'|'+id,tr('Dárselo'))+boton('close',tr('No'),'','alt')+'</div>';
export function makeArrastre({raiz,lienzo,scene,estado,activo,abrir,cara='.gente [data-a^="llevar:"]',apunta=null,destaca=()=>{}}){
  let caja=document.getElementById('arrastre');if(!caja){caja=document.createElement('div');caja.id='arrastre';caja.hidden=true;document.body.append(caja);}
  let g=null,fuera=0,callar=false;
  const caras=()=>[...raiz.querySelectorAll(cara)],idDe=b=>b.dataset.a.split(':').at(-1);
  function destino(){
    const e=document.elementFromPoint(g.X,g.Y),b=e?.closest?.(cara);if(b&&raiz.contains(b))return idDe(b);if(apunta)return apunta(e,g.X,g.Y);
    if(e!==lienzo)return '';const r=lienzo.getBoundingClientRect(),q=scene.tocar(estado(),g.X-r.left,g.Y-r.top);return q?.k==='persona'&&q.p.role==='mani'&&q.p.id!==lead(estado())?.id?q.p.id:'';
  }
  function colocar(){
    const w=caja.offsetWidth/2,alto=caja.offsetHeight+(g.dedo?26:8);
    caja.style.transform='translate('+Math.round(Math.min(innerWidth-w-6,Math.max(w+6,g.X))-w)+'px,'+Math.round(Math.max(6,g.Y-alto))+'px)';
  }
  function mirar(){
    if(!g?.va)return;const s=estado(),a=lead(s);if(!activo()||!a||a.id!==g.de||!a.items.includes(g.k)){dejar();return;}
    g.id=destino();const r=g.id?aviso(s,g.k,g.id):{vale:false,texto:''};g.vale=r.vale;destaca(g.id);
    const t=caja.firstChild;t.textContent=r.texto;t.hidden=!r.texto;caja.className=r.texto?r.vale?'si':'no':'';
    for(const b of caras()){const id=idDe(b);b.classList.toggle('nopuede',!!noPasa(s,g.k,get(s,id)));b.classList.toggle('destino',id===g.id&&g.vale);}
    colocar();requestAnimationFrame(mirar);
  }
  function empezar(){
    clearTimeout(fuera);g.va=true;caja.innerHTML='<span role="status"></span><img src="'+g.dibujo+'" alt="">';caja.hidden=false;document.body.classList.add('dando');
    try{raiz.setPointerCapture(g.p);}catch{}
    mirar();
  }
  function dejar(espera=0){
    for(const b of caras())b.classList.remove('nopuede','destino');document.body.classList.remove('dando');g=null;destaca('');
    clearTimeout(fuera);if(espera)fuera=setTimeout(()=>{caja.hidden=true;},espera);else caja.hidden=true;
  }
  raiz.addEventListener('pointerdown',e=>{
    const b=e.target.closest('.lleva [data-a]'),k=objetoDe(b?.dataset.a),a=lead(estado());callar=false;
    if(g||!k||!compartible(k)||!activo()||!a||!able(a)||e.pointerType==='mouse'&&e.button!==0)return;
    g={p:e.pointerId,k,de:a.id,dibujo:b.querySelector('img').src,dedo:e.pointerType!=='mouse',X0:e.clientX,Y0:e.clientY,X:e.clientX,Y:e.clientY,va:false,id:'',vale:false};
  });
  raiz.addEventListener('dragstart',e=>e.preventDefault());
  raiz.addEventListener('contextmenu',e=>{if(e.target.closest('.lleva'))e.preventDefault();});
  document.addEventListener('pointermove',e=>{
    if(!g||e.pointerId!==g.p)return;g.X=e.clientX;g.Y=e.clientY;
    if(!g.va&&Math.hypot(g.X-g.X0,g.Y-g.Y0)>UMBRAL[g.dedo?'dedo':'raton'])empezar();
  });
  document.addEventListener('pointerup',e=>{
    if(!g||e.pointerId!==g.p)return;if(!g.va){g=null;return;}
    g.X=e.clientX;g.Y=e.clientY;mirar();if(!g)return;callar=true;setTimeout(()=>{callar=false;},60);
    const {k,id,vale,dibujo}=g;dejar(id&&!vale?1800:0);if(id&&vale)abrir(confirmar(estado(),k,id,dibujo),'dar','corto');
  });
  document.addEventListener('pointercancel',e=>{if(g&&e.pointerId===g.p)dejar();});
  addEventListener('blur',()=>{if(g)dejar();});
  document.addEventListener('click',e=>{if(callar){callar=false;e.preventDefault();e.stopPropagation();}},true);
  return {get dando(){return !!g?.va;}};
}
