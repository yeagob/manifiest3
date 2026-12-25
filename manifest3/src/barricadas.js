import {APARCA} from './seccion.js';
import {deed,bump,log} from './nucleo.js';
import {tr} from './idioma.js';
export const EMPUJABLES={contenedor:{name:tr('el contenedor'),ancho:1.1,paso:.5},obra:{name:tr('la valla de obra'),ancho:.95,paso:.75}};
export const BORDILLO=1.5;
export const PIEZAS=2;
export const AGUANTE=9;
const JUNTAS=3.2,PEGADO=.8;
export const enCalzada=o=>o.y>BORDILLO;
const suma=o=>!!EMPUJABLES[o.k]&&!o.por&&enCalzada(o);
const corta=o=>!!o.bar&&!o.por&&enCalzada(o);
export function cerrarPaso(s,o){
  if(!suma(o)||o.dead)return false;
  const l=s.objects.filter(q=>suma(q)&&Math.abs(q.x-o.x)<JUNTAS);if(l.length<PIEZAS||o.bar)return false;
  const crece=l.some(q=>q.bar);for(const q of l)if(!q.bar){q.bar=1;q.aguante=AGUANTE;}
  s.guard=true;if(crece){log(s,tr('La barricada crece. Aguantará más.'),'join');return true;}
  deed(s,'barricada');bump(s,'tension',9);log(s,tr('¡Barricada! La policía tendrá que apartarla para pasar.'),'goal');return true;
}
export function tope(s,a,b){
  if(a<-90)return b;let x=b;
  for(const o of s.objects){if(!corta(o))continue;if(a<=o.x&&x>o.x-PEGADO){x=o.x-PEGADO;o.asedio=true;}else if(a>o.x&&x<o.x+PEGADO){x=o.x+PEGADO;o.asedio=true;}}
  return x;
}
export function barricadasStep(s,dt){
  for(const o of s.objects){
    if(!o.asedio)continue;o.asedio=false;if(o.fire>0||!corta(o))continue;
    o.aguante=(o.aguante??AGUANTE)-dt;if(o.aguante>0)continue;
    o.bar=0;o.aguante=0;o.y=APARCA;if(!s.objects.some(corta))log(s,tr('La policía aparta la barricada.'),'bad');
  }
}
export function esquivar(p,l,dt){
  for(const o of l){const dy=p.y-o.y;if(Math.abs(p.x-o.x)<o.ancho&&Math.abs(dy)<.5){const lado=o.y>4.9?-1:dy<0?-1:1;p.y+=lado*Math.min(.5+Math.abs(dy),3*dt);}}
}
export const estorbos=s=>s.objects.filter(o=>EMPUJABLES[o.k]&&enCalzada(o)).map(o=>({x:o.x,y:o.y,ancho:EMPUJABLES[o.k].ancho+.1}));
export const lastre=(s,p)=>EMPUJABLES[s.objects[p.empuja-1]?.k]?.paso||1;
