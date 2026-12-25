import {canvas,cut} from './paper.js';
import {TIPOS,tipoDe} from './vestuario.js';
import {partes,GESTOS,FINA,HAIRS,GORROS,CARAS,EYES,CIERRES,MOUTHS,SHOUTS,NOSES} from './cabezas.js';
import {torso,adorno,recorte,manga,antebrazo,muslo,espinilla,ZAPATOS,CORTAS,mochila,panuelo,brazalete,mano,gigantes} from './prendas.js';
import {ENSERES} from './enseres.js';
import {MASAS,masa,ABIERTAS,abierta,FLECOS,fleco,CARASF,caraF,caraFina,narizF,nucaE,barbaF,gafasF,gorroV,tapadoV,cascoV,auricularesV,zapatoV,capuchaE,cuelloE,bandaE,mochilaE,correaF,pancartaE,giganteE,manoMovil,manoDedos} from './vistas.js';
import {VEHICULOS,puerta} from './vehiculos.js';
import {CAST,NPC} from './cast.js';
export const LADO=2048;
export const PAGINAS=[0,1,4];
const HUECO=6;
export const prendasDe=()=>{
  const m={};for(const [k,T] of Object.entries(TIPOS))m[k]=new Set(T.tops);
  for(const c of [...CAST,...Object.values(NPC)])if(c.look)m[tipoDe(c.id)].add(c.look.top);
  m.cola.add('petoorden');return m;
};
function trazos(){
  const l=[],q=(n,draw,box=[1.3,1.6,.65,.95],pag=0)=>l.push({n,draw,box,pag});
  const cab=partes((g,...a)=>g.poner(...a)),vieja=(n,p,...sitio)=>q(n,(g,R)=>p.draw(g,R),...sitio);
  for(let i=0;i<CARAS;i++)vieja('cara'+i,cab.cara(i));for(let i=0;i<FINA.length;i++)vieja('cara.fina'+i,cab.fina(i));for(let i=0;i<EYES;i++)for(const e of ['',...GESTOS])vieja('ojos'+i+e,cab.ojos(i,e),[.5,.32,.22,.44],1);for(let i=0;i<CIERRES;i++)vieja('cierre'+i,cab.cierre(i));for(let i=0;i<MOUTHS;i++)vieja('boca'+i,cab.boca(i),[.4,.3,.14,.2],1);for(const k of ['grito','coro','risa','susto'])for(let i=0;i<SHOUTS;i++)vieja(k+i,cab[k](i),[.4,.3,.14,.2],1);
  for(let i=0;i<NOSES;i++)vieja('nariz'+i,cab.nariz(i));for(const k of HAIRS)vieja('pelo.'+k,cab.pelo(k));for(let i=0;i<4;i++)vieja('barba'+i,cab.barba(i));for(const k of GORROS)vieja('gorro.'+k,cab.gorro(k));
  for(let i=0;i<3;i++)vieja('gafas'+i,cab.gafas(i));for(const k of ['auriculares','antifaz','tapado','antidisturbios'])vieja(k,cab[k]());for(const k of ['antifaz','tapado'])for(const e of ['C',...GESTOS])vieja(k+e,cab[k](e));
  for(const [t,tops] of Object.entries(prendasDe())){
    for(const k of tops){q('torso.'+t+'.'+k,torso(t,k));q('adorno.'+t+'.'+k,adorno(t,k));}
    if([...tops].some(k=>CORTAS.includes(k)))q('manga.'+t,manga(t,true));q('brazo.'+t,manga(t,false));q('ante.'+t,antebrazo(t));q('muslo.'+t,muslo(t));q('espinilla.'+t,espinilla(t));
    for(let i=0;i<3;i++)q('recorte.'+t+i,recorte(t,i));
  }
  q('ante.piel',(g,R,put)=>put(g,[[-.055,-.02],[.06,-.02],[.05,.25],[-.05,.25]],'#ffffff',{dots:.3,dotScale:.45}));
  for(const [k,f] of Object.entries(ZAPATOS))q('zapato.'+k,f);
  q('mochila',mochila);q('panuelo',panuelo);q('brazalete',brazalete);q('mano',mano);
  for(const [k,f] of Object.entries(ENSERES))q('obj.'+k,f,[2,1.95,.8,1.6]);
  for(const k of MASAS)q('masa.'+k,masa(k));for(const k of ABIERTAS)q('masaF.'+k,abierta(k));for(const k of FLECOS)q('fleco.'+k,fleco(k));for(let i=0;i<CARASF;i++)q('caraF'+i,caraF(i));for(let i=0;i<FINA.length;i++)q('caraF.fina'+i,caraFina(i));for(let i=0;i<3;i++){q('narizF'+i,narizF(i));q('gafasF'+i,gafasF(i));}for(let i=0;i<4;i++)q('barbaF'+i,barbaF(i));
  for(const k of GORROS){q('gorroF.'+k,gorroV(k,false));q('gorroE.'+k,gorroV(k,true));}for(const e of ['','C',...GESTOS])q('tapadoF'+e,tapadoV(false,e));q('tapadoE',tapadoV(true));q('antidisturbiosF',cascoV(false));q('antidisturbiosE',cascoV(true));
  for(const [k,f] of Object.entries({nucaE,auricularesV,zapatoV,capuchaE,cuelloE,bandaE,mochilaE,correaF}))q(k,f);q('obj.pancartaE',pancartaE,[1.4,1.6,.7,1.4]);
  for(let i=0;i<3;i++)q('giganteE'+i,giganteE(i),[1.7,3.3,.85,3.2],1);q('mano.movil',manoMovil,[1.2,2,.6,1.8],1);q('mano.dedos',manoDedos,[1.6,1.9,.8,.9],1);
  gigantes.forEach((o,i)=>q('gigante'+i,o.draw,[1.7,3.3,.85,3.2],1));
  for(const [k,o] of Object.entries(VEHICULOS))q('vehiculo.'+k,o.draw,o.box||[5.6,3,2.8,2.7],4);
  q('puerta',puerta,[2.2,2.9,1.1,2.6],4);
  return l;
}
function recortar(t,R){
  const [w,h,ox,oy]=t.box,m=8,W=Math.ceil(w*R)+m*2,H=Math.ceil(h*R)+m*2,c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d',{willReadFrequently:true}),X=m+Math.round(ox*R),Y=m+Math.round(oy*R);g.translate(X,Y);
  const e=R/170,put=(g,p,col,o={})=>cut(g,p.map(([x,y])=>[x*R,y*R]),col,{step:11*Math.max(.7,e),...o,amp:(o.amp??.9)*e*1.15,shadow:(o.shadow??2.4)*e,blur:3*e});g.poner=(...a)=>put(g,...a);
  t.draw(g,R,put);
  const d=new Uint32Array(g.getImageData(0,0,W,H).data.buffer);let a=0,b=H-1,l=W,r=-1;
  const fila=y=>{for(let x=0,i=y*W;x<W;x++)if(d[i+x]>>>24>3)return true;return false;};
  while(a<b&&!fila(a))a++;while(b>a&&!fila(b))b--;
  for(let y=a;y<=b;y++){const i=y*W;let x=0;while(x<l&&d[i+x]>>>24<4)x++;if(x<l)l=x;x=W-1;while(x>r&&d[i+x]>>>24<4)x--;if(x>r)r=x;}
  if(r<l){l=r=X;a=b=Y;}
  const w2=r-l+1,h2=b-a+1,s=canvas(w2,h2);s.getContext('2d').drawImage(c,l,a,w2,h2,0,0,w2,h2);
  return {n:t.n,pag:t.pag,img:s,W:w2,H:h2,ox:(X-l)/R,oy:(Y-a)/R,w:w2/R,h:h2/R};
}
let hecho=null;
export const atlasPasos=function*(res=128){
  const l=[];let n=0;for(const t of trazos()){l.push(recortar(t,res));if(++n%6===0)yield n;}
  const paginas=[],piezas={},lista=[];
  for(const pag of PAGINAS){
    let x=HUECO,y=HUECO,f=0;const puestas=[];
    for(const p of l.filter(p=>p.pag===pag).sort((a,b)=>b.H-a.H)){
      if(x+p.W+HUECO>LADO){x=HUECO;y+=f+HUECO;f=0;}if(y+p.H+HUECO>LADO)throw Error(`El atlas no cabe en la página ${pag}: ${p.n}`);
      puestas.push([p,x,y]);x+=p.W+HUECO;f=Math.max(f,p.H);
    }
    const alto=pag===4&&y+f+HUECO<=LADO/2?LADO/2:LADO,c=paginas[pag]=canvas(LADO,alto),g=c.getContext('2d');c.usado=y+f;
    for(const [p,x,y] of puestas){g.drawImage(p.img,x,y);const q=piezas[p.n]={i:lista.length,nombre:p.n,pag,u0:x/LADO,v0:y/alto,u1:(x+p.W)/LADO,v1:(y+p.H)/alto,ox:p.ox,oy:p.oy,w:p.w,h:p.h};lista.push(q);}
    yield n;
  }
  return hecho={lado:LADO,res,paginas,piezas,lista};
};
export function atlas(res=128){
  if(hecho)return hecho;const p=atlasPasos(res);let q;do q=p.next();while(!q.done);return q.value;
}
export const pieza=n=>{const p=atlas().piezas[n];if(!p)throw Error(`Falta la pieza ${n}`);return p;};
