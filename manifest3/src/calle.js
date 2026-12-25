import {INK,CREAM,canvas,seeded,hash,textures} from './paper.js';
import {LEVELS,THEMES} from './levels.js';
import {RUTAS,optOf} from './rutas.js';
import {num,tono,mezcla} from './gl.js';
import {crucesDe,crearFondos,alto,cabe} from './fondos.js';
import {costado,SALE,ALTO} from './costados.js';
import {viaDe} from './trazado.js';
import {HITOS} from './singulares.js';
import {FS,casa,local,imprenta,ministerio,villa,muro} from './edificios.js';
import {papel,foto,recortesListos} from './papeles.js';
import {estadoLocal,nombreLocal} from './locales.js';
import {tr} from './idioma.js';
import {SECCION as sec} from './seccion.js';
import {ornato} from './ornato.js';
const RITMO=[[7,10],[13,17],[5.5,8],[10,17],[8,11.5],[14.5,17],[6,13]],PORTE={avenida:['ensanche','piedra','oficina','colmena','tinta'],calle:['ensanche','vecinal','tinta','retales','piedra','bloque'],peatonal:['estrecha','madera','tinta','vecinal','ensanche'],callejon:['estrecha','madera','medianera','vecinal','retales']},ENCAJE={mercado:.7,estacion:.7,ayuntamiento:.5,iglesia:.8,teatro:.76,instituto:.8},ATRAS=130,SOLAPE=.14,BARRIOS=['escuelas','avenida','manana','callejon','cristal'],TINTA=num(INK),CREMA=num(CREAM),BORDILLO=0xd3cbb6,GRIS=0x9b9688,ZANJA=[-1.72,.1],SIN_CARRIL=new Set(['plaza','ministerio','solar','avenida','mercado']);
const TEMAS=Object.fromEntries(Object.entries(THEMES).map(([k,t])=>[k,Object.fromEntries(Object.entries(t).filter(([,v])=>typeof v==='string').map(([q,v])=>[q,num(v)]))]));
const pot=n=>{let p=256;while(p<n)p*=2;return p;};
const SUELOS={manana:['kraft','news'],escuelas:['cuaderno','dots'],avenida:['asfalto','news'],callejon:['lija','tabla'],cristal:['asfalto','folleto'],plaza:['billete','panot'],solar:['kraft','mapa'],noche:['asfalto','news']},FUERZA={news:.2,dots:.22,kraft:.5,cuaderno:.42,lija:.5,asfalto:.55,tabla:.3,folleto:.3,billete:.42,panot:.42,mapa:.4};
export function crearCalle(G,q,arbol){
  const fondos=crearFondos({G,arbol,costado:(l,s)=>lateral(l,s)});let cruces=[];
  const T=textures(),hojas=new Map(),puestas=['',''];
  function hojaDe(n){
    if(hojas.has(n))return hojas.get(n);const l=n==='dots'?128:n==='news'?512:256,x=G.textura(l,l,{repite:true}),c=canvas(l,l),g=c.getContext('2d');
    if(T[n])g.drawImage(T[n],0,0,l,l);else {g.drawImage(foto(n)||papel(n),0,0,l,l);const d=g.getImageData(0,0,l,l),b=d.data;for(let i=0;i<b.length;i+=4){b[i+3]=255-(b[i]*.3+b[i+1]*.59+b[i+2]*.11);b[i]=b[i+1]=b[i+2]=0;}g.putImageData(d,0,0);}
    G.subir(x,c);hojas.set(n,x);return x;
  }
  const pares=(...q)=>{const [a,b]=q.map(n=>n==='asfalto'&&!foto(n)?'lija':n);if(puestas[0]===a&&puestas[1]===b)return;G.volcar();[a,b].forEach((n,i)=>{const h=hojaDe(n);G.gl.activeTexture(G.gl.TEXTURE5+i);G.gl.bindTexture(G.gl.TEXTURE_2D,h.t);puestas[i]=n;});};
  const unir=()=>{puestas[0]='';pares('news','dots');};unir();
  let adorno={piezas:[],alcorques:[],zanjas:[]},firma='',nivel='',tramos=[],lotes=[],arboles=[],minX=-60,maxX=100,tarea=null,uso=0,huecos=0;
  const paredes=new Map(),faltanParedes=[],listas=new Map(),libres=new Map(),mesas=new Map(),colores=new Map();
  const lejos=[];let largo=0;for(let k=0;k<41;k++){const r=seeded(k*7+90),w=5+r()*4;lejos.push({x:largo,w,h:5+r()*7,k});largo+=w-.2;}
  function tramoEn(x){for(const t of tramos)if(x<t.x1)return t;return tramos[tramos.length-1];}
  const altura=x=>{const [a,b]=RITMO[(Math.floor(x/19)%RITMO.length+RITMO.length)%RITMO.length];return Math.max(7.4,(a+b)/2);};
  const claveLocal=l=>'local'+l.local.id+'.'+l.local.marca+'.'+l.w+l.theme+estadoLocal(l.local)+(l.local.pintado?'p':'');
  const lista=l=>listas.get(l.clave)||listas.get(l.previa);
  function repasar(){for(const l of lotes)if(l.local){const k=claveLocal(l);if(k!==l.clave){if(listas.has(l.clave))l.previa=l.clave;l.clave=k;}}}
  function apartar(l,fijos,muros,reales){
    for(const c of l){
      if(reales.includes(c.x))continue;const libre=x=>!fijos.some(f=>x+c.w/2>f.x-.2&&x-c.w/2<f.x+f.w*(f.e||FS)+.2)&&!muros.some(m=>Math.abs(m.x-x)<m.w/2+c.w/2+.8)&&!l.some(o=>o!==c&&Math.abs(o.x-x)<(o.w+c.w)/2+6);
      for(let d=0;d<9;d+=.5){const x=[c.x+d,c.x-d].find(libre);if(x!==undefined){c.x=x;break;}}
    }
    return l;
  }
  function actualizar(s){
    let cola=0;for(const b of s.blocks)if(b.on)cola=Math.min(cola,b.x-b.len);
    const f=s.level+s.route.join()+(s.locales||[]).length;if(f===firma&&cola-70>minX){repasar();return;}firma=f;
    const L=LEVELS[s.level],R=RUTAS[s.level];nivel=s.level;minX=Math.floor((cola-150)/ATRAS)*ATRAS;maxX=L.length+40;tramos=[];lotes=[];arboles=[];
    for(let x=minX,i=Math.round(-minX/ATRAS);x<0;x+=ATRAS,i--)tramos.push({x0:x,x1:Math.min(0,x+ATRAS),theme:i===1?optOf(s,0).theme:BARRIOS[i%BARRIOS.length],id:'atras'});
    R.forEach((g,i)=>{const o=optOf(s,i);tramos.push({x0:g.x,x1:i===R.length-1?maxX+400:g.to,theme:o.theme,id:o.id});});
    const fijos=[],via=viaDe(R,s.route),hay=(t,k)=>via?.hitos.some(h=>h.tipo===k&&h.lado!=='frente'&&h.x>=t.x0&&h.x<t.x1);
    for(const t of tramos){
      if(t.id==='taller'||t.id==='desalojo')fijos.push({x:L.start-13,k:'imprenta',w:13});
      if(t.id==='ministerio')fijos.push({x:L.plaza.x+4,k:'ministerio',w:17,e:.68});
      if(t.id==='plaza')fijos.push({x:L.plaza.x+5.4,k:'villa',w:26,e:.57});
      if(t.id==='mercado'&&t.x1-t.x0>40&&!hay(t,'mercado'))fijos.push({x:t.x0+36,k:'casa',w:11,h:9.5,e:.74,o:{name:'CINE SAN TELMO',color:'#6d5a78',awning:false}});
      if(t.id==='instituto'||t.id==='compas')fijos.push({x:t.x0+22,k:'casa',w:13.6,h:8.6,o:{name:'INSTITUTO SAN TELMO',color:'#b98a3a',awning:false}});
      if(t.id==='solaria'||t.id==='corro')fijos.push({x:t.x0+30,k:'casa',w:13.6,h:12.4,o:{name:'SOLARIA · INVERSIONES',color:'#5f7f8a',awning:false}});
      if(t.id==='solar')for(const [i,x] of [4,19,33,50].entries())arboles.push({x,i});
    }
    const reales=R.flatMap((g,i)=>optOf(s,i).via?.cruces||[]),choca=(a,b)=>fijos.some(f=>b>f.x-.4&&a<f.x+f.w*(f.e||FS)+.4);
    for(const l of s.locales||[])if(!choca(l.x,l.x+l.w)&&!reales.some(c=>l.x+l.w>c.x-(c.w||5)/2-.4&&l.x<c.x+(c.w||5)/2+.4))fijos.push({x:l.x,k:'local',w:l.w/FS,local:l});
    for(const h of via?.hitos||[]){
      const d=HITOS[h.tipo];if(!d||h.lado==='frente'||h.tipo==='instituto'&&tramoEn(h.x).id==='instituto'||h.tipo==='ayuntamiento'&&tramoEn(h.x).id==='plaza')continue;const e=ENCAJE[h.tipo],w=d.w*e,libre=a=>a>0&&!choca(a,a+w)&&!reales.some(c=>c.lado!=='frente'&&a+w>c.x-(c.w||5)/2-.3&&a<c.x+(c.w||5)/2+.3);
      for(let q=0;q<18;q+=.5){const a=[h.x-w/2+q,h.x-w/2-q].find(libre);if(a!==undefined){fijos.push({x:a,k:'hito',w:d.w,h:d.h,e,o:{hito:h.tipo,name:h.name.toUpperCase()}});break;}}
    }
    cruces=apartar(crucesDe(tramos,s,s.walls),fijos,s.walls,reales.map(c=>c.x)).filter(c=>c.lado!=='frente'&&!fijos.some(f=>c.x+c.w/2>f.x-.4&&c.x-c.w/2<f.x+f.w*(f.e||FS)+.4));
    for(const c of cruces)fijos.push({x:c.x-c.w/2,fin:c.x+c.w/2,k:'hueco',c});
    fijos.sort((a,b)=>a.x-b.x);
    let x=minX,i=0;
    while(x<maxX){
      const f=fijos[0];if(f&&x>=f.x-.01){fijos.shift();if(f.k==='hueco'){f.c.x0=x;f.c.x1=Math.max(x+2.4,f.fin);f.c.n=lotes.length;x=f.c.x1;continue;}const e=f.e||FS;lotes.push({...f,seed:f.local?f.local.id*37+11:i*37+11,h:f.local?altura(f.x)+f.local.id%3:f.h,e,x1:f.x+f.w*e,theme:tramoEn(f.x).theme,o:f.o||{}});x=f.x+f.w*e+.1;continue;}
      const n=Math.round(x*10),r=seeded(Math.abs(n)*17+3),t=tramoEn(x),solar=t.id==='solar',plaza=t.id==='plaza',[bajo,alto]=RITMO[(Math.floor(x/19)%RITMO.length+RITMO.length)%RITMO.length];
      let w=(alto>13?6.4:5)+r()*4;if(f&&x+(w+3.4)*FS>f.x){const q=(f.x-x)/FS;w=q<11?q:q/2;if(w<2.2){if(f.k==='hueco')f.x=x;else x=f.x;continue;}}
      const c=via?.calles.find(c=>x>=c.x&&x<c.to),pisos=c&&Math.max(2,c.plantas+[-3,-1,0,0,1,-2][Math.floor(r()*6)]),h=pisos&&!solar&&!plaza?Math.min(17,3.6+2.1*(pisos-1)+r()*.8):solar?6+r()*4:plaza?6.5+r()*6:bajo+r()*(alto-bajo),o=solar||r()>.86?{shop:false}:t.id==='mercado'||t.id==='papel'?{awning:true}:{};if(c&&!solar){const e=c.edificios||PORTE[c.tipo],z=r(),q=seeded(Math.abs(n)*31+17),a=q(),b=Math.floor(q()*(c.tiendas?.length+3));o.tipo=e?.[Math.floor(z*(c.edificios?.length||5))];if(c.tonos)o.tono=c.tonos[Math.floor(a*c.tonos.length)];if(c.tiendas?.[b]&&o.shop!==false)o.tienda=c.tiendas[b];}
      lotes.push({x,k:'casa',w:Math.round(w*20)/20,h:Math.round(h*20)/20,seed:Math.abs(n)%997,e:FS,x1:x+w*FS,theme:t.theme,o});x+=w*FS+(solar&&i%3===0?1.4:-.03);i++;
    }
    cruces=cruces.filter(c=>c.x1);coser();const casa=l=>l?.k==='casa'&&!l.o.name&&!l.o.blank;
    for(const c of via?.calles||[]){const l=c.name!==tr('Calle sin nombre')&&lotes.find(l=>casa(l)&&l.x>=c.x-1&&l.x1<c.to+2&&!l.o.calle);if(l)l.o.calle=c.name;}
    for(const c of cruces){const l=[lotes[c.n-1],lotes[c.n]].find(casa);if(l&&c.name)l.o.calle=c.name;}
    for(const c of cruces){const v=lotes.slice(Math.max(0,c.n-5),c.n+5).filter(casa),q=v.filter(l=>!l.o.calle);c.vecinas=q.length>1?q:v;}
    for(const l of lotes)l.clave=l.local?claveLocal(l):l.k+l.seed+'.'+l.w+'.'+l.h+l.theme+(l.o.name||'')+(l.o.shop===false?'s':'')+(l.o.blank?'b':'')+(l.o.awning?'t':'')+(l.o.tipo||'')+(l.o.tono||'')+(l.o.tienda||'')+(l.o.calle||'')+(l.o.hito||'');
    adorno=ornato({tramos,cruces,muros:s.walls,lotes,objetos:[...s.objects,...s.vans.filter(v=>v.id[0]==='p'&&v.y<1)],min:minX,max:maxX});
  }
  function coser(){
    const libre=l=>l.k==='casa'&&!l.o.name,mas=(l,n)=>{l.o={base:l.w,...l.o};l.w=Math.ceil((l.w+n/l.e)*20)/20;};
    for(let i=1;i<lotes.length;i++){
      const a=lotes[i-1],b=lotes[i],c=cruces.filter(c=>c.n===i);if(c.length){c[0].x0=a.x1-.08;c.at(-1).x1=b.x+.06;c[0].a=a;c.at(-1).b=b;a.esquina=b.esquina=true;a.gira=c[0];b.viene=c.at(-1);continue;}
      const n=b.x-a.x1;if(n+SOLAPE<=.001)continue;
      if(libre(a)){mas(a,n+SOLAPE);a.x1=a.x+a.w*a.e;}else if(libre(b)){mas(b,n+SOLAPE);b.x=b.x1-b.w*b.e;}
      else if(n<.3&&a.k==='local'){mas(a,n+SOLAPE);a.x1=a.x+a.w*a.e;}
      else if(n>.02){const w=Math.ceil((n+SOLAPE*2)/FS*20)/20;lotes.splice(i,0,{x:a.x1-SOLAPE,k:'casa',w,h:Math.round(Math.min(alto(a),alto(b))/FS*15)/20,seed:Math.abs(Math.round(a.x1*10))%997,e:FS,x1:a.x1-SOLAPE+w*FS,theme:a.theme,o:{shop:false,blank:true,tipo:'medianera'}});for(const c of cruces)if(c.n>=i)c.n++;i++;}
    }
    const raro=l=>l.k!=='local'&&!libre(l);
    for(let i=0;i<lotes.length;i++){const l=lotes[i];l.asoma=[lotes[i-1],lotes[i+1]].map((v,s)=>!!v&&!(s?l.gira:l.viene)&&(raro(l)||raro(v)||alto(l)>alto(v)+.1));}
  }
  function lateral(l,s){
    const p=lista(l),e=l.e||1;if(!p)return {h:alto(l)*.99,color:tono(TEMAS[l.theme].far,-.2)};
    const h=p.borde?p.borde[s]:l.h,q=paredes.get(p.papel);if(q===undefined){paredes.set(p.papel,null);faltanParedes.push(p.papel);}return {tex:q,h:(h-.08)*e,v:Math.min(1,h/ALTO),color:p.color};
  }
  const obra=l=>{const t=THEMES[l.theme];return l.k==='hito'?HITOS[l.o.hito].haz(t,{name:l.o.name}):l.k==='imprenta'?imprenta(t,nivel!=='gatos'):l.k==='ministerio'?ministerio():l.k==='villa'?villa():l.k==='muro'?muro(l.w,l.art):l.k==='local'?local(l.seed,l.w,l.h,t,{...l.local,name:nombreLocal(l.local),estado:estadoLocal(l.local)}):casa(l.seed,l.w,l.h,t,l.o);};
  function soltar(clave){const p=listas.get(clave);listas.delete(clave);const k=p.tex.w+'x'+p.tex.h;libres.has(k)?libres.get(k).push(p.tex):libres.set(k,[p.tex]);}
  function empezar(l,b=obra(l)){
    const e=Math.min(l.k==='muro'?q*.8:l.pared?q<1?.5:1:q,2048/b.pw,(l.h>12?2048:1024)/b.ph),w=Math.ceil(b.pw*e),h=Math.ceil(b.ph*e),W=pot(w),H=pot(h),k=W+'x'+H;
    if(!mesas.has(k))mesas.set(k,canvas(W,H));const c=mesas.get(k),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);g.save();g.scale(e,e);
    tarea={clave:l.clave,pared:l.pared,b,k,c,g,W,H,w,h,gen:b.pasos(g)};
  }
  function terminar(){
    const t=tarea,l=libres.get(t.k);t.g.restore();const tex=l&&l.length?l.pop():G.textura(t.W,t.H);G.subir(tex,t.c);const b=t.b;if(t.pared){paredes.set(t.pared,tex);tarea=null;return;}
    const pieza=t.w/t.W/b.w,mete=b.mete||.07,recto={u0:pieza*(b.ox+mete),v0:0,u1:pieza*(b.ox+(b.ancho||b.w-b.ox)-mete),v1:t.h/t.H};
    listas.set(t.clave,{recto,mete,borde:b.borde,papel:b.papel,color:b.color?num(b.color):0,tex,uso,pag:4,u0:0,v0:0,u1:t.w/t.W,v1:t.h/t.H,w:b.w,h:b.h,ox:b.ox,oy:b.oy});tarea=null;
  }
  const muros=(s,a,b,f)=>{for(let i=0;i<s.walls.length;i++){const w=s.walls[i];if(w.x+w.w<a||w.x-w.w>b)continue;f({k:'muro',w:w.w,art:w.art,x:w.x-w.w/2,clave:'m'+w.w+'.'+w.art});}};
  function preparar(s,a,b,dir,ms){
    if(!recortesListos())return 9;
    const fin=performance.now()+ms,margen=Math.max(9,(b-a)*.35),a2=a-(dir<0?margen*1.6:margen),b2=b+(dir>0?margen*1.6:margen),pide=[],mid=(a+b)/2;let faltan=0;
    const mira=l=>{if(l.previa&&listas.has(l.previa))listas.get(l.previa).uso=uso;const p=listas.get(l.clave);if(p){p.uso=uso;l.previa='';return;}const ve=l.x<b&&(l.x1??l.x+l.w)>a;if(ve)faltan++;pide.push([(ve?0:1000)+Math.abs((l.x+(l.x1??l.x+l.w))/2-mid)-(l.x>mid?dir:-dir)*2,l]);};
    for(const l of lotes)if(l.x<b2&&l.x1>a2)mira(l);for(const c of cruces)if(c.x0<b2&&c.x1>a2)c.vecinas.forEach(mira);muros(s,a2,b2,mira);
    pide.sort((x,y)=>x[0]-y[0]);let i=0;
    while(performance.now()<fin){
      if(!tarea&&faltanParedes.length){const n=faltanParedes.shift();empezar({k:'pared',pared:n,h:ALTO},costado(n));}
      if(!tarea){while(i<pide.length&&listas.has(pide[i][1].clave))i++;if(i>=pide.length)break;empezar(pide[i][1]);}
      if(tarea.gen.next().done){terminar();if(!pide.length&&!faltanParedes.length)break;}
    }
    if(listas.size>pide.length+10)for(const [k,p] of listas)if(p.uso<uso-240)soltar(k);
    let n=0;for(const l of libres.values()){n+=l.length;while(l.length>3)G.borrar(l.pop());}
    for(const c of cruces)if(c.x0<b2&&c.x1>a2)for(const l of c.vecinas)lateral(l,0);for(const l of lotes)if(l.x<b2&&l.x1>a2)lateral(l,0);if(tarea?.pared)faltan++;faltan+=faltanParedes.length;uso++;huecos=faltan;return faltan;
  }
  function hueco(x){
    const i=tramos.indexOf(tramoEn(x)),t=tramos[i],p=tramos[i-1],n=tramos[i+1],R=9;
    if(n&&x>t.x1-R)return [TEMAS[t.theme],TEMAS[n.theme],(x-t.x1+R)/(2*R)];if(p&&x<t.x0+R)return [TEMAS[p.theme],TEMAS[t.theme],.5+(x-t.x0)/(2*R)];return [TEMAS[t.theme],TEMAS[t.theme],0];
  }
  function cielo(P){
    const {W,H,hor,ppm,cx,D}=P,[ta,tb,f]=hueco(cx),m=k=>f?mezcla(ta[k],tb[k],f):ta[k],c1=m('sky'),c2=m('sky2'),r=seeded(5);
    const u=cx/168,tela=(x,y,o)=>o?[u+x/(700*D),y/(700*D)]:[u+x/(672*D),y/(546*D)],capa=(p,c,o)=>G.cuad(p,c,1,[...tela(p[0],p[1],o),...tela(p[2],p[3],o),...tela(p[4],p[5],o),...tela(p[6],p[7],o)],o?.85:.15,o);
    pares('news','seda');capa([0,0,W,0,W,hor+4,0,hor+4],c1,0);
    for(let j=0;j<6;j++){const y=j*H*.115,col=j%2?c2:mezcla(c1,c2,.35);if(y>hor)break;let px=0,py=y+r()*8*D;for(let i=0;i<=12;i++){const x=W*i/12,ny=y+(r()-.5)*7*D;if(i)capa([px,py,x,ny,x,hor+4,px,hor+4],col,j%2);px=x;py=ny;}}
    if(tramoEn(cx).id==='solar'||tramoEn(cx).id==='ministerio')disco(W*.8,H*.15,H*.055,0xe6d6a4);
    const pl=tramos.find(t=>t.id==='plaza');if(pl&&cx>pl.x0-14){const al=Math.min(1,(cx-pl.x0+14)/18);disco(W*.8-(cx-pl.x0-30)*9*D,H*.3,H*.21,0xd99a5b,al);}
    const fc=m('far'),k2=ppm*.36,kx=k2*1.05,a=cx*.62-W/2/kx-10,b=cx*.62+W/2/kx,v=mezcla(fc,m('tint'),.42),te=tono(fc,-.3),e=k2*9;pares('mapa','dots');
    for(let n=Math.floor(a/largo);n*largo<b;n++)for(const l of lejos){
      const fx=n*largo+l.x;if(fx+l.w<a||fx>b)continue;const X=W/2+(fx-cx*.62)*kx,h=l.h*k2,w=l.w*k2,c=tono(fc,(l.k%3-1)*.09);
      G.cuad([X+2*D,hor-h+l.k%4,X+w,hor-h-3*D,X+w+2*D,hor+4,X,hor+4],c,1,[fx/9,-h/e,fx/9+w/e,-h/e,fx/9+w/e,0,fx/9,0],.45,0);G.cuad([X-3*D,hor-h-7*D,X+w+4*D,hor-h-7*D,X+w+4*D,hor-h,X-3*D,hor-h],te);
      for(let j=0;j<3;j++)for(let i=0;i<3;i++)if((l.k+j*2+i)%3){const x=X+w*(.16+i*.28),y=hor-h+12*D+j*k2*1.6;if(y+k2*.8<hor)G.cuad([x,y,x+k2*.55,y,x+k2*.55,y+k2*.8,x,y+k2*.8],v);}
    }
  }
  function disco(x,y,r,c,al=1){for(let i=0;i<30;i++){const a=i*.20944,b=a+.20944;G.tri(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(b)*r,y+Math.sin(b)*r,c,al);}}
  function suelta(p,x,y,k){G.suelta(p.tex,()=>G.pieza(p,k,0,0,k,x,y,0xffffff,1,false));}
  function casas(P,s){
    const {sx,sy,sc,ppm,a,b}=P,k=ppm*sc(sec.fachada),y=sy(sec.fachada);
    for(const c of cruces)if(c.x0<b+2&&c.x1>a-2)fondos.pinta(P,c,TEMAS[tramoEn(c.x).theme],l=>{const p=lista(l);if(p)p.uso=uso;return p;});
    const cx=P.cx,tapa=[];for(const [i,l] of lotes.entries()){
      if(l.x>b+3||l.x1<a-3)continue;const m=(listas.get(l.clave)?.mete||.07)*l.e;
      for(const s of [0,1]){const x=s?l.x1-m:l.x+m,v=lotes[i+(s?1:-1)];if(l.asoma[s]&&(s?x<cx:x>cx))tapa.push([Math.abs(x-cx),l,s,x,v.esquina?cabe(((s?v.x1:v.x)-cx)/(x-cx)):SALE]);}
    }
    tapa.sort((p,q)=>q[0]-p[0]);for(const [,l,s,x,d] of tapa)fondos.pared(P,l,s,x,0,x,d,s?.26:.1,TEMAS[l.theme].far);
    for(const l of lotes){
      if(l.x>b+2||l.x1<a-2)continue;const p=lista(l),X=sx(l.x,sec.fachada);if(p){p.uso=uso;suelta(p,X,y,k*l.e);continue;}
      const h=(l.h||10)*k*l.e,c=TEMAS[l.theme].far;G.cuad([X,y-h,sx(l.x1,sec.fachada),y-h*.99,sx(l.x1,sec.fachada),y+4,X,y+4],c);
    }
    muros(s,a,b,l=>{const p=listas.get(l.clave);if(p){p.uso=uso;suelta(p,sx(l.x,sec.muro),sy(sec.muro),ppm*sc(sec.muro));}});
  }
  const colorDe=(i,x)=>{const t=tramoEn(x).theme,k=i+t;let c=colores.get(k);if(c===undefined){if(colores.size>1500)colores.clear();const r=seeded(i+4000);c=tono(TEMAS[t][i%2?'ground':'ground2'],(r()-.5)*.13);colores.set(k,c);}return c;};
  function suelo(P){
    const {W,H,D,sx,sy,sc,ppm,cx,G:g}=P,w=3.4,half=W/ppm/sc(sec.fachada)/2+w,a=Math.floor((cx-half)/w),b=Math.ceil((cx+half)/w),yt=sec.fachada,top=sy(yt),bot=Math.max(H,sy(7.4)),ye=P.yde(bot),z=D*Math.max(.55,P.z);
    for(let i=a;i<=b;i++){
      const x=i*w,x0=sx(x,yt),x1=sx(x+w+.14,yt),x2=sx(x+w+.14,ye),x3=sx(x,ye),o=i&1,[na,nb]=SUELOS[tramoEn(x+1).theme],n=o?nb:na,k=1.15*z,l=n==='dots'?72:n==='news'?640:330,A=l*k,h=(bot-top)/(n==='news'?520*k:A);pares(na,nb);
      G.cuad([x0,top,x1,top,x2,bot,x3,bot],colorDe(i,x+1),1,[0,0,(x1-x0)/A,0,(x2-x3)/A,h,0,h],FUERZA[n],o);
    }
    pares('panot','news');for(let i=a;i<=b;i++)for(let j=0;j<2;j++){const x=i*w+j*w/2,y0=sec.fachada,y1=sec.bordillo,v=(y1-y0)/1.84;G.cuad([sx(x,y0),top,sx(x+w/2,y0),top,sx(x+w/2,y1),sy(y1),sx(x,y1),sy(y1)],mezcla(colorDe(i,x+1),CREMA,.3),1,[x/2.4,0,(x+w/2)/2.4,0,(x+w/2)/2.4,v,x/2.4,v],.6,0);}
    franjas(cx-half*1.1,cx+half*1.1,(xa,xb,ya,yb,c,al)=>{if(xb<P.a-3||xa>P.b+3)return;G.cuad([sx(xa,ya),sy(ya),sx(xb,ya),sy(ya)+1,sx(xb,yb),sy(yb),sx(xa,yb),sy(yb)-1],c,al);});
  }
  function acera(lo,hi,tira){
    const f=sec.fachada,b=sec.bordillo,bocas=cruces.filter(c=>c.x1>lo&&c.x0<hi),cortada=x=>bocas.some(c=>x>c.x0+.6&&x<c.x1-.6),cada=(p,o,g)=>{for(let x=Math.ceil((lo-o)/p)*p+o;x<hi;x+=p)if(!cortada(x))g(x);};
    let a=lo;for(const c of [...bocas,null]){
      const z=c?Math.max(lo,c.x0+.6):hi;if(z>a){
        tira(a,z,f,b,GRIS,.2);tira(a,z,f,f+.2,TINTA,.24);for(let y=f+.6;y<b-.12;y+=.6)tira(a,z,y,y+.025,TINTA,.2);
        tira(a,z,b-.05,b+.13,BORDILLO,.96);tira(a,z,b+.13,b+.23,TINTA,.5);tira(a,z,b+.23,b+.45,GRIS,.34);tira(a,z,b+.45,b+.49,TINTA,.18);
      }
      if(!c)break;a=Math.max(a,c.x1-.6);const t=TEMAS[tramoEn(c.x).theme];tira(c.x0+.6,c.x1-.6,f,b+.49,tono(t.ground,-.06),1);
      for(const [p,q] of [[c.x0+.42,c.x0+.6],[c.x1-.6,c.x1-.42]])tira(p,q,f,b+.13,BORDILLO,.96);
    }
    cada(.6,0,x=>tira(x,x+.025,f,b-.05,TINTA,.16));cada(1.2,.3,x=>tira(x,x+.03,b-.05,b+.13,TINTA,.42));
    cada(17,6,x=>{tira(x,x+.8,b+.2,b+.44,0x2b2526,.92);for(let i=0;i<5;i++)tira(x+.08+i*.14,x+.14+i*.14,b+.23,b+.41,GRIS,.75);});
    for(const x of adorno.alcorques)if(x>lo&&x<hi){tira(x-.55,x+.55,sec.arbol-.36,sec.arbol+.36,BORDILLO,.9);tira(x-.45,x+.45,sec.arbol-.28,sec.arbol+.28,0x5a4030,.95);}
    for(const z of adorno.zanjas)if(z.x1>lo&&z.x0<hi){tira(z.x0,z.x1,ZANJA[0],ZANJA[1],0x6b4c37,.96);tira(z.x0,z.x1,ZANJA[0],ZANJA[0]+.16,0x33241d,.75);for(let x=z.x0+.2,i=0;x<z.x1-.4;x+=.55,i++)tira(x,x+.3,ZANJA[0]+.4+i%3*.38,ZANJA[0]+.56+i%3*.38,i%2?0x8b8577:0xa3907a,.9);for(const y of ZANJA)tira(z.x0-.06,z.x1+.06,y-.05,y+.05,CREMA,.75);}
    const [y0,y1]=sec.carril;
    for(const t of tramos){if(t.x1<lo||t.x0>hi||SIN_CARRIL.has(t.id))continue;const p=Math.max(lo,t.x0),q=Math.min(hi,t.x1);tira(p,q,y0+.1,y1,TINTA,.1);for(let n=Math.ceil(p/5.4);n*5.4<q;n++){const x=n*5.4;if(cortada(x))continue;tira(x-.05,x+.05,y1-.75,y1,CREMA,.8);tira(x-.55,x+.55,y1-.05,y1+.05,CREMA,.8);}}
  }
  function franjas(lo,hi,tira){
    acera(lo,hi,tira);
    for(const t of tramos){
      if(t.x1<lo||t.x0>hi)continue;
      if(t.id==='avenida'){for(let x=Math.max(t.x0+6,t.x0+6+Math.floor((lo-t.x0-6)/5.2)*5.2);x<Math.min(t.x1-3,hi);x+=5.2)tira(x,x+2.7,3.05,3.24,CREMA,.88);for(let j=0;j<6;j++)tira(t.x0+1,t.x0+4.6,.95+j*.85,1.35+j*.85,CREMA,.85);}
      if(t.id==='callejones'||t.id==='cuidar'){tira(t.x0+3,t.x1-3,sec.fachada,1.45,0x2f2a2b,.5);tira(t.x0+3,t.x1-3,4.9,7.6,0x2f2a2b,.5);}
      if(t.id==='ministerio')tira(t.x0+8,t.x0+26,.7,7.4,0xd9ab3d,.5);
      if(t.x0>0||t.id==='atras')for(let j=0;j<6;j++)tira(t.x0-1.9,t.x0+1.4,.95+j*.85,1.35+j*.85,CREMA,.5);
    }
  }
  const tema=x=>TEMAS[tramoEn(x).theme];
  const fachadas=(a,b,s)=>{const l=[];for(const q of lotes)if(q.x<b&&q.x1>a){const p=lista(q);if(p)p.uso=uso;l.push({x:q.x,x1:q.x1,k:q.k,e:q.e,h:q.h,p,l:q});}muros(s,a,b,q=>{const p=listas.get(q.clave);if(p)l.push({x:q.x,x1:q.x+q.w,k:'muro',e:1,p});});return l;};
  const papelDe=(i,x)=>{const o=i&1,n=SUELOS[tramoEn(x).theme][o];return {n,textura:hojaDe(n),fuerza:FUERZA[n]};};
  return {adornos:()=>adorno.piezas,sec,lateral,lotes:()=>lotes,papel:papelDe,cruces:()=>cruces,textura:l=>{const p=lista(l);if(p)p.uso=uso;return p;},tema,fachadas,franjas,color:colorDe,actualizar,preparar,cielo,casas,suelo,unir,tramoEn,get min(){return minX;},get max(){return maxX;},arboles:()=>arboles,huecos:()=>huecos,pendientes:()=>listas.size};
}
