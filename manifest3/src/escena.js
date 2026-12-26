import {CREAM,RED,GOLD,BLUE,canvas,seeded} from './paper.js';
import {LEVELS} from './levels.js';
import {get,lemaOf,clamp,meta,enFachada} from './nucleo.js';
import {altura,enPared} from './lanzamiento.js';
import {vehiculoDe,encendidas,cocheDe,claseDe,tieneDe} from './dotacion.js';
import {VEHICULOS} from './vehiculos.js';
import {CAPAS,pasoGas,pintarEfecto,pintarGas,pintarDisparo,pintarLuces,sueloLuces} from './particulas.js';
import {poseOf} from './sim.js';
import {LLEVAR} from './policia.js';
import {who} from './gente.js';
import {crearGL,num,SUELTA} from './gl.js';
import {crearCalle} from './calle.js';
import {hoja,rotulos,bocadillo,cinta,lona} from './marcas.js';
import {crearSaltitos,golpe,BOTAN,ANIMO} from './saltitos.js';
import {portadores,telaEn} from './pancarta.js';
import {rasgos} from './infiltrado.js';
import {atlasPasos,atlas} from './atlas.js';
import {crearGiro} from './giro.js';
import {crearVolumen} from './volumen.js';
import {aspecto,figura,vehiculo} from './figura.js';
import {minValor} from './sim.js';
import {largo,atras} from './detenidos.js';
import {tr} from './idioma.js';
import {SECCION as sec,FRENTE,FACHADA,PIE,APARCA} from './seccion.js';
const CALIDAD={alta:{dpr:2,atlas:160,calle:1,hoja:112,maqueta:112,rot:2048,lejos:62},media:{dpr:1.75,atlas:96,calle:.7,hoja:84,maqueta:84,rot:1024,lejos:92},baja:{dpr:1.25,atlas:96,calle:.5,hoja:72,maqueta:64,rot:1024,lejos:140}};
const BLANCO=0xffffff,NEGRO=0x261b20,ORO=num(GOLD),ROJO=num(RED),CREMA=num(CREAM),AZUL=0x2d5b80,LETRA='#25201f';
const ENCIMA=2.5,PRISA=15,SALTO=45,CUBOS=192,TOPE=4096;
const EN_MANO=['tambor','pancarta','bandera','megafono','ovni','musica','cacerola','flor','bocina','palo'],EN_ACCION={foto:'camara',directo:'movil',fuego:'mechero',pintada:'spray',mural:'spray',cartel:'cartel',panfletos:'panfleto',panfleto:'panfleto',tiza:'tiza',piedra:'piedra',poema:'poema',ovni:'ovni',bocina:'bocina'};
export function elegirCalidad(){
  const t=matchMedia('(pointer:coarse)').matches,m=navigator.deviceMemory||(t?4:8),n=navigator.hardwareConcurrency||4;return t?(m<3||n<4?'baja':'media'):(m<4||n<4?'media':'alta');
}
export function crearEscena(cv,{calidad=elegirCalidad()}={}){
  const Q=CALIDAD[calidad]||CALIDAD.media;
  let vol=null,giro=null,girando='',G=null,calle=null,R=null,Z=null,pasos=null,listo=false,perdido=false,D=1,W=1,H=1,rebaja=1,lento=0,suave=.016;
  let ult=null,nivel='',yoAntes='',salto=null,espera=[],carga=0,dir=1,primera=true,P={},personas=0,ms=0,faltan=0;
  const cam={x:0,z:1,ancho:20},aspectos=new Map(),est={pose:'',walk:0,v:0,t:0,item:null,raised:false,id:'',jump:0,k:0,flip:false};
  const cab=new Int32Array(CUBOS),sig=new Int32Array(TOPE),ent=new Array(TOPE),cla=new Uint8Array(TOPE);let nEnt=0;
  const saltitos=crearSaltitos();let eC=1,eS=0,reloj=0,foto=false;
  const limites={min:-60,max:200};
  function iniciar(){
    G=crearGL(cv,{suave:(devicePixelRatio||1)<1.5&&calidad==='alta'});if(!G)throw Error(tr('Este navegador no tiene WebGL'));
    pasos=atlasPasos(Q.atlas);listo=false;carga=0;aspectos.clear();calle=crearCalle(G,Q.calle,n=>Z['arbol'+n%4]);R=rotulos(G,3,Q.rot);G.poner(3,R.tex);
    const h=hoja(Q.hoja,2),t=G.textura(h.lado,h.lado);G.subir(t,h.canvas);G.poner(2,t);Z=h.piezas;vol=crearVolumen(G,Q.maqueta);giro=crearGiro({perro,G,Z,R,calle,figurar,vehicular,tirado,pegadas,suelta,luzSuelo,coche,vol,modelo,rumbo,maqueta,destellos,hojaT:t});
  }
  function preparar(tope){
    const fin=performance.now()+tope;let q;do{q=pasos.next();if(!q.done)carga=Math.min(.95,q.value/650);}while(!q.done&&performance.now()<fin);
    if(q.done){q.value.paginas.forEach((c,i)=>{const t=G.textura(c.width,c.height);G.subir(t,c);i===SUELTA?G.fijar(t):G.poner(i,t);});listo=true;pasos=null;carga=1;}
  }
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();perdido=true;});
  cv.addEventListener('webglcontextrestored',()=>{perdido=false;iniciar();primera=true;});
  function ajustar(){
    const w=cv.clientWidth||1,h=cv.clientHeight||1;D=Math.max(1,Math.min(Q.dpr,devicePixelRatio||1)*rebaja);if(rebaja<1&&(devicePixelRatio||1)<1.5)D=Math.min(1,devicePixelRatio||1)*rebaja;
    W=Math.max(1,Math.round(w*D));H=Math.max(1,Math.round(h*D));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
  }
  const baseDe=(w,h)=>Math.min(h,w*1.02)*.15;
  const zMin=(w,h)=>Math.max(.3,w/(calidad==='baja'?26:33.5)/baseDe(w,h));
  function vista(w,h,d,cx,z,abajo=0){
    const b=baseDe(w,h),alto=h-abajo*d,ppm=b*z,t=clamp((1-z)*1.4,0,1),g=Math.min(alto*.4,b*2.75)*(.62+.38*z)*sec.g,base=alto*(.985-.07*t),front=base-Math.max(0,base-g-ppm*4.9)*.42,hor=front-g,q={W:w,H:h,D:d,cx,z,ppm,G:g,hor,front};
    q.sc=sec.sc;q.sy=y=>q.hor+g*(2*sec.sc(y)-1);q.sx=(x,y)=>w/2+(x-cx)*ppm*sec.sc(y);q.yde=Y=>FRENTE-(1-((Y-q.hor)/g+1)/2)/sec.m;q.prof=g*2*sec.m;
    q.ancho=w/ppm/.78;q.a=cx-w/2/(ppm*.475);q.b=cx+w/2/(ppm*.475);return q;
  }
  const deDron=g=>g.dron?{id:'dron',x:g.x,y:g.y}:null;
  let eX=0,eY=0,eK=1,eA=1,plano=-1;
  const emit=(p,a,b,c,d,e,f,t)=>G.pieza(p,(a*eC-b*eS)*eK,(a*eS+b*eC)*eK,(c*eC-d*eS)*eK,(c*eS+d*eC)*eK,eX+(e*eC-f*eS)*eK,eY+(e*eS+f*eC)*eK,plano<0?t:plano,eA,plano>=0);
  const pon=(p,x,y,kx,ky=kx,t=BLANCO,al=1,r=0)=>{if(!r){G.pieza(p,kx,0,0,ky,x,y,t,al,false);return;}const c=Math.cos(r),s=Math.sin(r);G.pieza(p,c*kx,s*kx,-s*ky,c*ky,x,y,t,al,false);};
  const barra=(x,y,w,h,c,al=1)=>G.pieza(Z.blanco,w/.2,0,0,h/.2,x+w/2,y+h/2,c,al,true);
  const calzado=(s,p)=>!!s.infil&&rasgos(s,p).includes('botas');
  const asp=(id,tipo,botas=false,casco)=>{const k=(tipo==='policia'?'~':tipo==='antidisturbios'?'#':'')+(casco===undefined?'':casco?'!':'-')+(botas?'^':'')+id;let a=aspectos.get(k);if(!a){if(aspectos.size>4000)aspectos.clear();a=aspecto(id,tipo,{botas,casco});aspectos.set(k,a);}return a;};
  const sitios=[];
  const meter=(o,c,y,q)=>{if(nEnt>=TOPE)return;sitios[nEnt]=q;const b=clamp(Math.floor((y+4.2)*18),0,CUBOS-1);ent[nEnt]=o;cla[nEnt]=c;sig[nEnt]=cab[b];cab[b]=nEnt++;};
  function reunir(s,V){
    cab.fill(-1);nEnt=0;personas=0;const L=LEVELS[s.level],dentro=(x,y,m)=>{const X=V.sx(x,y);return X>-m*V.ppm&&X<V.W+m*V.ppm;};
    for(let i=s.people.length-1;i>=0;i--){const p=s.people[i];if(p.role==='arrested'||!dentro(p.x,p.y,1.2))continue;personas++;const q=saltitos.paso(p,reloj);meter(p,0,p.hurt?q.y-.2:q.y,q);}
    for(let i=s.cops.length-1;i>=0;i--){const p=s.cops[i];if(dentro(p.x,p.y,1.2)){personas++;const q=saltitos.paso(p,reloj);meter(p,1,q.y,q);}}
    for(const p of s.npcs)if(dentro(p.x,p.y,1.2)){personas++;const q=saltitos.paso(p,reloj);meter(p,2,q.y,q);}
    for(const o of s.objects)if(dentro(o.x,o.y,3))meter(o,3,o.y);for(const o of s.cars)if(dentro(o.x,o.y,4))meter(o,4,o.y);for(const o of s.vans)if(dentro(o.x,o.y,4))meter(o,5,o.y);for(const o of s.comitiva||[])if(dentro(o.x,o.y,4))meter(o,o.abre?5:4,o.y);for(const o of s.stones)meter(o,6,o.y);
    for(const b of s.blocks)if(b.on&&b.kind==='sindicato'&&dentro(b.x-3.6*b.len/b.full,4.5,4))meter(b,7,4.62);
    if(L.cordon&&dentro(L.cordon,3,10))for(let j=0;j<5;j++)if(!s.open||j!==2)meter({x:L.cordon+1.1+(s.open?6*Math.sign(j-2):0),y:.7+j*1.25,j},8,.7+j*1.25);
    lleva=portadores(s);if(lleva&&(dentro(lleva.lejos.x,lleva.lejos.y,4)||dentro(lleva.cerca.x,lleva.cerca.y,4)))for(let i=0;i<LONAS;i++)meter({i},9,telaEn(lleva,(i+.5)/LONAS).y);
    const c=custodia(s);if(c)for(let i=0;i*1.1<c.w-.5;i++)if(dentro(c.x+i*1.1,c.y,2))meter({x:c.x+.4+i*1.1,y:c.y-.02,j:i},8,c.y-.02);
    for(const o of s.suelo||[])if(dentro(o.x,o.y,1))meter(o,10,o.y);
    for(const g of s.gases||[])if(dentro(g.x,g.y,g.r+3))for(let i=0;i<CAPAS.length;i++){const y=clamp(g.y+pasoGas(g,i),.1,6.4);meter({g,i,x:g.x,y},11,y);}
    for(const o of s.disparos||[])if(dentro(o.x,o.y,2))meter(o,12,o.y);for(const e of s.efectos||[])if(dentro(e.x,e.y,2))meter(e,13,Math.min(6.4,e.y+.05));
  }
  const LONAS=26,SUBE=.3,BAJA=.68,ancla=[{x:0,y:0},{x:0,y:0}];let lleva=null;
  const caza=q=>{const m=atlas().piezas['obj.mastil'];return (p,a,b,c,d,e,f)=>{if(p===m){q.x=eX+(e*eC-f*eS)*eK;q.y=eY+(e*eS+f*eC)*eK;}};};
  function anclar(s,V,t,v,bloques){
    if(!lleva)return;[lleva.lejos,lleva.cerca].forEach((p,i)=>{const j=saltitos.paso(p,reloj),q=ancla[i],k=V.ppm*V.sc(j.y);q.x=V.sx(j.x,j.y)+.5*k;q.y=V.sy(j.y)-1.16*k;const a=colocar(s,V,p,0,t,v,bloques,j);figura(caza(q),a,est,1);q.x-=V.sx(p.x+.53,p.y);q.y-=V.sy(p.y);eC=1;eS=0;eA=1;});
  }
  const borde={x:0,y:0,k:0};
  function puntoLona(V,i){const u=i/LONAS,w=telaEn(lleva,u);borde.k=V.ppm*V.sc(w.y);borde.x=V.sx(w.x,w.y)+ancla[0].x+(ancla[1].x-ancla[0].x)*u;borde.y=V.sy(w.y)+ancla[0].y+(ancla[1].y-ancla[0].y)*u;return borde;}
  function trozoLona(o,V,s){
    const p=lona(R,s.lemaTexto||lemaOf(s).text,Math.min(1.5,(Q.rot-8)/640)),{x:Xa}=puntoLona(V,0),{x:Xb}=puntoLona(V,LONAS),reves=Xa>Xb,i=reves?LONAS-1-o.i:o.i,{x:X0,y:Y0,k:k0}=puntoLona(V,reves?o.i+1:o.i),{x:Xf,y:Y1,k:k1}=puntoLona(V,reves?o.i:o.i+1),X1=Xf+.6,onda=n=>Math.sin(n*.55+ahora*2.4)*.02*Math.min(1,n/4,(LONAS-n)/4);
    const T0=Y0-(SUBE+onda(i))*k0,T1=Y1-(SUBE+onda(i+1))*k1,al=(SUBE+BAJA)*(k0+k1)/2,w=p.w/LONAS,q=trozo;
    q.pag=p.pag;q.u0=p.u0+(p.u1-p.u0)*i/LONAS;q.u1=p.u0+(p.u1-p.u0)*(i+1)/LONAS;q.v0=p.v0;q.v1=p.v1;q.w=w;q.h=p.h;q.ox=q.oy=0;G.pieza(q,(X1-X0)/w,(T1-T0)/w,0,al/p.h,X0,T0,BLANCO,1,false);
  }
  const trozo={pag:3,u0:0,u1:0,v0:0,v1:0,w:1,h:1,ox:0,oy:0};let ahora=0;
  const objeto=(p,pose)=>{
    if(p.act){const k=EN_ACCION[p.act.k];if(k==='piedra'&&!p.items.includes(k))return 'trasto';if(k)return k;if(p.act.k==='escaparate'&&p.items.includes('palo'))return 'palo';}if(pose==='record')return p.items.includes('camara')?'camara':'movil';if(pose==='music')return 'musica';if(pose==='poem')return 'poema';if(pose==='grito'||pose==='sit'||pose==='push')return null;
    for(const k of EN_MANO)if(p.items.includes(k))return k;return null;
  };
  function poner(s,p,t,pose,item){
    est.pose=pose;est.walk=p.walk||0;est.v=p.v||0;est.t=t+(p.h||0)*.013;est.item=item;est.raised=!!p.raised||pose==='chant';est.id=p.id;est.jump=p.jump?[.3,.62,.62,.3][Math.min(3,Math.floor(p.jump/.62*4))]:0;est.k=p.act&&p.act.dur?p.act.t/p.act.dur:0;est.flip=p.dir<0;est.vista='';est.cierra=est.cierra2=false;est.aire=ult.v.calma?0:Math.floor(ult.t*5);
  }
  const siente=(s,p,pose)=>{const a=ANIMO[pose]||'';if(a==='canta'||a==='asustada')return a;if(p.hurt||p.doubt>0||p.fear>minValor(p)*.55||s.charge&&Math.abs(s.charge.x-p.x)<9)return 'asustada';return a||(p.brio>20?'contenta':'');};
  function expresa(s,p,j,pose,t){
    const a=siente(s,p,pose),b=ANIMO[pose]==='habla';est.gesto=saltitos.gesto(j,b?'habla':a,t,b&&a!=='habla'?a:'');est.cierra=!foto&&(saltitos.parpadea(j,t)||saltitos.entorna(j,a,t));est.cierra2=!foto&&saltitos.parpadea(j,t+1.7);
  }
  const alLado=p=>{const {lejos:a,cerca:z}=lleva,u=(p.y-a.y)/((z.y-a.y)||1),d=u>0&&u<1?telaEn(lleva,u).x-p.x:9;return d>.2&&d<.75;};
  function agente(s,p){
    const anti=claseDe(s,p)==='antidisturbios',tipo=anti?'antidisturbios':'policia',tiene=(k,si)=>tieneDe(p,k,si),casco=tiene('casco',anti),escudo=tiene('escudo',anti)?'escudo':null,porra=tiene('porra',true)?'porra':null,arma=tiene('pelotas',false)?'pelotas':tiene('gas',false)?'gas':null,de=(q,i)=>[tipo,q,i,casco];
    if(p.herido)return de(p.t>4?'held':'ko',null);if(p.golpe>0)return de('strike',porra||escudo);if(p.dispara>0)return de('apunta',p.arma||arma);if(p.mode==='persigue')return de('push',escudo||porra);
    if(!(['linea','corte','fila','carga'].includes(p.mode)||s.desalojo?.llegan&&p.base==='reserva'))return de('',escudo||arma);
    return p.mode==='carga'?de(escudo?'shield':'strike',escudo||porra):escudo?de('shield',escudo):arma?de('',arma):de('firme',null);
  }
  function gesto(s,p,c,b,v){
    if(c===1)return agente(s,p);
    if(c===2)return [p.id==='ferrer'?'policia':'','',p.id==='dario'&&!p.given?'panfleto':null];
    const q=poseOf(s,p,b);if(lleva&&(p===lleva.lejos||p===lleva.cerca)&&q!=='ko'&&q!=='held'&&q!=='doubt')return ['',q==='sit'?q:'porta','mastil'];if(b&&b.kind==='cabeza'&&(q===''||q==='chant')&&lleva&&alLado(p))return ['','push',null];return [p.role==='calle'?'calle':'',q,objeto(p,q)];
  }
  function figurar(s,p,c,X,Y,k,t,m){
    const [tipo,pose,item,casco]=gesto(s,p,c==='policia'?1:c==='npc'?2:0,s.blocks.find(b=>b.id===p.b));poner(s,p,t,pose,item);expresa(s,p,saltitos.de(p),pose,ult.t);est.vista=m.vista;est.flip=m.flip;eA=1;eK=k;const a=asp(p.id,tipo,c==='persona'&&calzado(s,p),casco),n=k<Q.lejos?1:0;if(m.cerco){plano=m.cerco;for(let i=0;i<8;i++){eX=X+Math.cos(i*.7854)*m.grosor;eY=Y+Math.sin(i*.7854)*m.grosor;figura(emit,a,est,n);}}eX=X;eY=Y;plano=-1;figura(emit,a,est,n);est.vista='';
  }
  let alza=0;
  function brinca(j,p,pose,calma){
    let g=0;alza=0;const quieto=pose==='ko'||pose==='sit'||pose==='held'||pose==='suelo';
    if(p.v>0||j.aire){est.v=j.corre?4:2.6;est.walk=j.aire?j.lado*Math.PI/2:0;if(!quieto){alza=j.aire?j.alto*(j.corre?1.7:1):0;g=j.lado*(j.aire?j.giro*(j.corre?1.5:1):.02);}}
    else {est.v=0;est.walk=0;if(BOTAN.has(pose)){const n=saltitos.compas(j,pose,reloj);alza=n&1?j.alto*.8:0;g=(n&2?1:-1)*(n&1?j.giro*.8:.015);}}
    if(calma){alza=0;g*=.3;}eC=Math.cos(g);eS=Math.sin(g);
  }
  function tirado(o,X,Y,k){
    const L=atlas().piezas,p=L['obj.'+o.k]||L['obj.'+o.k+'0']||Z.papel,largo=p.h>.7,g=largo?1.35:0,c=Math.cos(g),q=Math.sin(g),n=Math.min(3,o.n||1);eX=X;eY=Y;eK=k;eA=1;plano=-1;
    for(let i=0;i<n;i++)emit(p,c,q,-q,c,i*.14-(largo?p.h*.3:0),(largo?-p.w*.3:p.oy-p.h)-i*.05,o.k==='bandera'?ROJO:BLANCO);
  }
  const rafaga=(X,Y,k)=>(n,dx,dy,kx,ky,t,al,r,suma)=>{if(al<=0)return;const p=Z[n],c=Math.cos(r)*k,z=Math.sin(r)*k;G.pieza(p,c*kx,z*kx,-z*ky,c*ky,X+dx*k,Y+dy*k,t,Math.min(1,al),false,suma);};
  const CV={ojo:[0,60,0],cerca:0,foco:1,ver:null,pon(){}};
  function mirador(V){CV.ojo[0]=V.cx;CV.ojo[2]=2*V.G/V.ppm;CV.foco=V.ppm;CV.ver=(x,y,h)=>{const k=V.sc(y);return [V.sx(x,y),V.sy(y)-h*V.ppm*k,1/k];};return CV;}
  function modelo(s,k,o){
    const n=k==='objeto'?o.k==='banco'||o.k==='boca'?o.k:o.k==='contenedor'?o.k+(o.dead||o.life<45?'!':''):'':k==='camion'?k:k==='coche'?cocheDe(o):vehiculoDe(s,o);return !n||!vol.hay(n)?'':n==='coche'?n+'#'+(o.n||0)%6:n==='contenedor'?n+'#'+(o.id||0)%5:n;
  }
  const rumbo=(k,o)=>o.ang??(k==='objeto'||k==='camion'?0:(o.dir||(k==='coche'?-1:1))<0?Math.PI:0);
  function destellos(s,C,m,o,q,suelo){
    const l=vol.de(m).luces&&encendidas(s,o)&&vol.luces(C,m,q);if(!l)return;
    (suelo?sueloLuces:pintarLuces)(l.map((_,i)=>[i,0]),reloj,destiempo(o),1,!!v0.calma,(n,i,_,...r)=>{const p=l[i][suelo?1:0];if(p)rafaga(...p)(n,0,0,...r);});
  }
  function maqueta(s,C,m,o,q,cerco=0,grosor=0){
    if(cerco)for(let i=0;i<8;i++)vol.pinta(C,m,{...q,plano:cerco,dx:Math.cos(i*.7854)*grosor,dy:Math.sin(i*.7854)*grosor});vol.pinta(C,m,{...q,abierto:!!o.abierto});destellos(s,C,m,o,q,false);
  }
  const destiempo=o=>o.id?o.id.charCodeAt(o.id.length-1)%2*.5:0,coche=o=>atlas().piezas['vehiculo.'+cocheDe(o)];
  function suelta(s,k,o,X,Y,e){
    const p=rafaga(X,Y,e);if(k==='gas')pintarGas(o.g,o.i,reloj,p);else if(k==='disparo')pintarDisparo(o,golpe(reloj,14),p);else pintarEfecto(o,s.time,p);
  }
  function luzSuelo(s,o,tipo,X,Y,k,flip){const l=VEHICULOS[tipo].luces;if(l&&encendidas(s,o))sueloLuces(l,reloj,destiempo(o),flip?-1:1,!!v0.calma,rafaga(X,Y,k));}
  function vehicular(s,o,tipo,X,Y,k,flip){
    eA=1;eK=k;eX=X;eY=Y;est.flip=flip;est.v=0;est.t=0;est.abierto=tipo==='celular'&&!!o.abierto;vehiculo(emit,tipo,est);est.abierto=false;
    const l=VEHICULOS[tipo].luces;if(l&&encendidas(s,o))pintarLuces(l,reloj,destiempo(o),flip?-1:1,!!v0.calma,rafaga(X,Y,k));
  }
  function colocar(s,V,p,c,t,v,bloques,j){
    const X=V.sx(j.x,j.y),k=V.ppm*V.sc(j.y);let Y=V.sy(j.y);const [tipo,pose,item,casco]=gesto(s,p,c,bloques.get(p.b));
    poner(s,p,saltitos.reloj(j,pose,reloj),pose,item);expresa(s,p,j,pose,reloj);brinca(j,p,pose,v.calma);if(item==='mastil')est.flip=false;Y-=alza*k;eA=p.role==='gone'?.7:1;eK=k;eX=X;eY=Y;plano=-1;return asp(p.id,tipo,!c&&calzado(s,p),casco);
  }
  function gente(s,V,p,c,t,v,bloques,j){
    const a=colocar(s,V,p,c,t,v,bloques,j),X=eX,Y=eY,n=eK<Q.lejos?1:0;
    const cerco=v.limpio||c||p.id===yo?0:p.id===v.sobre||p.id===v.sel?ORO:0,elige=c===1&&v.equipo&&p.equipo===v.equipo;
    if(cerco||elige){plano=cerco||ORO;const g=2.6*V.D;for(let i=0;i<8;i++){eX=X+Math.cos(i*.7854)*g;eY=Y+Math.sin(i*.7854)*g;figura(emit,a,est,n);}plano=-1;}
    eX=X;eY=Y;figura(emit,a,est,n);eA=1;eC=1;eS=0;if(p.perro&&!c)perro(p,V.sx(j.x,j.y),V.sy(j.y),V.ppm*V.sc(j.y),est.flip?-1:1,reloj);
  }
  function resaltar(s,V,p,t,v,bloques){
    const j=saltitos.paso(p,reloj),a=colocar(s,V,p,0,t,v,bloques,j),k=eK,X=eX,Y=eY,x=X-1.5*k,y=Y-3.5*k,n=k<Q.lejos?1:0;eA=1;
    if(X>-2*k&&X<V.W+2*k)G.silueta(x,y,3*k,3.8*k,.85,Math.max(2.6*V.D,k*.022),CREMA,NEGRO,.8,e=>{eK=k*e;eX=(X-x)*e;eY=(Y-y)*e;figura(emit,a,est,n);});eC=1;eS=0;
  }
  function pegadas(s,n,f){let i=0;for(const m of s.marks)if(m.o===n){const c=m.k==='cartel';f(Z[c?'cartel'+m.n%4:'pintada'+m.n%6],i++?.42:-.42,.62,c?.62:.42);}}
  const cima=(s,p)=>{const q=poseOf(s,p);return (q==='ko'?.75:q==='sit'?1.3:q==='suelo'?1.35:who(p.id)?.giant!==undefined&&who(p.id).tags.includes('gigante')?3.1:1.98)*(p.kid?.72:1);};
  let yo='';
  const PERROS=3;
  function perro(p,X,Y,k,dir,t){
    const i=p.h%PERROS,anda=p.v>.1,q=Z['perro'+i+(anda&&golpe(t,6)*6%2<1?'!':'')],x=X+dir*.95*k,y=Y+.02*k,a=[X+dir*.24*k,Y-.86*k],b=[x+dir*.2*k,y-.44*k],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
    pon(Z.sombra,x,y,k*.62,k*.8,NEGRO,.5);pon(Z.blanco,(a[0]+b[0])/2,(a[1]+b[1])/2,l/.2,k*.022/.2,NEGRO,.9,Math.atan2(b[1]-a[1],b[0]-a[0]));pon(q,x,y,dir*k,k);
  }
  function fuego(o,V,t,k){
    const X=V.sx(o.x,o.y),Y=V.sy(o.y),q=v0.calma?0:Math.floor(t*10);
    for(let i=0;i<9;i++){const r=seeded(i*13+q%6*5+(o.id||0)),x=(i/8-.5)*2.2,h=.75+r()*.75;pon(Z['llama'+i%4],X+x*k,Y-.25*k,k*(.8+r()*.5),k*h*1.4,[ROJO,0xd9702f,ORO][i%3]);}
    for(let i=0;i<9;i++){const u=(t*.2+i/9)%1;pon(Z['humo'+i%3],X+(u*2.2+Math.sin(i*4)*.4)*k,Y-(1.8+u*5.4)*k,k*(.6+u*2),k*(.6+u*2),i%2?0x4a4243:0x6d6562,(1-u)*.72);}
  }
  let v0={};
  function parada(s,V){
    const {sx,sy}=V,m=meta(s);if(sx(m.to,0)<-40||sx(m.x,0)>V.W+40)return;
    const franja=(a,b,y0,y1,c,al)=>G.cuad([sx(a,y0),sy(y0),sx(b,y0),sy(y0),sx(b,y1),sy(y1),sx(a,y1),sy(y1)],c,al);
    franja(m.x,m.to,.7,6,ORO,m.dentro?.42:.26);
    for(const [a,c,d] of [[m.x,CREMA,NEGRO],[m.to-.9,CREMA,ROJO]])for(let j=0;j<8;j++)for(let i=0;i<2;i++){const y=.7+j*.6625;franja(a+i*.45,a+(i+1)*.45,y,y+.6625,(i+j)%2?c:d,.92);}
  }
  const custodia=s=>s.mando?.detenidos?.lugar?{...s.mando.detenidos.lugar,n:s.mando.detenidos.presos.filter(q=>q.fase==='lugar'||q.fase==='sube').length,w:largo(s.mando.detenidos.presos.filter(q=>q.fase!=='busca'&&q.fase!=='furgon').length)}:null;
  function lugarDetenidos(s,V){
    const l=custodia(s);if(!l)return;const {sx,sy}=V,franja=(a,b,y0,y1,c,al)=>G.cuad([sx(a,y0),sy(y0),sx(b,y0),sy(y0),sx(b,y1),sy(y1),sx(a,y1),sy(y1)],c,al),y1=l.y+1.75;
    franja(l.x,l.x+l.w,l.y,y1,AZUL,.4);const n=Math.round(l.w/.5);for(let i=0;i<n;i++){const a=l.x+l.w*i/n,b=l.x+l.w*(i+1)/n;for(const y of [l.y,y1-.13])franja(a,b,y,y+.13,i%2?CREMA:AZUL,.95);}
    for(const x of [l.x,l.x+l.w-.13])for(let i=0;i<4;i++)franja(x,x+.13,l.y+i*.4375,l.y+(i+1)*.4375,i%2?CREMA:AZUL,.95);
  }
  function rotuloDetenidos(s,V){const l=custodia(s);if(!l)return;const {sx,sy,sc,ppm,D:d}=V,x=l.x+l.w/2;if(sx(x,l.y)<-90*d||sx(x,l.y)>V.W+90*d)return;pon(cinta(R,d,tr('DETENIDOS: {n}',{n:l.n}),14,BLUE,CREAM),sx(x,l.y),sy(l.y)-ppm*sc(l.y)*(l.n?1.75:1.15),d);}
  function salida(V,x,vivo){
    const {sx,sy,sc,ppm,D:d}=V;if(sx(x+1.5,0)<-40||sx(x-2,0)>V.W+40)return;
    if(vivo!==undefined)G.cuad([sx(x-2,.7),sy(.7),sx(x+1.5,.7),sy(.7),sx(x+1.5,6),sy(6),sx(x-2,6),sy(6)],ORO,vivo?.5:.28);
    pon(cinta(R,d,tr('SALIDA'),17,GOLD,LETRA),sx(x,0),sy(0)-ppm*sc(0)*1.7,d);
  }
  function cartelParada(s,V){
    const {sx,sy,sc,ppm,D:d}=V,m=meta(s),b=s.blocks.find(b=>b.id==='cabeza'),lejos=!m.dentro&&!m.pasada,X=clamp(sx(m.to-1,0),0,V.W),q=cinta(R,d,m.pasada?tr('OS HABÉIS PASADO'):b.st==='anda'||lejos?tr('PARAD AQUÍ'):tr('HABÉIS LLEGADO'),17,m.pasada?RED:GOLD,m.pasada?CREAM:LETRA);
    if(sx(m.to,0)<0||sx(m.x,0)>V.W)return;const w=q.w*d/2;pon(q,V.W>w*2?clamp(X,w,V.W-w):X,sy(0)-ppm*sc(0)*1.7,d);
  }
  function materiales(s,V){
    const L=atlas().piezas,y=sec.fachada+.4,k=V.ppm*V.sc(y);
    for(const w of s.walls)if(w.art<0&&w.x>V.a-4&&w.x<V.b+4)for(const [q,x] of [['obj.spray',-.62],['obj.cartel',-.2],['obj.spray',.3]]){const p=L[q]||L[q+'0'];if(p)pon(p,V.sx(w.x+w.w*x*.5,y),V.sy(y),k*1.25);}
  }
  function diana(w,V){
    const {sx,sy,sc,ppm}=V,pared=enPared(w),y=pared?sec.pared:w.y,k=ppm*sc(y),X=sx(w.x,y),Y=sy(y)-(pared?w.fin*k:0),r=Math.max(.45,w.r);
    for(const [e,c] of [[1.18,NEGRO],[1.08,CREMA],[1,ROJO],[.35,ORO]])pon(Z.marca,X,Y,k*r*e/.44,pared?k*r*e/.13:V.prof*r*e/1.25/.13,c,.95);
  }
  function trayectoria(w,V){
    const d=V.D,n=16;for(let i=1;i<n;i++){const t=i/n,x=w.x0+(w.x-w.x0)*t,y=w.y0+(w.y-w.y0)*t,e=(9-t*3)*d,X=V.sx(x,y),Y=V.sy(y)-altura(t,w.fin)*V.ppm*V.sc(y);barra(X-e/2-1.5*d,Y-e/2-1.5*d,e+3*d,e+3*d,NEGRO,.9);barra(X-e/2,Y-e/2,e,e,ORO);}
  }
  let adornos=[];
  function adornar(s,V){
    const {sx,sy,sc,ppm}=V,C=mirador(V),l=calle.adornos().filter(q=>q.x>V.a-3&&q.x<V.b+3).map(q=>({...q,m:/^(coche|objeto)$/.test(q.k)&&modelo(s,q.k,q.o)}));
    for(const q of l)if(q.m)vol.sombra(C,q.m,{x:q.x,y:q.y,ang:q.o.ang},NEGRO,.5);else pon(Z.sombra,sx(q.x,q.y),sy(q.y),ppm*sc(q.y)*.8,ppm*sc(q.y)*.8,NEGRO,.5);
    adornos=l;
  }
  function adorna(q,V,C){
    if(q.m){vol.pinta(C,q.m,{x:q.x,y:q.y,ang:q.o.ang});return;}const p=q.k==='coche'?coche(q.o):Z[q.k];if(p)pon(p,V.sx(q.x,q.y),V.sy(q.y),V.ppm*V.sc(q.y)*(q.o.e||1),undefined,q.o.tinte);
  }
  function pintar(s,v,t,V,limpio){
    v0=v;reloj=t;ahora=v.calma?0:golpe(t,5);t=golpe(t,8);yo=v.yo||s.ctrl;const bloques=new Map(),{sx,sy,sc,ppm,D:d}=V;for(const b of s.blocks)bloques.set(b.id,b);
    G.empezar(V.W,V.H);calle.unir();calle.cielo(V);calle.casas(V,s);
    for(const a of calle.arboles())if(a.x>V.a-3&&a.x<V.b+3)pon(Z['arbol'+a.i%4],sx(a.x,sec.arbol),sy(sec.arbol),ppm*sc(sec.arbol+.1));
    for(const m of s.marks)if(enFachada(m)&&m.x>V.a-2&&m.x<V.b+2){const p=Z[(m.k==='cartel'?'cartel':'pintada')+m.n%(m.k==='cartel'?4:6)];if(p)pon(p,sx(m.x,sec.pared),sy(sec.pared)-1.25*ppm*sc(sec.luz),ppm*sc(sec.luz));}
    calle.suelo(V);
    if(!limpio&&LEVELS[s.level].parar)parada(s,V);lugarDetenidos(s,V);
    for(const l of s.locales||[])if(l.fuego>0&&V.sx(l.x+l.w,0)>-40&&V.sx(l.x,0)<V.W+40)for(const f of [.2,.48])fuego({x:l.x+l.w*f,y:sec.fachada+.1,id:l.id*2+(f>.5?1:0)},V,t,V.ppm*V.sc(sec.luz)*1.15);
    for(const m of s.marks)if(m.k==='tiza'&&m.x>V.a-2&&m.x<V.b+2)pon(Z['tiza'+m.n%4],sx(m.x,m.y),sy(m.y),ppm*sc(m.y)*1.1,V.prof*.8,BLANCO,.8);
    for(const m of s.marks)if(m.k==='suelo'&&m.x>V.a-2&&m.x<V.b+2)pon(Z['pintada'+m.n%6],sx(m.x,m.y),sy(m.y),ppm*sc(m.y)*.9,V.prof*1.1,BLANCO,.85);
    for(const l of s.leaflets)if(l.x>V.a&&l.x<V.b)pon(Z.papel,sx(l.x,l.y),sy(l.y),ppm*sc(l.y),ppm*sc(l.y),BLANCO,1,(l.x*3)%1-.5);
    for(const q of s.shows)if(q.x>V.a-4&&q.x<V.b+4)pon(Z.marca,sx(q.x,q.y),sy(q.y),ppm*sc(q.y)*q.r/.44,V.prof*q.r/1.25/.13,CREMA,.6);
    if(!limpio)for(const w of s.waves)if(w.r<26){const al=clamp(1-w.r/Math.min(26,w.max),0,1)*.75;pon(Z.marca,sx(w.x,w.y),sy(w.y),ppm*sc(w.y)*w.r/.44,V.prof*Math.min(4,w.r)/.13,ORO,al);}
    if(!limpio&&v.marca&&v.marca.t>0){const r=1.7-v.marca.t;pon(Z.marca,sx(v.marca.x,v.marca.y),sy(v.marca.y),ppm*sc(v.marca.y)*r,ppm*sc(v.marca.y)*r,ORO);}
    if(!limpio)materiales(s,V);if(!limpio&&v.tiro)diana(v.tiro,V);
    adornar(s,V);reunir(s,V);for(const q of adornos)meter(q,14,q.y);anclar(s,V,t,v,bloques);
    const CC=mirador(V),CLASES={3:'objeto',4:'coche',5:'furgon',7:'camion'};
    for(let i=0;i<nEnt;i++)if(cla[i]===5){const o=ent[i],j=saltitos.rueda(o,reloj),m=modelo(s,'furgon',o);if(m){destellos(s,CC,m,o,{x:j.x,y:j.y,ang:rumbo('furgon',o)},true);continue;}luzSuelo(s,o,vehiculoDe(s,o),sx(j.x,j.y),sy(j.y),ppm*sc(j.y),o.dir<0);}
    for(let i=0;i<nEnt;i++){const c=cla[i],o=ent[i];if(c===6||c>8)continue;const j=c<3?sitios[i]:c>2&&c<6?saltitos.rueda(o,reloj):o,y=c===7?4.62:j.y,x=c===7?o.x-3.6*o.len/o.full:j.x,k=ppm*sc(y),w=c===4||c===5||c===7?3.4:c===3?1.9:1,m=CLASES[c]&&modelo(s,CLASES[c],o);if(m)vol.sombra(CC,m,{x,y,ang:rumbo(CLASES[c],o)},NEGRO,.5);else pon(Z.sombra,sx(x,y),sy(y),k*w,k*(w>1?1.5:1),NEGRO,.62);}
    for(let q=0;q<CUBOS;q++)for(let i=cab[q];i>=0;i=sig[i]){
      const o=ent[i],c=cla[i];if(c<3){gente(s,V,o,c,t,v,bloques,sitios[i]);continue;}
      if(c===9){trozoLona(o,V,s);continue;}if(c===14){adorna(o,V,CC);continue;}
      const j=c>2&&c<6?saltitos.rueda(o,reloj):o,y=c===7?4.62:c===3?j.y:o.y,k=ppm*sc(y),X=sx(j.x,y),Y=sy(y)-(j.aire&&!v.calma?.03*k:0),m3=CLASES[c]&&modelo(s,CLASES[c],o);
      if(m3){
        const x=c===7?Math.round((o.x-3.6*o.len/o.full)*3)/3:j.x,yy=c===7?y:j.y,bota=j.aire&&!v.calma,cerco=c===3&&v.cosas?.has(o)&&!limpio?v.cosas.get(o)?ORO:CREMA:0;
        maqueta(s,CC,m3,o,{x:x+(o.hit&&!v.calma?Math.sin(t*60)*.05:0),y:yy,ang:rumbo(CLASES[c],o)+(bota?j.lado*.012:0),sube:bota?.03:0},cerco,(cerco===ORO?3.4:2)*d);
        if(c===3){if(!o.dead){const f=yy+.5,e=ppm*sc(f);pegadas(s,s.objects.indexOf(o),(p,px,h,q)=>pon(p,sx(x+px,f),sy(f)-h*e,e*q));}if(o.fire>0)fuego({x,y:yy,id:o.id},V,t,k);}
        if(c===4&&o.honk>0&&!limpio)pon(cinta(R,d,tr('¡PIII!'),15),X,Y-k*2.1+Math.sin(t*20)*2*d,d);
        continue;
      }
      if(c===3){const n=s.objects.indexOf(o),m=Z[o.k+(o.dead||o.life<45?'!':'')];if(m&&v.cosas?.has(o)&&!limpio)for(let i=0;i<8;i++){const g=(v.cosas.get(o)?3.4:2)*d;G.pieza(m,k,0,0,k,X+Math.cos(i*.7854)*g,Y+Math.sin(i*.7854)*g,v.cosas.get(o)?ORO:CREMA,1,true);}if(m)pon(m,X+(o.hit&&!v.calma?Math.sin(t*60)*.05*k:0),Y,k);if(!o.dead)pegadas(s,n,(p,x,y,e)=>pon(p,X+x*k,Y-y*k,k*e));if(o.fire>0)fuego({x:j.x,y,id:o.id},V,t,k);}
      else if(c===4){pon(coche(o),X,Y,k);if(o.honk>0&&!limpio){const b=cinta(R,d,tr('¡PIII!'),15);pon(b,X,Y-k*2.1+Math.sin(t*20)*2*d,d);}}
      else if(c===5||c===7){if(j.aire&&!v.calma)eS=j.lado*.012;vehicular(s,o,c===7?'camion':vehiculoDe(s,o),c===7?sx(Math.round((o.x-3.6*o.len/o.full)*3)/3,y):X,Y,k,c===5&&o.dir<0);eS=0;}
      else if(c===6){const h=altura(o.t,o.fin);if(o.k==='trasto')pon(atlas().piezas['obj.trasto'],X,Y-h*k,k,k,BLANCO,1,Math.floor(t*10)*.8);else pon(Z.piedra,X,Y-h*k,k);}
      else if(c===8)pon(Z['valla'+o.j%2],X,Y,k);
      else if(c===10)tirado(o,X,Y,k);
      else if(c>10)suelta(s,['gas','disparo','efecto'][c-11],o,X,Y,k);
    }
    if(limpio)return;rotuloDetenidos(s,V);if(LEVELS[s.level].salida)salida(V,LEVELS[s.level].salida,s.people.some(p=>p.fuera));else for(const x of s.charge?.salidas||[])salida(V,x);if(LEVELS[s.level].parar)cartelParada(s,V);const mio=get(s,yo);if(mio&&mio.role!=='arrested')resaltar(s,V,mio,t,v,bloques);consignas(s,V,t,v);
    for(const p of s.people){
      const j=saltitos.paso(p,reloj),X=sx(j.x,j.y);if(X<-60||X>V.W+60)continue;const Y=sy(j.y),k=ppm*sc(j.y);
      if(p.doubt>0){const y=Y-k*2.28+Math.sin(t*5)*3*d,g=Math.max(80*d,k);pon(Z.duda,X,y,g);barra(X-19*d,y+12*d,38*d,6*d,NEGRO,.75);barra(X-18*d,y+13*d,36*d*clamp(p.doubt/45,0,1),4*d,ORO);}
      if(p.held?.preso){if(p.held.t<4)pon(cinta(R,d,tr('DETIENEN A {name}',{name:p.name.toUpperCase()}),14,BLUE,CREAM),X,Y-k*2.34,d);}
      else if(p.held){barra(X-24*d,Y-k*2.2,48*d,8*d,NEGRO);barra(X-22*d,Y-k*2.2+2*d,44*d*clamp(p.held.t/LLEVAR,0,1),4*d,AZUL);pon(cinta(R,d,tr('DETIENEN A {name}',{name:p.name.toUpperCase()}),14,BLUE,CREAM),X,Y-k*2.34,d);}
      else if(p.visto>0&&p.role==='mani'&&!p.hurt)pon(cinta(R,d,tr('LE HAN VISTO'),12,BLUE,CREAM),X,Y-k*(p.id===yo?1.05:2.12),d);
    }
    if(v.tiro)trayectoria(v.tiro,V);
    const libre=mio&&mio.role!=='arrested'?hueco(s,V,mio):null;
    for(const b of s.speech){const p=get(s,b.id)||s.npcs.find(p=>p.id===b.id);if(!p)continue;const j=saltitos.paso(p,reloj),X=sx(j.x,j.y);if(X<-40*d||X>V.W+40*d)continue;const q=bocadillo(R,d,b.text,Math.min(230,V.W/d-60)),w=q.w*d/2,x=V.W>w*2?clamp(X,w,V.W-w):X;let y=sy(p.y)-ppm*sc(p.y)*2.1-(p.doubt?30*d:0);
      if(libre&&Math.abs(x-libre.x)<w+libre.w&&y>libre.arriba&&y-q.oy*d<libre.abajo)y=libre.arriba;pon(q,x,Math.max((q.oy+70)*d,y),d);
    }
    if(mio&&mio.role!=='arrested'&&!v.soy)senalar(s,V,mio,v);
  }
  const tamano=(V,k)=>Math.max(112*V.D,k*.95);
  function hueco(s,V,p){const j=saltitos.paso(p,reloj),k=V.ppm*V.sc(j.y),Y=V.sy(j.y),alto=Y-k*cima(s,p);return {x:V.sx(j.x,j.y),w:k*.3,arriba:alto-.62*tamano(V,k),abajo:Y-k*.9};}
  function senalar(s,V,p,v){
    const j=saltitos.paso(p,reloj),d=V.D,X=V.sx(j.x,j.y),k=V.ppm*V.sc(j.y),n=v.calma?0:Math.floor(reloj*2.2)%4,e=tamano(V,k);
    pon(Z.indicador,X,V.sy(j.y)-k*cima(s,p)-(n&1?5:1)*d,e,e,BLANCO,1,v.calma?0:[0,.07,0,-.07][n]);
  }
  function consignas(s,V,t,v){
    const d=V.D,f=Math.round(clamp(V.W/d*.022,14,26)*clamp(.45+V.z*.55,.62,1)),veces=new Map();let n=0;
    for(const b of s.blocks){
      if(!b.on||!b.chant||b.x<V.a||b.x-b.len>V.b)continue;const x0=Math.max(b.x-b.len,V.a+1),x1=Math.min(b.x,V.b-1);if(x1-x0<1.5)continue;if(veces.has(b.chant)&&(x0+x1)/2-veces.get(b.chant)<14&&veces.get(b.chant)-(x0+x1)/2<14)continue;veces.set(b.chant,(x0+x1)/2);
      const p=cinta(R,d,b.chant,f,RED,CREAM),w=p.w*d/2,q=v.calma?0:Math.floor(t*8),X=V.W>w*2?clamp(V.sx((x0+x1)/2,1.5),w,V.W-w):V.W/2,Y=Math.max((120+n%2*f*2.4)*d,V.hor-V.ppm*1.55-(n%2)*f*2.4*d);n++;
      pon(p,X+Math.sin(q*3+n)*2*d,Y,Math.min(d,V.W/p.w),undefined,BLANCO,1,-.03+Math.sin(q*2+n)*.008);
    }
  }
  function telon(c){
    if(c<=0)return;const u=W/(640*D),v=H/(520*D),x=W*(1-c)*1.06;
    G.cuad([x,0,W+2,0,W+2,H,x,H],0xd8c79a,1,[x/(640*D),0,u,0,u,v,x/(640*D),v],.3,0);
    for(let i=0;i<16;i++){const y=H*i/16,r=seeded(i+3)()*16*D;G.tri(x+1,y,x+1,y+H/16+1,x-9*D-r,y+H/32,0xd8c79a);}
    if(c>=1){const w=Math.min(W*.5,260*D);barra(W/2-w/2,H/2,w,10*D,0x25201f,.25);barra(W/2-w/2,H/2,w*(listo?1-Math.min(1,faltan/9):carga),10*D,ROJO);}
  }
  const cerca=(s,V)=>s.blocks.every(b=>!b.on||b.in||b.x<V.a+2||b.x-b.len>V.b-2);
  function abrir(x){salto={x,f:primera?1:0,fase:primera?'carga':'cierra',t:0};}
  function dibujar(s,v,t,dt){
    if(perdido)return;const t0=performance.now();ult={s,v,t};
    suave+=(Math.min(.1,dt||.016)-suave)*.03;if(listo&&!salto&&suave>.0235){if((lento+=dt)>2.5&&rebaja>.6){rebaja*=.85;lento=0;suave=.016;ajustar();}}else lento=0;
    if(cv.clientWidth&&Math.abs(cv.clientWidth*D-W)>2||cv.clientHeight&&Math.abs(cv.clientHeight*D-H)>2)ajustar();
    if(!listo)preparar(14);
    calle.actualizar(s);const p=get(s,v.yo||s.ctrl),L=LEVELS[s.level];
    let cola=0;for(const b of s.blocks)if(b.on)cola=Math.min(cola,b.x-b.len);if(s.mando)cola=Math.max(atras(s),Math.min(cola-12,s.mando.detenidos?.lugar?.x??0));limites.min=cola-4;limites.max=L.length+1;
    const zq=clamp(v.zoom||1,zMin(W,H),1.35);const as=v.asoma||0;cam.z+=(zq-cam.z)*Math.min(1,(dt||0)*7);if(primera)cam.z=zq;if(as>0)cam.z=zq+(ENCIMA-zq)*as;
    const g=v.giro,quien=g?deDron(g)||get(s,g.id)||p:null,ancho=W/(baseDe(W,H)*cam.z)/.78,meta=quien?quien.x:v.mira!==null&&v.mira!==undefined?v.mira:p?p.x+(v.sesgo??(p.dir*.7+.9)*Math.min(1,ancho/12))*(1-as):cam.x,obj=quien?meta:clamp(meta,limites.min+ancho*.2,limites.max-ancho*.32),clave=quien&&!g.ojos?quien.id+(g.selfie?'!':'')+(g.toma||''):'';if(clave!==girando){girando=clave;if(!primera&&nivel===s.level){abrir(obj);salto.fase='carga';salto.f=1;}}
    if(nivel!==s.level||primera){nivel=s.level;cam.x=obj;abrir(obj);salto.fase='carga';salto.f=1;primera=false;}
    const dx=(salto?0:obj-cam.x);if(Math.abs(dx)>Math.max(SALTO,ancho*1.2))abrir(obj);
    if(!salto){const m=PRISA/Math.sqrt(Math.max(.35,cam.z))*(dt||0);const q=clamp(dx*Math.min(1,(dt||0)*4.5),-m,m);cam.x+=q;if(Math.abs(q)>.002)dir=Math.sign(q);}
    else {
      salto.t+=dt||0;if(salto.fase==='cierra'){salto.f=Math.min(1,salto.t/.16);if(salto.f>=1){salto.fase='carga';salto.t=0;}}
      if(salto.fase==='carga'){cam.x=v.mira===null||v.mira===undefined?(p?obj:salto.x):obj;}
    }
    P=vista(W,H,D,cam.x,cam.z,v.abajo||0);cam.ancho=P.ancho;v.cam=cam.x;v.span=P.ancho;
    const [pa,pb]=quien||as>0&&p?giro.rango(quien||p):[P.a,P.b];faltan=calle.preparar(s,pa,pb,salto?0:dir,salto?26:faltan?9:3);
    if(salto){
      if(salto.fase==='carga'&&listo&&!faltan&&(cerca(s,P)||salto.t>1.2)){salto.fase='abre';salto.t=0;const l=espera;espera=[];for(const f of l)f(true);}
      if(salto.fase==='abre'){salto.f=Math.max(0,1-salto.t/.22);if(salto.f<=0)salto=null;}
    }
    if(listo&&!(salto&&salto.f>=1)){if(quien)giro.pinta(s,g,t,W,H,D);else {if(s.charge&&!v.calma){P.hor+=Math.sin(t*31)*1.4*D;}pintar(s,v,t,P,!!v.limpio);}}else {G.empezar(W,H);calle.unir();}
    if(salto)telon(salto.f);G.volcar();ms+=(performance.now()-t0-ms)*.06;
  }
  function fotograma({ancho=1200,alto=800,x=cam.x,zoom=1,limpio=true,giro:g=null}={}){
    const c=canvas(ancho,alto);if(!listo||perdido||!ult)return c;const {s,v,t}=ult,w=Math.min(ancho,2048,G.max),h=Math.min(alto,2048,G.max),d=w/(cv.clientWidth||w),V=vista(w,h,Math.max(.5,d),x,Math.max(zoom,zMin(w,h)),0);
    const u=g&&(deDron(g)||get(s,g.id)||get(s,s.ctrl)),[a,b]=u?giro.rango(u):[V.a,V.b];for(let i=0;i<14&&calle.preparar(s,a,b,0,60);i++);foto=true;const im=G.aparte(w,h,()=>u?giro.pinta(s,g,t,w,h,Math.max(1,w/1200)):pintar(s,v,t,V,limpio));foto=false;G.gl.viewport(0,0,W,H);
    if(w===ancho&&h===alto)c.getContext('2d').putImageData(im,0,0);else {const q=canvas(w,h);q.getContext('2d').putImageData(im,0,0);c.getContext('2d').drawImage(q,0,0,ancho,alto);}return c;
  }
  const mundo=(X,Y)=>{const y=clamp(P.yde(Y*D),PIE,5.5);return {x:P.cx+(X*D-W/2)/(P.ppm*P.sc(y)),y,suelo:Y*D>P.sy(sec.luz)-8*D};};
  const blanco=(X,Y)=>{const w=mundo(X,Y);return w.suelo?w:{x:P.cx+(X*D-W/2)/(P.ppm*P.sc(sec.pared)),y:FACHADA};};
  const pantalla=(x,y)=>[P.sx(x,y)/D,P.sy(y)/D];
  const caja=p=>{const k=P.ppm*P.sc(p.y)/D,[X,Y]=pantalla(p.x,p.y),e=p.kid?.65:1;return {x0:X-k*.4,x1:X+k*.4,y0:Y-k*(p.hurt?.8:1.95*e),y1:Y+5,y:Y};};
  function tocar(s,X,Y,cosas=false){
    if(!P.sx)return null;let b=null,m=1e9;
    if(cosas)for(const o of s.cops){const q=caja(o);if(X>q.x0-6&&X<q.x1+6&&Y>q.y0&&Y<q.y1)return {k:'agente',o};}
    else for(const p of [...s.people,...s.npcs]){if(p.role==='gone'||p.role==='arrested')continue;const q=caja(p),g=v0.tactil?14:0;if(X<q.x0-g||X>q.x1+g||Y<q.y0-g||Y>q.y1+g)continue;const roza=X<q.x0||X>q.x1||Y<q.y0||Y>q.y1;const n=Math.abs(X-(q.x0+q.x1)/2)/(q.x1-q.x0)*1.6-p.y*(p.id===yo?.6:.5)+(roza?6:0);if(n<m){m=n;b=p;}}
    if(lleva&&!cosas)for(let i=0;i<=LONAS;i+=2){const {x,y,k}=puntoLona(P,i);if(Math.abs(X*D-x)<k*.14+3&&Y*D>y-SUBE*k&&Y*D<y+BAJA*k&&(!b||b.y<telaEn(lleva,i/LONAS).y))return {k:'pancarta'};}
    if(b)return s.npcs.includes(b)?{k:'npc',o:b}:{k:'persona',p:b};
    for(const o of s.suelo||[]){const [x,y]=pantalla(o.x,o.y),r=Math.max(v0.tactil?24:16,P.ppm*P.sc(o.y)/D*.3);if(Math.abs(X-x)<r&&Math.abs(Y-y+r*.4)<r)return {k:'suelto',o};}
    for(const [l,k] of [[s.objects,'objeto'],[s.cars,'coche']])for(const o of l){const m=modelo(s,k,o);if(m){const q=vol.caja(mirador(P),m,{x:o.x,y:o.y,ang:rumbo(k,o)});if(X*D>q.x0&&X*D<q.x1&&Y*D>q.y0&&Y*D<q.y1+5*D)return {k,o};continue;}const q=k==='coche'?coche(o):Z[o.k];if(!q)continue;const e=P.ppm*P.sc(o.y)/D,[x,y]=pantalla(o.x,o.y);if(Math.abs(X-x)<q.w*e*.5&&Y<y+5&&Y>y-q.h*e)return {k,o};}
    const w=mundo(X,Y),e=P.ppm*P.sc(sec.pared)/D,alto=(pantalla(0,sec.pared)[1]-Y)/e;if(alto<.15||alto>4.2)return {k:'suelo',x:w.x,y:w.y};
    const x=P.cx+(X*D-W/2)/(P.ppm*P.sc(sec.pared)),l=s.locales.find(l=>x>l.x&&x<l.x+l.w),u=s.walls.find(u=>Math.abs(x-u.x)<u.w/2&&u.art<0);
    return l?{k:'local',o:l,x:clamp(x,l.x+.6,l.x+l.w-.6)}:u?{k:'muro',o:u,x:clamp(x,u.x-u.w/2+.6,u.x+u.w/2-.6)}:{k:'fachada',o:{x,y:FACHADA}};
  }
  function ir(x){if(Math.abs(x-cam.x)<Math.max(14,cam.ancho*.8)&&!salto)return Promise.resolve(true);if(!salto||salto.fase==='abre')abrir(x);else salto.x=x;return new Promise(f=>espera.push(f));}
  iniciar();ajustar();
  return {mirados:()=>giro.vistos().map(q=>({...q,X:q.X/D,Y:q.Y/D,k:q.k/D})),dibujar,ir,fotograma,tocar,mundo,blanco,pantalla,caja,cam,ajustar,limites,calidad,alto:p=>P.ppm?P.ppm*P.sc(p.y)*1.95/D:90,calle:()=>calle,get cargando(){return !listo?carga*.9:salto&&salto.f>=1?1-Math.min(.9,faltan/9+.1):1;},
    medidas:()=>({ms:+ms.toFixed(2),fps:Math.round(1/suave),personas,piezas:G.info.piezas,lotes:G.info.lotes,texturas:Math.round(G.info.mb),escala:+D.toFixed(2),ancho:Math.round(cam.ancho),calidad,webgl:G.dos?2:1})};
}
