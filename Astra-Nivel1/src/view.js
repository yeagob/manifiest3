import * as T from 'three';
import {MAP,RULES,clamp,dist,leader,nearby,atMarket} from './sim.js';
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
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.15,470);
 const fog='#fee6ba';scene.fog=new T.Fog(fog,44,124);scene.background=new T.Color('#9bcacc');
 const sky=new T.Mesh(new T.SphereGeometry(380,32,14),new T.ShaderMaterial({
  uniforms:{top:{value:new T.Color('#68b8cc')},horizon:{value:new T.Color('#ffdfa4')}},
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top;uniform vec3 horizon;varying vec3 v;void main(){float t=smoothstep(-.05,.48,normalize(v).y);gl_FragColor=vec4(mix(horizon,top,t),1.);\n#include <colorspace_fragment>\n}',
  depthWrite:false,side:T.BackSide}));sky.renderOrder=-100;scene.add(sky);
 const hemi=new T.HemisphereLight('#fff1dc','#b5a5a3',1.9);scene.add(hemi);
 const sun=new T.DirectionalLight('#fff1c8',2.15);
 sun.position.set(-35,110,66);sun.target.position.set(0,0,23);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-100,right:100,top:108,bottom:-108,near:1,far:240});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.028;sun.shadow.bias=-.0002;
 scene.add(sun,sun.target);
 const city=buildCity(scene),crowd=makeCrowd(scene);
 const pulse=disc(scene,'ring','#ffd54d',.5),goal=disc(scene,'ring',mint,.8);
 const ctx=overlay.getContext('2d'),mc=mini.getContext('2d'),ray=new T.Raycaster(),plane=new T.Plane(V(0,1,0),0);
 const project=V(),focus=V(),neye=V(),nf=V(),pnt=V();
 let w=1,h=1,dpr=1,cx=0,cz=23,zoom=1,elapsed=0,viewChanging=2,viewWas='',fpsTime=0,frameCount=0,actualFps=0;
 const settings={mode:'street',tactical:false,preview:'',since:0,rotate:0,pointer:null,order:null,drag:null,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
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
 function wide(){return w/h>1.12;}
 function tactical(yes,s,centre=false){
  settings.tactical=yes;
  settings.drag=null;
  settings.rotate=0;
  settings.preview='';
  if(yes&&centre){cx=0;cz=wide()?23:33;zoom=1;}
  if(!yes)settings.order=null;
 }
 function pan(x,z){
  const u=wide()?x*.28-z*.96:x;
  const v=wide()?z*.28+x*.96:z;
  cx=clamp(cx+u,-13,13);
  cz=clamp(cz+v,MAP.north,MAP.south);
 }
 function focusMap(x,z){cx=clamp(x,-12,12);cz=clamp(z,MAP.north,MAP.south);zoom=2.1;}
 function changeZoom(inc){zoom=clamp(zoom*Math.exp(inc),.73,3.8);}
 function pointAt(s,x,z){settings.order={x,z,born:s.time};}
 function preview(id){
  settings.preview=id;
  settings.since=elapsed;
 }
 function updateCamera(s,dt,t,title){
  const a=leader(s);
  if(elapsed-settings.since>2.65||s.event||s.cinematic)settings.preview='';
  const clip=settings.preview;
  const tactic=settings.tactical&&!s.event&&!s.cinematic&&!s.opening&&!s.resolved&&!clip;
  const mode=title?'title':clip||((s.cinematic||s.resolved)?'coda':s.event==='line'||s.opening?'line':tactic?'map':'street');
  if(mode!==viewWas){viewWas=mode;viewChanging=0;}
  viewChanging+=dt;
  const portrait=w/h<.88;
  let fov=portrait?62:51;
  if(title){
   const k=settings.reduced?0:Math.sin(t*.12);
   neye.set(4.55+k*.57,2.52+.08*k,99.3+k*.32);
   nf.set(-4.3,1.93,89.5);
   if(portrait){neye.set(4,3.8,101);nf.set(-.6,.68,89.6);}
   fov=portrait?58:45;
  }else if(mode==='coda'){
   const c=s.codaTime;
   const near=s.people[s.companionId]||a;
   const fade=clamp((c-4.9)/2.6,0,1);
   const shift=fade*fade*(3-2*fade);
   const shiver=settings.reduced?0:.065*clamp(1-(c-s.signal)*3.2,0,1);
   neye.set(lerp(3.3,near.x+2.7,shift)+Math.sin(c*59)*shiver,lerp(5.5,2.9,shift)+shiver,lerp(-35.6,near.z+5.25,shift)+Math.cos(c*40)*shiver);
   nf.set(near.x*shift,1.2,lerp(-49,near.z,shift));
   fov=portrait?71:57;
  }else if(mode==='line'){
   neye.set(portrait?1.32:6.25,4.2,MAP.barrier+11.5);
   nf.set(portrait?0:-1.85,1.45,MAP.barrier);
   fov=portrait?70:61;
  }else if(clip==='paint'){
   neye.set(portrait?6:-1.25,3.4,MAP.mural+3.46);
   nf.set(-11.98,2.1,MAP.mural);
   fov=portrait?69:48;
  }else if(clip==='fire'){
   neye.set(portrait?-4:3.72,3.65,MAP.stand+5.2);
   nf.set(12.5,1.9,MAP.stand);
   fov=portrait?68:47;
  }else if(clip==='face'){
   const z=clamp(a.z-3.1,MAP.barrier+2.4,102);
   neye.set(a.x-1,2.7,z+5.5);
   nf.set(6.6,1.55,z);
   fov=58;
  }else if(tactic){
   // In landscape, turn the avenue diagonally across the wide screen:
   // this keeps every neighbourhood legible without shrinking the crowds.
   const distance=(wide()?clamp(176/(w/h),70,162):162)/zoom;
   neye.set(cx+distance*(wide()?.16:0),distance,cz+distance*(wide()?.047:.205));
   nf.set(cx,0,cz);
   fov=wide()?60:67;
  }else{
   const turn=settings.rotate,x=Math.sin(turn),z=Math.cos(turn),length=portrait?7.95:6.7;
   neye.set(clamp(a.x+x*length,-11.57,11.57),portrait?4.8:3.72,clamp(a.z+z*length,-58.2,112));
   nf.set(a.x-x*3.6,1.28,a.z-z*3.6);
  }
  const k=elapsed<=dt||settings.reduced&&viewChanging<.1?1:1-Math.exp(-dt*(viewChanging<.64?8.2:14.2));
  camera.position.lerp(neye,k);focus.lerp(nf,k);
  scene.fog.near=52+Math.max(0,camera.position.y-10)*1.13;
  scene.fog.far=scene.fog.near+(tactic?170:85);
  camera.fov=lerp(camera.fov,fov,k);
  camera.updateProjectionMatrix();camera.lookAt(focus);camera.updateMatrixWorld();sky.position.copy(camera.position);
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
  const mw=mini.width,mh=mini.height;
  mc.fillStyle='#efe2bd';mc.fillRect(0,0,mw,mh);
  const x=v=>(v+24)/48*mw,z=v=>(v+61)/168*mh;
  mc.fillStyle='#aaa893';
  mc.fillRect(0,0,x(-13),mh);mc.fillRect(x(13),0,mw-x(13),mh);
  mc.fillStyle='#b9bcae';
  mc.fillRect(x(-5.9),z(-42),x(6)-x(-5.9),z(84)-z(-42));
  for(const k of MAP.crossings){
   mc.fillRect(0,z(k-4),mw,z(k+4)-z(k-4));
   mc.fillStyle='#2d5064';
   for(const sign of [-1,1])mc.fillRect(x(14*sign)-3,z(k-4),6,z(k+4)-z(k-4));
   mc.fillStyle='#b9bcae';
  }
  mc.fillStyle='#f0bd58';mc.fillRect(x(-10.2),z(MAP.north),20.4/48*mw,z(MAP.plaza)-z(MAP.north));
  mc.fillStyle='#563d31';mc.fillRect(x(-10.2),z(MAP.north-2),20.4/48*mw,4);
  mc.fillStyle='#196c68';mc.beginPath();mc.arc(x(0),z(MAP.bandstand),11,0,6.29);mc.fill();
  mc.fillStyle='#e3a133';mc.fillRect(x(-11),z(MAP.mural)-6,7,12);mc.fillRect(x(11)-7,z(MAP.stand)-6,7,12);
  if(!s.route){mc.fillStyle='#b93526';mc.fillRect(x(-11),z(MAP.barrier)-2,22/48*mw,5);}
  for(const a of s.people){
   const me=a.id===s.controlled;
   mc.fillStyle=me?'#dc3821':a.joined?'#005d58':'#897b6f';
   const radius=me?7:a.joined?3.5:1.9;
   mc.beginPath();mc.arc(x(a.x),z(a.z),radius,0,6.29);mc.fill();
   if(me){mc.lineWidth=2;mc.strokeStyle=paper;mc.stroke();}
  }
  if(settings.tactical&&zoom>1.25){
   mc.strokeStyle=coal;mc.lineWidth=2;
   mc.strokeRect(x(cx)-.43*mw/zoom,z(cz)-.45*mh/zoom,.86*mw/zoom,.9*mh/zoom);
  }
 }
 function markers(s,t){
  const a=leader(s),tactical=settings.tactical,b=nearby(s);
  ctx.clearRect(0,0,w,h);
  const cutoff=h-(w<700?124:91);
  if(s.cinematic||s.resolved||s.event||s.opening||settings.preview) return;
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
   if(!s.route){
    const l=projectPoint(-11,.5,MAP.barrier),r=projectPoint(11,.5,MAP.barrier);
    if(l&&r){ctx.strokeStyle='#bc3328';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(l.x,l.y);ctx.lineTo(r.x,r.y);ctx.stroke();}
   }
   for(const [z,name,ink] of [[MAP.start,'IMPRENTA',coal],[52,'MERCADO',coal],[MAP.barrier,s.route?'AVENIDA':'CORDÓN',s.route?coal:'#9c2a22']]){
    const p=projectPoint(wide()?-10.7:-8,2,z);
    if(!p||p.x<0||p.x>w||p.y<80||p.y>cutoff)continue;
    label(p.x,p.y-(wide()?18:8),name,ink,paper,w<550?9:11);
   }
   const d=settings.drag;
   if(d){const ww=d.endX-d.x,hh=d.endY-d.y;ctx.fillStyle='rgba(57,233,193,.18)';ctx.fillRect(d.x,d.y,ww,hh);ctx.strokeStyle=mint;ctx.lineWidth=2;ctx.strokeRect(d.x,d.y,ww,hh);}
  }
  const ht=w<700?10:12;
  const me=projectPoint(a.x,2.25,a.z);
  if(me&&tactical)label(me.x,me.y-20,a.name.toUpperCase(),coal,'#fff2a1',ht);
  for(const u of s.people){
   const d=dist(u,a);
   if(!u.joined&&!u.away&&d<(tactical?30:8.6)){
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
  if(!tactical&&a.z>=53&&a.z<=MAP.market){
   for(const [x,z,title] of [[-11.5,MAP.mural,'MURO'],[11.5,MAP.stand,'DECORADO']]){
    const p=projectPoint(x,3.9,z);
    if(p&&p.y>92&&p.y<cutoff&&p.x>40&&p.x<w-40)label(p.x,p.y,title,coal,paper,11);
   }
  }
  const target=tactical||s.route?MAP.centre:MAP.barrier;
  const title=tactical||s.route?'AYUNTAMIENTO':'CORDÓN';
  const to=projectPoint(tactical&&wide()?-9:0,tactical?0:3.35,target);
  if(to&&to.y>65&&to.y<h-105&&to.x>15&&to.x<w-15&&(!tactical||h>420)){
   const txt='◆  '+title+(!tactical&&a.z>target+10?'  ·  '+Math.round(dist(a,{x:0,z:target}))+' m':'');
   label(to.x,tactical?to.y-14:to.y,txt,'#f8c64c',coal,tactical?11:ht);
  }
 }
 function render(s,dt,t,title,paused){
  elapsed+=dt;frameCount++;fpsTime+=dt;if(fpsTime>=.75){actualFps=frameCount/fpsTime;fpsTime=0;frameCount=0;}
  updateCamera(s,dt,t,title);city.update(s,paused?0:dt,t);
  crowd(s,t,settings.tactical&&!s.cinematic&&!s.opening&&!s.event&&!settings.preview,title);
  const a=leader(s);pulse.visible=s.beat;const radius=1+(t*3.6)%7; pulse.position.set(a.x,.105,a.z);pulse.scale.set(radius*2,1,radius*2);pulse.material.opacity=.6*(1-radius/9);
  const order=settings.order;goal.visible=!!(order&&s.time-order.born<3);
  if(goal.visible){goal.position.set(order.x,.12,order.z);goal.scale.setScalar(1.7+.25*Math.sin(t*7));}
  renderer.render(scene,camera);
  if(!title){markers(s,t);map(s);}else ctx.clearRect(0,0,w,h);
 }
 return {settings,render,preview,ground,projectPoint,hit,tactical,pan,focusMap,changeZoom,selectBox,pointAt,
  stats:()=>({fps:Math.round(actualFps),calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,width:canvas.width,height:canvas.height})};
}
