import fs from 'node:fs/promises';
import path from 'node:path';
import {RECETAS,SR,azar} from '../src/sintesis.js';
import {cantico,murmullo,ovacion} from '../src/coro.js';
import {IDIOMA} from './guion.mjs';
import {RITMOS,GOLPES} from '../src/catalogo-sonido.js';
const salida=process.argv[2],solo=process.argv[3];
await fs.mkdir(salida,{recursive:true});
async function guarda(nombre,canales,sr){
  const n=canales[0].length,c=canales.length,b=Buffer.alloc(44+n*c*2);
  b.write('RIFF',0);b.writeUInt32LE(36+n*c*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(c,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*c*2,28);b.writeUInt16LE(c*2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*c*2,40);
  for(let i=0;i<n;i++)for(let k=0;k<c;k++)b.writeInt16LE(Math.round(Math.max(-1,Math.min(1,canales[k][i]))*32767),44+(i*c+k)*2);
  await fs.writeFile(path.join(salida,nombre+'.wav'),b);
}
const acaba=q=>{for(const f of q.partes)f();return q;};
const FRASES=IDIOMA==='en'?{imprenta:'The press stays open!',barrio:'These streets are ours!',oye:'They hear us!',despido:'Not one more job cut!'}:{imprenta:'¡La imprenta no se cierra!',barrio:'¡El barrio no se vende!',oye:'¡Se nos oye!',despido:'¡Ni un despido más!'};
const HACER={
  async cantos(){
    for(const [k,t] of Object.entries(FRASES))for(const talla of k==='imprenta'?['una','unas','pocas','grupo','multitud']:['grupo','multitud']){
      const l=(talla==='una'?[5]:[1,2]).map(s=>acaba(cantico(t,talla,s+k.length)));await guarda('canto-'+k+'-'+talla,l.map(q=>q.datos),l[0].sr);
    }
  },
  async gente(){
    const m=[acaba(murmullo(12,16,11)),acaba(murmullo(12,16,29))],o=[acaba(ovacion(6,26,23)),acaba(ovacion(6,26,57))];
    await guarda('murmullo',m.map(q=>q.datos),m[0].sr);await guarda('ovacion',o.map(q=>q.datos),o[0].sr);
  },
  async golpes(){
    for(const k of ['papel','tecla','surdo','surdoAgudo','caja','palmas','escudo','silbato','cristal','llamarada','brocha','tela','camara','golpeSeco','caida','contenedor','megafono','aplauso','logro','pasos','sirena','brasa','ciudad']){
      const q=RECETAS[k];await guarda('golpe-'+k,[q.hacer(azar(7)),q.hacer(azar(19))],SR);
    }
  },
  async batucada(){
    const paso=.125,comp=12,l=new Float32Array(Math.round((comp*2+1)*SR)),r=new Float32Array(l.length),LADO={surdo:0,surdoAgudo:.25,caja:-.35,tamborim:.6,ganza:-.7},orden=[2,0,0,3,0,0,1,0,0,3,0,2];
    for(let c=0;c<comp;c++)for(const [k,p] of Object.entries(RITMOS.batucada[orden[c]]))for(let j=0;j<16;j++){
      if(p[j]==='.')continue;const azr=azar(c*100+j*7+k.length),b=RECETAS[k].hacer(azar(1+j%RECETAS[k].variantes)),i0=Math.round((c*2+j*paso+azr()*.006)*SR),g=GOLPES[k]*(p[j]==='x'?1:.42)*(.88+.24*azr())*.5,q=LADO[k];
      for(let i=0;i<b.length&&i0+i<l.length;i++){l[i0+i]+=b[i]*g*(1-Math.max(0,q));r[i0+i]+=b[i]*g*(1+Math.min(0,q));}
    }
    await guarda('batucada',[l,r],SR);
  }
};
for(const k of solo?[solo]:Object.keys(HACER)){await HACER[k]();console.log(k);}
