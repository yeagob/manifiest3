import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../src/sim.js';
import {ordenar} from '../src/ordenes.js';
import {end} from '../src/etapas.js';
import {parte,cronicaMando} from '../src/mando.js';
import {planPara} from '../src/fuerza.js';
import {heridos,lineasDeHeridos,queLePaso,versionOficial,loFirmado} from '../src/heridas.js';
const PLAN=planPara(100);
let n=0;
const da=(s,bando,id,con,zona,grave,mas={})=>s.impactos.push({n:n++,t:n,x:0,y:0,a:{bando,id},por:null,con,zona,grave,orden:true,graba:'',...mas});
const turno=(agentes,mas={})=>{const s=newGame('turno',null,7);ordenar(s,'desplegar',PLAN);s.impactos=[];for(let i=0;i<agentes;i++)da(s,'policia','m'+i,'piedra','brazo',2,i?{}:mas);end(s,'dispersada');return s;};

test('cada persona cuenta una vez, con su herida más grave',()=>{
  const s=turno(0),id=s.people[0].id;da(s,'mani',id,'porra','brazo',1,{graba:'eli'});da(s,'mani',id,'pelota','ojo',3);da(s,'mani',id,'gas','pulmones',1);
  const h=heridos(s);assert.equal(h.mani.length,1);assert.equal(h.total,1);assert.equal(h.mani[0].veces,3);assert.equal(h.mani[0].graba,'eli');assert.equal(queLePaso(h.mani[0]),'Pelota de goma en un ojo');assert.ok(lineasDeHeridos(s).some(l=>/perder un ojo/.test(l)));
});
test('sin impactos no hay heridos ni líneas en la portada',()=>{const s=turno(0);delete s.impactos;assert.equal(heridos(s).total,0);assert.deepEqual(lineasDeHeridos(s),[]);});
test('decir la verdad no trae ningún desmentido',()=>{const s=turno(3);assert.ok(ordenar(s,'firmar',3));assert.equal(s.mando.parte.miente,'');assert.ok(!s.mando.parte.desmentido);assert.equal(cronicaMando(s).cifras[0][0],3);assert.match(versionOficial(s),/3 agentes heridos/);});
test('una mentira pequeña cuela y una grande sale en la portada',()=>{
  const a=turno(3);ordenar(a,'firmar',5);assert.equal(a.mando.parte.miente,'infla');assert.ok(!a.mando.parte.desmentido);assert.equal(cronicaMando(a).cifras[0][0],5);assert.match(loFirmado(a),/Nadie/);
  const b=turno(3);ordenar(b,'firmar',14);assert.ok(b.mando.parte.desmentido);assert.match(cronicaMando(b).titular,/no salen/);assert.match(versionOficial(b),/14 agentes.*atendido a 3/);
});
test('callar a un herido que alguien grabó no cuela',()=>{
  const a=turno(2);ordenar(a,'firmar',1);assert.equal(a.mando.parte.miente,'calla');assert.ok(!a.mando.parte.desmentido);
  const b=turno(2,{graba:'eli'});ordenar(b,'firmar',1);assert.ok(b.mando.parte.desmentido);assert.match(versionOficial(b),/vídeo de Eli/);
});
test('se firma una sola vez, al acabar, y sin pasar del número de agentes',()=>{
  const s=newGame('turno',null,7);ordenar(s,'desplegar',PLAN);s.impactos=[];assert.ok(!ordenar(s,'firmar',1));end(s,'paso');assert.ok(ordenar(s,'firmar',999));assert.equal(s.mando.parte.declara,s.cops.length);assert.ok(!ordenar(s,'firmar',0));
});
test('la vuelta al cuartel enseña la cifra real, aunque se haya mentido',()=>{const s=turno(3);ordenar(s,'firmar',14);assert.equal(parte(s).cifras[0][0],3);assert.match(parte(s).firmado,/14.*3/);});
