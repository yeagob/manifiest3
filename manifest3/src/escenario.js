import {canvas,cut,rect,GOLD,CREAM,INK} from './paper.js';
import {aspecto,figura,lienzo} from './figura.js';
import {crearSaltitos,golpe,ANIMO} from './saltitos.js';
import {MANDOS} from './caras.js';
import {ANCHO,ALTO,pintarLugar,pizarra,silla} from './lugares.js';
const PIE=800,FILAS=[[668,150],[724,164],[780,178]],LUZ=[[-.12,0],[.12,0],[1,1],[-1,1]];
export function crearEscenario(cv){
  const saltitos=crearSaltitos(),fondos=new Map(),aspectos=new Map(),quienes=new Map(),c=cv.getContext('2d');let escena=null,estado={},clave='';
  const asp=id=>{if(!aspectos.has(id))aspectos.set(id,aspecto(id,MANDOS.includes(id)?'policia':id==='delegada'?'cabeza':'',{}));return aspectos.get(id);};
  const yo=id=>{if(!quienes.has(id))quienes.set(id,{id,x:0,y:0,v:0});return quienes.get(id);};
  function fondo(res){
    const l=estado.listas,b=escena.lugar+(escena.noche?'noche':'')+res,k=b+(l?l.map(q=>q.titulo+q.notas.join()).join():'');if(k===clave&&fondos.get('ya'))return fondos.get('ya');
    if(!fondos.has(b)){fondos.clear();fondos.set(b,pintarLugar(escena.lugar,res,escena.noche));}
    let f=fondos.get(b);if(l){const q=canvas(f.width,f.height),g=q.getContext('2d');g.drawImage(f,0,0);g.scale(res,res);pizarra(g,l);f=q;}
    clave=k;fondos.set('ya',f);return f;
  }
  function luz(x,y){
    const a=30,p=LUZ.map(([u,v])=>[x+u*(v?150:90),v?y+8:a]);c.save();c.globalAlpha=.24;cut(c,p,GOLD,{seed:3,shadow:0,amp:2,step:30});c.restore();
    cut(c,rect(x-2,-60,4,70,0),INK,{shadow:0});cut(c,[[x-18,4],[x+18,4],[x+46,40],[x-46,40]],INK,{seed:5,shadow:4});cut(c,rect(x-30,36,60,10,1),CREAM,{seed:6,shadow:0});
  }
  function pintar(t,calma,tapado=0){
    if(!escena)return;const D=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    const W=Math.round(w*D),H=Math.round(h*D);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
    const libre=h-tapado,s=Math.max(w/ANCHO,libre/PIE),res=Math.min(1.5,Math.ceil(s*D*4)/4),vista=w/s,habla=escena.gente.find(p=>p.id===estado.habla);
    const xs=escena.gente.map(p=>p.x),centro=habla?habla.x:(Math.min(...xs)+Math.max(...xs))/2,junto=q=>estado.listas?Math.max(1262-vista,Math.min(678,q)):q,cabe=q=>habla?Math.max(habla.x+90-vista,Math.min(habla.x-90,q)):q,x0=Math.max(0,Math.min(ANCHO-vista,cabe(junto(centro-vista/2))));
    c.setTransform(D*s,0,0,D*s,-x0*s*D,(libre-PIE*s)*D);c.drawImage(fondo(res),0,0,ANCHO,ALTO);
    const taller=['taller','sala','comisaria','garaje'].includes(escena.lugar),gente=[...escena.gente].sort((a,b)=>(a.fila??1)-(b.fila??1));if(taller&&habla)luz(habla.x,FILAS[habla.fila??1][0]);
    for(const p of gente){
      const [y,k]=FILAS[p.fila??1],esta=!p.llega||estado.llegaron?.includes(p.id),dice=p.id===estado.habla;
      if(p.silla)silla(c,p.x,y,k,!esta);if(!esta)continue;
      const pose=dice?estado.pose||'talk':estado.todos||(p.silla?'silla':p.pose||''),j=saltitos.paso(yo(p.id),golpe(t,30)),q=calma?0:saltitos.reloj(j,pose,t),canta=estado.todos==='chant'||p.animo==='canta',animo=canta?'canta':dice?'habla':p.animo||estado.animo||ANIMO[pose]||'';
      c.fillStyle='rgba(38,27,32,.5)';c.beginPath();c.ellipse(p.x,y,k*.4,k*.07,0,0,7);c.fill();
      c.save();c.translate(p.x+(p.silla&&dice?(p.izquierda?-.32:.32)*k:0),y);c.scale(k,k);figura(lienzo(c),asp(p.id),{pose,item:dice&&!p.item?null:p.item||null,raised:p.item==='bandera',flip:!!p.izquierda,t:q,gesto:saltitos.gesto(j,animo,t,dice?estado.tono:''),cierra:saltitos.parpadea(j,t)||saltitos.entorna(j,animo,t)},0);c.restore();
    }
  }
  return {poner(e,x={}){escena=e;estado=x;},pintar};
}
