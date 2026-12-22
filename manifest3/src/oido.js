import {CAPAS} from './catalogo-sonido.js';
const sat=(n,k)=>1-Math.exp(-n/k),lim=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
export const VISTA=13;
export const cerca=(eye,x,alcance=26)=>{const d=Math.max(0,Math.abs(x-eye)-3);return d>=alcance?0:Math.pow(1-d/alcance,1.6);};
export const lado=(eye,x)=>lim((x-eye)/VISTA,-1,1)*.75;
const orilla=(eye,b)=>lim(eye,b.x-b.len,b.x);
const oidos=(eye,b)=>cerca(eye,orilla(eye,b));
export const tallaDe=n=>n<=7?'pocas':n<=45?'grupo':'multitud';
export function escuchar(s){
  const eye=s.eye,col=s.blocks.filter(b=>b.on),c={ciudad:0,murmullo:0,pasos:0,brasa:0,sirena:0};let gente=0,anda=0;
  for(const b of col){const a=Math.max(b.x-b.len,eye-30),z=Math.min(b.x,eye+30);if(z<=a)continue;const n=b.n*(z-a)/b.len*Math.max(.12,oidos(eye,b));gente+=n;anda+=n*lim(b.v/1.4);}
  c.murmullo=.1*lim(gente/8)+.9*sat(gente,130);c.pasos=.12*lim(anda/6)+.88*sat(anda,110);c.ciudad=1-.65*sat(gente,120);
  const arde=(x,k)=>{c.brasa=Math.max(c.brasa,k*cerca(eye,x,20));};
  for(const o of s.objects)if(o.fire>0)arde(o.x,1);for(const l of s.locales||[])if(l.fuego>0)arde(l.x,1);
  if(s.charge)c.sirena=1;
  const coros=col.filter(b=>b.chant).map(b=>({id:b.id,texto:b.chant,vol:oidos(eye,b),x:orilla(eye,b),n:b.n*.6})).filter(q=>q.vol>.04).sort((a,b)=>b.vol*Math.sqrt(b.n)-a.vol*Math.sqrt(a.n)||(a.id<b.id?-1:1)),juntos=[];
  for(const q of coros){const i=juntos.find(j=>j.texto===q.texto);if(i){i.n+=q.n;i.vol=Math.max(i.vol,q.vol);}else if(juntos.length<3)juntos.push({...q});}
  for(const q of juntos){q.talla=tallaDe(q.n);q.lado=lado(eye,q.x);}
  const mejor=f=>col.reduce((m,b)=>{if(!f(b))return m;const v=oidos(eye,b);return v>m.vol?{vol:v,lado:lado(eye,orilla(eye,b))}:m;},{vol:0,lado:0});
  const ritmos={batucada:{...mejor(b=>b.kind==='batucada'&&b.st!=='sienta'),n:(s.beat||0)%4},cacerolada:mejor(b=>b.noise>0),palmas:mejor(b=>b.noise>0),roda:{vol:0,lado:0},carga:{vol:0,lado:0}};
  for(const q of s.shows)if(q.k==='roda'&&cerca(eye,q.x)>ritmos.roda.vol)ritmos.roda={vol:cerca(eye,q.x),lado:lado(eye,q.x)};
  if(s.charge)ritmos.carga={vol:Math.max(.35,cerca(eye,s.charge.x+6,45)),lado:lado(eye,s.charge.x+6)};
  let baile=null;for(const p of s.people)if(p.pose==='music'){const v=cerca(eye,p.x,30);if(v>.03&&(!baile||v>baile.vol))baile={vol:v,lado:lado(eye,p.x)};}
  const pitan=s.cars.filter(q=>q.honk>0&&cerca(eye,q.x,40)>.1).map(q=>q.x);
  return {capas:c,coros:juntos,ritmos,baile,cancion:s.cancion||null,pitan,carga:!!s.charge};
}
export const nadie=()=>({capas:Object.fromEntries(Object.keys(CAPAS).map(k=>[k,0])),coros:[],ritmos:{},baile:null,cancion:null,pitan:[],carga:false});
