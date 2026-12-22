import {MAP} from './route.js';
import {buildCivicScene} from './civic.js';
import * as T from 'three';
import {Batch,disc,sign,spriteMap,seeded,paletteChoice as pick} from './geometry.js';
const brick=['#d98a62','#e6ce9d','#eeae76','#aa655b','#e6bb85','#76a39a','#c87754','#edcf9f'];
const shutters=['#386b68','#21585d','#71464a','#566b73','#43575d','#547a6a'];
const stores=['EL FARO','CINE LUZ','CAFÉ SUR','LIBRERÍA','PAPELERÍA','CASA SOL','LA TINTA','TEATRO','PANADERÍA','IMPRENTA','TIPOS','LA VOZ'];
const paints=['#af4234','#1d6664','#525044','#2d5865','#b35339','#bc7640'];
const stone='#f4ddaf', cream='#fff0cd', iron='#274651', gold='#f5b646', sea='#2e7d79', vermilion='#e84237';
export function buildCity(scene){
 const r=seeded(1914),city=new T.Group();scene.add(city);
 const b=new Batch(city),ground=new Batch(city);
 const road='#7b8384',walk='#c4b397',pave='#d2bf9e';
 // Sidewalk, central causeway and squares.
 ground.box(0,-.35,24,240,.55,305,walk);
 ground.box(0,-.064,24,32,.11,194,pave);
 ground.box(0,-.056,21.5,11.8,.11,127,road);
 for(let z=-41;z<=84;z+=2.35){
  if(MAP.crossings.some(k=>Math.abs(k-z)<4.5))continue;
  ground.box(0,.006,z,.09,.015,1.3,'#ebd7aa');
  for(const s of [-1,1])ground.box(s*5.45,.006,z,.1,.015,2.4,'#e1cfa7');
 }
 for(const s of [-1,1]){
  for(let z=-62;z<=106;z+=1.8){
   if(MAP.crossings.some(k=>Math.abs(k-z)<4))continue;
   if(z>-41.5&&z<84)ground.box(s*6,.032,z,.31,.095,1.72,'#e1cfab');
   for(let i=0;i<3;i++)ground.box(s*(7.2+i*2.35),-.017,z,2.31,.04,1.76,pick(['#cdbb9c','#cab797','#d1bf9f','#c4b191'],r));
  }
  for(const z of MAP.crossings){
   ground.box(s*24,-.042,z,48,.09,7.35,road);
   for(let x=6;x<44;x+=3)ground.box(s*x,.008,z,1.5,.008,.09,'#e4d6ab');
   for(let k=0;k<8;k++)ground.box(s*7.7,.014,z-3+k*.87,2.85,.012,.43,'#fff0c8');
   for(let k=0;k<6;k++)ground.box(s*(.55+k*.87),.014,z+Math.sign(z)*4.84,.49,.012,2.15,'#f5e5bd');
  }
 }
 for(const z of [93,-49,55]){
  for(let i=0;i<60;i++){
   const x=(r()-.5)*25,zz=z+(r()-.5)*12;
   ground.box(x,.005,zz,r()*.51+.22,.013,.07,pick(['#ead5ae','#c5ac8e','#bfa88a'],r));
  }
  for(let j=0;j<4;j++)for(const s of [-1,1])ground.box((j-1.5)*5,.008,z+s*6.2,4.91,.013,.12,'#e9d4ad');
 }
 // Glazed shopfronts and layered balcony facades.
 function building(side,z,width,id,offset=0){
  const x=side*(15.6+offset),floors=3+Math.floor(r()*3),h=4.2+floors*3.13;
  const wall=brick[(id+3)%brick.length],trim=pick(shutters,r),shade=pick(paints,r);
  const local=(u,y,v,w,hh,d,col,rz=0)=>b.box(x+side*u,y,z+v,w,hh,d,col,0,0,rz*side);
  local(4.5,h*.5,0,9,h,width,wall);local(.19,1.9,0,1.15,3.8,width-.2,'#d7c09a');
  local(0,3.85,0,1.65,.32,width+.14,stone);local(0,4.19,0,1.25,.12,width+.06,trim);
  local(0,h,0,1.65,.32,width+.3,stone);local(0,h+.34,0,1.3,.24,width+.14,wall);
  local(4.2,h+.72,0,8.8,.65,width-.3,'#925748');
  local(4.4,h+1.12,-width*.26,1.4,1.68,1.25,wall);
  local(4.4,h+2,-width*.26,1.6,.24,1.44,'#704540');
  local(2.5,h+1.3,width*.31,.07,2.4,.07,iron);local(2.5,h+2,width*.31,.06,.04,1.4,iron);
  const cols=Math.floor(width/2.5);
  for(let j=0;j<cols;j++){
   const v=width*((j+.5)/cols-.5);
   local(-.42,1.54,v,.11,2.91,width/cols-.29,'#31535a');
   local(-.5,1.48,v,.1,2.55,.085,'#72878a');local(-.55,2,v,.1,.08,width/cols-.3,'#9b9d88');
   for(let k=0;k<floors;k++){
    const yy=5.84+k*3.13;
    local(-.06,yy,v,.27,2.01,1.51,stone);
    local(-.24,yy,v,.14,1.78,1.26,pick(['#38555f','#27515a','#496267','#687a75','#9c9475'],r));
    local(-.32,yy,v,.06,1.72,.075,stone);local(-.32,yy+.32,v,.06,.077,1.23,stone);
    if(k<3){
     local(-.3,yy-.99,v,.64,.18,1.74,cream);
     for(const edge of [-1,1])local(-.23,yy,v+edge*.87,.17,1.82,.31,trim);
     if((id+k+j)%3!==0){
      local(-.65,yy-.85,v,.86,.14,1.93,stone);
      local(-.99,yy-.3,v,.06,.069,1.92,iron);
      for(let m=-2;m<=2;m++)local(-.99,yy-.57,v+m*.43,.045,.58,.055,iron);
      if(r()>.55){local(-.81,yy-.49,v,.37,.31,.79,'#ad5543');local(-.82,yy-.28,v,.42,.26,.88,'#53774e');}
     }
    }
   }
  }
  for(let j=0;j<9;j++){
   const v=width*((j+.5)/9-.5);
   local(-1.04,2.95,v,1.52,.12,width/9+.01,j%2?cream:shade,.24);
   local(-1.75,2.67,v,.1,.27,width/9+.01,j%2?cream:shade);
  }
  sign(city,stores[id%stores.length],x-side*.94,3.68,z,Math.min(width-.8,6),.84,shade,cream,-side*Math.PI/2);
 }
 let id=0;
 for(const side of [-1,1]){
  for(const [south,north] of [[-65,-33],[-25,12],[20,75],[83,111]]){
   const count=Math.ceil((north-south)/11),width=(north-south)/count;
   for(let j=0;j<count;j++)building(side,south+width*(j+.5),width,id++);
  }
  for(let k=0;k<15;k++){
   const z=-71+k*14,h=12+r()*16,x=side*(28+Math.floor(r()*11));b.box(x,h/2,z,12,h,12,pick(brick,r));b.box(x,h+.1,z,12.7,.4,12.7,stone);
   for(let j=0;j<5;j++)b.box(x-side*6.21,4+j*3,z,.43,.9,11.34,trimCalm(j));
  }
 }
 function trimCalm(j){return j%2?'#7b8985':'#818282';}
 // Civic hall. Broader, brighter and more ordered than its neighbours.
 const hall=-62;
 b.box(0,6.35,hall-3,27,12.7,7,'#cea87a');
 b.box(0,6.9,hall+.18,24.5,11.4,.74,'#e6c690');
 for(let i=0;i<5;i++)b.box(0,.12+i*.19,hall+2-i*.33,21.5-i*.45,.24,3.65-i*.24,'#ecd7ad');
 for(let i=-5;i<=5;i++){
  const x=i*2.35;
  b.box(x,3.15,hall+.7,1.4,4,.3,iron);b.box(x,8.2,hall+.7,1.3,2.9,.26,'#2d565d');
  b.box(x,8.2,hall+.88,.085,2.85,.09,stone);b.box(x,8.4,hall+.86,1.28,.09,.09,stone);
  if(i>=-4&&i<=4){b.cyl(x,5.15,hall+1.98,.83,8.3,.83,stone);
   for(const y of [1.32,8.96])b.box(x,y,hall+1.98,1.08,.46,1.08,cream);}
 }
 b.box(0,9.71,hall+1.46,22,.95,3.5,stone);
 b.box(0,10.22,hall+1.46,22.64,.21,3.8,cream);
 b.box(0,12.86,hall-.2,27.7,.49,2.2,cream);
 b.push('roof',0,12.05,hall+1.36,22.6,3.8,4.5,'#c5986b');
 b.box(0,13.2,hall-3,5.2,5.9,5.3,'#e1bd89');
 b.push('roof',0,17.42,hall-3,6.5,3.25,6.5,'#516461');
 b.cyl(0,19.5,hall-3,.12,3,.12,iron);
 b.box(1.15,20.35,hall-3,2.2,1.18,.15,vermilion);
 sign(city,'AYUNTAMIENTO DE SAN TELMO',0,9.65,hall+3.26,14.4,.87,'#28615d','#ffe7aa');
 for(const s of [-1,1]){
  b.box(s*8.15,6.53,hall+2.55,1.65,6,.12,'#b64435');
  b.box(s*8.15,4.02,hall+2.65,1.68,.22,.11,gold);
  b.box(s*8.15,4.48,hall+2.65,1.68,.12,.11,gold);
  b.box(s*8.15,6.88,hall+2.67,.61,.61,.14,cream,0,0,Math.PI/4);
 }
 const clock=spriteMap(192,192,(c,w,h)=>{
  c.translate(w/2,h/2);c.fillStyle=iron;c.beginPath();c.arc(0,0,94,0,7);c.fill();c.fillStyle=stone;c.beginPath();c.arc(0,0,84,0,7);c.fill();
  c.fillStyle=iron;for(let i=0;i<12;i++){c.fillRect(-3,-74,6,14);c.rotate(Math.PI/6);}c.fillRect(-4,-53,8,56);c.rotate(2.05);c.fillRect(-4,-40,8,44);
 });
 const time=new T.Mesh(new T.PlaneGeometry(2.37,2.37),new T.MeshBasicMaterial({map:clock,transparent:true}));time.position.set(0,14.7,hall-.28);city.add(time);
 // Functional urban furniture outside navigable bounds.
 function tree(x,z,h=1){
  const y=4.65*h;b.cyl(x,y*.46,z,.42*h,y,.42*h,'#7c523e');
  ground.box(x,.025,z,1.35,.055,1.35,'#9a805d');
  for(let j=-1;j<2;j++){
   b.cyl(x+j*.33,y*.75,z,.17,1.8,.17,'#6e5140',0,0,-.63*j);
   b.push('leaf',x+j*1.01*h,y+Math.sin(j*4+z)*.59,z+Math.cos(j*2.6+z)*.89,h*(2.5+r()),h*(2.55+r()),h*(2.45+r()),pick(['#518465','#798f53','#4e8d70','#aec266','#91ab54'],r),r()*2,r()*.3);
  }
 }
 function lamp(x,z){b.cyl(x,2.36,z,.114,4.72,.114,iron);b.cyl(x,.47,z,.26,.94,.26,iron);b.cyl(x,4.7,z,.72,.15,.72,iron);b.box(x,5.05,z,.39,.57,.39,'#ffe9a8');b.push('roof',x,5.56,z,.9,.52,.9,iron);}
 for(const s of [-1,1]){
  for(const z of [-54,-45,-36,-23,-7,4,23,31,42,62,70,88,96,103])tree(s*(12.96+r()),z+r()*.4,.79+r()*.35);
  for(const z of [-52,-40,-20,-2,9,27,42,67,84,98])lamp(s*11.96,z);
  for(const z of [-52.9,-44.7,-3.3,65,87.6,94.45]){
   b.box(s*12.7,.61,z,1,.14,2.7,'#8e5942');b.box(s*13.12,1.02,z,.15,.64,2.7,'#a5694c');
   for(const j of [-1,1])b.box(s*12.9,.33,z+j,.63,.54,.11,iron);
  }
  for(const z of [-42,-16.3,-5,10,61,72,86]){
   const x=s*13.2;b.box(x,1.6,z,.6,3.15,1.15,iron);sign(city,'LA|VOZ',x-s*.34,1.86,z,1.04,1.89,vermilion,cream,-s*Math.PI/2);
  }
 }
 // Small banners across the avenue.
 for(const z of [86,65,41.4,28,-5,-37]){
  for(let j=0;j<26;j++){
   const x=-12.5+j, yy=6.72+x*x*.012;
   b.box(x,yy,z,1.03,.033,.036,iron,0,0,.024*x);
   if(j%2===0)b.box(x,yy-.36,z,.69,.69,.04,pick([gold,cream,sea,vermilion],r),0,0,.79);
  }
 }
 // Civic square inlaid goal; no large opaque UI plane over the street.
 for(const s of [-1,1]){
  ground.box(0,.026,-49+s*7,20.55,.018,.19,'#efaf43');
  ground.box(s*10.25,.026,-49,.21,.018,14,'#efaf43');
  for(const z of [-42.45,-55.55])ground.box(s*9.85,.04,z,.52,.025,.5,'#fff3b7');
 }
 const zone=disc(city,'ring',gold,.75);zone.position.set(0,.047,-49.6);zone.scale.set(8,1,8);
 // Sunken fountain: the two lanes genuinely diverge around an obstacle.
 const z=MAP.bandstand;
 b.cyl(0,.15,z,7.92,.34,7.92,'#c99d6d');
 b.cyl(0,.43,z,7.29,.37,7.29,'#e1c79e');
 b.cyl(0,.635,z,6.65,.085,6.65,'#58a1a1');
 b.cyl(0,1.1,z,1.46,1.04,1.46,stone);
 b.cyl(0,1.66,z,3.27,.23,3.27,'#ebd4b0');
 b.cyl(0,1.8,z,2.95,.12,2.95,'#58a1a1');
 for(let i=0;i<10;i++){
  const a=i/10*Math.PI*2;
  b.cyl(Math.sin(a)*1.59,1.14,z+Math.cos(a)*1.59,.096,1.05,.096,'#74c7c3');
 }
 const routeColors=['#17655d','#db4a32'];
 for(const side of [-1,1]){
  const paint=routeColors[side===1?1:0];
  for(let j=0;j<3;j++){
   const k=30+j*6;
   b.box(side*13.4,.62,k,2.82,1.21,4.6,'#ac7657');
   for(let l=-3;l<=3;l++){
    b.box(side*13.46,2.98,k+l*.73,3.53,.14,.735,l%2===0?paint:cream,0,0,.13*side);
    b.box(side*11.72,2.56,k+l*.73,.12,.43,.735,l%2===0?paint:cream);
    b.box(side*12.64,1.48,k+l*.56,.6,r()*.51+.22,.47,pick([gold,cream,paint],r));
   }
   for(const a of [-1,1]) b.box(side*12.2,1.86,k+a*2.35,.078,2.25,.078,iron);
  }
  sign(city,side<0?'FERIA DEL LIBRO':'MÚSICA EN VIVO',side*13.48,3.63,z,5.6,.89,paint,cream,-side*Math.PI/2);
  for(const zz of [47,24,6,-23,-37]){
   for(const xx of [-1,1])ground.box(side*6.9+xx*.36,.046,zz,.21,.03,1.21,'#efd291',-.68*xx);
  }
 }
 // The starting point is a specific workshop, not a generic shop.
 sign(city,'IMPRENTA DEL BARRIO',-13.42,3.85,92,7.9,.97,'#ae3029',cream,Math.PI/2);
 ground.bake(false);
 b.bake(true);
 const civic=buildCivicScene(scene);
 return {update(s,dt,t){
   zone.material.opacity=.48+.22*Math.sin(t*2);
   zone.scale.setScalar(7.5+.45*Math.sin(t*2));zone.scale.y=1;
   civic.update(s,dt,t);
 }};
}