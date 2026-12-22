import * as T from 'three';
import {lit,shape,spriteMap} from './geometry.js';
const shirts=['#ffb726','#247083','#b43730','#d08048','#9c4361','#2b5b67','#538d84','#f0b858','#763b40','#d87845','#375778','#e2a76e','#d83334'];
const faces=['#c3835c','#b36a4c','#f0b080','#f7c397','#7c492f','#d18b65'];
const hairs=['#24252c','#432e2d','#643a2c','#c68b51','#2a2827','#814239','#cebea1'];
const pants=['#25394a','#453f48','#455866','#5e4945','#2a565a','#31455e'];
const slogans=[
 ['¡NO AL','CIERRE!','#f9e3b4','#8d2b24'],['IMPRENTA','VIVA','#15645e','#fff0b8'],['LA VOZ','DEL BARRIO','#f6ad34','#222834'],
 ['AQUÍ','SE IMPRIME','#c6382e','#fff1d2'],['TRABAJO','DIGNO','#ffebcb','#215457'],['A UNA','VOZ','#273848','#ffe9b6']
];
export function appearance(id,leader){
 return {
  face:faces[(id*5+2)%faces.length],
  shade:leader?'#ffb525':shirts[(id*7+3)%shirts.length],
  hair:leader?'#362333':hairs[(id*3+2)%hairs.length],
  trouser:pants[id%pants.length]
 };
}
function panel(rows){
 const [a,b,bg,fg]=rows;
 const map=spriteMap(384,238,(c,w,h)=>{
  c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.textBaseline='middle';c.textAlign='center';
  c.font='900 100px Impact, Arial Narrow, Arial';c.fillText(a,w/2,h*.299,w*.89);
  c.font='900 99px Impact, Arial Narrow, Arial';c.fillText(b,w/2,h*.717,w*.89);
  c.strokeStyle=fg;c.lineWidth=4;c.globalAlpha=.6;c.beginPath();c.moveTo(16,h-13);c.lineTo(w-24,h-18);c.stroke();
 });
 return new T.MeshBasicMaterial({map,side:T.DoubleSide});
}
function layer(scene,geometry,mat,n){
 const mesh=new T.InstancedMesh(geometry,mat,n);mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;mesh.receiveShadow=true;scene.add(mesh);return mesh;
}
export function makeCrowd(scene){
 const body=layer(scene,shape('box'),lit(),64*32);
 const shadow=layer(scene,shape('circle'),new T.MeshBasicMaterial({color:'#3c2b36',opacity:.28,transparent:true,depthWrite:false}),64);
 const ring=layer(scene,shape('ring'),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.94,depthWrite:false}),64);
 const flags=slogans.map(s=>layer(scene,new T.PlaneGeometry(1,1),panel(s),64));
 const mats=[body,shadow,ring,...flags];const m=new T.Matrix4(),local=new T.Matrix4(),pose=new T.Matrix4(),rot=new T.Euler(),q=new T.Quaternion(),pos=new T.Vector3(),size=new T.Vector3(),paint=new Map();
 function tint(hex){let v=paint.get(hex);if(!v){v=new T.Color(hex);paint.set(hex,v);}return v;}
 function part(layer,x,y,z,w,h,d,shade,rx=0,ry=0,rz=0){
  q.setFromEuler(rot.set(rx,ry,rz,'YXZ'));m.compose(pos.set(x,y,z),q,size.set(w,h,d));local.multiplyMatrices(pose,m);
  const i=layer.count++;layer.setMatrixAt(i,local);if(shade)layer.setColorAt(i,tint(shade));
 }
 function block(...args){part(body,...args);}
 return function update(s,t,overview,title){
  for(const mesh of mats)mesh.count=0;

  for(const a of s.people){
   const id=a.id,hero=id===s.controlled,selected=s.selected.includes(id),member=a.joined;
   const speed=a.gait, wave=Math.sin(a.walk)*speed;
   const moving=member&&s.dancing, angry=member&&s.time-s.arguedAt<2.1;
   const dance=moving?Math.sin(7.7*t+id*.43):member&&s.beat?Math.sin(9*t+id)*.34:0;
   const shaken=a.mode==='shaken';
   const cheer=a.mode==='protest',flag=member&&((a.sign||title)&&!hero||cheer);
   const {face,shade,hair,trouser}=appearance(id,hero);
   const scale=hero?1.09:.94+(id*47%13)*.009;
   const bob=.017*Math.sin(2.5*t+id)+.052*Math.abs(wave)+.14*Math.abs(dance);
   const upper=.01+.02*Math.sin(t*2.7+id)+bob;
   const facing=-a.angle+(moving?.44*dance:0);
   pose.makeRotationY(facing).scale(size.set(scale,scale*(shaken?.78:1),scale));pose.setPosition(a.x+(moving?.11*dance:0),.04,a.z);
   part(shadow,.08,.019,.1,1.04,1,.75,null);
   if((hero||selected||overview&&member)&&!s.cinematic&&!s.resolved){
    const w=hero?1.53:selected?1.53:1.04;
    part(ring,0,.033,0,w,1,w,hero?'#fff5b7':selected?'#2aeece':'#478d83');
   }
   for(const sign of [-1,1]){
    const stride=wave*sign+(moving?.37*dance*sign:0);
    block(sign*.112,.37+bob*.4,stride*.095,.185,.59,.218,trouser,stride*.44);
    block(sign*.112,.12+Math.max(0,stride*.085),stride*.21-.048,.213,.16,.325,'#242630',stride*.12);
   }
   block(0,.745+upper,0,.43,.235,.293,trouser);
   block(0,1.01+upper,0,.51,.612,.33,shade);
   block(0,1.315+upper,0,.19,.215,.194,face);
   const sway=flag?.065*Math.sin(t*1.63+id*9):0;
   for(const sign of [-1,1]){
    const raised=flag&&sign===1||cheer||(moving||angry)&&sign===-1||hero&&s.beat&&sign===-1;
    const turn=(raised?-.15:.36*sign*wave)+(angry?.51*Math.sin(7*t+id):0),hand=raised?1.58+upper+sway+(moving?.12*dance:0):.775+upper;
    block(sign*.315,1.095+upper+(raised?.164:0),-.035,.16,.37,.229,shade,turn,0,sign*(raised?-.61:.08));
    block(sign*(raised?.425:.34)+(moving&&sign===-1?.135*dance:0),hand+(raised?-.12:.05),raised?-.065:Math.sin(turn)*-.7,.139,.34,.152,face,raised?-.1:turn,0,sign*(raised?-.12+(moving?.68*dance:0):.03));
   }
   block(0,1.565+upper,-.01,.41,.427,.39,face);
   block(0,1.777+upper,.005,.444,.157,.427,hair,0,0,.022*(id%3-1));
   block(0,1.624+upper,.149,.434,.279,.152,hair);
   block(-.191,1.665+upper,-.022,.069,.168,.321,hair);
   if(hero||id%4===0){
    block(.036,1.497+upper,.235,.29,.45,.154,hair,.08);
    block(0,1.711+upper,0,.476,.087,.454,'#cb3e2e');
    block(.173,1.583+upper,.243,.12,.19,.089,'#b82e24',.17,0,.42);
   } else if(id%4===1){
    block(0,1.816+upper,-.025,.472,.163,.436,trouser);
    block(0,1.75+upper,-.204,.494,.055,.32,trouser);
   } else if(id%4===2){
    block(0,1.466+upper,.204,.486,.46,.172,hair);
   }
   if(!overview){
    for(const sign of [-1,1])block(sign*.088,1.558+upper,-.212,.049,.05,.024,'#242437');
    block(.014,1.46+upper,-.211,.114,.019,.022,'#914f41');
   }
   if(hero){
    block(0,1.325+upper,.012,.474,.128,.368,'#e84431');
    block(.146,1.106+upper,.186,.142,.368,.065,'#e84431',.15,0,-.17);
    block(-.055,1.04+upper,.213,.34,.383,.18,'#17464e');
    block(-.055,1.099+upper,.319,.344,.155,.05,'#285e65');
    block(-.055,1.042+upper,.349,.087,.103,.015,'#f3c459');
   }else if(member){
    block(-.315,1.108+upper+(cheer?.16:0),-.034,.182,.098,.25,'#fee6a0');
   }
   if(flag){
    const lift=.12*Math.sin(id)*Math.sin(t*1.35+id)+.1*wave+.15*dance+(cheer?.24:0);
    const y=2.41+upper+lift+(id%3)*.06;
    block(.45,y-.87,-.08,.055,1.065,.055,'#745643',0,0,-sway);
    part(flags[(id+3)%flags.length],.45+sway,y,-.066,1.16,.71,1,null,0,sway*.7+(Math.cos(facing)<0?Math.PI:0),sway+.066*Math.cos(id));
   }

  }
  for(const mesh of mats){mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}
 };
}
