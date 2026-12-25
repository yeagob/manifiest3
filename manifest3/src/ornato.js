import {seeded} from './paper.js';
const PLAZA=5.4,PASO=13,DIAFANOS=new Set(['plaza','ministerio','solar']),SIN_COCHES=new Set([...DIAFANOS,'avenida','mercado']);
export function ornato({sec,tramos,cruces,muros,lotes,objetos,min,max}){
  if(!sec.carril)return {piezas:[],alcorques:[]};
  const l=[],alcorques=[],tramo=x=>tramos.find(t=>x<t.x1)||tramos.at(-1),boca=(x,m)=>cruces.some(c=>x>c.x0-m&&x<c.x1+m),singular=lotes.filter(l=>/^(imprenta|ministerio|villa|hito)$/.test(l.k)),tapa=(x,m)=>singular.some(l=>x>l.x-m&&x<l.x1+m),muro=(x,m)=>muros.some(q=>Math.abs(q.x-x)<q.w/2+m),y=(sec.carril[0]+sec.carril[1])/2,borde=sec.bordillo-.42;
  const pon=(k,x,y,o={},ang=0)=>l.push({k,x,y,o:{id:k+Math.round(x*10),life:100,ang,...o}});
  for(let n=Math.floor(min/PLAZA);n*PLAZA<max;n++){
    const x=(n+.5)*PLAZA,r=seeded(Math.abs(n)*29+(n<0?7:3)),q=r(),v=r(),lado=r()>.2?0:Math.PI;
    if(SIN_COCHES.has(tramo(x).id)||boca(x,2.6)||muro(x,1.4)||objetos.some(o=>Math.abs(o.x-x)<3.4))continue;
    if(q<.62)pon('coche',x+(v-.5)*.5,y,{n:Math.floor(v*6),modelo:'coche'},lado+(v-.5)*.05);
    else if(q<.72&&!tapa(x,0))for(const d of [-1.2,1.2])pon('objeto',x+d,y-.1,{k:'contenedor'});
  }
  for(let n=Math.floor(min/PASO);n*PASO<max;n++){
    const x=n*PASO+3,r=seeded(Math.abs(n)*17+(n<0?5:1)),q=r(),libre=(x,m)=>!boca(x,m)&&!muro(x,.6);
    if(libre(x,.5)){pon('farola',x,borde+.1);if(q>.45)pon('papelera',x+.75,borde);}
    const a=x+PASO/2;if(!DIAFANOS.has(tramo(a).id)&&libre(a,1)&&!tapa(a,1.2)){pon('arbol'+(n&3),a,sec.arbol);alcorques.push(a);if(q<.55&&libre(a+2.2,1.2))pon('objeto',a+2.1,borde-.25,{k:'banco'});}
  }
  for(const c of cruces){
    if(c.w<4.2||c.tipo==='callejon'||c.tipo==='peatonal'||c.x<0)continue;const r=seeded(c.i*3+11);if(r()<.35)continue;
    pon('coche',(c.x0+c.x1)/2-.1,sec.fachada+1.1,{n:Math.floor(r()*6),modelo:r()>.7?'taxi':'coche'},Math.PI/2);
  }
  return {piezas:l.sort((a,b)=>a.y-b.y),alcorques};
}
