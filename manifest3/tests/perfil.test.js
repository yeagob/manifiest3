import test from 'node:test';
import assert from 'node:assert/strict';
import {COLORES,FRASES,apuntarMani,borrarPerfil,cargarPerfil,claveDe,guardarPerfil,nuevaCara,publico,revisarApodo,validar} from '../src/perfil.js';
const almacen=(d={})=>({d,getItem:k=>d[k]??null,setItem(k,v){d[k]=String(v);},removeItem(k){delete d[k];}});
const roto={getItem(){throw Error('bloqueado');},setItem(){throw Error('lleno');}};
const base={apodo:'Tinta',cara:'vecindario.7',color:COLORES[2].hex,lema:'Aquí vive gente'};
test('un perfil nuevo sale completo, sin apodo, y conserva la cara al volver',()=>{
  const a=almacen(),p=cargarPerfil(a);
  assert.equal(p.apodo,'');assert.match(p.cara,/^[a-z]+\.\d+$/);assert.ok(COLORES.some(c=>c.hex===p.color));
  assert.deepEqual(cargarPerfil(a),p);
});
test('guardar y cargar devuelve lo mismo con el prefijo del juego',()=>{
  const a=almacen(),p=validar(base);
  assert.equal(guardarPerfil(p,a),true);assert.deepEqual(Object.keys(a.d),['manifest3:perfil']);assert.deepEqual(cargarPerfil(a),p);
});
test('sin almacén o con el almacén bloqueado se puede seguir',()=>{
  for(const a of [roto,null]){
    assert.equal(guardarPerfil(base,a),false);assert.equal(cargarPerfil(a).apodo,'');
    const c=claveDe(a);assert.match(c,/^[0-9a-f]{32}$/);assert.equal(claveDe(a),c);
  }
  assert.match(cargarPerfil().cara,/\./);
});
test('la clave es estable, distinta en cada almacén y no sale en lo público',()=>{
  const a=almacen(),b=almacen(),c=claveDe(a);
  assert.equal(claveDe(a),c);assert.notEqual(claveDe(b),c);
  a.d['manifest3:clave']='rota';assert.match(claveDe(a),/^[0-9a-f]{32}$/);
  assert.deepEqual(publico({...base,clave:c,recorrido:{manis:3},silenciados:['x']}),{...base,manis:3});
});
test('un perfil corrupto se repara sin perder lo aprovechable',()=>{
  const p=validar({apodo:'Tinta',cara:'<img>',color:'red;}',lema:9,recorrido:{manis:'4',puestos:[null,{id:'batucada',name:'Batucada',veces:-2},{id:'batucada'}],hechos:['mural',7,'mural']},compania:[{id:'a',apodo:'Ana',veces:'2'},{id:'b'},'x'],silenciados:['z',{},'z'],otro:1});
  assert.deepEqual(p,{apodo:'Tinta',cara:'vecindario.0',color:COLORES[0].hex,lema:'',recorrido:{manis:4,puestos:[{id:'batucada',name:'Batucada',veces:1}],hechos:['mural']},compania:[{id:'a',apodo:'Ana',cara:'vecindario.0',veces:2}],silenciados:['z']});
  assert.deepEqual(validar(p),p);
  for(const q of [null,undefined,4,'x',[],{recorrido:[],compania:{},silenciados:3}])assert.equal(validar(q).recorrido.manis,0);
  assert.equal(cargarPerfil(almacen({'manifest3:perfil':'{roto'})).apodo,'');
  const a=almacen({'manifest3:perfil':JSON.stringify({apodo:'Tinta',cara:5,color:COLORES[4].hex})}),r=cargarPerfil(a);
  assert.equal(r.apodo,'Tinta');assert.equal(r.color,COLORES[4].hex);assert.equal(cargarPerfil(a).cara,r.cara);
});
test('el apodo respeta de 2 a 18 caracteres y pierde lo invisible',()=>{
  assert.notEqual(revisarApodo(' a '),'');assert.equal(revisarApodo('Lu'),'');assert.equal(revisarApodo('x'.repeat(18)),'');assert.notEqual(revisarApodo('x'.repeat(19)),'');
  assert.notEqual(revisarApodo('\u200b\u200b\u200b'),'');assert.notEqual(revisarApodo('\u3164\u3164'),'');
  assert.equal(validar({apodo:'x'.repeat(40)}).apodo.length,18);
  assert.equal(validar({apodo:'  La\u202e   Rota\n tiva '}).apodo,'La Rota tiva');
  assert.equal(validar({apodo:'<b>Ana</b>'}).apodo,'<b>Ana</b>');
  assert.equal([...validar({lema:'ñ'.repeat(90)}).lema].length,60);
});
test('apuntar una mani suma recorrido y compañía sin tocar el perfil anterior',()=>{
  const p=validar(base),ana={id:'a',apodo:'Ana',cara:'batucada.3'},puesto={id:'batucada',name:'Batucada'};
  const uno=apuntarMani(p,{puesto,gente:[ana,ana,{id:'b',apodo:'Bea'}],hechos:['mural']});
  const dos=apuntarMani(uno,{puesto,gente:[{...ana,apodo:'Anita'}],hechos:['mural','corro']});
  assert.equal(p.recorrido.manis,0);
  assert.deepEqual(dos.recorrido,{manis:2,puestos:[{...puesto,veces:2}],hechos:['mural','corro']});
  assert.deepEqual(dos.compania.map(c=>[c.id,c.apodo,c.veces]),[['a','Anita',2],['b','Bea',1]]);
  assert.equal(apuntarMani(p).recorrido.manis,1);
});
test('la compañía llena deja sitio a la gente nueva',()=>{
  const compania=Array.from({length:200},(_,i)=>({id:'p'+i,apodo:'Persona'})),q=apuntarMani({...base,compania},{gente:[{id:'n',apodo:'Nueva'}]});
  assert.equal(q.compania.length,200);assert.equal(q.compania[0].id,'n');
});
test('cambiar la cara da otra distinta y las frases son ocho como máximo',()=>{
  let c='vecindario.0';for(let i=0;i<300;i++){const n=nuevaCara(c);assert.notEqual(n,c);assert.equal(validar({cara:n}).cara,n);c=n;}
  assert.ok(FRASES.length<=8);assert.equal(new Set(FRASES.map(f=>f.id)).size,FRASES.length);
});
test('borrar el perfil quita los datos y deja la clave y lo demás',()=>{
  const a=almacen({'manifest3:opt':'{}'}),c=claveDe(a);guardarPerfil(base,a);
  assert.equal(borrarPerfil(a),true);assert.deepEqual(Object.keys(a.d).sort(),['manifest3:clave','manifest3:opt']);
  assert.equal(claveDe(a),c);assert.equal(cargarPerfil(a).apodo,'');assert.equal(borrarPerfil(roto),false);
});
