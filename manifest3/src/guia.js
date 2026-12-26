import {ORDEN} from './levels.js';
import {stage,STAGES} from './etapas.js';
import {lead,gap,able,mine,holds,has} from './nucleo.js';
import {tr} from './idioma.js';
const cerca=(s,f)=>{const a=lead(s);return s.people.filter(p=>p.id!==s.ctrl&&f(p)).sort((p,q)=>gap(p,a)-gap(q,a))[0]?.id||'';};
const lleva=k=>s=>holds(lead(s),k)?'':cerca(s,p=>mine(s,p)&&able(p)&&holds(p,k));
const sabe=t=>s=>has(lead(s),t)?'':cerca(s,p=>mine(s,p)&&able(p)&&has(p,t));
const G=(raton,dedo,senala=[],quien=null)=>({raton,dedo,senala,quien});
const usa=(k,raton,dedo,sin,mas=[])=>s=>holds(lead(s),k)?G(raton,dedo,[...mas,'|'+k]):G(tr('Pulsa en tu tarjeta la cara señalada para manejar a esa persona. {sin}',{sin}),tr('Toca en tu tarjeta la cara señalada para manejar a esa persona. {sin}',{sin}),['llevar:'+lleva(k)(s)]);
const cambia=(g,busca)=>s=>{const id=busca(s);return id?{...g,senala:['llevar:'+id]}:g;};
const VAMOS=G(tr('Pulsa «Pedir» y elige «¡Vamos!».'),tr('Toca el megáfono y elige «¡Vamos!».'),['pedir','grito:vamos']);
const PARAD=G(tr('Elige «¡Parad!», en «Pedir», antes de pasaros de la plaza.'),tr('Elige «¡Parad!», en «Pedir», antes de pasaros de la plaza.'),['pedir','grito:parad']);
const CONSIGNA=G(tr('Pulsa «Pedir» y elige una consigna. Repite la misma hasta que la cante toda la mani.'),tr('Toca el megáfono y elige una consigna. Repite la misma hasta que la cante toda la mani.'),['pedir','grito:consigna']);
const ELIGE=tr({
  escolta:G('Te sigue alguien con miedo. La salida está calle atrás, a la izquierda.','Te sigue alguien con miedo. La salida está calle atrás, a la izquierda.'),
  carga:G('Quédate con tu gente en la puerta: aguanta más. O pulsa el banco, a la derecha: romperlo aleja a media fila.','Quédate con tu gente en la puerta: aguanta más. O toca el banco, a la derecha: romperlo aleja a media fila.'),
  respiro:G('Levanta a quien ha caído y acompaña a la salida a quien tiene miedo antes de que vuelvan.','Levanta a quien ha caído y acompaña a la salida a quien tiene miedo antes de que vuelvan.'),
  retirada:G('Se marchan. Mira quién queda en el suelo.','Se marchan. Mira quién queda en el suelo.'),
  cae:G('Han entrado en la imprenta.','Han entrado en la imprenta.')
});
export const GUIAS=tr({
  gatos:{
    andar:G('Pulsa en el suelo, junto a Mónica. También se camina con A, D, W y S.','Ve junto a Mónica con la palanca, o toca el suelo a su lado.',[],()=>'monica'),

    llevar:G('Mónica ha venido contigo: pulsa su cara en tu tarjeta, junto a «Viene con», o usa la tecla Q. Si quieres, dale antes la cacerola: arrástrala hasta ella.','Mónica ha venido contigo: toca su cara en tu tarjeta, abajo. Si quieres, dale antes la cacerola: arrástrala hasta ella.',['llevar:']),
    hablar:G('Pulsa sobre Mónica y elige «Interactuar».','Toca a Mónica y elige «Interactuar».',['ir:monica'],()=>'monica'),
    vamos:VAMOS,
    llegar:s=>s.pace?G(tr('Camináis sin pulsar nada. Si quieres, pide un cántico: quien lo oiga desde la acera puede unirse.'),tr('Camináis sin tocar nada. Si quieres, pide un cántico: quien lo oiga desde la acera puede unirse.')):VAMOS,
    parar:PARAD,
    cantar:s=>s.pace?PARAD:G(tr('Pulsa «Pedir» y elige un cántico. Cuando acabe, pide otro.'),tr('Toca el megáfono y elige un cántico. Cuando acabe, pide otro.'),s.cancion?[]:['pedir','grito:consigna'])
  },
  vispera:{
    vamos:VAMOS,
    panfletos:usa('panfleto',tr('Pulsa los panfletos en tu tarjeta. Tu personaje irá a repartirlos a la acera.'),tr('Toca los panfletos en tu tarjeta. Tu personaje irá a repartirlos a la acera.'),tr('Lleva los panfletos.'),['hacer:panfletos']),
    megafono:cambia(G(tr('Maneja a quien tenga el megáfono, pulsa «Pedir» y elige un cántico: se te oye el doble de lejos.'),tr('Maneja a quien tenga el megáfono, toca el megáfono y elige un cántico: se te oye el doble de lejos.'),['pedir','grito:consigna']),lleva('megafono')),
    sumar:G('Pulsa sobre alguien de la acera y elige «Interactuar». Lo que diga da la pista del motivo que le mueve.','Toca a alguien de la acera y elige «Interactuar». Lo que diga da la pista del motivo que le mueve.',['ir:'],s=>cerca(s,p=>p.role==='calle'&&!p.no&&s.time-p.talkAt>6)),
    duda:G('Pulsa sobre quien duda, elige «Escuchar» y busca la frase que calma su miedo.','Toca a quien duda, elige «Escuchar» y busca la frase que calma su miedo.',['ir:','atender'],s=>cerca(s,p=>p.role==='mani'&&p.doubt>0)),
    unisono:CONSIGNA
  },
  papel:{
    cartel:s=>usa('cartel',s.deeds.cartel?tr('Pulsa los carteles otra vez y prueba en otro sitio: también se pegan en contenedores y vallas.'):tr('Pulsa los carteles en tu tarjeta y elige una pared. Tu personaje irá hasta ella.'),s.deeds.cartel?tr('Toca los carteles otra vez y prueba en otro sitio: también se pegan en contenedores y vallas.'):tr('Toca los carteles en tu tarjeta y elige una pared. Tu personaje irá hasta ella.'),tr('Lleva los carteles.'),['cosa:'])(s),
    pasar:G('Arrastra un objeto de tu tarjeta hasta alguien que tengas al lado.','Arrastra un objeto de tu tarjeta hasta alguien que tengas al lado.',['usar:']),
    pintada:usa('spray',tr('Pulsa el espray en tu tarjeta y elige dónde: una pared, un contenedor o el suelo.'),tr('Toca el espray en tu tarjeta y elige dónde: una pared, un contenedor o el suelo.'),tr('Lleva el espray.'),['hacer:pintada','hacer:mural','cosa:']),
    gente:G('Pulsa «Pedir» y elige «Venid conmigo».','Toca el megáfono y elige «Venid conmigo».',['pedir','gente:venid'])
  },
  compas:{
    pasear:G('Abre el mapa y pulsa otra zona de la mani.','Toca el mapa, elige otra zona de la mani y pulsa «Ir aquí».',['mapa','saltar:']),
    tambor:usa('tambor',tr('Pulsa el tambor en tu tarjeta para cambiar el ritmo.'),tr('Toca el tambor en tu tarjeta para cambiar el ritmo.'),tr('Lleva un tambor.'),['hacer:tambor']),
    roda:cambia(G(tr('Yara y su gente saben abrir una roda. El bloque se detiene mientras dura.'),tr('Yara y su gente saben abrir una roda. El bloque se detiene mientras dura.'),['hacer:roda']),sabe('capoeira')),
    mitad:CONSIGNA
  },
  desalojo:{
    reunir:G('Aquí no se avanza: guardáis la puerta. Pulsa lo que lleva una marca para usarlo y pide «Venid conmigo» para reunir a tu gente.','Aquí no se avanza: guardáis la puerta. Toca lo que lleva una marca para usarlo.',['pedir','gente:venid']),
    ...Object.fromEntries([1,2,3,4].map(n=>['puerta'+n,s=>s.people.some(p=>p.fuera)?ELIGE.escolta:ELIGE[s.desalojo.fase]||ELIGE.carga]))
  },
  cordon:{
    micro:cambia(G(tr('Maneja a alguien del sindicato, acércate al camión y pulsa «Subir al micro».'),tr('Maneja a alguien del sindicato, acércate al camión y toca «Subir al micro».'),['hacer:micro']),sabe('camion')),
    consigna:CONSIGNA,
    cordon:G('La capitana escucha si hay poca tensión. Una sentada también abre el paso: «Pedir» y «¡Sentaos!».','La capitana escucha si hay poca tensión. Una sentada también abre el paso: «Pedir» y «¡Sentaos!».',['ir:'],()=>'ferrer'),
    entrar:VAMOS
  }
});
const ABRE={
  gatos:{andar:['objetos','hacer:cacerola'],llevar:['companeria'],vamos:['pedir','grito:vamos','mapa'],llegar:['ritmo','volver','consigna','grito:parad']},
  vispera:{vamos:['medidas'],panfletos:['hacer:panfletos']},
  papel:{cartel:['acciones','avisos'],gente:['gente']},
  compas:{tambor:['grito:ruido']},
  cordon:{micro:['grito:corred','grito:sentaos']}
};
const CUANDO={};
for(const [l,e] of Object.entries(ABRE))for(const [id,claves] of Object.entries(e))for(const k of claves)CUANDO[k]=[ORDEN.indexOf(l),STAGES[l].findIndex(q=>q.id===id)];
export function abierto(s,k){
  const c=CUANDO[k],n=ORDEN.indexOf(s.level);if(!c||n<0)return true;
  return n>c[0]||n===c[0]&&s.stage>=c[1];
}
export const suelta=(s,k)=>!!CUANDO[k]&&abierto(s,k);
const suya=(g,s)=>typeof g==='function'?g(s):g;
export function guia(s){
  const st=stage(s),g=st&&suya(GUIAS[s.level]?.[st.id],s);
  return g?{id:st.id,raton:g.raton,dedo:g.dedo,senala:g.senala,quien:g.quien?.(s)||''}:null;
}
