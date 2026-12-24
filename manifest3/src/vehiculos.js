import {INK,CREAM,RED,GOLD,sans} from './paper.js';
import {print} from './vestuario.js';
import {tr} from './idioma.js';
const rueda=(g,R,put,x,r)=>{const p=k=>Array.from({length:14},(_,i)=>[x+Math.cos(i*.4488)*r*k,-r+Math.sin(i*.4488)*r*k]);put(g,p(1),INK);put(g,p(.55),'#8f8f86',{shadow:0});put(g,p(.2),INK,{shadow:0});};
const caja=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const rotulo=(g,R,t,x,y,s,c)=>{g.fillStyle=c;g.font=sans(s*R,'900');g.textAlign='center';g.textBaseline='middle';g.fillText(t,x*R,y*R);};
export const VEHICULOS=tr({
  furgon:{name:'Furgón policial',draw(g,R,put){
    const o={clean:true},exp={print:print('expediente'),printScale:.7*R/170,printA:.4,clean:true};
    put(g,[[-2.45,-2.3],[1.5,-2.35],[2.1,-1.5],[2.5,-1.3],[2.52,-.4],[-2.5,-.4]],'#2b557a',exp);put(g,caja(-2.48,-1.1,5,.24),'#dfe3cf',o);put(g,caja(-2.48,-.62,5,.22),'#1b2f42',o);
    put(g,[[1.02,-2.12],[1.42,-2.14],[1.92,-1.46],[1.02,-1.44]],'#c7d6cf',{...o,dots:.3});for(let i=0;i<4;i++){const x=-2.2+i*.78;put(g,caja(x,-2.06,.62,.56),'#9db7bb',{...o,dots:.3});g.strokeStyle='#1d3d5b';g.lineWidth=.025*R;for(let k=1;k<5;k++){g.beginPath();g.moveTo((x+k*.124)*R,-2.06*R);g.lineTo((x+k*.124)*R,-1.5*R);g.stroke();}}
    rotulo(g,R,tr('POLICÍA'),-.9,-1.28,.27,'#dfe3cf');rotulo(g,R,tr('UNIDAD 07')+' · '+tr('EXP. 1962'),-.6,-.975,.13,'#1d3d5b');put(g,caja(.2,-2.62,.95,.25),'#4f9fc4',o);put(g,caja(.6,-2.62,.16,.25),CREAM,{...o,shadow:0});put(g,caja(2.3,-1.12,.2,.2),GOLD,o);put(g,caja(2.34,-.62,.28,.24),'#54585a',o);rueda(g,R,put,-1.55,.43);rueda(g,R,put,1.55,.43);}},
  patrulla:{name:'Coche patrulla',draw(g,R,put){
    const o={clean:true};put(g,[[-1.35,-.95],[-.85,-1.5],[.55,-1.52],[1.2,-.95]],'#e8e4d4',{...o,text:.3});put(g,[[-1.05,-.95],[-.72,-1.38],[-.18,-1.4],[-.18,-.95]],'#9db7bb',{...o,dots:.3});put(g,[[-.06,-.95],[-.06,-1.4],[.48,-1.4],[.94,-.95]],'#c7d6cf',{...o,dots:.3});
    put(g,[[-2.05,-.98],[1.3,-1.02],[2.02,-.82],[2.08,-.34],[-2.08,-.34]],'#e8e4d4',{...o,print:print('expediente'),printScale:.6*R/170,printA:.6});put(g,[[-2.07,-.8],[2.04,-.8],[2.06,-.52],[-2.07,-.52]],'#2b557a',o);rotulo(g,R,tr('POLICÍA'),-.15,-.655,.23,'#dfe3cf');put(g,caja(-.5,-1.68,.8,.17),'#4f9fc4',o);put(g,caja(-.17,-1.68,.14,.17),CREAM,{...o,shadow:0});put(g,caja(1.86,-.78,.18,.16),GOLD,o);rueda(g,R,put,-1.25,.36);rueda(g,R,put,1.25,.36);}},
  camion:{name:'Camioncito del altavoz',draw(g,R,put){
    put(g,[[-2.1,-.95],[1,-.98],[1,-.45],[-2.1,-.42]],'#8a4a36',{text:.35});for(const x of [-2,-1.05,-.1,.8])put(g,[[x,-1.5],[x+.07,-1.5],[x+.07,-.9],[x,-.9]],'#5a3a28');put(g,[[-2.05,-1.5],[.95,-1.53],[.95,-1.4],[-2.05,-1.37]],'#a87548',{text:.3});
    put(g,[[-1.98,-1.3],[.86,-1.33],[.84,-.62],[-1.96,-.58]],CREAM,{print:print('plano'),printScale:.8*R/170,printA:.35,amp:1.6});rotulo(g,R,tr('NI UN DESPIDO MÁS'),-.56,-.95,.235,RED);
    put(g,[[.95,-2.02],[1.62,-2.04],[2.0,-1.32],[2.38,-1.2],[2.4,-.42],[.95,-.42]],'#d8803a',{text:.3});put(g,[[1.1,-1.88],[1.54,-1.9],[1.82,-1.32],[1.1,-1.3]],'#efe4c2',{dots:.3});put(g,[[2.2,-1.06],[2.37,-1.06],[2.37,-.88],[2.2,-.88]],GOLD);put(g,[[2.24,-.6],[2.5,-.6],[2.5,-.42],[2.24,-.42]],'#54585a');
    for(const [x,y,s] of [[-1.55,-1.52,1],[-.75,-1.52,1]]){put(g,[[x-.36*s,y-.86*s],[x+.36*s,y-.88*s],[x+.36*s,y],[x-.36*s,y]],'#3b3634',{text:.2});for(const [a,r] of [[.27,.23],[.67,.13]]){const c=k=>Array.from({length:14},(_,i)=>[x+Math.cos(i*.4488)*r*k,y-a+Math.sin(i*.4488)*r*k]);put(g,c(1),'#a99b7d',{dots:.6,dotScale:.6});put(g,c(.42),INK,{shadow:0});}}
    put(g,[[.0,-1.95],[.12,-1.95],[.12,-1.5],[.0,-1.5]],INK);put(g,[[-.08,-2.06],[.18,-2.1],[.56,-2.32],[.56,-1.7],[.18,-1.88],[-.08,-1.92]],CREAM,{text:.4,textScale:.5});put(g,[[.52,-2.34],[.61,-2.34],[.61,-1.68],[.52,-1.68]],RED);rueda(g,R,put,-1.35,.38);rueda(g,R,put,1.65,.38);}}
});
