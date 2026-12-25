const LARGO=2.2,FONDO=.8,PASO=.3;
const dentro=(q,x,y)=>Math.abs(x-q.x)<LARGO&&Math.abs(y-q.y)<FONDO;
export const aparcados=l=>l.filter(q=>q.k==='coche');
export function esquivar(p,i,l){
  const n=Math.hypot(i.x,i.y);if(!n)return i;const x=p.x+i.x/n*PASO,y=p.y+i.y/n*PASO,q=l.find(q=>dentro(q,x,y)&&!dentro(q,p.x,p.y));if(!q)return i;
  const dx=p.x-q.x,dy=p.y-q.y,lado=dy>=0?1:-1,tecla=Math.abs(i.x)===1&&Math.abs(i.y)===1;
  if(Math.abs(dx)<LARGO)return {...i,x:(Math.abs(dx+i.x)>LARGO||tecla?Math.sign(i.x):dx>=0?1:-1)*n,y:0};
  const cruza=(dy+i.y)*lado<-FONDO;if(cruza)return {...i,x:0,y:Math.sign(i.y)*n};
  return Math.abs(dy)<FONDO?{...i,x:0,y:lado*n}:{...i,x:i.x||-Math.sign(dx)*n,y:0};
}
export const despejado=(w,l)=>{const q=l.find(q=>dentro(q,w.x,w.y));return q?{...w,y:q.y+(w.y<q.y?-1:1)*(FONDO+.1)}:w;};
