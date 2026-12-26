import {CREAM,RED,GOLD,seeded} from './paper.js';
import {get,lemaOf,clamp} from './nucleo.js';
import {num,tono,mezcla} from './gl.js';
import {lona} from './marcas.js';
import {portadores,telaEn} from './pancarta.js';
import {casasDe} from './fondos.js';
import {SALE} from './costados.js';
import {vehiculoDe} from './dotacion.js';
import {CAPAS,pasoGas} from './particulas.js';
export const OJOS=1.9;
export const CERCA=1.25;
export const LEJOS=46;
export const ALCANCE=30;
export const ENFRENTE=8.3;
export const HOLGURA=1.9;
const ADORNO=/^(farola|papelera|cono|aviso|arena|arbol\d)$/,DESFASE=17,BRAZO=1.45,CORTE=.3,TIRAS=12,BLANCO=0xffffff,NEGRO=0x261b20,ROJO=num(RED),ORO=num(GOLD),PAPEL=num(CREAM);
export function crearGiro({perro,G,Z,R,calle,figurar,vehicular,tirado,suelta,luzSuelo,coche,vol,modelo,rumbo,maqueta,destellos,hojaT,pegadas=()=>{}}){
  const C={x:0,y:0,c:1,s:0,F:1,W:1,H:1,hor:0,alto:OJOS,D:1};
  let vistos=[],FONDO=0;
  const hondo=(x,y)=>(x-C.x)*C.c+(y-C.y)*C.s,lado=(x,y)=>(y-C.y)*C.c-(x-C.x)*C.s;
  const X=(r,z)=>C.W/2+C.F*r/z,Y=(h,z)=>C.hor+C.F*(C.alto-h)/z;
  const K={ojo:[0,0,0],cerca:.12,foco:1,ver:(x,y,h)=>[lado(x,y),h,hondo(x,y)],pon(q){q[0]=X(q[0],q[2]);q[1]=Y(q[1],q[2]);}};
  function camara(s,q,w,h,d){
    const p=get(s,q.id)||get(s,s.ctrl),a=q.ang||0,campo=clamp(q.campo||1.2,.3,2);C.W=w;C.H=h;C.D=d;C.c=Math.cos(a);C.s=Math.sin(a);C.F=w/2/Math.tan(campo/2);C.hor=h/2+C.F*Math.tan(clamp(q.alto||0,-.6,.6));C.alto=OJOS+(q.sube||0);C.x=q.x??p.x;C.y=q.y??p.y;
    if(q.selfie){const r=-.15*w*BRAZO/C.F;C.alto=p.kid?1.15:1.62;C.x=p.x-C.c*BRAZO+C.s*r;C.y=p.y-C.s*BRAZO-C.c*r;}return p;
  }
  function plano(l,c,al=1){
    const o=[];for(let i=0;i<l.length;i++){const [ax,ay]=l[i],[bx,by]=l[(i+1)%l.length],a=hondo(ax,ay),b=hondo(bx,by),ra=lado(ax,ay),rb=lado(bx,by);if(a>=CORTE)o.push([X(ra,a),Y(0,a)]);if(a>=CORTE!==b>=CORTE){const t=(CORTE-a)/(b-a);o.push([X(ra+(rb-ra)*t,CORTE),Y(0,CORTE)]);}}
    for(let i=2;i<o.length;i++)G.tri(o[0][0],o[0][1],o[i-1][0],o[i-1][1],o[i][0],o[i][1],c,al);
  }
  const suelo4=(xa,xb,ya,yb,c,al)=>plano([[xa,ya],[xb,ya],[xb,yb],[xa,yb]],c,al);
  function cielo(){
    const t=calle.tema(C.x),{W,H,F,hor,D}=C,r=seeded(5),ang=Math.atan2(C.s,C.c),fin=Math.min(H,Math.max(0,hor)+2);G.cuad([0,0,W,0,W,fin,0,fin],t.sky);
    for(let j=1;j<7;j++){const y=hor-F*(1.25-j*.18),o=r()*9;if(y>fin)continue;let px=0,py=y;for(let i=0;i<=16;i++){const x=W*i/16,ny=y+Math.sin(Math.round((ang+(x-W/2)/F)*9)*1.7+o)*5*D;if(i)G.cuad([px,py,x,ny,x,fin,px,fin],j%2?t.sky2:mezcla(t.sky,t.sky2,.35));px=x;py=ny;}}
    for(let i=0;i<44;i++){
      const q=seeded(i*7+90),a=i/44*Math.PI*2+q()*.05,b=a+.11+q()*.07,m=Math.atan2(Math.sin((a+b)/2-ang),Math.cos((a+b)/2-ang));if(Math.abs(m)>1.2)continue;
      const x0=W/2+F*Math.tan(m-(b-a)/2),x1=W/2+F*Math.tan(m+(b-a)/2),h=F*(.1+q()*.15)/Math.cos(m),c=tono(t.far,(i%3-1)*.09);if(x1<0||x0>W)continue;
      G.cuad([x0,hor-h,x1,hor-h,x1,hor+4,x0,hor+4],c);G.cuad([x0-3*D,hor-h-F*.012,x1+3*D,hor-h-F*.012,x1+3*D,hor-h,x0-3*D,hor-h],tono(t.far,-.3));
    }
  }
  function suelo(){
    const t=calle.tema(C.x),{W,H,hor}=C,top=clamp(hor,0,H);G.cuad([0,top,W,top,W,H,0,H],tono(t.ground,-.12));const w=3.4,a=Math.floor((C.x-LEJOS*1.5)/w),b=Math.ceil((C.x+LEJOS*1.5)/w);
    for(let i=a;i<=b;i++){
      const x=i*w,c=calle.color(i,x+1),pie=Math.abs(x+w/2-C.x)<22;if(!pie){suelo4(x,x+w+.05,FONDO,ENFRENTE,c,1);continue;}
      for(let m=0;m<2;m++)for(let n=0;n<Math.ceil((ENFRENTE-FONDO)/1.72);n++){
        const x0=x+m*w/2,x1=x0+w/2+.02,y0=FONDO+n*1.72,y1=y0+1.74,l=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],z=l.map(q=>hondo(...q));if(Math.max(...z)<CORTE)continue;
        if(Math.min(...z)<CORTE){plano(l,c);continue;}const o=i&1,g=o?1.5:.22,u=[];const p=[];for(let k=0;k<4;k++){p.push(X(lado(...l[k]),z[k]),Y(0,z[k]));u.push(l[k][0]*g,l[k][1]*g*(o?1:1.23));}G.cuad(p,c,1,u,o?.2:.18,o);
      }
    }
    calle.franjas(C.x-LEJOS,C.x+LEJOS,suelo4);suelo4(C.x-LEJOS*1.5,C.x+LEJOS*1.5,7.35,7.45,PAPEL,.3);suelo4(C.x-LEJOS*1.5,C.x+LEJOS*1.5,7.45,ENFRENTE,0x2b2222,.16);
  }
  function pared(tex,p,x0,x1,y0,y1,h0,h1,al=1,flat=-1,tinte=-1,sombra=0){
    let za=hondo(x0,y0),zb=hondo(x1,y1),ra=lado(x0,y0),rb=lado(x1,y1),ta=0,tb=1;if(za<CORTE&&zb<CORTE)return;
    if(za<CORTE){ta=(CORTE-za)/(zb-za);ra+=(rb-ra)*ta;za=CORTE;}else if(zb<CORTE){tb=(CORTE-za)/(zb-za);rb=ra+(rb-ra)*tb;zb=CORTE;}
    const A=X(ra,za),B=X(rb,zb),{W}=C;if(Math.max(A,B)<0||Math.min(A,B)>W)return;
    if(flat>=0){G.cuad([A,Y(h1,za),B,Y(h1,zb),B,Y(h0,zb),A,Y(h0,za)],flat,al);return;}
    const du=p.u1-p.u0,u0=p.u0+du*ta,u1=p.u0+du*tb,l=[A,Y(h1,za),za,u0,p.v0,A,Y(h0,za),za,u0,p.v1,B,Y(h1,zb),zb,u1,p.v0,B,Y(h0,zb),zb,u1,p.v1];tinte<0?G.lienzo(tex,l):G.tintado(tex,l,tinte,NEGRO,sombra);
  }
  const lejos=(a,b)=>Math.hypot((a[0]+b[0])/2-C.x,(a[1]+b[1])/2-C.y);
  function dobla(l,q,f,d,y,n){
    const o=q.l,g=f?1:-1,m=(q.p?.mete||.07)*o.e;for(const s of [0,1]){
      const c=s?o.gira:o.viene,x=(s?q.x1-m:q.x+m)+d;if(!c&&!o.asoma[s]||(s?C.x<=x:C.x>=x))continue;const t=c?Math.tan(c.ang*Math.PI/180):0,a=[x,y],z=[x+t*SALE,y+g*SALE];let k=n+.01;
      if(c)for(const w of casasDe(c,1-s))if(w.p0<SALE)k=Math.max(k,lejos([x+t*w.p0,y+g*w.p0],[x+t*w.p1,y+g*w.p1])+.02);l.push({lado:o,s:f?1-s:s,a,z,n:k,sombra:s?.26:.1});
    }
  }
  function casas(s){
    const l=[];for(const q of calle.fachadas(C.x-LEJOS*1.5-DESFASE,C.x+LEJOS*1.5,s)){for(const f of [0,1]){if(f&&q.k==='muro')continue;const d=f?DESFASE:0,x=(q.x+q.x1)/2+d,y=f?ENFRENTE:FONDO;if(Math.abs(x-C.x)>LEJOS*1.5)continue;l.push({q,f,d,y,n:Math.hypot(x-C.x,y-C.y)-(q.k==='muro'?.5:0)});if(q.l)dobla(l,q,f,d,y,Math.hypot(x-C.x,y-C.y));}}
    for(const c of calle.cruces?.()||[]){
      const m=Math.tan(c.ang*Math.PI/180);for(const f of [0,1]){const d=f?DESFASE:0,g=f?1:-1,b=f?ENFRENTE:FONDO,en=(x,p)=>[x+d+m*p,b+g*p],x0=c.x0,x1=c.x1;if(Math.abs(c.x+d-C.x)>LEJOS)continue;const t=calle.tema(c.x);
        for(let i=7;i>=0;i--){const p0=c.prof*(i/8)**1.6,p1=c.prof*((i+1)/8)**1.6;plano([en(x0,p0),en(x1,p0),en(x1,p1),en(x0,p1)],tono(i%2?t.ground:t.ground2,-.06));for(const [a,z] of [[x0,x0+.75],[x1-.75,x1]])plano([en(a,p0),en(z,p0),en(z,p1),en(a,p1)],tono(t.ground,-.24));}
        for(const [k,x] of [[0,x0],[1,x1]])for(const w of casasDe(c,k)){const a=en(x,w.p0),z=en(x,w.p1),n=lejos(a,z),o=k?c.b:c.a;l.push({w,a,z,v:(k===0)!==!!f,n});if(w.asoma)l.push({lado:w.l,s:k,a,z:en(x+(k?SALE:-SALE),w.p0),n:Math.max(n,o?Math.hypot((o.x+o.x1)/2+d-C.x,b-C.y):0)+.02,sombra:.32});}
        const v=c.vecinas||[];let k=c.i,x=c.x-c.w/2-4;while(v.length&&x<c.x+c.w/2+4){const q=v[k++%v.length],w=q.x1-q.x,a=en(x,c.prof),z=en(x+w,c.prof);l.push({w:{l:q},a,z,v:!f,n:Math.hypot((a[0]+z[0])/2-C.x,a[1]-C.y)});x+=w;}
      }
    }
    l.sort((a,b)=>b.n-a.n);
    for(const {q,f,d,y,w,a:A,z:B,v,lado:o,s:cual,sombra} of l){
      if(o){const p=calle.lateral(o,cual);if(p.tex)pared(p.tex,{u0:0,u1:1,v0:0,v1:p.v},A[0],B[0],A[1],B[1],0,p.h,1,-1,p.color,sombra);else pared(null,null,A[0],B[0],A[1],B[1],0,p.h,1,p.color);continue;}
      if(w){const p=calle.textura(w.l),e=w.l.e||1,[i,j]=v?[A,B]:[B,A];if(p)pared(p.tex,p.recto,i[0],j[0],i[1],j[1],(p.oy-p.h)*e,p.oy*e);else pared(null,null,i[0],j[0],i[1],j[1],0,(w.l.h||9)*e,1,tono(calle.tema(w.l.x).far,-.1));continue;}
      const p=q.p,e=q.e||1;if(!p){pared(null,null,q.x+d,q.x1+d,y,y,0,(q.h||9)*e,1,tono(calle.tema(q.x).far,-.1));continue;}
      const a=q.x-p.ox*e,b=a+p.w*e;if(f)pared(p.tex,p,q.x+q.x1+d-a,q.x+q.x1+d-b,y,y,(p.oy-p.h)*e,p.oy*e);else pared(p.tex,p,a,b,y+(q.k==='muro'?.25:0),y+(q.k==='muro'?.25:0),(p.oy-p.h)*e,p.oy*e);
    }
  }
  function pinta(s,q,t,w,h,d){
    const clave=o=>o.k==='objeto'?'o'+s.objects.indexOf(o.o):o.k==='suelo'?'s'+s.suelo.indexOf(o.o):o.o?.id;
    const yo=camara(s,q,w,h,d),oculta=q.dron?'':q.oculta??yo.id,l=[],mete=(o,k,x,y,m=CERCA)=>{const mo=/^(objeto|coche|furgon|camion)$/.test(k)&&modelo(s,k,o);if(mo){monta(o,k,x,y,mo);return;}let z=hondo(x,y),r=lado(x,y),n=Math.hypot(z,r);if(q.ojos&&(k==='persona'||k==='npc'||k==='objeto'&&q.foco?.has('o'+s.objects.indexOf(o)))&&n<HOLGURA&&n>.05){const g=HOLGURA/n;z*=g;r*=g;n=HOLGURA;}if(z<.5||n<m||n>LEJOS||Math.abs(r)*C.F/z>w/2+C.F*3.4/z)return;l.push({o,k,z,n,X:X(r,z),Y:Y(0,z),e:C.F/z});};
    function monta(o,k,x,y,m){
      let z=hondo(x,y),r=lado(x,y),n=Math.hypot(z,r);if(q.ojos&&k==='objeto'&&q.foco?.has('o'+s.objects.indexOf(o))&&n<HOLGURA&&n>.05){const g=HOLGURA/n;x=C.x+(x-C.x)*g;y=C.y+(y-C.y)*g;z*=g;r*=g;n=HOLGURA;}
      if(n>LEJOS||z<-3||z>3&&Math.abs(r)*C.F/z>w/2+C.F*3.4/z)return;const p={x,y,ang:rumbo(k,o)};K.ojo=[C.x,C.y,C.alto];if(vol.dentro(K,m,p))return;const d=Math.max(z,.5);l.push({o,k,z,n,m,p,X:X(r,d),Y:Y(0,d),e:C.F/d});
    }
    for(const p of s.people)if(p.role!=='arrested'&&p.id!==oculta)mete(p,'persona',p.x,p.y,q.selfie?2:CERCA);for(const p of s.cops)mete(p,'policia',p.x,p.y,1.3);for(const p of s.npcs)mete(p,'npc',p.x,p.y);
    for(const o of s.suelo||[])mete(o,'suelo',o.x,o.y);for(const o of s.objects)mete(o,'objeto',o.x,o.y,1.2);for(const o of s.cars)mete(o,'coche',o.x,o.y,2.6);for(const o of s.vans)mete(o,'furgon',o.x,o.y,2.8);for(const o of s.comitiva||[])mete(o,o.abre?'furgon':'coche',o.x,o.y,2.6);
    for(const g of s.gases||[])for(let i=0;i<CAPAS.length;i++)mete({g,i},'gas',g.x,g.y+pasoGas(g,i));for(const o of s.disparos||[])mete(o,'disparo',o.x,o.y);for(const o of s.efectos||[])mete(o,'efecto',o.x,o.y);
    for(const q of calle.adornos())mete(q.o,q.k,q.x,q.y,1.2);
    for(const b of s.blocks)if(b.on&&b.kind==='sindicato')mete(b,'camion',b.x-3.6*b.len/b.full,4.5,2.8);
    const c=portadores(s),tela=i=>{const q=telaEn(c,1-i/TIRAS);return [q.x,q.y];};if(c&&Math.abs(c.lejos.x-C.x)<LEJOS)for(let i=0;i<TIRAS;i++){const m=tela(i+.5),z=hondo(...m);if(z>.4)l.push({k:'lona',i,z});}
    l.sort((a,b)=>b.z-a.z);K.ojo=[C.x,C.y,C.alto];K.foco=C.F;G.empezar(w,h);calle.unir();FONDO=calle.sec.fachada;cielo();suelo();casas(s);
    for(const a of calle.arboles()){const y=calle.sec.arbol,z=hondo(a.x,y);if(z>1&&z<LEJOS)G.pieza(Z['arbol'+a.i%4],C.F/z,0,0,C.F/z,X(lado(a.x,y),z),Y(0,z),BLANCO,1,false);}
    const gira=o=>-C.s*(o.o.dir||1)<0;for(const o of l)if(o.m)destellos(s,K,o.m,o.o,o.p,true);else if(o.k==='furgon')luzSuelo(s,o.o,vehiculoDe(s,o.o),o.X,o.Y,o.e,gira(o));
    for(const o of l)if(o.m)vol.sombra(K,o.m,o.p,NEGRO,.42);else if(!/^(lona|gas|disparo|efecto)$/.test(o.k)){const g=/^(coche|furgon|camion)$/.test(o.k)?3.2:1;G.pieza(Z.sombra,o.e*g,0,0,o.e*g*.9,o.X,o.Y,NEGRO,.5,false);}
    const marca={flip:false,vista:'',cerco:0,grosor:0},dentro=o=>o.k==='lona'?o.z<4:!!q.foco?.has(clave(o)),orden=q.ojos?[...l.filter(o=>!dentro(o)),null,...l.filter(o=>dentro(o)&&clave(o)!==q.elige),...l.filter(o=>dentro(o)&&clave(o)===q.elige)]:l;if(q.ojos)vistos=[];
    for(const o of orden){
      if(!o){if(q.miran)G.cuad([0,0,w,0,w,h,0,h],NEGRO,.38);continue;}
      const cerca=q.ojos&&o.k!=='lona'&&dentro(o);if(q.ojos&&(cerca||o.k==='persona'))vistos.push({id:clave(o),X:o.X,Y:o.Y,k:o.e,z:o.z});marca.cerco=!cerca?0:clave(o)===q.elige?ORO:o.k==='objeto'||q.mios.has(o.o.id)?PAPEL:0;marca.grosor=marca.cerco===ORO?5*d:2.6*d;
      if(o.k==='lona'){const p=lona(R,s.lemaTexto||lemaOf(s).text,1.4),a=tela(o.i),b=tela(o.i+1),v={pag:p.pag,v0:p.v0,v1:p.v1,u0:p.u0+(p.u1-p.u0)*o.i/TIRAS,u1:p.u0+(p.u1-p.u0)*(o.i+1)/TIRAS};pared(R.tex,v,a[0],b[0],a[1],b[1],.48,1.46);continue;}
      if(o.m){
        maqueta(s,K,o.m,o.o,o.p,o.k==='objeto'?marca.cerco:0,marca.grosor);const f=o.p.y+.5;if(o.k==='objeto'&&!o.o.dead&&C.y>f)pegadas(s,s.objects.indexOf(o.o),(p,x,h,e)=>{const x0=o.p.x+x-p.ox*e,h1=h+p.oy*e;pared(hojaT,p,x0,x0+p.w*e,f,f,h1-p.h*e,h1);});
        if(!(o.o.fire>0))continue;
      }
      if(o.k==='objeto'||o.k==='coche'){const m=o.m?null:o.k==='coche'?coche(o.o):Z[o.o.k+(o.o.dead||o.o.life<45?'!':'')];if(m&&marca.cerco&&o.k==='objeto')for(let i=0;i<8;i++)G.pieza(m,o.e,0,0,o.e,o.X+Math.cos(i*.7854)*marca.grosor,o.Y+Math.sin(i*.7854)*marca.grosor,marca.cerco,1,true);if(m)G.pieza(m,o.e,0,0,o.e,o.X,o.Y,BLANCO,1,false);if(m&&o.k==='objeto'&&!o.o.dead)pegadas(s,s.objects.indexOf(o.o),(p,x,y,e)=>G.pieza(p,o.e*e,0,0,o.e*e,o.X+x*o.e,o.Y-y*o.e,BLANCO,1,false));
        if(o.o.fire>0)for(let i=0;i<9;i++){const r=seeded(i*13+(o.o.id||0));G.pieza(Z['llama'+i%4],o.e*(.8+r()*.5),0,0,o.e*(1+r()),o.X+((i/8-.5)*2.2)*o.e,o.Y-.25*o.e,[ROJO,0xd9702f,ORO][i%3],1,false);}continue;}
      if(ADORNO.test(o.k)){G.pieza(Z[o.k],o.e*(o.o.e||1),0,0,o.e*(o.o.e||1),o.X,o.Y,o.o.tinte??BLANCO,1,false);continue;}
      if(o.k==='suelo'){tirado(o.o,o.X,o.Y,o.e);continue;}
      if(o.k==='furgon'||o.k==='camion'){vehicular(s,o.o,o.k==='camion'?'camion':vehiculoDe(s,o.o),o.X,o.Y,o.e,o.k==='camion'?-C.s<0:gira(o));continue;}
      if(o.k==='gas'||o.k==='disparo'||o.k==='efecto'){suelta(s,o.k,o.o,o.X,o.Y,o.e);continue;}
      const sen=(o.o.dir||1)*-C.s,atras=(o.o.dir||1)*C.c;if(cerca||q.miran&&(o.k==='persona'||o.k==='npc')||!q.dron&&(!q.ojos||q.miran)&&o.n<9&&(o.o.h||0)%6||atras<-.55){marca.vista='frente';marca.flip=o.X>w/2;}else if(atras>.55){marca.vista='espalda';marca.flip=sen<0;}else {marca.vista='';marca.flip=sen<0;}
      figurar(s,o.o,o.k,o.X,o.Y,o.e,t,marca);if(o.o.perro&&o.k==='persona')perro(o.o,o.X,o.Y,o.e,marca.flip?-1:1,t);
    }
    if(q.ojos)for(const u of q.puntos||[]){const z=hondo(u.x,u.y);if(z>.5)vistos.push({id:u.id,X:X(lado(u.x,u.y),z),Y:Y(0,z),k:C.F/z,z});}
    if(q.selfie){const z=BRAZO;marca.vista='frente';marca.flip=false;marca.cerco=0;figurar(s,yo,'persona',X(lado(yo.x,yo.y),z),Y(0,z),C.F/z,t,marca);}
    G.volcar();
  }
  return {pinta,vistos:()=>vistos,rango:p=>[p.x-ALCANCE-DESFASE,p.x+ALCANCE]};
}
