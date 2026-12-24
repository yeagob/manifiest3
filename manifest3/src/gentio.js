import {azar,entre,filtro,nivela,aire} from './sintesis.js';
import {PASO,COLA,AIRE} from './coro.js';
import {tr} from './idioma.js';
export const SRG=24000;
export const TOPE=10;
export const NIVELES=tr({
  pocos:{name:'Unos pocos',voces:4,tono:3.4,retraso:.11,baile:.036,lejos:.15,forzado:1.5,abre:.35,masa:0,nivel:-18},
  muchos:{name:'Muchos',voces:14,tono:5,retraso:.18,baile:.05,lejos:.45,forzado:2.2,abre:.7,masa:0,eco:.22,nivel:-17.5},
  todos:{name:'Todos',voces:22,tono:6,retraso:.25,baile:.062,lejos:.7,forzado:3,abre:1,masa:4,eco:.38,nivel:-13}
});
const ECOS=[[.023,.8],[.041,-.65],[.067,.55],[.098,-.45],[.139,.36],[.187,-.28],[.241,.2]];
const ajusta=(l,db,n=l[0].length)=>{let m=0,e=0;for(const s of l)for(const v of s){m=Math.max(m,Math.abs(v));e+=v*v;}if(!m)return;const g=Math.min(.95/m,Math.pow(10,db/20)/Math.sqrt(e/l.length/n));for(const s of l)for(let i=0;i<s.length;i++)s[i]*=g;};
const GRANO=.03,CADA=.01;
export function remuestrea(datos,de,a){
  if(de===a)return Float32Array.from(datos);
  const n=Math.floor(datos.length*a/de),b=new Float32Array(n),p=de/a;let f=datos;
  if(p>1){const g=[filtro('graves',a*.42,.54,de),filtro('graves',a*.42,1.31,de)];f=new Float32Array(datos.length);for(let i=0;i<f.length;i++)f[i]=g[1](g[0](datos[i]));}
  for(let i=0;i<n;i++){const x=i*p,j=Math.floor(x),u=x-j;b[i]=f[j]*(1-u)+(f[j+1]??f[j])*u;}return b;
}
export function limpia(datos,sr){
  const b=remuestrea(datos,sr,SRG),alto=filtro('agudos',110,.7,SRG),k=Math.round(CADA*SRG),n=Math.floor(b.length/k);
  for(let i=0;i<b.length;i++)b[i]=alto(b[i]);
  const e=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=i*k;j<(i+1)*k;j++)s+=b[j]*b[j];e[i]=Math.sqrt(s/k);}
  const orden=Float32Array.from(e).sort(),fuerte=orden[Math.floor(n*.95)]||0,fondo=orden[Math.floor(n*.1)]||0;if(fuerte<.004)return null;
  const corte=Math.min(fuerte*.35,Math.max(fuerte*.07,fondo*2.5)),habla=i=>e[i]>corte&&e[i+1]>corte&&e[i+2]>corte;
  let a=0,z=n-3;while(a<n-3&&!habla(a))a++;while(z>a&&!habla(z))z--;
  const ini=Math.max(0,a-4),fin=Math.min(n,z+14);if((z-a)*CADA<.3)return null;
  const s=b.slice(ini*k,Math.min(fin*k,ini*k+TOPE*SRG)),borde=Math.round(.012*SRG);let g=1;
  for(let i=0;i<s.length;i++){const q=e[Math.min(n-1,ini+Math.floor(i/k))],m=Math.min(1,(q/(corte*.8))**2);g+=(m-g)*(m>g?.01:.0012);s[i]*=g*Math.min(1,i/borde,(s.length-1-i)/borde);}
  return {sr:SRG,datos:nivela(s)};
}
export const largo=grabada=>Math.max(2,Math.ceil((grabada.datos.length/grabada.sr+.12)/(4*PASO)))*4*PASO;
function clona(fuente,sale,{r,tono=0,retraso=0,baile=0,volumen=1,pan=0,brillo=6000,forzado=1.5,respira=.3,sr=SRG}){
  const W=Math.round(GRANO*sr/2)*2,H=W/2,busca=Math.round(.0075*sr),n=fuente.length,L=sale[0],R=sale[1],p=Math.pow(2,tono/12),vib=entre(r,.25,.5),fase=r()*6,nudos=Math.ceil(n/sr/.45)+3,va=[],ga=[];
  for(let i=0;i<nudos;i++){va.push(i?(r()+r()-1)*baile:0);ga.push(1-respira*r()*r()*1.6);}
  const curva=(l,t)=>{const x=Math.max(0,Math.min(nudos-1.001,t/.45)),i=Math.floor(x),u=x-i,v=u*u*(3-2*u);return l[i]*(1-v)+l[i+1]*v;};
  const lee=x=>{const i=Math.floor(x);if(i<0||i>=n-1)return 0;const u=x-i;return fuente[i]*(1-u)+fuente[i+1]*u;};
  const tapa=filtro('graves',brillo,.6,sr),cuerpo=filtro('agudos',entre(r,130,260),.7,sr),izq=Math.cos((pan+1)*Math.PI/4)*volumen,der=Math.sin((pan+1)*Math.PI/4)*volumen,suma=1/Math.tanh(forzado);
  const linea=new Float32Array(n+W*2);let sigue=null;
  for(let q=-H;q<n+H;q+=H){
    const t=(q+H)/sr,f=p*(1+.012*Math.sin(6.283*vib*t+fase)),ideal=q+H+curva(va,t)*sr;let mejor=ideal;
    if(sigue!==null){
      let max=-1e9;for(let d=-busca;d<=busca;d+=6){let c=0,e=1e-6;for(let j=-H;j<0;j+=8){const x=lee(ideal+d+j*f);c+=x*lee(sigue+j*f);e+=x*x;}const v=c/Math.sqrt(e);if(v>max){max=v;mejor=ideal+d;}}
    }
    for(let j=0;j<W;j++){const i=q+j+W;if(i<0||i>=linea.length)continue;linea[i]+=lee(mejor+(j-H)*f)*(.5-.5*Math.cos(6.28318530718*j/W));}
    sigue=mejor+H*f;
  }
  const salto=Math.round(retraso*sr)-W;for(let i=0;i<linea.length;i++){const k=i+salto;if(k<0||k>=L.length)continue;const x=cuerpo(tapa(Math.tanh(linea[i]*forzado)*suma))*curva(ga,(i-W)/sr);L[k]+=x*izq;R[k]+=x*der;}
}
export function gentio(grabada,nivel='todos',semilla=1){
  const {datos,sr}=grabada,q=NIVELES[nivel],dur=largo(grabada),n=Math.round(dur*sr),cola=Math.round(COLA*sr),L=new Float32Array(n+cola),R=new Float32Array(L.length),partes=[];
  if(!q){partes.push(()=>{const m=Math.min(n,datos.length),borde=.14*sr;for(let i=0;i<m;i++)L[i]=R[i]=Math.tanh(datos[i]*1.3)*Math.min(1,(m-i)/borde);aire(L,sr,AIRE.una);aire(R,sr,AIRE.una,1);ajusta([L,R],-13.5,n);});return {sr,dur,canales:[L,R],partes};}
  const r=azar(semilla*131+q.voces),cerca=[new Float32Array(n+cola),new Float32Array(n+cola)];
  for(let i=0;i<q.voces;i++){
    const u=(i+.5)/q.voces,lejos=i<3?0:q.lejos*r(),primera=i===0,o={r:azar(semilla*977+i*53+q.voces),tono:primera?0:((i*7)%q.voces/(q.voces-1)*2-1)*q.tono+entre(r,-1.1,1.1),retraso:primera?.012:.004+q.retraso*Math.abs(r()+r()-1)*1.5+lejos*.05,baile:q.baile,volumen:entre(r,.6,1)*(1-lejos*.55),pan:(i%2?1:-1)*q.abre*u,brillo:entre(r,5200,8600)*(1-lejos*.6),forzado:q.forzado*entre(r,.7,1.3),respira:primera?.1:.45};
    partes.push(()=>clona(datos,cerca,o));
  }
  const masa=[new Float32Array(n+cola),new Float32Array(n+cola)];let mono=null;
  for(let i=0;i<q.masa;i++){
    const o={r:azar(semilla*389+i*71),tono:[-1.4,.9,-.5,1.7][i%4],retraso:.07+.065*i,baile:q.baile*1.3,volumen:.62-.07*i,pan:[-.8,.8,-.35,.35][i%4],brillo:3600-520*i,forzado:1.4,respira:.2};
    partes.push(()=>{if(!mono){mono=new Float32Array(n);for(let k=0;k<n;k++)mono[k]=cerca[0][k]+cerca[1][k];nivela(mono);}clona(mono,masa,o);});
  }
  if(nivel==='pocos')partes.push(()=>{[L,R].forEach((s,c)=>{s.set(cerca[c]);aire(s,sr,AIRE.pocas,c);});ajusta([L,R],q.nivel,n);});else partes.push(()=>{
    let a=0,b=0;for(let i=0;i<n+cola;i++){a=Math.max(a,Math.abs(cerca[0][i]),Math.abs(cerca[1][i]));b=Math.max(b,Math.abs(masa[0][i]),Math.abs(masa[1][i]));}
    const junta=b?a/b*.75:0,toques=ECOS.map(([d,g])=>[Math.round(d*sr),g*q.eco]);
    [L,R].forEach((s,c)=>{const x=cerca[c],y=masa[c],m=new Float32Array(n+cola);for(let i=0;i<n+cola;i++)m[i]=x[i]+y[i]*junta;
      for(let i=0;i<n+cola;i++){let e=0;for(const [d,g] of toques)e+=(m[i-d-c*11]||0)*g;s[i]=m[i]+e;}});
    let m=0,e=0;for(let i=0;i<n+cola;i++){m=Math.max(m,Math.abs(L[i]),Math.abs(R[i]));e+=L[i]*L[i]+R[i]*R[i];}
    const fuerza=Math.min(q.forzado/m,q.forzado*.17/Math.sqrt(e/n/2));for(const s of [L,R])for(let i=0;i<n+cola;i++)s[i]=Math.tanh(s[i]*fuerza);aire(L,sr,AIRE.multitud);aire(R,sr,AIRE.multitud,1);ajusta([L,R],q.nivel,n);
  });
  return {sr,dur,canales:[L,R],partes};
}
