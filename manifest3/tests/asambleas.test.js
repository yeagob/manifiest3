import test from 'node:test';
import assert from 'node:assert/strict';
import {ASAMBLEAS} from '../src/asambleas.js';
import {conversacion,empezar,vista,responder} from '../src/dialogo.js';
import {lugares} from '../src/lugares.js';
import {ORDEN} from '../src/levels.js';
import {CAST} from '../src/cast.js';
const cada=f=>{for(const [id,a] of Object.entries(ASAMBLEAS))f(id,a,a.escenas.find(e=>e.charla));};
test('cada asamblea va detrás de una misión que tiene siguiente',()=>cada(id=>assert(ORDEN.includes(id)&&ORDEN[ORDEN.indexOf(id)+1],id)));
test('las escenas usan lugares y personas que existen',()=>cada((id,a)=>{
  for(const e of a.escenas){
    assert(lugares.includes(e.lugar),e.lugar);assert(e.dia&&e.numero&&e.hora&&!!e.texto!==!!e.charla,e.numero);
    assert.equal(new Set(e.gente.map(p=>p.id)).size,e.gente.length);for(const p of e.gente){assert(CAST.some(c=>c.id===p.id),p.id);assert(p.x>=80&&p.x<=1520,p.id);}
  }
}));
test('hay una sola charla, repasa lo que falló y decide lo siguiente',()=>cada((id,a,e)=>{
  assert.equal(a.escenas.filter(q=>q.charla).length,1);assert.equal(e.listas.length,2);
  for(const k of ['falla','haremos']){const l=e.charla.filter(t=>t[k]);assert(l.length>=2&&l.length<=5,k);for(const t of l)assert(t[k].length<=25,t[k]);}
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
  for(let f=0;f<3;f++){const d=empezar('asamblea-'+id,e.gente[0].id);let n=0;do{vistos.add(d.nodo);assert(++n<60);}while(responder(d,Math.min(f,vista(d).opciones.length-1)).sigue);assert(N[d.nodo][2].fin);}
  assert.equal(vistos.size,Object.keys(N).length);
}));
