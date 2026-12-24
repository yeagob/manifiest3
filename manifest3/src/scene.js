import {INK,CREAM,RED,GOLD,BLUE,canvas,seeded,shade,mix,cut,rect,label,textures,sans,torn,path,hash} from './paper.js';
import {skin,drawPuppet} from './puppet.js';
import {CAST,NPC,byId,FEARS} from './cast.js';
import {LEVELS,THEMES,GRAFFITI,CHANTS} from './levels.js';
import {lead,mani,near,item,isActivist,clamp,edge} from './sim.js';
import {tr} from './idioma.js';

const BR=70;
const FS=.7;
const SHOPS=[tr('PAN'),tr('BAZAR SAMIR'),tr('PUNTO Y SEGUIDO'),tr('RELOJES'),tr('ZAPATERO'),tr('FARMACIA'),tr('TINTES'),tr('CAFÉ BAR'),tr('MERCERÍA'),tr('SE ALQUILA'),tr('SE VENDE'),tr('LLAVES')];
export function house(seed,w,h,th,o={}){
  const c=canvas(w*BR+30,h*BR+40),g=c.getContext('2d'),r=seeded(seed);g.translate(12,30);
  const W=w*BR,H=h*BR,col=o.color||th.walls[Math.floor(r()*th.walls.length)],k=(r()-.5)*14;
  cut(g,[[4,k],[W-6,-k*.4],[W-2+r()*5,H+8],[r()*5,H+8]],col,{seed,text:.26,textScale:.95,amp:2,step:26,shadow:5,blur:8});
  cut(g,[[-9,k-16],[W+8,-k*.4-19],[W+12,-k*.4+3],[-4,k+6]],shade(col,-.42),{seed:seed+1,dots:.14,amp:1.6,shadow:4});
  const top=o.shop===false?H-20:H-3.4*BR,nx=Math.max(2,Math.floor(w/1.75)),ny=Math.max(1,Math.floor((top-34)/(2.35*BR)));
  if(!o.blank)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const x=W*(i+.5)/nx-27,y=36+j*2.35*BR+r()*4,lit=r()>.35;
    cut(g,rect(x-5,y-6,62,82,1.5),shade(col,-.45),{seed:seed+i*7+j,amp:1,shadow:3,blur:3});
    for(const d of [0,28])cut(g,rect(x+2+d,y+3,21,64,1),lit?th.tint:mix(th.tint,col,.45),{seed:seed+i+j*3+d,amp:.7,shadow:1,dots:.3,dotScale:.8});
    if(r()>.76)cut(g,rect(x-3,y+58,58,15,1),shade(col,-.2),{seed:seed+j,shadow:3});
    else if(r()>.8)cut(g,rect(x+4,y+40,46,40,2),[RED,CREAM,GOLD][Math.floor(r()*3)],{seed:seed+i*5,text:.4,textScale:.6,shadow:3});
  }
  if(o.shop!==false){
    const y=H-3.05*BR,awn=o.awning??r()>.35;
    cut(g,rect(W*.09,y+30,W*.82,3.05*BR-24,2),shade(col,-.5),{seed:seed+3,shadow:2});
    cut(g,rect(W*.14,y+62,W*.36,2*BR,1),mix(th.tint,'#7f9796',.35),{seed:seed+4,dots:.2,shadow:1});
    if(r()>.4)cut(g,rect(W*.2,y+84,46,62,2),[GOLD,CREAM,RED][Math.floor(r()*3)],{seed:seed+6,text:.45,textScale:.5,shadow:2});
    cut(g,rect(W*.58,y+58,W*.25,3.05*BR-54,1),shade(col,-.68),{seed:seed+5,text:.2,shadow:1});
    if(awn){const n=Math.max(4,Math.round(w*1.1));for(let i=0;i<n;i++){const a=W*.05+i*W*.9/n,b=W*.9/n;cut(g,[[a+4,y+6],[a+b+3,y+5],[a+b,y+52+(i%2)*4],[a,y+50+(i%2)*3]],i%2?CREAM:RED,{seed:seed+i,shadow:4,dots:i%2?.0:.16,amp:.8});}cut(g,rect(W*.03,y-7,W*.94,15,1),INK,{shadow:2});}
    const name=o.name||SHOPS[seed*5%SHOPS.length];
    label(g,name,W*.5,y-(awn?22:-10),Math.min(W*.74,30+name.length*17),34,{rot:(r()-.5)*.05,color:o.sign||(r()>.6?GOLD:CREAM)});
  }
  return {img:c,w:c.width/BR,h:c.height/BR,ox:12/BR,oy:(30+H)/BR};
}
export function press(th){
  const b=house(77,13,9.5,th,{color:'#a9563f',name:tr('IMPRENTA SAN TELMO'),awning:false,sign:CREAM}),g=b.img.getContext('2d');
  g.save();g.translate(b.img.width*.5,b.img.height-BR*1.5);
  label(g,tr('CIERRE DEFINITIVO'),BR*2.8,-BR*.4,BR*2.5,34,{color:RED,ink:CREAM,rot:-.07});label(g,tr('ÚLTIMA TIRADA'),-BR*2.6,-BR*.2,BR*2.2,30,{color:GOLD,rot:.05});g.restore();return b;
}
export function ministry(){
  const W=17*BR,H=11*BR,c=canvas(W+60,H+70),g=c.getContext('2d');g.translate(28,50);
  cut(g,rect(0,0,W,H+8,4),'#d3a63e',{seed:5,text:.24,shadow:8,blur:10,amp:2,step:30});cut(g,rect(-16,-28,W+32,34,3),'#7c5a2a',{seed:6,dots:.2});
  for(let j=0;j<3;j++)for(let i=0;i<9;i++){const x=50+i*(W-100)/8.6,y=110+j*150;cut(g,rect(x-5,y-5,72,100,1),'#6d5128',{seed:i*3+j,shadow:3});cut(g,rect(x+3,y+3,56,84,1),(i*7+j*5)%4?'#efdba0':'#8d7440',{seed:i+j,dots:.3,shadow:1});}
  cut(g,rect(W*.41,H-190,W*.18,200,1),INK,{seed:9});cut(g,rect(W*.36,H-222,W*.28,36,2),'#7c5a2a',{seed:10});
  label(g,tr('MINISTERIO DE TRABAJO'),W*.5,52,W*.72,62,{color:CREAM});return {img:c,w:c.width/BR,h:c.height/BR,ox:28/BR,oy:(50+H)/BR};
}
export function townhall(){
  const W=26*BR,H=10*BR,top=4.2*BR,c=canvas(W+160,H+top+40),g=c.getContext('2d');g.translate(80,top+20);
  cut(g,rect(20,0,W-40,H+8,5),'#e8d49c',{seed:15,text:.3,shadow:10,blur:12,amp:2.5,step:32});
  cut(g,[[-60,18],[W*.47,-top],[W+62,-24],[W+20,26],[W*.5,-top+108],[10,62]],'#2b2625',{seed:16,dots:.3,amp:3,step:30,shadow:9,blur:10});
  cut(g,[[90,54],[W*.5,-top+128],[W-90,30],[W-100,64],[100,70]],'#dcc58a',{seed:21,text:.3,shadow:2});
  const n=9;for(let i=0;i<n;i++){const x=W*.075+i*W*.85/(n-.4);cut(g,[[x+44,150],[x+66,160],[x+64,H-96],[x+48,H-92]],'#a06b3e',{seed:i,dots:.5,shadow:1});cut(g,[[x,166],[x+50,146],[x+50,H-92],[x+4,H-96]],'#f1e4bd',{seed:i+40,text:.4,textScale:.6,amp:2,shadow:5});}
  cut(g,rect(W*.44,H-330,W*.12,240,2),'#4a3a35',{seed:31,shadow:3});
  cut(g,rect(W*.05,62,W*.88,76,3),'#6b4b3f',{seed:17,text:.12});
  g.fillStyle=CREAM;g.font=sans(48);g.textAlign='center';g.textBaseline='middle';g.fillText(tr('CASA DE LA VILA'),W*.5,102);
  for(let i=0;i<3;i++)cut(g,rect(W*.04-i*20,H-88+i*32,W*.92+i*40,36,2),['#cfae66','#c29f5a','#b08f51'][i],{seed:50+i,text:.24,shadow:4});
  return {img:c,w:c.width/BR,h:c.height/BR,ox:80/BR,oy:(top+20+H)/BR};
}
export function wallArt(w,art){
  const W=w*BR*1.5,H=2.5*BR*1.5,c=canvas(W+20,H+24),g=c.getContext('2d');g.translate(8,10);
  cut(g,rect(0,0,W,H,3),'#c9b48c',{seed:w*9,text:.16,amp:2,step:24,shadow:5});
  g.globalAlpha=.25;for(let y=0;y<7;y++)for(let x=-1;x<W/60;x++)cut(g,rect(x*60+(y%2)*30+3,y*H/7+3,54,H/7-6,.5),'#a07b58',{shadow:0,amp:.8});g.globalAlpha=1;
  if(art<0){label(g,tr('MURO LIBRE'),W*.5,H*.5,W*.44,40,{color:GOLD,rot:-.04});}
  else {
    const a=GRAFFITI[art],r=seeded(art*31+9);g.lineCap='round';
    for(let i=0;i<13;i++){g.strokeStyle=shade(a.color,(r()-.6)*.4);g.lineWidth=26+r()*20;g.beginPath();g.moveTo(W*.08+r()*30,H*.14+i*H*.06);g.lineTo(W*.9-r()*40,H*.12+i*H*.062);g.stroke();}
    for(let i=0;i<14;i++){g.fillStyle=a.color;g.fillRect(W*.1+r()*W*.78,H*.86,2+r()*5,r()*30);}
    g.textAlign='center';g.textBaseline='middle';a.lines.forEach((l,i)=>{let z=H*.33;g.font=sans(z,'italic 900');const m=g.measureText(l).width;if(m>W*.78)z*=W*.78/m;g.font=sans(z,'italic 900');g.fillStyle=i?GOLD:CREAM;g.fillText(l,W*.49,H*(.33+i*.33));});
  }
  return {img:c,w:c.width/BR/1.5,h:c.height/BR/1.5,ox:8/BR/1.5,oy:(H+10)/BR/1.5};
}
function thing(k,burnt){
  const Z=120,size={contenedor:[2.2,1.7],coche:[4.4,2],furgon:[5.2,2.8],puesto:[3.6,2.7],escombros:[1.7,.9],bici:[2,1.4]}[k],c=canvas(size[0]*Z+24,size[1]*Z+30),g=c.getContext('2d');
  const W=size[0]*Z,H=size[1]*Z,f=x=>burnt?mix(x,'#1f1a19',.82):x;g.translate(10,14);
  const wheel=(x,y,r)=>{const p=[];for(let i=0;i<11;i++)p.push([x+Math.cos(i*.571)*r,y+Math.sin(i*.571)*r]);cut(g,p,INK,{shadow:3});cut(g,p.map(([a,b])=>[x+(a-x)*.42,y+(b-y)*.42]),f(CREAM),{shadow:0});};
  if(k==='contenedor'){cut(g,[[8,40],[W-10,36],[W-24,H-14],[24,H-14]],f('#4d6e57'),{text:.18});cut(g,[[0,24],[W*.5,6],[W,22],[W-4,44],[4,46]],f('#37523f'),{dots:.2});wheel(44,H-10,13);wheel(W-44,H-10,13);if(!burnt)label(g,tr('PAPEL'),W*.5,H*.55,96,34,{rot:-.05});}
  if(k==='coche'){cut(g,[[60,H*.45],[130,14],[330,12],[410,H*.45]],f('#c99b4e'),{text:.12});cut(g,[[104,H*.42],[146,34],[226,33],[226,H*.42]],f(CREAM),{dots:.3,shadow:1});cut(g,[[242,H*.42],[242,33],[318,33],[368,H*.42]],f(CREAM),{dots:.3,shadow:1});cut(g,[[4,H*.5],[60,H*.4],[430,H*.4],[W,H*.52],[W-6,H*.8],[6,H*.8]],f('#c38a3c'),{text:.2});wheel(98,H*.8,38);wheel(W-110,H*.8,38);}
  if(k==='furgon'){cut(g,[[6,60],[40,10],[W-40,6],[W-4,40],[W,H*.82],[4,H*.82]],f('#2b557a'),{text:.2});cut(g,[[22,H*.4],[48,38],[130,36],[130,H*.4]],f('#c7d6cf'),{dots:.3,shadow:1});for(let i=0;i<3;i++)cut(g,rect(170+i*130,50,104,72,1),f('#9db7bb'),{dots:.3,shadow:1});cut(g,rect(8,H*.52,W-16,30,1),f('#5b8da3'),{shadow:0});cut(g,rect(W*.42,-6,90,18,1),f('#4f9fc4'),{shadow:2});if(!burnt)label(g,tr('POLICÍA'),W*.6,H*.5+6,190,40,{});wheel(120,H*.84,42);wheel(W-120,H*.84,42);}
  if(k==='puesto'){const n=7;for(let i=0;i<n;i++)cut(g,[[14+i*(W-28)/n,16],[14+(i+1)*(W-28)/n,14],[8+(i+1)*(W-20)/n,74+i%2*6],[8+i*(W-20)/n,72+i%2*6]],f(i%2?CREAM:RED),{shadow:5,dots:i%2?0:.15});for(const x of [20,W-30])cut(g,rect(x,60,11,H-76,.5),f('#3c2c22'),{});
    for(let j=0;j<3;j++){cut(g,rect(16-j*4,H*.5+j*42,W-32+j*8,40,2),f('#6a4a33'),{seed:j,text:.1});for(let i=0;i<13;i++){const x=34+i*(W-68)/12,y=H*.5+j*42-2,q=[];for(let a=0;a<6;a++)q.push([x+Math.cos(a*1.05)*14,y+Math.sin(a*1.05)*13]);cut(g,q,f([RED,GOLD,'#7d8b4d'][(i*5+j*3)%3===0?0:(i+j*2)%3]),{dots:.25,dotScale:.7,shadow:2});}}
    if(!burnt)label(g,tr('HOY'),W*.76,H*.44,84,34,{color:GOLD,rot:.07});}
  if(k==='escombros'){const r=seeded(4);for(let i=0;i<13;i++){const x=20+r()*(W-50),y=H-12-r()*(H*.62)*(1-Math.abs(x/W-.5)*1.7),s=14+r()*18;cut(g,[[x-s,y],[x-s*.3,y-s],[x+s*.8,y-s*.6],[x+s,y+s*.2],[x,y+s*.5]],f(['#8b8577','#a3907a','#8a5a48'][i%3]),{seed:i,dots:.3});}}
  return {img:c,w:c.width/Z,h:c.height/Z,ox:(10+W/2)/Z,oy:(14+H-4)/Z};
}
const thingCache=new Map();
export const getThing=(k,b)=>{const q=k+(b?'!':'');if(!thingCache.has(q))thingCache.set(q,thing(k,b));return thingCache.get(q);};
function tree(seed){const c=canvas(4*BR,6*BR),g=c.getContext('2d'),r=seeded(seed);cut(g,[[128,200],[152,200],[162,412],[116,412]],'#3a2c26',{text:.1});for(let i=0;i<8;i++){const x=70+r()*140,y=50+r()*150,p=[];for(let a=0;a<8;a++)p.push([x+Math.cos(a*.785)*(40+r()*26),y+Math.sin(a*.785)*(34+r()*20)]);cut(g,p,shade('#46543f',(r()-.5)*.3),{seed:i,dots:.2,text:.12});}return {img:c,w:4,h:6,ox:1.9,oy:5.85};}

export function makeScene(cv){
  const c=cv.getContext('2d');let W=1,H=1,D=1,set=null,setId='',reduce=false;
  const cam={x:0,z:1,want:1,pan:0,shake:0};let ppm=1,front=1,G=1,hor=1;
  const sc=y=>.5+.5*y/6,sy=y=>hor+G*y/6,sx=(x,y)=>W/2+(x-cam.x)*ppm*sc(y);
  function resize(){D=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;}
  function build(id){
    const L=LEVELS[id],b=[];let x=-26,i=0;
    const theme=x=>{let z=L.zones[0];for(const q of L.zones)if(x>=q.x)z=q;return THEMES[z.theme];};
    if(id==='primerdia'){
      while(x<L.length+30){
        if(x>-1&&x<1){b.push({...press(theme(0)),x:0});x=13.1*FS;continue;}
        if(x<0&&x+7>0){const w=-x/FS;if(w>3)b.push({...house(900+i,w,9,theme(0)),x});x=0;i++;continue;}
        if(x>=222&&x<244){b.push({...townhall(),x:226.4,k:.57});x=246;continue;}
        const r=seeded(i*17+3),plaza=x>206&&x<222;let w=6+r()*3.6;if(plaza)w=Math.min(w,Math.max(3,(222-x)/FS));
        const mk=x>62&&x<126,cine=x>98.5&&x<106&&!b.cine;if(cine)b.cine=1;
        b.push({...house(i*37+11,w,(plaza?6.5:7.6)+r()*4.6,theme(x),cine?{name:tr('CINE SAN TELMO'),color:'#6d5a78',awning:false}:mk?{awning:true}:{}),x});x+=w*FS+(r()>.72?1.1:-.03);i++;
      }
    } else {
      while(x<L.length+30){const r=seeded(i*23+8);
        if(x>61&&x<76){b.push({...ministry(),x:64});x=76.4;i++;continue;}
        const w=6+r()*3,lot=x>-2&&x<50;b.push({...house(i*41+5,w,lot?6+r()*3:7.5+r()*3.5,theme(x),lot?{shop:false}:{}),x,lot});x+=w*FS-.03+(lot&&i%3===0?1.6:0);i++;}
    }
    const far=[];for(let k=0,q=-10;q<L.length+60;k++){const r=seeded(k*7+90),w=5+r()*4,h=5+r()*7;far.push({x:q,w,h,k});q+=w-.2;}
    set={L,b,far,theme,walls:L.walls.map(()=>({})),trees:id==='vispera'?[4,19,33,50].map((x,i)=>({x,...tree(i+3)})):[],farImg:new Map()};setId=id;
  }
  function sky(s){
    const L=set.L,x=cam.x;let i=0;while(i<L.zones.length-1&&x>=L.zones[i+1].x-9)i++;
    const a=THEMES[L.zones[i].theme],n=L.zones[i+1],t=n?clamp((x-(n.x-27))/18,0,1):0;
    const prev=i>0?THEMES[L.zones[i-1].theme]:a,k=i>0?clamp((x-(L.zones[i].x-9))/16,0,1):1;
    const m=q=>mix(prev[q],a[q],k),c1=m('sky'),c2=m('sky2'),T=textures();
    c.fillStyle=c1;c.fillRect(0,0,W,H);
    const r=seeded(5),off=cam.x*4;
    for(let j=0;j<6;j++){const y=j*H*.115;c.fillStyle=j%2?c2:mix(c1,c2,.35);c.beginPath();c.moveTo(0,y+r()*8);for(let q=0;q<=12;q++)c.lineTo(W*q/12,y+(r()-.5)*7);c.lineTo(W,H);c.lineTo(0,H);c.fill();}
    const p=c.createPattern(T.news,'repeat');p.setTransform(new DOMMatrix([1.05,0,0,1.05,-off%672,0]));c.globalAlpha=.17;c.fillStyle=p;c.fillRect(0,0,W,hor);c.globalAlpha=1;
    const plaza=s.level==='primerdia'?clamp((x-184)/22,0,1):0;
    if(plaza){c.globalAlpha=plaza;const X=W*.8-(x-232)*9,Y=H*.3,R=H*.21;c.fillStyle='#d99a5b';c.beginPath();c.arc(X,Y,R,0,7);c.fill();c.globalAlpha=.1*plaza;c.fillStyle=c.createPattern(T.dots,'repeat');c.fill();c.globalAlpha=1;}
    if(s.level==='vispera'){c.fillStyle='#e6d6a4';c.beginPath();c.arc(W*.8,H*.15,H*.055,0,7);c.fill();}
    const fc=m('far'),k2=ppm*.36;
    for(const f of set.far){const X=W/2+(f.x-cam.x*.62)*k2*1.05;if(X>W+20||X+f.w*k2<-20)continue;const h=f.h*k2;c.fillStyle=shade(fc,(f.k%3-1)*.09);c.beginPath();c.moveTo(X,hor+4);c.lineTo(X+2,hor-h+(f.k%4));c.lineTo(X+f.w*k2,hor-h-3);c.lineTo(X+f.w*k2+2,hor+4);c.fill();c.fillStyle=shade(fc,-.3);c.fillRect(X-3,hor-h-7,f.w*k2+7,7);
      c.fillStyle=mix(fc,m('tint'),.42);for(let j=0;j<3;j++)for(let q=0;q<3;q++)if((f.k+j*2+q)%3)c.fillRect(X+f.w*k2*(.16+q*.28),hor-h+12+j*k2*1.6,k2*.55,k2*.8);}
    const pf=c.createPattern(T.dots,'repeat');c.globalAlpha=.06;c.fillStyle=pf;c.fillRect(0,hor-H*.35,W,H*.35);c.globalAlpha=1;
  }
  function ground(s){
    const T=textures(),w=3.4,half=W/ppm/sc(-.3)/2+w,a=Math.floor((cam.x-half)/w),b=Math.ceil((cam.x+half)/w),yt=-.3,yb=7.4;
    const top=sy(yt),bot=Math.max(H,sy(yb)),ye=(bot-hor)/G*6;
    for(let i=a;i<=b;i++){
      const x=i*w,th=set.theme(x+1),r=seeded(i+400),x0=sx(x,yt),x1=sx(x+w+.04,yt),x2=sx(x+w+.04,ye),x3=sx(x,ye);
      const col=i%2?th.ground:th.ground2;c.beginPath();c.moveTo(x0,top);c.lineTo(x1,top+2);c.lineTo(x2,bot);c.lineTo(x3,bot);c.closePath();
      c.fillStyle=shade(col,(r()-.5)*.13);c.fill();
      const p=c.createPattern(i%2?T.dots:T.news,'repeat'),k=(i%2?1.25:1.1)*cam.z,sh=(x3-x0)/(bot-top);
      p.setTransform(new DOMMatrix([k,0,sh*k,k,x0,top]));c.globalAlpha=i%2?.22:.2;c.fillStyle=p;c.fill();c.globalAlpha=1;
    }
    const strip=(xa,xb,ya,yb2,col,al=1)=>{c.globalAlpha=al;c.fillStyle=col;c.beginPath();c.moveTo(sx(xa,ya),sy(ya));c.lineTo(sx(xb,ya),sy(ya)+1);c.lineTo(sx(xb,yb2),sy(yb2));c.lineTo(sx(xa,yb2),sy(yb2)-1);c.fill();c.globalAlpha=1;};
    const lo=cam.x-half*1.1,hi=cam.x+half*1.1;
    strip(lo,hi,-.3,.62,'#2b2222',.16);strip(lo,hi,.58,.68,CREAM,.3);
    if(s.level==='primerdia'){
      for(let x=134;x<206;x+=5.2)if(x>lo&&x<hi)strip(x,x+2.7,3.05,3.24,CREAM,.88);
      if(127<hi&&133>lo)for(let j=0;j<6;j++)strip(127.5,131.6,.95+j*.85,1.35+j*.85,CREAM,.85);
      if(s.route==='callejon'){strip(126,196,-.3,1.45,'#2f2a2b',.78);strip(126,196,4.7,7.6,'#2f2a2b',.78);}
    } else strip(62,78,.7,7.4,'#d9ab3d',.62);
    for(const l of s.leaflets){if(l.x<lo||l.x>hi)continue;c.fillStyle=CREAM;const X=sx(l.x,l.y),Y=sy(l.y),k=ppm*sc(l.y)*.13;c.save();c.translate(X,Y);c.rotate(l.x*3);c.fillRect(-k,-k*.4,k*2,k*.8);c.restore();}
  }
  const blit=(p,x,y,k,flip)=>{const X=sx(x,y),Y=sy(y);if(X-p.w*k>W+50||X+p.w*k<-50)return;c.save();c.translate(X,Y);c.scale(flip?-k:k,k);c.drawImage(p.img,-p.ox,-p.oy,p.w,p.h);c.restore();};
  function shadow(x,y,k,w=1){c.save();c.translate(sx(x,y),sy(y));c.scale(k*w,k);c.fillStyle='rgba(38,27,32,.72)';c.beginPath();[[-.55,.0],[-.24,-.055],[.2,-.05],[.78,.015],[.22,.06],[-.3,.055]].forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.fill();c.restore();}
  function fire(o,t,k){
    const q=Math.floor(t*10);c.save();c.translate(sx(o.x,o.y),sy(o.y));c.scale(k,k);
    for(let i=0;i<9;i++){const r=seeded(i*13+q%6*5+o.id),x=(i/8-.5)*2.4,h=.9+r()*1.5,w=.24+r()*.2;c.fillStyle=[RED,'#d9702f',GOLD][i%3];c.beginPath();c.moveTo(x-w,-.3);c.lineTo(x-w*.8,-h*.5);c.lineTo(x+(r()-.5)*.3,-h-.35);c.lineTo(x+w*.7,-h*.45);c.lineTo(x+w,-.28);c.fill();}
    for(let i=0;i<7;i++){const u=(t*.24+i/7)%1,x=u*1.5+Math.sin(i*4)*.4,y=-1.8-u*4.6,z=.35+u*1;c.globalAlpha=(1-u)*.72;c.fillStyle=i%2?'#4a4243':'#5d5552';c.beginPath();for(let a=0;a<8;a++){const m=z*(.8+.25*Math.sin(a*5+i));c.lineTo(x+Math.cos(a*.785)*m,y+Math.sin(a*.785)*m*.7);}c.fill();}
    c.restore();
  }
  function bubble(text,X,Y,max=230,o={}){
    c.font=(o.font||'600 14px Georgia, serif');const lines=[];let l='';for(const w of text.split(' ')){if(c.measureText(l+w).width>max){lines.push(l.trim());l='';}l+=w+' ';}lines.push(l.trim());
    const w=Math.max(...lines.map(q=>c.measureText(q).width))+24,h=lines.length*18+16;X=clamp(X,w/2+8,W-w/2-8);Y=Math.max(h+64,Y);
    c.save();c.translate(X,Y);c.shadowColor='rgba(20,14,16,.5)';c.shadowBlur=5;c.shadowOffsetX=3;c.shadowOffsetY=3;c.fillStyle=o.bg||CREAM;c.beginPath();c.moveTo(-w/2,-h+2);c.lineTo(w/2-2,-h);c.lineTo(w/2,-3);c.lineTo(9,0);c.lineTo(0,11);c.lineTo(-7,1);c.lineTo(-w/2+3,0);c.closePath();c.fill();c.shadowColor='transparent';
    c.fillStyle=o.ink||INK;c.textAlign='center';c.textBaseline='middle';lines.forEach((q,i)=>c.fillText(q,0,-h+17+i*18));c.restore();
  }
  function tape(text,X,Y,col=GOLD){c.font='bold 13px Arial, sans-serif';const w=c.measureText(text).width+22;X=clamp(X,w/2+6,W-w/2-6);c.save();c.translate(X,Y);c.rotate(-.012);c.shadowColor='rgba(20,14,16,.45)';c.shadowBlur=4;c.shadowOffsetY=3;c.fillStyle=col;c.beginPath();c.moveTo(-w/2,-13);c.lineTo(w/2-3,-14);c.lineTo(w/2,-6);c.lineTo(w/2-3,0);c.lineTo(w/2,8);c.lineTo(w/2-2,13);c.lineTo(-w/2+2,14);c.lineTo(-w/2-1,5);c.lineTo(-w/2+2,-2);c.fill();c.shadowColor='transparent';c.fillStyle=col===RED||col===INK?CREAM:INK;c.textAlign='center';c.textBaseline='middle';c.fillText(text,0,1);c.restore();}
  function poseOf(s,p){
    if(p.hurt)return 'ko';if(p.held)return 'held';
    if(p.act){const k=p.act.k;return k==='leaflet'?'talk':k==='burn'?'paint':k;}
    if(p.doubt)return 'doubt';if(s.talk&&(s.talk.id===p.id||p.id===s.ctrl))return 'talk';
    return p.pose;
  }
  function draw(s,v,t,dt){
    if(setId!==s.level)build(s.level);
    const a=lead(s)||s.people[0],L=set.L;cam.want=v.tactical?.5*v.zoom:1*v.zoom;cam.z+=(cam.want-cam.z)*Math.min(1,dt*7);
    ppm=H*.15*cam.z*(W<700?.86:1);const tac=clamp((1-cam.z)*2,0,1);front=H*(.985-.13*tac);G=H*.365*(.72+.28*cam.z)*(1-.12*tac);hor=front-G;
    const span=W/ppm/2*.75,target=clamp((v.tactical?a.x+cam.pan:a.x+(v.shift??a.dir*.7+.9)),span*.55-2,L.length-span*.35+3);
    cam.x+=(target-cam.x)*Math.min(1,dt*(v.snap?60:4));v.snap=false;
    c.setTransform(D,0,0,D,0,0);
    if(s.charge&&!reduce)c.translate(Math.sin(t*31)*1.6,Math.cos(t*27)*1.4);
    sky(s);
    const bk=ppm*sc(-.3);
    for(const b of set.b)blit(b,b.x,-.3,bk*(b.k||FS));
    if(s.level==='vispera')for(const q of set.trees)blit(q,q.x,-.1,ppm*sc(0));
    s.walls.forEach((w,i)=>{const m=set.walls[i];if(!m.img||m.art!==w.art)Object.assign(m,wallArt(w.w,w.art),{art:w.art});blit(m,w.x-w.w/2,-.05,ppm*sc(-.05));});
    ground(s);
    const n=v.tactical||s.ev||v.clean?null:near(s),list=[];
    for(const p of s.people)if(p.role!=='arrested'&&!(p.role==='gone'&&p.x<cam.x-30))list.push({y:p.hurt?p.y-.2:p.y,p});
    for(const p of s.cops)list.push({y:p.y,p,cop:1});for(const p of s.npcs)list.push({y:p.y,p,npc:1});
    for(const o of s.objects)list.push({y:o.y,o});for(const q of s.cars)list.push({y:q.y,car:q});for(const k of s.stones)list.push({y:k.y,k});
    for(let j=0;j<5&&L.cordon;j++)list.push({y:.7+j*1.25,fence:L.cordon+1.1+(s.open?6*Math.sign(j-2):0),j});
    list.sort((p,q)=>p.y-q.y);
    for(const e of list){
      const y=e.y,k=ppm*sc(y);
      if(e.o){const o=e.o;if(o.x*1<cam.x-40)continue;shadow(o.x,y,k,1.9);blit(getThing(o.k,o.dead||o.life<45),o.x+(o.hit?Math.sin(t*60)*.05:0),y,k);if(o.fire>0)fire(o,t,k);continue;}
      if(e.car){shadow(e.car.x,y,k,3);blit(getThing(e.car.n===3?'furgon':'coche'),e.car.x,y,k,false);if(e.car.horn>0&&e.car.horn<2.4)bubble(tr('¡Piii!'),sx(e.car.x,y),sy(y)-k*2,120);continue;}
      if(e.k){const h=Math.sin(e.k.t*Math.PI)*2.2+1.2;c.fillStyle='#8b8577';c.fillRect(sx(e.k.x,y)-k*.07,sy(y)-h*k,k*.14,k*.13);continue;}
      if(e.fence!==undefined){if(s.open&&e.j===2)continue;const X=sx(e.fence,y),Y=sy(y);if(X<-90||X>W+90)continue;c.save();c.translate(X,Y);c.scale(k,k);c.fillStyle=BLUE;c.fillRect(-.05,-1,.06,1);c.fillRect(.5,-1.02,.06,1);c.fillStyle=e.j%2?CREAM:RED;c.fillRect(-.09,-.95,.72,.2);c.fillStyle=e.j%2?RED:CREAM;c.fillRect(-.09,-.62,.72,.18);c.restore();continue;}
      const p=e.p,X=sx(p.x,y),Y=sy(y);if(X<-140||X>W+140)continue;
      const look=e.cop?NPC.ruiz.look:e.npc?NPC[p.id].look:byId[p.id].look,me=!e.cop&&!e.npc&&p.id===s.ctrl,hot=n&&n.p===p||v.hover===p.id;
      const sel=v.tactical&&s.selected.includes(p.id);
      const sid=e.cop?(p.id.length%2?'ruiz':'polis'):p.id,sk=skin(sid,look),rim=v.clean?null:me?CREAM:hot||sel?GOLD:null;
      shadow(p.x,y,k);
      let pose=e.cop?(p.mode==='charge'||p.mode==='chase'?'push':'shield'):e.npc?(p.id==='lidia'?'record':''):poseOf(s,p);
      let it=e.cop?(p.line||p.extra||p.mode==='charge'?'escudo':null):e.npc?(p.id==='lidia'?'grabadora':p.id==='dario'&&!p.given?'panfleto':null):p.role==='ped'?(p.items[0]==='pancarta'||p.items[0]==='bandera'?null:p.items[0]||null):item(p);
      if(p.hurt||p.held||pose==='doubt')it=null;
      const jumpH=p.jump?Math.sin(p.jump/.62*Math.PI)*.62:0;
      c.save();c.translate(X,Y);c.scale(k*(p.dir<0?-1:1),k);if(p.role==='gone')c.globalAlpha=.7;
      const pp={pose,walk:p.walk,v:p.v,t:t+(p.hx||0)*.13,item:it,raised:p.raised||p.pose==='chant',id:p.id,flip:p.dir<0,jump:jumpH,k:p.act?p.act.t/p.act.dur:0,flag:p.id==='carmen'?'#8a4a56':p.id==='paco'?'#4e6b52':p.id==='vicente'?'#b0653f':''};
      if(rim)drawPuppet(c,skin(sid,look,rim),{...pp,ghost:true});
      drawPuppet(c,sk,pp);
      c.restore();
      if(!e.cop&&!e.npc){
        if(p.doubt>0){const b=Math.sin(t*5)*3;c.save();c.translate(X,Y-k*2.28+b);c.fillStyle=RED;c.beginPath();c.moveTo(-15,8);c.lineTo(1,-20);c.lineTo(16,9);c.fill();c.fillStyle=CREAM;c.font='bold 17px Arial';c.textAlign='center';c.fillText('?',0,5);c.fillStyle='rgba(37,32,31,.7)';c.fillRect(-18,13,36,5);c.fillStyle=GOLD;c.fillRect(-18,13,36*clamp(p.doubt/26,0,1),5);c.restore();}
        if(me&&!v.clean){const Y2=Y-k*(p.pose==='sit'?1.35:2.02)-jumpH*k+Math.sin(t*3)*2;c.fillStyle=INK;c.beginPath();c.moveTo(X-12,Y2-17);c.lineTo(X+12,Y2-18);c.lineTo(X,Y2+1);c.fill();c.fillStyle=CREAM;c.beginPath();c.moveTo(X-8,Y2-15);c.lineTo(X+8,Y2-15.5);c.lineTo(X,Y2-3);c.fill();}
        if(p.held){c.save();c.translate(X,Y-k*2.2);c.fillStyle=INK;c.fillRect(-24,0,48,8);c.fillStyle=BLUE;c.fillRect(-22,2,44*clamp(p.held.t/5.2,0,1),4);c.restore();}
        if(v.tactical&&p.role==='mani'){
          const w=k*.45;c.fillStyle='rgba(37,32,31,.75)';c.fillRect(X-w,Y-k*2.12,w*2,5);c.fillStyle=p.energy>35?'#8aa050':RED;c.fillRect(X-w+1,Y-k*2.12+1,(w*2-2)*p.energy/100,3);
          if(isActivist(p)){c.fillStyle=RED;c.fillRect(X+w+2,Y-k*2.12-1,6,7);}
          if(sel){c.strokeStyle=GOLD;c.lineWidth=2.5;const u=k*.55,h=k*2;for(const [i,j] of [[-1,0],[1,0],[-1,1],[1,1]]){c.beginPath();c.moveTo(X+i*u,Y-j*h+(j?1:-1)*9);c.lineTo(X+i*u,Y-j*h);c.lineTo(X+i*(u-9),Y-j*h);c.stroke();}}
        }
      }
    }
    if(v.tactical)for(const p of s.people){
      if(p.role!=='mani')continue;const o=p.ord==='attack'?s.objects[p.obj]:p.ord==='move'&&p.tx!==null?{x:p.tx,y:p.ty}:null;if(!o)continue;
      c.strokeStyle=p.ord==='attack'?RED:BLUE;c.lineWidth=2;c.setLineDash([9,5]);c.beginPath();c.moveTo(sx(p.x,p.y),sy(p.y)-8);c.lineTo(sx(o.x,o.y),sy(o.y));c.stroke();c.setLineDash([]);
    }
    const ch=mani(s).filter(p=>p.pose==='chant'&&!p.hurt);
    if(ch.length>3&&(!v.clean||v.photo)){const mx=ch.reduce((q,p)=>q+p.x,0)/ch.length,X=clamp(sx(mx,3),W*.24,W*.76),Y=Math.max(150,hor-ppm*.95),q=Math.floor(t*8);c.save();c.translate(X+(reduce?0:Math.sin(q*3)*2),Y);c.rotate(-.03+(reduce?0:Math.sin(q*2)*.008));const f=Math.min(44,W*.035);c.font=sans(f,'900');const w=c.measureText(CHANTS[s.chantN]).width;c.fillStyle=RED;c.beginPath();c.moveTo(-w/2-22,-f*.75);c.lineTo(w/2+18,-f*.85);c.lineTo(w/2+25,f*.7);c.lineTo(-w/2-15,f*.8);c.fill();c.fillStyle=CREAM;c.textAlign='center';c.textBaseline='middle';c.fillText(CHANTS[s.chantN],0,0);c.restore();}
    for(const b of v.clean?[]:s.speech){const p=s.people.find(p=>p.id===b.id)||s.npcs.find(p=>p.id===b.id);if(p&&Math.abs(sx(p.x,p.y)-W/2)<W*.6)bubble(b.text,sx(p.x,p.y),sy(p.y)-ppm*sc(p.y)*2.1-(p.doubt?26:0));}
    if(n&&!v.clean&&!s.talk&&n.k!=='mani'){const q=n.p||n.o,low=s.speech.some(b=>b.id===q.id);tape((v.touch?'':'E · ')+n.label,sx(q.x,q.y),low?Math.min(H-150,sy(q.y)+20):sy(q.y)-ppm*sc(q.y)*(n.o?1.1:n.p.doubt?2.75:2.25)-6);}
    if(v.box){c.fillStyle='rgba(227,183,92,.18)';c.strokeStyle=GOLD;c.lineWidth=2;const {x0,y0,x1,y1}=v.box;c.fillRect(x0,y0,x1-x0,y1-y0);c.strokeRect(x0,y0,x1-x0,y1-y0);}
    if(v.mark&&v.mark.t>0){v.mark.t-=dt;c.strokeStyle=v.mark.c||GOLD;c.lineWidth=3;const X=sx(v.mark.x,v.mark.y),Y=sy(v.mark.y),r=18*(1.4-v.mark.t);c.beginPath();c.ellipse(X,Y,r*1.7,r*.6,0,0,7);c.stroke();}
    v.cam=cam.x;v.span=W/ppm;
  }
  const world=(X,Y)=>{const y=clamp((Y-hor)/G*6,.7,5.5);return {x:cam.x+(X-W/2)/(ppm*sc(y)),y,ground:Y>hor-8};};
  const boxOf=p=>{const k=ppm*sc(p.y),X=sx(p.x,p.y),Y=sy(p.y);return {x0:X-k*.42,x1:X+k*.42,y0:Y-k*(p.hurt?.8:1.95),y1:Y+6,y:Y};};
  const pick=(s,X,Y)=>{let b=null;for(const p of s.people){if(p.role==='gone'||p.role==='arrested')continue;const q=boxOf(p);if(X>q.x0&&X<q.x1&&Y>q.y0&&Y<q.y1&&(!b||p.y>b.y))b=p;}return b;};
  const pickObj=(s,X,Y)=>{for(const o of s.objects){if(o.dead||o.k==='escombros')continue;const q=getThing(o.k),k=ppm*sc(o.y),x=sx(o.x,o.y),y=sy(o.y);if(Math.abs(X-x)<q.w*k*.5&&Y<y+5&&Y>y-q.h*k)return o;}return null;};
  return {resize,draw,world,pick,pickObj,boxOf,cam,setReduce:v=>{reduce=v;},reset(){setId='';},screen:(x,y)=>[sx(x,y),sy(y)]};
}
