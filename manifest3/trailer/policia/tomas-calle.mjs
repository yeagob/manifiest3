const CORTO={dpr:2,lejos:110,alcance:90},LARGO={dpr:2,lejos:260,alcance:200};
const base="dir.solo();qa.v.limpio=true;window.ojo=(x,y,ang,campo,alto,sube)=>dir.vuela('nadie',x,y,ang,campo,alto,sube,{dron:true});";
const vacia="qa.s.npcs=[];qa.s.objects=[];qa.s.cars=[];qa.s.people=qa.s.people.filter(p=>p.role==='mani');";
const fijo="window.fijo=(c,x,y,modo='linea',d=-1,v=0)=>{for(const [k,q] of Object.entries({x,ox:x,y,oy:y,mode:modo,dir:d,v,walk:0,golpe:0}))Object.defineProperty(c,k,{get:()=>q,set(){},enumerable:true,configurable:true});};";
const destapa="window.destapa=id=>{const k='~'+id,P=Map.prototype,lee=P.get,pone=P.set;P.get=function(q){if(q!==k)return lee.call(this,q);P.get=lee;Object.defineProperty(Object.prototype,'descubierta',{value:true,configurable:true});return undefined;};P.set=function(q,w){if(q===k){delete Object.prototype.descubierta;P.set=pone;}return pone.call(this,q,w);};};";
const sinPalos="{const c=dir.cabeza();for(const p of qa.s.people)if(p.role==='mani'&&p.x>c-3.4){p.items=p.items.filter(k=>k!=='pancarta'&&k!=='bandera');p.raised=false;}}";
const sitios={ruiz:'delante',soto:'reserva',vidal:'reserva',luna:'reserva',pena:'reserva'};
const turno=`{const L=${JSON.stringify(sitios)};qa.hacer('desplegar',{grupos:qa.s.mando.plan.grupos.map(g=>({...g,lugar:L[g.id]}))});qa.turno.menu('empieza');}`;
const marcha=(gente=0)=>base+"qa.s.cops=[];qa.s.vans=[];qa.s.objects=[];qa.s.npcs=[];qa.s.people=qa.s.people.filter(p=>p.role==='mani');"+(gente?`{let n=0;qa.s.people=qa.s.people.filter(p=>p.role!=='mani'||n++<${gente});}`:'')+"dir.canta();dir.anda();dir.corre(2);dir.canta();"+sinPalos;
const retrato=(id,otros,modo,furgon='')=>({dur:2.3,mision:'turno',toma:CORTO,
  prep:base+vacia+turno+fijo+destapa+`destapa('${id}');TOMA.cara={${id}:''};{const s=qa.s,de=q=>s.cops.find(c=>c.id===q);fijo(de('${id}'),84.6,3.2,'mando');${JSON.stringify(otros)}.forEach((q,i)=>fijo(de(q),86+i%2*.25,[1.3,2.15,4.05][i],'${modo}'));s.cops=s.cops.filter(c=>${JSON.stringify([id,...otros])}.includes(c.id));s.vans=s.vans.filter(v=>v.tipo==='${furgon}').slice(0,1);for(const v of s.vans){delete v.off;v.x=93;v.y=4.6;v.dir=-1;v.luces=true;}}ojo(81.85,2.65,0,.8,-.02,-.17);dir.corre(1)`,
  cada:"ojo(mez(81.85,82.15,u),mez(2.65,2.72,u),0,.8,-.02,-.17)"});
export const CALLE={
  fachada:{dur:3.3,mision:'gatos',toma:CORTO,prep:base+"qa.s.cops=[];qa.s.npcs=[];qa.s.objects=[];dir.aparta([]);dir.despeja();{const l=qa.s.people.filter(p=>p.role==='mani'&&!p.kid),q=[[4.6,1.5,1],[5.7,.9,1],[7.1,1.3,1],[8.1,.8,-1],[9.4,1.4,-1],[10.6,.9,-1],[11.8,1.6,-1]];l.slice(0,q.length).forEach((p,i)=>{dir.pon(p.id,...q[i]);p.items=p.items.filter(k=>k!=='pancarta'&&k!=='bandera');});}dir.mira(8.7,.92,.1);dir.corre(1)",
    cada:"dir.mira(mez(8.7,8.5,u),mez(.92,1.06,suave(u)),.1)"},
  sola:{dur:3.3,mision:'turno',toma:CORTO,prep:base+vacia+turno+fijo+"qa.s.vans=[];qa.s.cops=qa.s.cops.filter(c=>c.equipo==='ruiz');qa.s.cops.forEach((c,i)=>fijo(c,86,.95+i*.9));ojo(77,3.2,0,1.05,0,-.7);dir.corre(1)",
    cada:"ojo(mez(77,80.4,suave(u)),3.2,0,1.05,0,mez(-.6,-.75,u))"},
  treinta:{dur:2.3,mision:'papel',toma:CORTO,prep:marcha(30),
    cada:"ojo(dir.cabeza()+mez(14.2,12.2,u),3.2,Math.PI,1.05,mez(-.2,-.17,u),mez(4.2,3.4,u))"},
  sesenta:{dur:2.5,mision:'compas',toma:CORTO,prep:marcha(),
    cada:"ojo(dir.cabeza()+mez(10.7,9.2,u),3.2,Math.PI,1.05,-.12,mez(2.1,1.6,u))"},
  cien:{dur:2.9,mision:'cordon',toma:CORTO,prep:marcha(),
    cada:"ojo(dir.cabeza()+mez(8.2,6.4,u),3.2,Math.PI,1.05,-.08,mez(1.5,1,u))"},
  sonia:retrato('m4',['m0','m1','m2'],'linea'),
  tomas:retrato('m3',['m6','m7','m8'],'linea','antidisturbios'),
  sergio:retrato('m14',['m12','m13','m15'],'mando','furgon'),
  llegada:{dur:3.8,mision:'desalojo',toma:{...CORTO,inversa:true},prep:base+fijo+"qa.s.objects=[];qa.s.npcs=[];dir.despeja();{const s=qa.s;s.cops=s.cops.slice(0,8);s.vans=[['antidisturbios',.8],['celular',3.2]].map(([tipo,y],i)=>({id:'p'+i,tipo,x:80+i*2.6,y,dir:-1,luces:true}));}window.entra=u=>{const k=1-(1-Math.min(1,u*1.12))**1.7;qa.s.cops.forEach((c,i)=>fijo(c,mez(70.5,62.8,k)+i%2*.25,.9+i*.64,k<1?'mando':'linea',-1,k<1?3:0));qa.s.vans.forEach((v,i)=>{v.x=mez(80,67.4,k)+i*2.6;});};entra(0);dir.mira(63,.72,.08);dir.corre(1)",
    cada:"entra(u);dir.mira(mez(63,62.4,suave(u)),mez(.72,.78,suave(u)),.08)"},
  barricada:{dur:3.3,mision:'desalojo',toma:CORTO,prep:base+fijo+"qa.s.npcs=[];qa.s.vans=[];dir.despeja();{const s=qa.s;qa.hacer('controlar','leo');const p=dir.pon('leo',58.2,3.3,1),o=s.objects.find(o=>o.k==='contenedor');p.stay=false;p.items=[];p.empuja=s.objects.indexOf(o)+1;o.por='leo';o.lado=1;o.x=59.7;o.y=3.3;window.oo=o;window.pp=p;s.objects.forEach(q=>{if(q.k==='escombros'){q.x=61.3;q.y=1.9;}if(q.k==='pales'){q.x=61.2;q.y=4.7;}});for(const q of s.people)if(q!==p&&q.x>57.4)q.x=q.ox=57.2;s.people=s.people.filter(q=>!q.kid);s.cops=s.cops.slice(0,2);s.cops.forEach((c,i)=>fijo(c,64.6,i?4.2:2.4));}dir.canta();ojo(67,3.3,Math.PI,1.1,-.07,.3);dir.corre(1)",
    cada:"pp.x=pp.ox=mez(58.2,59.8,suave(u));pp.y=pp.oy=3.3;pp.v=1;oo.x=pp.x+1.5;oo.y=3.3;ojo(mez(67.1,66.8,u),3.3,Math.PI,1.1,-.07,mez(.35,.25,u))"},
  revela:{dur:8.3,mision:'grande',toma:LARGO,prep:base+fijo+"qa.s.cops=qa.s.cops.slice(-7);qa.s.vans=[];qa.s.objects=[];qa.s.npcs=[];qa.s.people=qa.s.people.filter(p=>p.role==='mani');dir.canta();dir.anda();dir.corre(2);dir.canta();"+sinPalos+"window.xl=dir.cabeza()+15;qa.s.cops.forEach((c,i)=>fijo(c,xl,.8+i*.77));ojo(xl+2.4,3.1,Math.PI,1.15,0,-.2);dir.corre(.3)",
    cada:"{const k=Math.pow(suave(Math.min(1,u*1.06)),1.15);ojo(xl+mez(2.4,13.5,k),3.1,Math.PI,1.15,mez(0,-.226,k),mez(-.2,5.7,k));}"}
};
