import test from 'node:test';
import assert from 'node:assert/strict';
import {ASAMBLEAS,FINALES,decisiones,suma} from '../src/asambleas.js';
import {conversacion,empezar,vista,responder} from '../src/dialogo.js';
import {lugares} from '../src/lugares.js';
import {ORDEN,personasDe} from '../src/levels.js';
import {CAST} from '../src/cast.js';
import {newGame,step,save,load} from '../src/sim.js';
import {total} from '../src/nucleo.js';
const cada=f=>{for(const [id,a] of Object.entries(ASAMBLEAS))f(id,a,a.escenas.find(e=>e.charla));};
test('cada asamblea va detrás de una misión que tiene siguiente',()=>cada(id=>assert(ORDEN.includes(id)&&ORDEN[ORDEN.indexOf(id)+1],id)));
test('las escenas usan lugares y personas que existen',()=>cada((id,a)=>{
  for(const e of a.escenas){
    assert(lugares.includes(e.lugar),e.lugar);assert(e.dia&&e.numero&&e.hora&&!!e.texto!==!!e.charla,e.numero);
    assert.equal(new Set(e.gente.map(p=>p.id)).size,e.gente.length);for(const p of e.gente){assert(CAST.some(c=>c.id===p.id),p.id);assert(p.x>=80&&p.x<=1520,p.id);}
  }
}));
test('el final de la historia va detrás de una misión y solo se mira',()=>{
  for(const [id,a] of Object.entries(FINALES)){
    assert(ORDEN.includes(id)&&!ASAMBLEAS[id],id);assert(a.escenas.at(-1).boton);
    for(const e of a.escenas){assert(lugares.includes(e.lugar)&&e.texto&&!e.charla);assert.equal(new Set(e.gente.map(p=>p.id)).size,e.gente.length);for(const p of e.gente)assert(CAST.some(c=>c.id===p.id)&&p.x>=80&&p.x<=1520,p.id);}
  }
});
test('hay una sola charla, repasa lo que falló y decide lo siguiente',()=>cada((id,a,e)=>{
  assert.equal(a.escenas.filter(q=>q.charla).length,1);assert.equal(e.listas.length,2);
  for(const k of ['falla','haremos']){const l=e.charla.filter(t=>t[k]),n=l.length+(k==='haremos'?decisiones(id):0);assert(n>=2&&n<=5,k);for(const t of l)assert(t[k].length<=25,t[k]);}
}));
test('solo habla quien está y quien llega se presenta al llegar',()=>cada((id,a,e)=>{
  const N=conversacion('asamblea-'+id).nodos,llegan=e.gente.filter(p=>p.llega).map(p=>p.id),primeros=new Set();
  for(const [dice,,m] of Object.values(N)){
    assert(e.gente.some(p=>p.id===m.quien),m.quien);assert(dice.length<=200,dice);
    if(llegan.includes(m.quien)&&!primeros.has(m.quien)){primeros.add(m.quien);assert.equal(m.llega,m.quien);}
  }
  assert.equal(primeros.size,llegan.length);
}));
test('la charla termina, se responda lo que se responda',()=>cada((id,a,e)=>{
  const N=conversacion('asamblea-'+id).nodos,vistos=new Set();
  for(let f=0;f<4;f++){const d=empezar('asamblea-'+id,e.gente[0].id);let n=0;do{vistos.add(d.nodo);assert(++n<60);}while(responder(d,Math.min(f,vista(d).opciones.length-1)).sigue);assert(N[d.nodo][2].fin);}
  assert.equal(vistos.size,Object.keys(N).length);
}));
const tomadas=e=>e.charla.filter(t=>t.opciones?.[0][1].acierto);
test('hay tres decisiones con cuatro aciertos distintos y todas suman',()=>cada((id,a,e)=>{
  assert.equal(tomadas(e).length,3);const orden=new Set();
  for(const t of tomadas(e)){const l=t.opciones.map(([,r])=>r.acierto);orden.add(l.join());assert.deepEqual([...l].sort((p,q)=>p-q),[25,50,75,100]);for(const [,r] of t.opciones){assert(suma(id,r.acierto)>=1);assert(r.haremos&&r.haremos.length<=25,r.haremos);}}
  assert.equal(orden.size,3);
}));
test('hay dos preguntas más que no cambian nada, con cuatro respuestas',()=>cada((id,a,e)=>{
  const l=e.charla.filter(t=>t.opciones&&!tomadas(e).includes(t));assert.equal(l.length,2);for(const t of l){assert.equal(t.opciones.length,4);assert(t.opciones.every(([,r])=>!r.acierto));}
}));
test('lo decidido llega entero a la mani siguiente y se guarda con ella',()=>cada(id=>{
  const para=ORDEN[ORDEN.indexOf(id)+1];
  for(const n of [3,7,12]){
    const s=newGame(para,{refuerzo:{para,n}},5);assert.equal(total(s),personasDe(para)+n);for(let k=0;k<60;k++)step(s);assert.equal(total(load(save(s))),total(s));
    assert(total(newGame(ORDEN[0],{refuerzo:{para,n}},5))===personasDe(ORDEN[0]));
  }
}));
