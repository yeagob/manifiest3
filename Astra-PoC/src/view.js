import * as T from 'three';
import {MAP,clamp,dist,leader,nearby} from './sim.js';
import {buildCity} from './city.js';
import {makeCrowd} from './crowd.js';
import {disc} from './geometry.js';
const paper='#fff3d4',coal='#172e30',coral='#e94a37',mint='#55efbf';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const lerp=(a,b,t)=>a+(b-a)*t;
export function createView(canvas,overlay,mini){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false});
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.12,200);
 const fog='#fee6ba';scene.fog=new T.Fog(fog,44,124);scene.background=new T.Color('#9bcacc');
 const sky=new T.Mesh(new T.SphereGeometry(124,32,14),new T.ShaderMaterial({
  uniforms:{top:{value:new T.Color('#68b8cc')},horizon:{value:new T.Color('#ffdfa4')}},
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top;uniform vec3 horizon;varying vec3 v;void main(){float t=smoothstep(-.05,.48,normalize(v).y);gl_FragColor=vec4(mix(horizon,top,t),1.);\n#include <colorspace_fragment>\n}',
  depthWrite:false,side:T.BackSide}));sky.renderOrder=-100;scene.add(sky);
 const hemi=new T.HemisphereLight('#fff1dc','#b5a5a3',1.9);scene.add(hemi);
 const sun=new T.DirectionalLight('#fff1c8',2.15);
 sun.position.set(-23,47,19);sun.target.position.set(0,0,-1);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-45,right:45,top:51,bottom:-51,near:1,far:117});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.028;sun.shadow.bias=-.0002;
 scene.add(sun,sun.target);
 const city=buildCity(scene),crowd=makeCrowd(scene);
 const pulse=disc(scene,'ring','#ffd54d',.5),goal=disc(scene,'ring',mint,.8);
 const ctx=overlay.getContext('2d'),mc=mini.getContext('2d'),ray=new T.Raycaster(),plane=new T.Plane(V(0,1,0),0);
 const project=V(),focus=V(),neye=V(),nf=V(),pnt=V();
 let w=1,h=1,dpr=1,cx=0,cz=2,zoom=.92,elapsed=0,viewChanging=2,viewWas='',fpsTime=0,frameCount=0,actualFps=0;
 const settings={mode:'street',tactical:false,rotate:0,pointer:null,order:null,drag:null,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
 const resize=()=>{
  w=innerWidth;h=innerHeight;dpr=Math.max(1,Math.min(devicePixelRatio||1,1.65,Math.sqrt(2950000/(w*h))));
  renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);camera.aspect=w/h;
  overlay.width=w*dpr;overlay.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);camera.updateProjectionMatrix();
 };
 resize();window.addEventListener('resize',resize);
 function projectPoint(x,y,z){
  project.set(x,y,z).project(camera);
  if(project.z>1||project.z< -1)return null;
  return {x:(.5+project.x*.5)*w,y:(.5-project.y*.5)*h};
 }
 function ground(x,y){
  ray.setFromCamera({x:x/w*2-1,y:1-y/h*2},camera);
  if(!ray.ray.intersectPlane(plane,pnt))return null;
  return {x:clamp(pnt.x,MAP.left,MAP.right),z:clamp(pnt.z,MAP.north,MAP.south)};
 }
 function hit(s,x,y){
  let best=null,dd=Infinity;
  for(const a of s.people){
   const here=projectPoint(a.x,1.02,a.z),feet=projectPoint(a.x,.1,a.z);if(!here||!feet)continue;
   const tall=Math.hypot(feet.y-here.y,feet.x-here.x);const reach=clamp(tall*.68,settings.tactical?13:14,65);
   const v=Math.hypot((x-here.x),Math.max(0,Math.abs(y-here.y)-tall*.7));
   if(v<reach&&v<dd){best=a;dd=v;}
  }
  return best;
 }
 function selectBox(s,box){
  const [x0,x1]=[box.x,box.endX].sort((a,b)=>a-b),[y0,y1]=[box.y,box.endY].sort((a,b)=>a-b);
  return s.people.filter(a=>{if(!a.joined)return false;const p=projectPoint(a.x,1,a.z);return p&&p.x>=x0&&p.x<=x1&&p.y>=y0&&p.y<=y1;}).map(a=>a.id);
 }
 function tactical(yes,s,centre=false){
  settings.tactical=yes;settings.drag=null;settings.rotate=0;
  if(yes&&centre){
   // Keep the rearmost ranks above the command bar at the initial overview.
   const narrow=w/h<.88;
   cx=0;cz=narrow?0:3.9;zoom=narrow?.93:.84;
  }
  if(!yes)settings.order=null;
 }
 function pan(x,z){cx=clamp(cx+x,-10.9,10.9);cz=clamp(cz+z,-30,29);}
 function focusMap(x,z){cx=clamp(x,-11,11);cz=clamp(z,-30,29);zoom=1.48;}
 function changeZoom(inc){zoom=clamp(zoom*Math.exp(inc),.7,2.4);}
 function pointAt(s,x,z){settings.order={x,z,born:s.time};}
 function updateCamera(s,dt,t,title){
  const a=leader(s),tactic=settings.tactical;
  const mode=title?'title':tactic?'map':'street';
  if(mode!==viewWas){viewWas=mode;viewChanging=0;}
  viewChanging+=dt;
  const portrait=w/h<.88;
  let fov=portrait?62:51;
  if(title){
   const k=settings.reduced?0:Math.sin(t*.12);
   neye.set(4.55+k*.57,2.52+.08*k,29.3+k*.32);
   nf.set(-4.3,1.93,19.5);
   if(portrait){neye.set(4,3.8,31);nf.set(-.6,.68,19.6);}
   fov=portrait?58:45;
  } else if(tactic){
   const distance=(portrait?68:59)/zoom;
   neye.set(cx,distance,cz+distance*.355);nf.set(cx,0,cz);
   fov=portrait?67:60;
  }else{
   const turn=settings.rotate,x=Math.sin(turn),z=Math.cos(turn),length=portrait?7.95:6.7;
   neye.set(clamp(a.x+x*length,-13.6,13.6),portrait?4.8:3.72,clamp(a.z+z*length,-35.2,40));
   nf.set(a.x-x*3.6,1.28,a.z-z*3.6);
  }
  const k=elapsed<=dt||settings.reduced&&viewChanging<.1?1:1-Math.exp(-dt*(viewChanging<.64?7.9:14.2));
  camera.position.lerp(neye,k);focus.lerp(nf,k);
  scene.fog.near=44+Math.max(0,camera.position.y-10)*.91;
  scene.fog.far=scene.fog.near+80;
  camera.fov=lerp(camera.fov,fov,k);camera.updateProjectionMatrix();camera.lookAt(focus);camera.updateMatrixWorld();sky.position.copy(camera.position);
 }
 function label(x,y,text,bg,ink,size=12){
  ctx.font='800 '+size+'px Arial';const width=ctx.measureText(text).width+18;x=clamp(x,width/2+6,w-width/2-6);
  ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(x-width/2,y-13,width,24,5);ctx.fill();ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y);
 }
 function mark(p,a,r=8,color=mint){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(p.x,p.y,r,0,6.29);ctx.fill();ctx.strokeStyle=coal;ctx.lineWidth=1.6;ctx.stroke();
  ctx.fillStyle=coal;ctx.fillRect(p.x-r/2,p.y-1,r,2);ctx.fillRect(p.x-1,p.y-r/2,2,r);
 }
 function map(s){
  const mw=mini.width,mh=mini.height;mc.fillStyle='#efe2bd';mc.fillRect(0,0,mw,mh);
  const x=v=>(v+25)/50*mw,z=v=>(v+37)/74*mh;
  mc.fillStyle='#acb09b';for(const t of [-1,1])for(const [v,h] of [[-36,20],[-5,10],[14,20]])mc.fillRect(t===1?x(13):0,z(v),mw*.24,h/74*mh);
  mc.fillStyle='#babcb0';mc.fillRect(x(-5.9),z(-18),x(6)-x(-5.9),z(18)-z(-18));
  for(const k of [-10,10])mc.fillRect(0,z(k-3.68),mw,z(3.68)-z(-3.68));
  mc.fillStyle='#efb651';mc.fillRect(x(-10.2),z(-33),20.4/50*mw,14/74*mh);
  mc.fillStyle='#563d31';mc.fillRect(x(-10.2),z(-35),20.4/50*mw,4);
  for(const a of s.people){
   const me=a.id===s.controlled;mc.fillStyle=me?'#dc3821':a.joined?'#005d58':'#897b6f';const radius=me?7:a.joined?4:2.5;
   mc.beginPath();mc.arc(x(a.x),z(a.z),radius,0,6.29);mc.fill();
   if(me){mc.lineWidth=2;mc.strokeStyle=paper;mc.stroke();}
  }
  if(settings.tactical){mc.strokeStyle=coal;mc.lineWidth=2;mc.strokeRect(x(cx)-.31*mw/zoom,z(cz)-.26*mh/zoom,.62*mw/zoom,.52*mh/zoom);}
 }
 function markers(s,t){
  const a=leader(s),tactical=settings.tactical,b=nearby(s);
  ctx.clearRect(0,0,w,h);
  const cutoff=h-(w<700?124:91);
  if(tactical){
   // Road-level decals disappear at full zoom-out. Project the same zone and agents.
   const corners=[[-MAP.half,MAP.north],[MAP.half,MAP.north],[MAP.half,MAP.plaza],[-MAP.half,MAP.plaza]].map(([x,z])=>projectPoint(x,.09,z));
   if(corners.every(Boolean)){
    ctx.beginPath();for(const p of corners)ctx.lineTo(p.x,p.y);ctx.closePath();
    ctx.fillStyle='rgba(255,199,61,.19)';ctx.fill();ctx.strokeStyle='#ffcb4b';ctx.lineWidth=2;ctx.stroke();
   }
   for(const u of s.people){
    if(!u.joined)continue;
    const p=projectPoint(u.x,.42,u.z);
    if(!p)continue;
    const active=u.id===s.controlled, chosen=s.selected.includes(u.id);
    ctx.fillStyle=active?'#ffcd45':chosen?mint:'#17645d';
    ctx.strokeStyle=chosen?coal:paper;ctx.lineWidth=chosen?2:1.3;
    ctx.beginPath();ctx.arc(p.x,p.y,active?6:chosen?5:3.7,0,Math.PI*2);ctx.fill();ctx.stroke();
   }
   if(s.selected.length>0||a.target){
    ctx.lineWidth=1.7;ctx.strokeStyle='rgba(12,104,89,.85)';ctx.setLineDash([6,6]);
    for(const id of s.selected.length?s.selected:[s.controlled]){
     const u=s.people[id];if(!u?.target)continue;const p=projectPoint(u.x,.3,u.z),q=projectPoint(u.target.x,.2,u.target.z);if(!p||!q)continue;
     ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();
    }
    ctx.setLineDash([]);
   }
   const d=settings.drag;
   if(d){const ww=d.endX-d.x,hh=d.endY-d.y;ctx.fillStyle='rgba(57,233,193,.18)';ctx.fillRect(d.x,d.y,ww,hh);ctx.strokeStyle=mint;ctx.lineWidth=2;ctx.strokeRect(d.x,d.y,ww,hh);}
  }
  const ht=w<700?10:12;
  const me=projectPoint(a.x,2.25,a.z);
  if(me&&tactical)label(me.x,me.y-20,a.name.toUpperCase(),coal,'#fff2a1',ht);
  for(const u of s.people){
   const d=dist(u,a);
   if(!u.joined&&d<(tactical?30:8.6)){
    const p=projectPoint(u.x,2.44,u.z);if(!p||p.x<12||p.x>w-12||p.y<65||p.y>cutoff)continue;
    if(u===b&&!tactical)label(p.x,p.y-4,(w<570?'':'E   ')+u.name+'  +',paper,coal,ht);
    else if(!tactical||u.heat>0)mark(p,u,(tactical?4:7),u.trait===0?'#ffe16e':paper);
    if(u.heat>0){ctx.strokeStyle=coral;ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,11,-Math.PI/2,-Math.PI/2+u.heat*6.28);ctx.stroke();}
   }
   if(!tactical&&u.joined&&s.time-u.joinedAt<1.6&&u.joinedAt>0){
    const p=projectPoint(u.x,2.97+(s.time-u.joinedAt)*.43,u.z);if(p&&p.y>74&&p.y<cutoff)label(p.x,p.y,'+ '+u.name,coal,mint,ht);
   }
  }
  for(const link of s.links){
   const u=s.people[link.from],v=s.people[link.to];const p=projectPoint(u.x,1.35,u.z),q=projectPoint(v.x,1.35,v.z);
   if(!p||!q)continue;ctx.strokeStyle='rgba(70,249,183,'+Math.min(link.life*.7,.78)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo((p.x+q.x)/2,Math.min(q.y,p.y)-46,q.x,q.y);ctx.stroke();
  }
  const to=projectPoint(0,tactical?0:3.25,tactical?-33:-27.5);
  if(to&&to.y>65&&to.y<h-105&&to.x>15&&to.x<w-15&&(!tactical||h>510)){
   const txt='◆  MINISTERIO'+(a.z>-18?'  ·  '+Math.round(dist(a,{x:0,z:-26}))+' m':'');
   label(to.x,tactical?to.y-14:to.y,txt,'#f8c64c',coal,tactical?11:ht);
  }
 }
 function render(s,dt,t,title,paused){
  elapsed+=dt;frameCount++;fpsTime+=dt;if(fpsTime>=.75){actualFps=frameCount/fpsTime;fpsTime=0;frameCount=0;}
  updateCamera(s,dt,t,title);city.update(s,paused?0:dt,t);
  crowd(s,t,settings.tactical,title);
  const a=leader(s);pulse.visible=s.beat;const radius=1+(t*3.6)%7; pulse.position.set(a.x,.105,a.z);pulse.scale.set(radius*2,1,radius*2);pulse.material.opacity=.6*(1-radius/9);
  const order=settings.order;goal.visible=!!(order&&s.time-order.born<3);
  if(goal.visible){goal.position.set(order.x,.12,order.z);goal.scale.setScalar(1.7+.25*Math.sin(t*7));}
  renderer.render(scene,camera);
  if(!title){markers(s,t);map(s);}else ctx.clearRect(0,0,w,h);
 }
 return {settings,render,ground,projectPoint,hit,tactical,pan,focusMap,changeZoom,selectBox,pointAt,
  stats:()=>({fps:Math.round(actualFps),calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,width:canvas.width,height:canvas.height})};
}
