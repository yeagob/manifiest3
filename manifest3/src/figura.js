import {canvas,cut,rect,hash,INK} from './paper.js';
import {TIPOS,tipoDe} from './vestuario.js';
import {cabeza,GESTOS} from './cabezas.js';
import {CORTAS,CALZADO} from './prendas.js';
import {CARTELES,PIZARRAS} from './enseres.js';
import {MASAS,ABIERTAS,flecoDe,CARASF} from './vistas.js';
import {atlas,pieza} from './atlas.js';
import {NPC} from './cast.js';
import {AGENTES} from './agentes.js';
import {who,defOf,aHombros} from './gente.js';
const num=h=>parseInt(h.slice(1),16);
const osc=(n,k)=>(Math.round((n>>16)*k)<<16)|(Math.round((n>>8&255)*k)<<8)|Math.round((n&255)*k);
const POSE_GESTO={chant:'canta',grito:'canta',speech:'canta'};
const ARMAS=new Set(['pelotas','gas']);
const PELUCHES=['#b98a4a','#8a5a34','#d9b48a','#c98a92'],JUEGA=new Set(['','chant','dance','sit','silla','talk']);
export const GRUPOS=['#b7392f','#e3b75c','#4f949c','#8a4a92','#7fa04a','#e08a45','#5f7fb0','#d98aa0'];
export const tipoPersona=id=>tipoDe(id,defOf(id.split('.')[0])?.kind||(/^(calle|coche)\d/.test(id)?'calle':/^[a-z]\d+$/.test(id)&&!who(id)?'policia':''));
export function aspecto(id,tipo='',o={}){
  tipo=tipo||tipoPersona(id);if(!TIPOS[tipo])tipo='vecindario';
  const c=o.peque?{kid:true,fem:!!(hash(id)&1),age:5}:(tipo==='policia'||tipo==='antidisturbios'?AGENTES[id]||NPC[id]:who(id)||NPC[id])||{},T=TIPOS[tipo],P=atlas().piezas,L=c.look,h=hash('v'+id),n=(k,m)=>Math.floor(((h^(h>>>k))*2654435761>>>0)/4294967296*m),tags=c.tags||[],poli=tipo==='policia'||tipo==='antidisturbios',blindado=tipo==='antidisturbios',casco=o.casco??blindado,tapado=!!T.covered||tags.includes('tapado');
  let top=L&&!poli?L.top:tags.includes('orden')?'petoorden':T.tops[n(3,T.tops.length)];if(!L&&c.fem===false&&top==='vestido')top=T.tops[0];if(!P['torso.'+tipo+'.'+top])top=T.tops[0];
  const col=num(poli?T.pal[0]:L?L.topC:T.pal[n(5,T.pal.length)]),corta=CORTAS.includes(top),cab=casco&&!o.descubierta?{fijo:'antidisturbios'}:cabeza(id,o.descubierta||blindado?'calle':tipo,c),piel=num(cab.piel||(tapado?'#c08a63':'#c08a63')),capo=tags.includes('capoeira');
  const tela=T.mangas&&top==='marea'?num(T.mangas[n(15,T.mangas.length)]):col;
  const pierna=capo?0xf2e8cc:num(T.leg[n(7,T.leg.length)]),grupo=c.pan&&c.mate&&!tapado&&!poli&&tipo!=='calle'?num(GRUPOS[hash(c.pan)%GRUPOS.length]):-1,pie=o.botas?'bota':CALZADO[tipo];
  const a={id,tipo,fase:h%628/100,esc:c.kid?.62:blindado?1.2:poli?1.03:c.age>70?.93:.95+n(9,11)/100,cabeza:c.kid?1.34:blindado&&!casco?.88:1,ancho:L&&!poli?L.build:blindado?1.12:poli?1.06:.92+n(11,20)/100,
    torso:P['torso.'+tipo+'.'+top],adorno:P['adorno.'+tipo+'.'+top],col,recorte:poli||['capa','petoorden','delantal'].includes(top)?null:P['recorte.'+tipo+n(13,3)],rx:-.09+n(2,7)/100,ry:-.24+n(4,8)/100,rr:(n(6,50)-25)/100,
    brazo:P[(corta?'manga.':'brazo.')+tipo],ante:corta?P['ante.piel']:P['ante.'+tipo],tBrazo:osc(tela,.96),tAnte:corta?piel:osc(tela,.96),tBrazoF:osc(tela,.7),tAnteF:corta?osc(piel,.78):osc(tela,.7),corta,
    mano:P.mano,piel:tapado||blindado?0x3b3634:piel,pielF:tapado||blindado?0x2d2a2a:osc(piel,.78),muslo:P['muslo.'+tipo],espin:P['espinilla.'+tipo],pierna,piernaF:osc(pierna,.72),zapato:P['zapato.'+pie],tZapato:o.botas||poli?0x2b2828:num(['#3b3230','#6a4a3a','#8f3b2e','#e6ddc8'][pie==='zapatilla'?1+n(8,3):n(8,2)]),
    brazalete:grupo>=0&&hash(c.pan)%3?P.brazalete:null,panuelo:grupo>=0&&hash(c.pan)%3===0?P.panuelo:null,grupo,mochila:L&&(L.extra||'').includes('mochila')||!L&&T.bag&&n(10,100)<T.bag*100?P.mochila:null,tMochila:num(GRUPOS[n(12,8)]),baston:L&&(L.extra||'').includes('baston')||!L&&c.age>74&&n(14,2)?P['obj.baston']:null,
    gigante:c.giant===undefined||!tags.includes('gigante')?null:P['gigante'+c.giant%3],signo:tipo==='maestros'?'pizarra'+hash(id)%PIZARRAS.length:'pancarta'+hash(id)%CARTELES.length,bandera:grupo>=0?grupo:0xb7392f,p:[],t:[],m:[],c:[],F:{p:[],t:[],x:[],c:[]},E:{p:[],t:[],x:[],c:[]},cuello:pieza(T.covered||top==='sudadera'||top==='chubasquero'?'capuchaE':'cuelloE'),tCuello:tapado?0x2d2a2d:poli?0x1d3d5b:top==='sudadera'?num(T.pal[1]):num(T.trim),detras:['reflectante','petoorden','uniforme','armadura'].includes(top),banda:!!T.sash,gigE:c.giant===undefined?null:P['giganteE'+c.giant%3]};
  if(tipo==='familias'&&c.giant===undefined){
    const j=Math.floor((Math.imul(hash('juguete'+id),2654435761)>>>0)/42949673);a.juguete=c.kid?j<66?'globo':j<88?'molinillo':'peluche':'';a.tJuguete=num(a.juguete==='peluche'?PELUCHES[j%PELUCHES.length]:GRUPOS[j%GRUPOS.length]);
    if(aHombros(id)){a.hombros=aspecto(id+'~',tipo,{peque:true});a.mochila=null;if(a.hombros.juguete==='peluche'){a.hombros.juguete='globo';a.hombros.tJuguete=num(GRUPOS[j%GRUPOS.length]);}}
  }
  const add=(k,t,m=1,c=null)=>{a.p.push(pieza(k));a.t.push(t);a.m.push(m);a.c.push(c);};
  const va=(V,k,t,x=0,c=null)=>{V.p.push(pieza(k));V.t.push(t);V.x.push(x);V.c.push(c);},pelo=num(cab.peloC||'#25201f');
  if(cab.fijo){const t=cab.tint?num(cab.tint):0xffffff;va(a.F,cab.fijo+'F',t,0,cab.fijo==='tapado'?gestos('tapadoF',t):null);va(a.E,cab.fijo+'E',t);}else vistas(a,cab,va,piel,pelo);
  if(cab.fijo)add(cab.fijo,cab.tint?num(cab.tint):0xffffff,1,cab.fijo==='tapado'?gestos('tapado',cab.tint?num(cab.tint):0xffffff):null);
  else {
    add('cara'+cab.cara,piel);if(cab.barba>=0)add('barba'+cab.barba,num(cab.peloC));add('nariz'+cab.nariz,piel,0);
    add('boca'+cab.boca,0xffffff,0,bocas(cab.grito));
    if(cab.pelo)add('pelo.'+cab.pelo,num(cab.peloC));add('ojos'+cab.ojos,0xffffff,1,gestos('ojos'+cab.ojos,0xffffff,'cierre'+cab.cierre,num(cab.papel)));
    if(cab.gafas>=0)add('gafas'+cab.gafas,0xffffff,0);if(cab.antifaz)add('antifaz',num(cab.antifazC),1,gestos('antifaz',num(cab.antifazC)));if(cab.gorro)add('gorro.'+cab.gorro,num(cab.gorroC));if(cab.cascos)add('auriculares',0xffffff);
  }
  return a;
}
const gestos=(k,t,cierre=k+'C',tc=t)=>{const c={cierra:{p:pieza(cierre),t:tc}};for(const g of GESTOS)c[g]={p:pieza(k+g),t};return c;};
const bocas=n=>{const q=k=>({p:pieza(k+n),t:0xffffff});return {canta:q('grito'),coro:q('coro'),contenta:q('risa'),asustada:q('susto')};};
const rasgo=(V,i,cierra,gesto)=>{const c=V.c[i],q=c&&(cierra&&c.cierra||c[gesto]);if(q)pon(q.p,q.t);else pon(V.p[i],V.t[i]);};
function vistas(a,cab,va,piel,pelo){
  const m=cab.pelo&&MASAS.includes(cab.pelo)?'masa.'+cab.pelo:'',f=cab.pelo?flecoDe(cab.pelo):'',gor=cab.gorro,g=gor?num(cab.gorroC):0,bajo=gor==='velo'||gor==='capucha';
  if(m)va(a.F,ABIERTAS.includes(cab.pelo)?'masaF.'+cab.pelo:m,osc(pelo,.86));va(a.F,'caraF'+(cab.cara>=0?cab.cara%CARASF:cab.cara),piel);if(cab.barba>=0)va(a.F,'barbaF'+cab.barba,pelo);
  va(a.F,'boca'+cab.boca,0xffffff,-.07,bocas(cab.grito));if(bajo)va(a.F,'gorroF.'+gor,g);else if(f&&!gor)va(a.F,'fleco.'+f,pelo);
  va(a.F,'ojos'+cab.ojos,0xffffff,-.026,gestos('ojos'+cab.ojos,0xffffff,'cierre'+cab.cierre,num(cab.papel)));va(a.F,'narizF'+cab.nariz%3,piel);if(cab.gafas>=0)va(a.F,'gafasF'+cab.gafas,0xffffff);if(cab.antifaz)va(a.F,'antifaz',num(cab.antifazC),-.026,gestos('antifaz',num(cab.antifazC)));if(gor&&!bajo)va(a.F,'gorroF.'+gor,g);if(cab.cascos)va(a.F,'auricularesV',0xffffff);
  va(a.E,'nucaE',piel);if(m)va(a.E,m,pelo);if(gor)va(a.E,'gorroE.'+gor,g);if(cab.cascos)va(a.E,'auricularesV',0xffffff);
}
const M=new Float64Array(6*24);let sp=0,A=1,B=0,C=0,D=1,E=0,F=0;
const push=()=>{M[sp]=A;M[sp+1]=B;M[sp+2]=C;M[sp+3]=D;M[sp+4]=E;M[sp+5]=F;sp+=6;},pop=()=>{sp-=6;A=M[sp];B=M[sp+1];C=M[sp+2];D=M[sp+3];E=M[sp+4];F=M[sp+5];};
const mv=(x,y)=>{E+=A*x+C*y;F+=B*x+D*y;},gira=r=>{const c=Math.cos(r),s=Math.sin(r),a=A,b=B;A=a*c+C*s;B=b*c+D*s;C=C*c-a*s;D=D*c-b*s;},esc=(x,y)=>{A*=x;B*=x;C*=y;D*=y;};
let out=null;
const pon=(p,t)=>out(p,A,B,C,D,E,F,t);
const lej=(x,y,r)=>{push();mv(x,y);gira(r);};
function pierna(a,x,m,e,lejos,nivel){
  lej(x,0,m);pon(a.muslo,lejos?a.piernaF:a.pierna);lej(0,.41,e);pon(a.espin,lejos?a.piernaF:a.pierna);if(nivel<1||!lejos)pon(a.zapato,a.tZapato);pop();pop();
}
const W={tN:0,tF:0,sN:0,sF:0,aN:0,aF:0,fN:0,fF:0,lean:0,hip:0,bob:0,nod:0};
function postura(a,o,pose,item,q){
  const v=o.v||0,ph=Math.floor((o.walk||0)/(Math.PI*2)*12)/12*Math.PI*2,k1=Math.min(1,v/2.4),run=v>3.7?1.25:1,f=a.fase,s=Math.sin(ph);
  W.tN=s*.52*k1*run;W.tF=-W.tN;W.sN=Math.max(0,-Math.sin(ph-.9))*.95*k1*run;W.sF=Math.max(0,-Math.sin(ph+Math.PI-.9))*.95*k1*run;
  W.aN=-s*.55*k1+.12;W.aF=s*.55*k1-.1;W.fN=-.35-.2*k1;W.fF=-.3-.2*k1;W.lean=.03+.06*k1*run;W.hip=.86;W.bob=Math.abs(s)*.035*k1;W.nod=0;
  if(!k1){W.tN=-.13;W.tF=.15;}
  switch(pose){
    case 'dance':{const k=Math.sin(q*8.4+f);W.tN=k*.35;W.tF=-k*.3;W.sN=Math.max(0,k)*.7;W.sF=Math.max(0,-k)*.7;W.aN=-2.1+k*.6;W.aF=-1.7-k*.7;W.fN=-.7;W.fF=-.6;W.lean=k*.1;W.bob=Math.abs(k)*.07;W.nod=-k*.12;break;}
    case 'chant':W.aF=-2.5+Math.sin(q*6.5+f)*.28;W.fF=-.35;W.nod=-.12;if(!item)W.aN=-.4;break;
    case 'grito':W.aN=-1.5;W.fN=-1.35;W.aF=-1.2;W.fF=-1.5;W.nod=-.14;break;
    case 'alto':W.aN=-1.55;W.fN=-.1;W.aF=-1.75;W.fF=-.15;W.lean=-.02;W.tN=-.28;W.tF=.3;break;
    case 'sit':W.hip=.2;W.tN=-2.2;W.tF=-2.08;W.sN=1.65;W.sF=1.45;W.aN=-.5;W.aF=-.6;W.fN=-.8;W.fF=-.7;W.lean=-.05;W.bob=0;break;
    case 'silla':W.hip=.5;W.tN=-1.5;W.tF=-1.42;W.sN=1.48;W.sF=1.4;W.aN=-.62;W.aF=-.5;W.fN=-.62;W.fF=-.6;W.lean=.02;W.bob=0;break;
    case 'suelo':W.hip=.5;W.tN=-1.5;W.tF=-.5;W.sN=1.5;W.sF=2;W.aN=-.5+Math.sin(q*8)*.16;W.fN=-.2;W.lean=.62;W.nod=-.2;break;
    case 'tambor':{const k=Math.sin(q*13+f*.2);W.aN=-.62+k*.24;W.fN=-1+k*.3;W.aF=-.66-k*.24;W.fF=-1-k*.3;W.nod=k*.05;break;}
    case 'cacerola':{const k=Math.sin(q*14+f);W.aN=-1.15;W.fN=-.8;W.aF=-1.35+k*.3;W.fF=-.8+k*.25;break;}
    case 'palmas':{const k=Math.sin(q*9+f)*.16;W.aN=-1.15+k;W.fN=-.95;W.aF=-1.15-k;W.fF=-.95;W.nod=k*.3;break;}
    case 'capoeira':{const k=Math.sin(q*3.4+f);W.hip=.62;W.tN=-1.25+k*.5;W.tF=.75+k*.35;W.sN=1.15-k*.4;W.sF=.35;W.aN=-1.5-k*.8;W.fN=-1;W.aF=.7+k*.8;W.fF=-.7;W.lean=.42-k*.2;W.nod=-.3;break;}
    case 'capoeira2':{const k=Math.sin(q*3.4+f);W.hip=.78;W.tN=-1.75-k*.25;W.sN=.05;W.tF=.3;W.sF=.35;W.aN=.9;W.fN=-.5;W.aF=-2.2;W.fF=-.6;W.lean=-.55;W.nod=.35;break;}
    case 'music':W.nod=Math.sin(q*8)*.09;W.aN=.15;W.fN=-.6;break;
    case 'record':W.aN=-1.45;W.fN=-.45;break;
    case 'paint':W.aN=-2+Math.sin(q*9)*.4;W.fN=-.3;break;
    case 'throw':W.aN=-2.8+Math.min(1,o.k||0)*2;W.fN=-.5;W.lean=.14;break;
    case 'strike':W.aN=-1.5;W.fN=-.05;W.lean=.22;W.tN=-.4;W.tF=.35;break;
    case 'speech':W.aN=-1.75;W.fN=-.9;W.aF=-2.1+Math.sin(q*5)*.3;break;
    case 'poem':W.aN=-1.1;W.fN=-.7;W.aF=-.9+Math.sin(q*2)*.25;W.nod=.1;break;
    case 'ufo':W.aN=-2.9;W.fN=-.1;W.aF=-2.7;W.fF=-.1;break;
    case 'doubt':W.nod=.24;W.lean=.12;W.aN=-.75;W.fN=-1.6;W.aF=-.65;W.fF=-1.5;break;
    case 'talk':W.aN=-.7+Math.sin(q*5)*.25;W.fN=-.8;W.nod=Math.sin(q*4)*.05;break;
    case 'held':W.lean=.35;W.aN=.7;W.aF=.6;W.fN=.1;W.fF=.1;W.nod=.2;break;
    case 'shield':W.aN=-.7;W.fN=-.75;W.aF=.1;break;
    case 'apunta':W.aN=-1.5;W.fN=-.08;W.aF=-1.25;W.fF=-.5;W.lean=.1;W.tN=-.3;W.tF=.32;W.nod=.06;break;
    case 'firme':W.aN=.12;W.fN=-1.5;W.aF=.05;W.fF=-1.45;W.tN=-.12;W.tF=.14;break;
    case 'push':W.aN=-1.2;W.fN=-.35;W.lean=.2;break;
    case 'porta':W.aN=-.9;W.fN=-.6;W.aF=-.8;W.fF=-.85;W.lean=.05;break;
    case 'ko':W.lean=0;W.tN=.25;W.tF=-.15;W.sN=.5;W.aN=-.6;W.aF=.4;W.fN=-.3;W.fF=-.2;W.bob=0;break;
  }
  if(o.raised&&item&&(item==='pancarta'||item==='bandera')){W.aN=-1.7;W.fN=-.75;}
  if(item&&item===a.juguete&&pose!=='dance'){if(item==='molinillo'){W.aN=-2.3;W.fN=-.4;}else if(item==='globo'){W.aN=-1.9;W.fN=-.7;}else {W.aN*=.6;W.fN=-.25;}}
  if(a.hombros&&!item&&(pose===''||pose==='chant')){W.aN=.1;W.fN=-2.3;}
}
function brazo(a,lejos,nivel,item,pose,q,o){
  const L=lejos;lej(L?.05*a.ancho:-.04*a.ancho,L?-.52:-.5,L?W.aF:W.aN);pon(a.brazo,L?a.tBrazoF:a.tBrazo);if(!L&&nivel<1&&a.brazalete)pon(a.brazalete,a.grupo);
  lej(0,.29,L?W.fF:W.fN);
  if(L){if(nivel<1&&(pose==='tambor'||pose==='cacerola')){push();mv(0,.3);gira(-.5);pon(pieza(pose==='tambor'?'obj.baqueta':'obj.cuchara'),0xffffff);pop();}}
  else if(item&&item!=='tambor')objeto(a,item,pose,q,o);
  else if(item==='tambor'&&nivel<1){push();mv(0,.3);gira(-.4);pon(pieza('obj.baqueta'),0xffffff);pop();}
  if(nivel<1||!L)pon(a.mano,L?a.pielF:a.piel);pon(a.ante,L?a.tAnteF:a.tAnte);pop();pop();
}
function juguete(a,item,pose,o){
  const n=o.aire||0,k=a.cabeza>1?1.3:1;esc(k,k);
  if(item==='molinillo'){gira(.12);pon(pieza('obj.molinillo'),0xffffff);mv(0,-.52);gira(n*.6);pon(pieza('obj.aspas'),0xffffff);}
  else if(item==='globo'){gira([-.07,.02,.08,.02][n&3]);pon(pieza('obj.globo'),a.tJuguete);}
  else {if(pose==='sit'||pose==='silla')mv(.05,-.3);gira(n&2?.06:-.06);pon(pieza('obj.peluche'),a.tJuguete);}
}
function subido(a,o,delante,gesto,cara){
  const k=a.hombros,V=cara?cara>0?k.F:k.E:k,z=k.esc/a.esc;push();mv(cara?0:-.17,cara?-.72:-.66);esc(z,z);
  if(!delante){
    push();esc(k.ancho,1);pon(k.torso,k.col);if(cara<0){if(k.detras)pon(k.adorno,0xffffff);}else pon(k.adorno,0xffffff);pop();
    lej(0,-.6,0);esc(k.cabeza,k.cabeza);for(let i=0;i<V.p.length;i++){const x=V.x?V.x[i]:0;if(x)mv(x,0);rasgo(V,i,o.cierra2,gesto);if(x)mv(-x,0);}pop();
  }
  if(!delante&&!cara){push();mv(.03,.06);gira(-1.2);pon(k.muslo,k.pierna);pop();}
  if(delante&&!cara){push();mv(.41,.2);gira(.05);pon(k.espin,k.pierna);pon(k.zapato,k.tZapato);pop();}
  if(delante&&cara)for(const s of [-1,1]){push();mv(s*.23,.26);pon(k.espin,k.pierna);pon(pieza('zapatoV'),k.tZapato);pop();}
  if(delante||cara<0){
    const j=k.juguete,b=j?-2.5:-1.3,s=cara||1;push();mv(cara?s*.2:-.02,-.5);if(cara)esc(s,1);gira(b);pon(k.brazo,k.tBrazo);lej(0,.29,j?-.3:-.35);if(j){push();mv(0,.3);gira(j==='globo'?-b+.3:-b+.3);if(cara)esc(s,1);juguete(k,j,'',o);pop();}pon(k.mano,k.piel);pon(k.ante,k.tAnte);pop();pop();
  }
  pop();
}
function objeto(a,item,pose,q,o){
  push();mv(.01,.3);gira(-W.aN-W.fN-W.lean);const al=!!o.raised;
  if(item===a.juguete)juguete(a,item,pose,o);
  else if(item==='pancarta'){gira((al?-.05:.62)+(al?Math.sin(q*21)*.035:0));mv(0,al?.12:.28);if(o.flip)esc(-1,1);pon(pieza('obj.'+a.signo),0xffffff);}
  else if(item==='bandera'){gira(al?.1+Math.sin(q*4)*.12:.45);mv(0,.3);pon(pieza('obj.bandera'),a.bandera);}
  else if(item==='escudo'){mv(.1,0);if(o.flip)esc(-1,1);pon(pieza('obj.escudo'),0xffffff);}
  else if(ARMAS.has(item)){if(pose!=='apunta')gira(.7);pon(pieza('obj.'+item),0xffffff);}
  else if(item==='ovni'){const u=pose==='ufo';mv(u?.1:0,u?-.3+Math.sin(q*5)*.08:.05);esc(u?1:.62,u?1:.62);pon(pieza('obj.ovni'),0xffffff);}
  else pon(pieza('obj.'+item),0xffffff);
  pop();
}
function tramo(l,phi,lado,fuera,p,t,p2,t2){
  const x=lado*fuera,y=Math.cos(phi),n=Math.hypot(x,y),k=Math.max(.42,Math.min(1,n));gira(n<.08?0:Math.atan2(-x,y));push();esc(1,k);pon(p,t);if(p2)pon(p2,t2);pop();mv(0,l*k);
}
function pataV(a,s,m,e){
  const l=s<0;push();mv(s*.085,0);push();tramo(.41,m,s,.04,a.muslo,l?a.piernaF:a.pierna);const x=E,y=F;pop();push();E=x;F=y;tramo(.41,m+e,s,.02,a.espin,l?a.piernaF:a.pierna,pieza('zapatoV'),a.tZapato);pop();pop();
}
function brazoV(a,s,th,f,item,pose,q,o,at){
  const l=s<0,sube=-Math.sin(th),su=-Math.sin(th+f);push();mv(s*.2,-.5);push();tramo(.29,th,s,.16+.28*Math.abs(sube),a.brazo,l?a.tBrazoF:a.tBrazo,!l&&a.brazalete||null,a.grupo);const x=E,y=F;pop();
  push();E=x;F=y;const c=Math.cos(th+f),dentro=c>0?s*(.1-.55*Math.max(0,su)):s*.12;push();{const n=Math.hypot(dentro,c),k=Math.max(.42,Math.min(1,n));gira(n<.08?0:Math.atan2(-dentro,c));esc(1,k);}
  const hx=E+C*.3,hy=F+D*.3;pop();const cosa=()=>{push();E=hx;F=hy;objetoV(a,item,pose,q,o,at,s);pop();};if(item)cosa();
  {const n=Math.hypot(dentro,c),k=Math.max(.42,Math.min(1,n));gira(n<.08?0:Math.atan2(-dentro,c));esc(1,k);pon(a.mano,l?a.pielF:a.piel);pon(a.ante,l?a.tAnteF:a.tAnte);}pop();pop();
}
function objetoV(a,item,pose,q,o,at,s){
  const al=!!o.raised;
  if(item===a.juguete)juguete(a,item,pose,o);
  else if(item==='baqueta'||item==='cuchara'){gira(s*.5);pon(pieza('obj.'+item),0xffffff);}
  else if(item==='pancarta'){gira((al?0:s*.5)+(al?Math.sin(q*21)*.035:0));mv(0,al?.12:.28);pon(pieza(at?'obj.pancartaE':'obj.'+a.signo),0xffffff);}
  else if(item==='bandera'){gira(al?Math.sin(q*4)*.1:s*.4);mv(0,.3);if(at)esc(-1,1);pon(pieza('obj.bandera'),a.bandera);}
  else if(item==='escudo'){mv(-s*.1,-.05);pon(pieza('obj.escudo'),0xffffff);}
  else if(ARMAS.has(item)){gira(s*(pose==='apunta'?.15:.8));esc(s*(pose==='apunta'?.5:.8),1);pon(pieza('obj.'+item),0xffffff);}
  else if(item==='ovni'){mv(-s*.2,pose==='ufo'?-.3+Math.sin(q*5)*.08:.05);pon(pieza('obj.ovni'),0xffffff);}
  else pon(pieza('obj.'+item),0xffffff);
}
function figuraV(a,o,at,pose,q,item,carga){
  const V=at?a.E:a.F,e=a.esc,z=at?-1:1;A=e;B=0;C=0;D=e;E=0;F=0;
  if(a.gigante){push();mv(0,-.86);pataV(a,-1,W.tF,W.sF);pataV(a,1,W.tN,W.sN);pop();gira(pose==='dance'?Math.sin(q*3+a.fase)*.13:0);pon(at?a.gigE:a.gigante,0xffffff);return;}
  mv(0,-W.hip-W.bob-(o.jump||0));push();esc(a.ancho,1);pataV(a,-z,W.tF,W.sF);pataV(a,z,W.tN,W.sN);pop();if(pose==='dance'||pose==='capoeira'||pose==='capoeira2')gira(W.lean*.7*z);
  const toca=item==='tambor',uno=pose==='tambor'?'baqueta':toca?null:item,dos=pose==='tambor'?'baqueta':pose==='cacerola'?'cuchara':null,delN=Math.cos(W.aN)>.35||at,delF=Math.cos(W.aF)>.35||at;
  const bN=()=>brazoV(a,z,W.aN,W.fN,uno,pose,q,o,at),bF=()=>brazoV(a,-z,W.aF,W.fF,dos,pose,q,o,at);
  if(at){if(toca){push();mv(0,-.06);pon(pieza('obj.tambor'),0xffffff);pop();}bF();bN();}else {if(!delF)bF();if(!delN)bN();}
  push();esc(a.ancho,1);pon(a.torso,a.col);
  if(at){if(a.detras)pon(a.adorno,0xffffff);if(a.banda)pon(pieza('bandaE'),0xffffff);if(a.mochila)pon(pieza('mochilaE'),a.tMochila);}
  else {if(a.recorte){lej(a.rx,a.ry,a.rr);pon(a.recorte,0xffffff);pop();}pon(a.adorno,0xffffff);if(a.mochila)pon(pieza('correaF'),a.tMochila);}pop();
  if(toca&&!at){push();mv(0,-.06);pon(pieza('obj.tambor'),0xffffff);pop();}
  const gesto=o.gesto??POSE_GESTO[pose],cab=()=>{lej(0,-.6+Math.sin(q*2+a.fase)*.012+Math.max(0,W.nod)*.12,pose==='dance'?W.nod*z:0);esc(a.cabeza,a.cabeza);for(let i=0;i<V.p.length;i++){const x=V.x[i];if(x)mv(x,0);rasgo(V,i,o.cierra,gesto);if(x)mv(-x,0);}pop();};
  if(at){push();esc(a.ancho,1);if(!a.mochila||a.tipo==='tapados')pon(a.cuello,a.tCuello);pop();}
  if(carga&&!at)subido(a,o,false,gesto,1);cab();if(a.panuelo){push();esc(at?-a.ancho:a.ancho,1);pon(a.panuelo,a.grupo);pop();}if(carga){if(at)subido(a,o,false,gesto,-1);else subido(a,o,true,gesto,1);}
  if(!at){if(delF)bF();if(delN)bN();}
  if(a.baston&&pose!=='sit'&&pose!=='dance'){push();mv(z*.33,-.25);pon(a.baston,0xffffff);pop();}
}
export function figura(emit,a,o,nivel=0){
  out=emit;sp=0;const f=o.flip?-1:1,e=a.esc;A=e*f;B=0;C=0;D=e;E=0;F=0;
  const pose=o.pose||'',q=Math.floor((o.t||0)*12)/12,item=pose==='ko'||pose==='held'||pose==='doubt'?null:a.juguete&&!o.retrato&&(!o.item||o.item==='tiza')&&JUEGA.has(pose)?a.juguete:o.item||null,carga=a.hombros&&!o.retrato&&pose!=='ko'&&pose!=='held';postura(a,o,pose,item,q);
  if(o.vista&&pose!=='ko'){figuraV(a,o,o.vista==='espalda',pose,q,item,carga);return;}
  if(pose==='ko'){mv(0,-.12);gira(-Math.PI/2+.08);mv(0,.9);}
  if(a.gigante&&pose!=='ko'){
    const giro=pose==='dance'?Math.sin(q*3+a.fase)*.13:Math.sin(q*2+a.fase)*.03*Math.min(1,1+(o.v||0));mv(0,-W.hip-W.bob);pierna(a,-.09,W.tF,W.sF,true,nivel);pierna(a,.1,W.tN,W.sN,false,nivel);mv(0,W.hip);gira(giro);if(pose==='dance')esc(.82+.18*Math.cos(q*3+a.fase),1);pon(a.gigante,0xffffff);return;
  }
  mv(0,-W.hip-W.bob-(o.jump||0));
  push();esc(a.ancho,1);pierna(a,-.03,W.tF,W.sF,true,nivel);pop();
  gira(W.lean);const fuera=pose==='chant'||pose==='dance'||pose==='speech'||pose==='ufo'||pose==='tambor'||pose==='cacerola'||pose==='grito'||pose==='alto'||pose==='palmas'||pose==='capoeira';
  if(!fuera&&nivel<1)brazo(a,true,nivel,null,pose,q,o);
  gira(-W.lean);push();esc(a.ancho,1);pierna(a,.02,W.tN,W.sN,false,nivel);pop();gira(W.lean);
  push();esc(a.ancho,1);if(a.mochila)pon(a.mochila,a.tMochila);pon(a.torso,a.col);if(nivel<1&&a.recorte){lej(a.rx,a.ry,a.rr);if(f<0)esc(-1,1);pon(a.recorte,0xffffff);pop();}pon(a.adorno,0xffffff);pop();
  if(item==='tambor'){push();mv(.17,-.06);pon(pieza('obj.tambor'),0xffffff);pop();}
  if(fuera)brazo(a,true,nivel,null,pose,q,o);
  const gesto=o.gesto??POSE_GESTO[pose];
  if(carga)subido(a,o,false,gesto,0);
  lej(0,-.6+Math.sin(q*2+a.fase)*.012,W.nod);esc(a.cabeza,a.cabeza);for(let i=0;i<a.p.length;i++)if(nivel<1||a.m[i])rasgo(a,i,o.cierra,gesto);pop();
  if(a.panuelo&&nivel<1){push();esc(a.ancho,1);pon(a.panuelo,a.grupo);pop();}
  if(carga)subido(a,o,true,gesto,0);
  brazo(a,false,nivel,item,pose,q,o);
  if(a.baston&&pose!=='sit'&&pose!=='ko'&&pose!=='dance'){lej(.27,-.25,-W.lean);pon(a.baston,0xffffff);pop();}
}
export function vehiculo(emit,tipo,o={}){const f=o.flip?-1:1,y=o.v?Math.abs(Math.sin((o.t||0)*9))*-.02:0;emit(pieza('vehiculo.'+tipo),f,0,0,1,0,y,0xffffff);if(o.abierto)emit(pieza('puerta'),f,0,0,1,-2.2*f,y,0xffffff);}
const tintas=new Map();
function tenida(p,t){
  const k=p.i*16777216+t;let c=tintas.get(k);if(c)return c;const T=atlas(),L=T.lado,V=T.paginas[p.pag].height,W=Math.round((p.u1-p.u0)*L),H=Math.round((p.v1-p.v0)*V);c=canvas(W,H);const g=c.getContext('2d'),s=()=>g.drawImage(T.paginas[p.pag],p.u0*L,p.v0*V,W,H,0,0,W,H);
  s();if(t!==0xffffff){g.globalCompositeOperation='multiply';g.fillStyle='#'+t.toString(16).padStart(6,'0');g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-in';s();}
  if(tintas.size>900)tintas.clear();tintas.set(k,c);return c;
}
export const lienzo=c=>(p,a,b,d,e,x,y,t)=>{c.save();c.transform(a,b,d,e,x,y);c.drawImage(tenida(p,t),-p.ox,-p.oy,p.w,p.h);c.restore();};
export function retrato(id,w=150,h=170,bloque='',o={}){
  const c=canvas(w,h),g=c.getContext('2d'),a=aspecto(id,bloque,o),k=w*(a.cabeza>1?.9:1.12)/a.esc;
  cut(g,rect(4,4,w-12,h-12,2),o.fondo||'#c9b98d',{text:.2,textScale:.7,dots:.14,seed:hash(id)});g.save();g.beginPath();g.rect(5,2,w-14,h-10);g.clip();g.translate(w*.46,h*1.12+.86*k*a.esc);g.scale(k,k);const gig=a.gigante;a.gigante=null;figura(lienzo(g),a,{pose:'',t:0,retrato:true,gesto:o.gesto});a.gigante=gig;g.restore();return c;
}
export function icono(id,lado=64){
  const p=pieza('obj.'+(id==='pancarta'?'pancarta0':id)),c=canvas(lado,lado),g=c.getContext('2d'),k=lado*.9/Math.max(p.w,p.h);g.translate(lado/2,lado/2);g.scale(k,k);g.drawImage(tenida(p,id==='bandera'?0xb7392f:0xffffff),-p.w/2,-p.h/2,p.w,p.h);return c;
}
export const TINTA=num(INK);
