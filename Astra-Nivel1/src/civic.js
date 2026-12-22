// Civic staging: all officers, temporary props, paper and embers share a draw call.
// These are scene actors; no aiming, combat controls or simulated projectiles.
import * as T from 'three';
import {MAP, RULES, leader, clamp} from './route.js';
import {Batch, lit, shape, sign, spriteMap, seeded} from './geometry.js';

const navy='#243a52', ink='#142633', blue='#337396', ivory='#fff3cf';
const alert='#ed5b34', mint='#77c6ab', yellow='#f1c342';
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};

function cityProps(root){
  const b=new Batch(root);
  for(const z of MAP.crossings){
    for(const side of [-1,1]){
      const x=side*17.7;
      b.box(x,.95,z,2.4,1.36,5.25,navy);
      b.box(x,1.96,z+.11,2.36,1.12,4.76,ivory);
      b.box(x,2.52,z+.11,2.39,.16,4.78,ivory);
      b.box(x,1.84,z+2.52,2.18,.88,.13,'#355866');
      b.box(x,1.04,z+2.68,1.65,.32,.13,ink);
      for(const d of [-1,1]){
        b.box(x+d*.91,1.04,z+2.75,.34,.23,.09,ivory);
        b.box(x+d*1.2,1.96,z+1.67,.08,.78,1.09,'#395563');
        b.box(x+d*1.21,1.41,z,.07,.17,4.92,blue);
        b.cyl(x-side*1.22,.48,z+d*1.67,.89,.24,.89,'#263039',Math.PI/2,Math.PI/2);
        b.cyl(x-side*1.36,.48,z+d*1.67,.39,.07,.39,'#9babae',Math.PI/2,Math.PI/2);
      }
      b.box(x,2.72,z+1.7,1.73,.19,.4,blue);
      sign(root,'POLICÍA',x-side*1.23,1.88,z-.77,2.45,.58,ivory,navy,-side*Math.PI/2);
      for(let post=-3;post<=3;post++){
        b.box(side*13.97,.79,z+post,.13,1.54,.12,navy);
        b.box(side*13.92,.94,z+post,.28,.46,1,post%2?alert:ivory);
        b.box(side*13.96,.14,z+post,.68,.15,.39,navy);
      }
      sign(root,'CALLE CORTADA',side*13.71,1.77,z,4.5,.71,alert,ivory,-side*Math.PI/2);
    }
  }
  b.box(-12.2,2.22,MAP.mural,.39,4.6,11.3,'#9b6954');
  b.box(-12.08,4.54,MAP.mural,.79,.25,11.54,'#714840');
  b.box(12.96,.31,MAP.stand,2.56,.63,7.37,'#94644a');
  b.box(12.96,.69,MAP.stand,2.61,.12,7.54,'#cfb08b');
  b.bake(false);
}

function mural(root){
  const paint=(done)=>{
    const map=spriteMap(1024,398,(c,w,h)=>{
      c.fillStyle='#e2c9a5';c.fillRect(0,0,w,h);
      const rng=seeded(192);
      for(let r=0;r<11;r++){
        for(let q=-1;q<15;q++){
          c.fillStyle=rng()>.5?'#b59d8044':'#f9d9b866';
          c.fillRect((q+r%2*.5)*78,r*40,75,37);
        }
      }
      c.textBaseline='middle';c.textAlign='center';
      if(!done){
        c.fillStyle='#8c735a';c.font='58px Impact, Arial';
        c.fillText('MURO DE LA FERIA',w*.5,h*.43,w*.8);
        c.font='bold 23px Arial';c.fillText('SAN TELMO   /   01',w*.5,h*.6);return;
      }
      c.save();
      c.translate(w*.47,h*.51);
      c.rotate(-.05);
      c.lineCap='round';
      for(let i=0;i<20;i++){
        c.strokeStyle=i%3?'#1e5255':'#0b3e42';
        c.lineWidth=28+rng()*27;
        c.beginPath();c.moveTo(-400+rng()*85,-151+i*15);c.lineTo(339+rng()*110,-136+i*14);c.stroke();
      }
      for(let i=0;i<29;i++){
        const x=(rng()-.5)*760;
        c.fillStyle='#114247';c.fillRect(x,140,1+rng()*8,rng()*41);
      }
      c.fillStyle='#ffecc2';c.font='italic 139px Impact, Arial';
      c.fillText('LA TINTA',-37,-55,706);
      c.fillStyle='#ffbd48';c.font='italic 110px Impact, Arial';c.fillText('NO SE BORRA',0,62,685);
      c.translate(367,-44);c.rotate(.17);
      c.fillStyle='#e84932';
      for(let i=0;i<9;i++){c.fillRect(-6,-123,12,53);c.rotate(Math.PI*2/9);}
      c.beginPath();c.arc(0,0,53,0,Math.PI*2);c.fill();c.restore();
    });
    const panel=new T.Mesh(new T.PlaneGeometry(10.98,4.24),new T.MeshBasicMaterial({map}));
    panel.position.set(done?-11.91:-11.94,2.26,MAP.mural);
    panel.rotation.y=Math.PI/2;root.add(panel);return panel;
  };
  const blank=paint(false),work=paint(true);
  return s=>{blank.visible=!s.painted;work.visible=s.painted;};
}

function clouds(root){
  const map=spriteMap(128,128,(c,w)=>{
    const gradient=c.createRadialGradient(64,64,2,64,64,64);
    gradient.addColorStop(0,'rgba(255,255,255,.92)');
    gradient.addColorStop(.52,'rgba(255,255,255,.55)');
    gradient.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=gradient;c.fillRect(0,0,w,w);
  });
  const list=Array.from({length:24},()=>{
    const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,opacity:.25,depthWrite:false}));
    sprite.visible=false;
    root.add(sprite);
    return sprite;
  });
  return s=>{
    const f=s.time-s.fireAt, c=s.codaTime, fog=s.cinematic||s.resolved;
    for(let i=0;i<list.length;i++){
      const plane=list[i];
      if(fog&&c>1.55){
        const rise=ease((c-1.6-i%4*.19)*.45),drift=Math.sin(c*.63+i*.7);
        plane.position.set((i%8-3.5)*3.2+drift*1.8, .26+Math.sin(i*15)*.64+rise*1.38, -54+Math.floor(i/8)*6.45+c*.66+i%2);
        plane.scale.setScalar(7.5+rise*6.2+drift*1.9);
        plane.material.color.set(i%4===0?'#c3d2c8':'#e7e6d9');
        plane.material.opacity=rise*(.42+.065*drift)*(1-ease((c-6.5)/3)*.65);
      }else if(s.fire&&f<30&&i<7){
        const y=(f*.259+i/7)%1;
        plane.position.set(12.7+y*.8,1.5+y*6.6,MAP.stand+Math.sin(i*9+y)*1.46);
        plane.scale.setScalar(2+y*4);
        plane.material.color.set('#655456');
        plane.material.opacity=(1-y)*.48*ease(f*.8)*(1-ease((f-20)*.1));
      }else{
        plane.visible=false;
        continue;
      }
      plane.visible=plane.material.opacity>.006;
    }
  };
}

export function buildCivicScene(scene){
  const root=new T.Group();
  scene.add(root);
  cityProps(root);
  const drawWall=mural(root),drawHaze=clouds(root);
  const actor=new T.InstancedMesh(shape('box'),lit(),1700);
  actor.frustumCulled=false;
  actor.instanceMatrix.setUsage(T.DynamicDrawUsage);
  actor.receiveShadow=true;
  root.add(actor);
  const obj=new T.Object3D(),paints=new Map();
  function cube(x,y,z,w,h,d,color,rx=0,ry=0,rz=0){
    const i=actor.count++;
    obj.position.set(x,y,z);
    obj.rotation.set(rx,ry,rz,'YXZ');
    obj.scale.set(w,h,d);
    obj.updateMatrix();
    actor.setMatrixAt(i,obj.matrix);
    if(!paints.has(color))paints.set(color,new T.Color(color));
    actor.setColorAt(i,paints.get(color));
  }
  const skins=['#dda976','#93553e','#c37155','#f0b37f'];
  function officer(x,z,id,walk,gesture,turn=1){
    const face=skins[id%skins.length], k=walk*.32, offset=Math.abs(k)*.13;
    cube(x,.049,z,.78,.024,.44,'#73665b');
    for(const d of [-1,1]){
      cube(x+d*.126,.435,z+k*d*.21,.205,.74,.24,navy,k*d);
      cube(x+d*.126,.125+Math.max(0,k*d*.23),z+k*d*.55+.05*turn,.224,.182,.34,ink);
      cube(x+d*.337,1.076+offset+gesture*.04,z-.12*k*d,.17,.55,.222,navy,-k*d-gesture*turn*.93);
      cube(x+d*.337,.842+offset+gesture*.18,z-.29*k*d+.31*turn*gesture,.154,.158,.2,face);
      cube(x+d*.325,1.227+offset,z-.06*k*d,.186,.078,.24,'#c9dd91');
    }
    cube(x,1.09+offset,z,.53,.754,.38,navy);
    cube(x,.865+offset,z,.54,.105,.398,ink);
    cube(x,1.264+offset,z,.484,.089,.403,'#9cc3c9');
    cube(x+.136,1.162+offset,z+.21*turn,.093,.112,.025,yellow);
    cube(x,1.621+offset,z,.41,.423,.389,face);
    cube(x,1.81+offset,z,.467,.155,.453,navy);
    cube(x,1.758+offset,z+.213*turn,.47,.063,.22,ink);
    cube(x,1.644+offset,z-.174*turn,.422,.212,.077,ink);
    if(turn>0)for(const d of [-1,1])cube(x+d*.089,1.616+offset,z+.201,.042,.044,.024,ink);
  }

  return {update(s,dt,t){
    const a=leader(s), c=s.codaTime, open=s.route?ease(1-s.opening/RULES.opening):0;
    const angry=Math.max(0,1-(s.time-s.arguedAt)/2.4);
    actor.count=0;
    drawWall(s);drawHaze(s);
    // Administrative closures on the side streets; the first two are part of the escort.
    for(const z of MAP.crossings){
      for(const side of [-1,1]){
        officer(side*12.28,z+2.4,side+5,0,.25);
        officer(side*12.28,z-2.2,side+3,0,.1);
      }
    }
    for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const base=clamp(a.z-3.1+j*3.65,MAP.barrier+2.4+j*2.7,102);
        const pace=a.gait*Math.sin(a.walk*.86+j*1.6);
        officer(side*(7.95+j*.88-angry*1.6),base,j+4,pace,angry*.96,-1);
      }
    }
    // A solid line becomes two groups flanking the street in the story beat.
    for(let j=0;j<14;j++){
      const side=j<7?-1:1;
      const slot=j<7?6-j:j-7;
      const x=side*((.78+slot*1.58)*(1-open)+open*(10.3+(slot%2)*.79));
      const z=MAP.barrier+open*(slot-3)*1.21;
      officer(x,z,j,Math.sin(t*6+j)*Math.sin(open*Math.PI),angry+(1-open)*.22);
    }
    // A new line appears at the town hall after the quiet hold.
    const arrival=ease((c-.35)/3.7);
    if(s.cinematic||s.resolved){
      for(let j=0;j<15;j++){
        officer((j-7)*1.48,-58+arrival*5.5+(j%3)*.2,j+3,Math.sin(t*7+j)*Math.sin(arrival*Math.PI),arrival*.75);
      }
      if(c>2){
        for(let j=0;j<10;j++){
          const hit=ease((c-2-j*.12)*1.3);
          if(!hit) continue;
          const x=(j%5-2)*3.68+.46*Math.cos(j*2.5);
          const z=-50+Math.floor(j/5)*6.4+j%3;
          cube(x,.096+(1-hit)*1.45,z,1.1,.056,.69,j%2?alert:ivory,(1-hit)*1.2,j*.43);
          cube(x,.13+(1-hit)*1.45,z,.63,.036,.13,j%2?ivory:navy,(1-hit)*1.2,j*.43);
        }
      }
    }
    // A stage prop, never a person or building. After the scene a scorched shell remains.
    const elapsed=s.time-s.fireAt+1, burn=s.fire?ease(elapsed/4):0;
    for(let j=-3;j<=3;j++){
      const h=(1.74+.59*Math.sin(j+2))*(1-burn*.77);
      cube(12.7,.76+h*.5,MAP.stand+j*.87,1.71,h,.82,burn>.38?ink:[mint,alert,yellow,ivory][(j+4)%4],0,0,-.015*j);
      cube(12.7,.86+h,MAP.stand+j*.87,1.91,.15,.86,burn>.38?'#463830':ivory);
    }
    if(s.fire&&elapsed<18){
      const size=(1-ease((elapsed-11)/7))*ease(elapsed*3);
      for(let i=0;i<43;i++){
        const r=(t*.72+i/43)%1;
        const span=Math.max(.02,(1-r)*size*(.35+.66*Math.cos(i*13)**2));
        cube(12.11+Math.sin(i*3)*.77,1.04+r*3.82*size,MAP.stand+Math.sin(i*7.71)*2.65+r*.54,
          span,span*1.7,span,i%3===0?alert:i%3===1?'#ffc42d':'#eb8723',i,r*6,.21);
      }
    }
    actor.instanceMatrix.needsUpdate=true;
    actor.instanceColor.needsUpdate=true;
  }};
}