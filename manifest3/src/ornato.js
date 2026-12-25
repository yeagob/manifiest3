import {seeded} from './paper.js';
import {SECCION as sec,ACERA,APARCA,BORDILLO} from './seccion.js';
const PLAZA=5.4,PASO=5.2,FAROLAS=3,BOCAS=8,DIAFANOS=new Set(['ministerio','solar']),SIN_COCHES=new Set([...DIAFANOS,'plaza','avenida','mercado','desalojo']);
const VERDES=[0xffffff,0xffffff,0xe9f2b8,0xf2cf86,0xd7ecd8];
export function obras(objetos){
  const l=objetos.filter(o=>o.k==='obra'||o.k==='escombros').map(o=>o.x).sort((a,b)=>a-b),z=[];
  for(const x of l){const u=z.at(-1);if(u&&x-u.x1<2.6)u.x1=x;else z.push({x0:x,x1:x});}
  return z.map(({x0,x1})=>({x0:x0-1.1,x1:x1+1.1}));
}
export function ornato({tramos,cruces,muros,lotes,objetos,min,max}){
  const l=[],alcorques=[],zanjas=obras(objetos),cosa=(x,m)=>objetos.some(o=>o.k==='papelera'&&Math.abs(o.x-x)<m),tramo=x=>tramos.find(t=>x<t.x1)||tramos.at(-1),boca=(x,m)=>cruces.some(c=>x>c.x0-m&&x<c.x1+m),zanja=(x,m)=>zanjas.some(z=>x>z.x0-m&&x<z.x1+m);
  const singular=lotes.filter(l=>/^(imprenta|ministerio|villa|hito)$/.test(l.k)),tapa=(x,m)=>singular.some(l=>x>l.x-m&&x<l.x1+m),muro=(x,m)=>muros.some(q=>Math.abs(q.x-x)<q.w/2+m),borde=BORDILLO-.32;
  const pon=(k,x,y,o={},ang=0)=>l.push({k,x,y,o:{id:k+Math.round(x*10),life:100,ang,...o}});
  for(let n=Math.floor(min/PLAZA);n*PLAZA<max;n++){
    const x=(n+.5)*PLAZA,r=seeded(Math.abs(n)*29+(n<0?7:3)),q=r(),v=r(),lado=r()>.2?0:Math.PI;
    if(q>.62||SIN_COCHES.has(tramo(x).id)||boca(x,2.6)||muro(x,1.4)||zanja(x,2.3)||objetos.some(o=>Math.abs(o.x-x)<3.4))continue;
    pon('coche',x+(v-.5)*.5,APARCA,{n:Math.floor(v*6),modelo:'coche'},lado+(v-.5)*.05);
  }
  for(let n=Math.floor(min/PASO);n*PASO<max;n++){
    const x=n*PASO+3,i=Math.abs(n),r=seeded(i*17+(n<0?5:1)),q=r(),v=r(),libre=(x,m)=>!boca(x,m)&&!muro(x,.6)&&!zanja(x,.5),a=x+PASO/2;
    if(!DIAFANOS.has(tramo(x).id)&&libre(x,1)&&!tapa(x,1.1)&&!cosa(x,.9)){pon('arbol'+(i*3+(q>.5?1:0))%4,x,sec.arbol,{e:.78+v*.34,tinte:VERDES[Math.floor(q*VERDES.length)]});alcorques.push(x);}
    if(!libre(a,.6)||cosa(a,1.4))continue;
    if(i%FAROLAS===0){pon('farola',a,borde);if(q>.4)pon('papelera',a+.75,borde-.08);}
    else if(i%BOCAS===1)pon('objeto',a,borde,{k:'boca'});
    else if(q<.42&&!DIAFANOS.has(tramo(a).id))pon('objeto',a,ACERA-.2,{k:'banco'});
  }
  for(const z of zanjas){pon('cono',z.x0-.35,-.05);pon('cono',z.x1+.35,-.15);pon('aviso',z.x0-.2,ACERA+.1);pon('arena',(z.x0+z.x1)/2+.5,ACERA-.2);}
  return {piezas:l.sort((a,b)=>a.y-b.y),alcorques,zanjas};
}
