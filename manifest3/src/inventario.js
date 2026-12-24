import {OBJETOS,PELIGROSOS,compartible,dotacionDe} from './objetos.js';
import {get,lead,gap,able,holds,has,block,rnd,pick,clamp,log,say,bump,deed,grupo,dar,queda,gastar} from './nucleo.js';
export const LIMITE=4;
export const PIEDRAS=4;
export const ALCANCE=4;
export const carga=p=>p.items.filter(compartible).length;
const nombre=k=>OBJETOS[k].name.toLowerCase();
export function noCabe(s,k,p){
  if(p.kid&&PELIGROSOS.includes(k))return 'Es peligroso para una criatura';
  const b=block(s,p.b);if(b&&!s.desalojo&&p.id!==s.ctrl&&dotacionDe(b.kind,b.id).nunca.includes(k))return 'En su bloque nadie quiere llevar eso';
  if(holds(p,k))return OBJETOS[k].uses?(k==='piedra'&&queda(p,k)>=PIEDRAS?'No puede cargar con más piedras':''):'Ya lleva uno igual';
  return carga(p)>=LIMITE?'No le cabe nada más':'';
}
export function noPasa(s,k,p,a=lead(s)){
  if(!a||!OBJETOS[k]||!holds(a,k))return 'No lo llevas';
  if(!compartible(k))return 'Es personal y no se presta';
  if(!able(a))return 'Ahora no puedes';
  if(!p||p===a||p.role!=='mani'||!able(p))return 'Ahora no puede cogerlo';
  if(gap(a,p)>ALCANCE)return 'Está demasiado lejos';
  return noCabe(s,k,p);
}
function quitar(p,k){
  p.items=p.items.filter(i=>i!==k);delete p.cant[k];
  if(!holds(p,'pancarta')&&!holds(p,'bandera'))p.raised=false;if(k==='musica'&&p.pose==='music')p.pose='';
}
export function pasar(s,k,id,a=lead(s)){
  const p=get(s,id);if(noPasa(s,k,p,a))return false;
  const n=OBJETOS[k].uses?queda(a,k):undefined;quitar(a,k);dar(p,k,n);deed(s,'pasar');say(s,p,pick(s,['Trae, me encargo.','Lo cuido.','¿Seguro? Vale.','Ya era hora.']),2.4);log(s,a.name+' le pasa a '+p.name+': '+nombre(k)+'.','join');return true;
}
export const cercanos=(s,k,a=lead(s))=>{if(!a)return [];const g=grupo(a);return s.people.filter(p=>!noPasa(s,k,p,a)).sort((p,q)=>(g.includes(q.id)-g.includes(p.id))||gap(a,p)-gap(a,q)).slice(0,4);};
export function soltar(s,k,p=lead(s)){
  if(!p||!OBJETOS[k]||!holds(p,k)||!compartible(k))return false;
  s.suelo=s.suelo||[];s.suelo.push({k,n:OBJETOS[k].uses?queda(p,k):0,x:p.x,y:p.y});if(s.suelo.length>40)s.suelo.shift();quitar(p,k);return true;
}
export function recogible(s,p=lead(s)){
  if(!p||!able(p))return null;
  const c=(s.suelo||[]).filter(o=>gap(o,p)<1.4&&!noCabe(s,o.k,p)).sort((a,b)=>gap(a,p)-gap(b,p))[0];
  if(c)return {k:'pick',p:c,objeto:c.k,label:'Coger: '+nombre(c.k)};
  if(p.id!==s.ctrl&&!has(p,'tapado')&&p.activism<70||noCabe(s,'piedra',p))return null;
  const o=s.objects.find(o=>o.k==='escombros'&&!o.bar&&Math.hypot(o.x-p.x,(o.y-p.y)*.8)<1.7);
  return o?{k:'pick',p:o,objeto:'piedra',label:'Coger una piedra'}:null;
}
export function recoger(s,p=lead(s)){
  const r=recogible(s,p);if(!r)return false;
  if(r.p.k==='escombros')dar(p,'piedra',1);else {s.suelo=s.suelo.filter(o=>o!==r.p);dar(p,r.objeto,OBJETOS[r.objeto].uses?r.p.n:undefined);}
  log(s,p.name+(r.objeto==='piedra'?' coge una piedra del suelo.':' recoge del suelo: '+nombre(r.objeto)+'.'),'');return true;
}
export function ficha(s,p=lead(s)){
  if(!p)return [];const mia=p===lead(s);
  return p.items.map(k=>{
    const o=OBJETOS[k],personal=!compartible(k),motivo=personal?'Es personal y no se presta':!mia?'Solo puede darlo quien manejas':!able(p)?'Ahora no puedes':cercanos(s,k,p).length?'':'No hay nadie cerca que pueda llevarlo';
    return {id:k,nombre:o.name,texto:o.text,quedan:o.uses?queda(p,k):null,personal,abre:k==='dni'?'dni':null,sePuedeDar:!motivo,motivo};
  });
}
const caido=(s,p)=>s.people.filter(q=>q!==p&&q.role==='mani'&&q.hurt&&!q.helped&&gap(q,p)<4).sort((a,b)=>gap(a,p)-gap(b,p))[0];
const flojos=(s,p)=>s.people.filter(q=>q!==p&&q.role==='mani'&&!q.hurt&&q.energy<45&&gap(q,p)<4);
const street=(s,p,r)=>s.people.filter(q=>q.role==='calle'&&gap(q,p)<r);
export const ACC_OBJETOS=[
  {id:'bocina',name:'Tocar la bocina',hint:'Un toque y mira todo el mundo.',who:(s,p)=>holds(p,'bocina'),can:s=>s.hornT>0?'Aún les pitan los oídos':'',pose:'grito',dur:.6,
    done(s,p){gastar(s,p,'bocina');s.hornT=5;s.horn=(s.horn||0)+1;const b=block(s,p.b);if(b)b.noise=Math.max(b.noise,6);for(const q of street(s,p,9))q.support=clamp(q.support+9,0,100);for(const c of s.cars)if(!c.honk&&Math.abs(c.x-p.x)<8&&rnd(s)<.35){c.honk=6;s.stats.honks++;deed(s,'pitada');}deed(s,'bocina');bump(s,'ambient',2);bump(s,'tension',2);}},
  {id:'botiquin',name:'Usar el botiquín',hint:'Levanta a quien ha caído y da aire a quien no puede más.',who:(s,p)=>!p.kid&&holds(p,'botiquin'),can:(s,p)=>caido(s,p)||flojos(s,p).length?'':'Nadie cerca lo necesita',pose:'talk',dur:1.4,
    done(s,p){
      const q=caido(s,p),l=flojos(s,p);if(!q&&!l.length)return;gastar(s,p,'botiquin');
      if(q){q.hurt=false;q.helped=true;q.energy=Math.max(60,q.energy);q.fear=10;q.ord='fila';s.stats.helped.push(q.id);bump(s,'ambient',3);say(s,q,'Gracias. Ya puedo andar.');log(s,p.name+' cura a '+q.name+'.','join');deed(s,'cuidar');}
      for(const f of l)f.energy=clamp(f.energy+30,0,100);if(l.length&&!q)log(s,l.length+(l.length>1?' personas recuperan':' persona recupera')+' el aliento.','');
    }}
];
