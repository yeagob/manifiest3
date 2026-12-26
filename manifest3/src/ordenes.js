import {act} from './acciones.js';
import {pasar,soltar,recoger} from './inventario.js';
import {foto,elegirPortada} from './prensa.js';
import {compartir} from './redes.js';
import {grito,gente,volver,interact,answer,call,jump,conversar,dejar,takeControl,cycle,jumpTo,sync,pedirMusica} from './sim.js';
import {desplegar,mandar,mover,disolver,hablarCon,custodiar,puerta} from './mando.js';
import {consignar,contestar} from './campana.js';
import {disparar} from './armas.js';
import {firmar} from './heridas.js';
import {clamp,LEN,lead} from './nucleo.js';
export const ORDENES={
  accion:(s,id,en='')=>{const p=lead(s);return !!p&&act(s,id,p,en);},
  coger:s=>{const p=lead(s);return !!p&&!s.ev&&!s.ended&&!s.talk&&!p.act&&recoger(s,p);},
  grito:(s,k,n=-1)=>grito(s,k,n),
  gente:(s,k)=>gente(s,k),
  musica:s=>pedirMusica(s),
  volver:s=>volver(s),
  hablar:(s,id='')=>interact(s,id),
  conversar:(s,id)=>conversar(s,id),
  responder:(s,i)=>answer(s,i),
  dejar:s=>dejar(s),
  llamar:(s,id)=>call(s,id),
  saltar:s=>jump(s),
  controlar:(s,id)=>takeControl(s,id),
  siguiente:s=>cycle(s),
  zona:(s,id)=>{const ok=jumpTo(s,id);if(ok)s.flags.salto=true;return ok;},
  pasar:(s,objeto,id)=>pasar(s,objeto,id),
  foto:(s,ang,campo,selfie)=>foto(s,ang,campo,selfie),
  portada:(s,n)=>elegirPortada(s,n),
  compartir:(s,n,texto)=>compartir(s,n,texto),
  soltar:(s,k)=>soltar(s,k),
  desplegar:(s,plan)=>!!s.mando&&!s.mando.listo&&desplegar(s,plan),
  mandar:(s,id,k)=>!!s.mando&&mandar(s,id,k),
  trasladar:(s,id,lugar)=>!!s.mando&&mover(s,id,lugar),
  luces:(s,si)=>!!s.mando?.listo&&(s.mando.sirenas=!!si,true),
  disparar:(s,id,k,x,y)=>!!s.mando&&disparar(s,id,k,x,y),
  disolver:(s,l)=>!!s.mando&&disolver(s,l),
  custodiar:(s,k,...d)=>custodiar(s,k,...d),
  dialogar:(s,k)=>!!s.mando&&hablarCon(s,k),
  consigna:(s,q)=>!!s.mando&&consignar(s,q),
  contestar:(s,i)=>!!s.mando&&contestar(s,i),
  puerta:(s,k)=>!!s.mando&&puerta(s,k),
  firmar:(s,n)=>!!s.mando&&firmar(s,n),
  mirar:(s,x)=>{s.eye=clamp(x,Math.min(-30,...s.blocks.map(b=>b.on?b.x-b.len-6:0)),LEN(s)+6);sync(s);}
};
export const ordenar=(s,o,...args)=>s&&ORDENES[o]?ORDENES[o](s,...args):false;
