import {cut,canvas,shade,hash,INK,CREAM,GOLD,rect,sans} from './paper.js';
import {SIGNS} from './levels.js';
import {tr} from './idioma.js';
const RES=170;
const cache=new Map();
function piece(w,h,ox,oy,draw,outline){
  const pad=9,c=canvas(w*RES+pad*2,h*RES+pad*2),g=c.getContext('2d');
  g.translate(pad+ox*RES,pad+oy*RES);
  draw(g);
  if(outline){
    const o=canvas(c.width,c.height),q=o.getContext('2d');
    for(let a=0;a<12;a++)q.drawImage(c,Math.cos(a*Math.PI/6)*4,Math.sin(a*Math.PI/6)*4);
    q.globalCompositeOperation='source-in';q.fillStyle=outline;q.fillRect(0,0,o.width,o.height);
    return {img:o,ox:(ox+pad/RES),oy:(oy+pad/RES),w:o.width/RES,h:o.height/RES};
  }
  return {img:c,ox:(ox+pad/RES),oy:(oy+pad/RES),w:c.width/RES,h:c.height/RES};
}
const P = pts => pts.map(([x,y])=>[x*RES,y*RES]);
const put = (g,pts,color,o={}) => cut(g,P(pts),color,{amp:.9,step:11,shadow:2.4,blur:3,...o});

function headgear(g,kind,color,seed){
  const o={seed,text:.12,textScale:.6},h=(pts,c=color,q={})=>put(g,pts,c,{...o,...q});
  switch(kind){
    case 'gorra':h([[-.21,-.2],[-.2,-.37],[-.07,-.46],[.12,-.44],[.27,-.33],[.15,-.27],[-.08,-.27],[-.12,-.18]]);break;
    case 'boina':h([[-.25,-.3],[-.2,-.42],[.02,-.47],[.2,-.4],[.22,-.32],[.0,-.29],[-.14,-.27],[-.16,-.17],[-.2,-.18]]);break;
    case 'casco':h([[-.21,-.27],[-.19,-.42],[-.05,-.5],[.1,-.48],[.2,-.38],[.29,-.27]]);h([[-.03,-.5],[.04,-.51],[.06,-.3],[-.02,-.3]],shade(color,.25),{shadow:0});break;
    case 'sombrero':h([[-.3,-.28],[-.17,-.32],[-.15,-.52],[.12,-.55],[.15,-.33],[.31,-.31],[.27,-.25],[-.26,-.23]]);h([[-.16,-.36],[.15,-.38],[.15,-.33],[-.17,-.31]],GOLD,{shadow:0});break;
    case 'melena':h([[-.23,.03],[-.26,-.25],[-.15,-.43],[.05,-.45],[.18,-.34],[.13,-.26],[-.06,-.27],[-.08,-.1],[-.07,.06]]);break;
    case 'coleta':h([[-.18,-.16],[-.2,-.34],[-.06,-.44],[.13,-.41],[.18,-.29],[-.05,-.27],[-.1,-.16]]);h([[-.19,-.3],[-.34,-.24],[-.37,.0],[-.28,.03],[-.26,-.14],[-.17,-.2]]);break;
    case 'trenzas':h([[-.19,-.15],[-.2,-.36],[-.05,-.45],[.14,-.41],[.18,-.29],[-.05,-.27],[-.1,-.14]]);for(let i=0;i<3;i++)h([[-.24+i*.07,-.2],[-.19+i*.07,-.2],[-.18+i*.05,.14-i*.05],[-.25+i*.05,.13-i*.05]],shade(color,i*.12));break;
    case 'moño':h([[-.18,-.15],[-.2,-.33],[-.05,-.42],[.13,-.4],[.17,-.28],[-.05,-.26],[-.1,-.15]]);h([[-.2,-.36],[-.25,-.46],[-.13,-.55],[-.02,-.48],[-.05,-.38]],shade(color,.1));break;
    case 'rizos':h([[-.22,-.08],[-.28,-.2],[-.24,-.3],[-.27,-.4],[-.14,-.43],[-.1,-.52],[.02,-.47],[.12,-.51],[.17,-.41],[.25,-.36],[.16,-.27],[-.04,-.27],[-.09,-.1]],color,{amp:3,step:6});break;
    case 'media':h([[-.21,-.04],[-.22,-.33],[-.08,-.44],[.12,-.42],[.19,-.3],[.12,-.26],[-.04,-.27],[-.07,-.05]]);break;
    case 'calva':h([[-.18,-.1],[-.21,-.24],[-.17,-.31],[-.11,-.25],[-.1,-.11]]);break;
    case 'rapado':h([[-.18,-.18],[-.19,-.34],[-.05,-.41],[.12,-.38],[.15,-.29],[-.06,-.28],[-.11,-.18]],color,{dots:.4});break;
    case 'velo':h([[-.25,.06],[-.26,-.27],[-.12,-.44],[.08,-.43],[.18,-.31],[.1,-.27],[-.04,-.26],[-.07,-.05],[.14,.0],[.15,.08],[-.05,.13]]);break;
    case 'pañuelo':h([[-.22,-.1],[-.21,-.35],[-.05,-.45],[.13,-.41],[.18,-.29],[-.05,-.26],[-.12,-.12],[-.28,-.02]],color,{dots:.35});break;
    case 'capucha':h([[-.27,.05],[-.28,-.28],[-.13,-.46],[.09,-.44],[.21,-.29],[.1,-.25],[-.04,-.27],[-.08,-.08],[-.06,.07]]);break;
    default:h([[-.18,-.16],[-.21,-.35],[-.06,-.46],[.14,-.42],[.2,-.3],[.08,-.28],[-.05,-.27],[-.1,-.16]]);
  }
}
function head(g,l,seed){
  const e=l.extra||'';
  put(g,[[-.07,.06],[-.06,-.06],[.07,-.06],[.08,.06]],shade(l.skin,-.18),{shadow:0});
  put(g,[[-.15,-.03],[-.17,-.3],[.12,-.33],[.14,-.24],[.215,-.165],[.15,-.13],[.13,-.02],[.02,.02]],l.skin,{seed,dots:.42,dotScale:.62});
  put(g,[[-.08,-.262],[.135,-.262],[.14,-.2],[-.07,-.196]],CREAM,{seed:seed+1,shadow:0,amp:.6});
  put(g,[[.06,-.255],[.115,-.255],[.115,-.205],[.06,-.205]],INK,{shadow:0,amp:.3});
  if(e.includes('barba'))put(g,[[-.15,-.12],[-.02,-.12],[.14,-.11],[.14,.0],[.04,.07],[-.1,.02]],l.hair==='calva'?l.hairC:INK,{seed,dots:.2});
  if(e.includes('bigote'))put(g,[[.02,-.125],[.17,-.135],[.19,-.085],[.03,-.08]],l.hair==='calva'||l.hair==='boina'?'#8d8475':INK,{shadow:0});
  headgear(g,l.hair,l.hairC,seed);
  if(e.includes('gafas')){g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(.03*RES,-.275*RES,.11*RES,.085*RES);g.beginPath();g.moveTo(.03*RES,-.24*RES);g.lineTo(-.1*RES,-.25*RES);g.stroke();}
}
function torso(g,l,seed){
  const b=l.build,t=l.top,c=l.topC,o={seed,text:.17,textScale:.72};
  const long=['abrigo','bata','delantal'].includes(t),end=long?.2:.05,w=.27*b;
  if((l.extra||'').includes('mochila'))put(g,[[-w-.17,-.5],[-w+.02,-.53],[-w+.02,-.12],[-w-.18,-.1]],shade(c,-.35),{seed:seed+4});
  put(g,[[-.17*b,-.585],[.15*b,-.6],[w+.0,-.08],[w+.02,end],[-w-.03,end+.02],[-w+.02,-.1]],c,o);
  g.save();g.globalAlpha=.75;put(g,[[-.09*b,-.45],[.07*b,-.47],[.13*b,-.12],[.02,.01],[-.11*b,-.1]],shade(c,-.28),{seed:seed+2,shadow:0,dots:.32,dotScale:.8});g.restore();
  if(t==='delantal')put(g,[[-.02,-.42],[.15*b,-.42],[.22*b,.17],[-.08,.19]],CREAM,{seed:seed+3,shadow:1.5,text:.14,textScale:.6});
  if(t==='chaleco'){put(g,[[-.17*b,-.57],[-.08*b,-.58],[-.1*b,.03],[-w,.04]],CREAM,{shadow:0,text:.1});}
  if(t==='mono'){put(g,[[-.12*b,-.4],[.1*b,-.41],[.1*b,-.2],[-.12*b,-.19]],shade(c,.2),{shadow:1});}
  if(t==='bata')put(g,[[.02,-.56],[.06,-.56],[.09,.18],[.05,.18]],shade(c,.35),{shadow:0});
  if(t==='sudadera')put(g,[[-.1*b,-.18],[.16*b,-.19],[.19*b,-.02],[-.13*b,-.01]],shade(c,-.15),{shadow:1});
  if(t==='uniforme'){put(g,[[-w-.01,-.1],[w+.01,-.11],[w+.02,-.04],[-w-.02,-.03]],INK,{shadow:0});put(g,[[.02,-.46],[.13,-.46],[.13,-.35],[.02,-.35]],'#4f86a3',{shadow:1});}
  const collar=(l.extra||'').includes('cuello')?GOLD:t==='uniforme'?'#1d3d5b':t==='abrigo'||t==='camisa'?CREAM:shade(c,.3);
  put(g,[[-.16,-.6],[-.02,-.66],[.13,-.63],[.15,-.55],[.02,-.52],[-.13,-.53]],collar,{seed:seed+7,shadow:1.6});
}
export function skin(id,l,outline=null){
  const key=id+(outline||'');if(cache.has(key))return cache.get(key);
  const seed=hash(id),far=shade(l.topC,-.22),leg=l.top==='uniforme'?'#1b2f42':INK,leg2=l.top==='uniforme'?'#5a4a48':'#5d4c49',b=l.build;
  const limb=(w,h,ox,oy,f)=>piece(w,h,ox,oy,f,outline);
  const s={look:l,
    thighN:limb(.3,.5,.15,.05,g=>put(g,[[-.125*b,-.04],[.135*b,-.04],[.1,.43],[-.09,.43]],leg,{seed})),
    thighF:limb(.3,.5,.15,.05,g=>put(g,[[-.12*b,-.04],[.13*b,-.04],[.095,.43],[-.085,.43]],leg2,{seed:seed+1})),
    shinN:limb(.42,.5,.14,.05,g=>{put(g,[[-.09,-.02],[.1,-.02],[.08,.39],[-.07,.39]],leg,{seed:seed+2});put(g,[[-.08,.35],[.07,.34],[.23,.405],[.22,.43],[-.09,.435]],shade(leg,-.2),{seed,shadow:1});}),
    shinF:limb(.42,.5,.14,.05,g=>{put(g,[[-.085,-.02],[.095,-.02],[.075,.39],[-.065,.39]],leg2,{seed:seed+3});put(g,[[-.08,.35],[.07,.34],[.23,.405],[.22,.43],[-.09,.435]],leg,{seed,shadow:1});}),
    armN:limb(.3,.42,.15,.06,g=>put(g,[[-.1*b,-.04],[.095*b,-.05],[.085,.31],[-.08,.31]],l.topC,{seed:seed+4,text:.14,textScale:.6})),
    armF:limb(.3,.42,.15,.06,g=>put(g,[[-.075*b,-.03],[.07*b,-.04],[.065,.31],[-.06,.31]],far,{seed:seed+5})),
    foreN:limb(.32,.46,.15,.06,g=>{put(g,[[-.05,.22],[.05,.21],[.07,.33],[.0,.37],[-.06,.31]],l.skin,{seed,dots:.35,dotScale:.6});put(g,[[-.08,-.02],[.085,-.02],[.075,.25],[-.08,.26]],l.topC,{seed:seed+6,text:.14,textScale:.6});}),
    foreF:limb(.32,.46,.15,.06,g=>{put(g,[[-.05,.22],[.05,.21],[.07,.33],[.0,.37],[-.06,.31]],l.skin,{seed,dots:.35,dotScale:.6});put(g,[[-.06,-.02],[.065,-.02],[.06,.25],[-.065,.26]],far,{seed:seed+7});}),
    torso:limb(1,1.05,.5,.74,g=>torso(g,l,seed)),
    head:limb(.85,.85,.43,.62,g=>head(g,l,seed))
  };
  cache.set(key,s);return s;
}
const propCache=new Map();
export function prop(kind,arg=''){
  const key=kind+arg;if(propCache.has(key))return propCache.get(key);
  let p;
  if(kind==='pancarta')p=piece(1.35,1.5,.6,1.42,g=>{put(g,[[-.022,-.75],[.022,-.75],[.025,.05],[-.02,.05]],INK);put(g,[[-.55,-1.32],[.64,-1.2],[.6,-.74],[-.58,-.84]],CREAM,{amp:1.4,text:.05});g.save();g.translate(.03*RES,-1.02*RES);g.rotate(.085);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';let s=.27*RES;g.font=sans(s);const m=g.measureText(arg).width;if(m>1.04*RES)s*=1.04*RES/m;g.font=sans(s);g.fillText(arg,0,0);g.restore();});
  else if(kind==='bandera')p=piece(1.1,1.7,.12,1.6,g=>{put(g,[[-.02,-1.55],[.02,-1.55],[.022,.08],[-.02,.08]],INK);const c=arg||'#b7392f';put(g,[[.01,-1.52],[.42,-1.46],[.9,-1.53],[.84,-1.2],[.9,-.9],[.45,-.86],[.01,-.92]],c,{text:.14});put(g,[[.3,-1.33],[.5,-1.35],[.52,-1.08],[.3,-1.06]],GOLD,{shadow:1});});
  else if(kind==='musica')p=piece(.62,.45,.31,.05,g=>{put(g,[[-.27,.05],[.27,.04],[.28,.34],[-.28,.35]],'#3b3634',{text:.1});for(const x of [-.15,.15]){put(g,[[x-.09,.12],[x+.09,.12],[x+.09,.29],[x-.09,.29]],'#a99b7d',{dots:.6,dotScale:.6,shadow:1});}put(g,[[-.05,.1],[.05,.1],[.05,.16],[-.05,.16]],'#b7392f',{shadow:0});});
  else if(kind==='spray')p=piece(.2,.3,.1,.17,g=>{put(g,[[-.045,-.1],[.045,-.1],[.045,.1],[-.045,.1]],'#4f8f86');put(g,[[-.025,-.15],[.025,-.15],[.025,-.1],[-.025,-.1]],CREAM,{shadow:0});});
  else if(kind==='mechero')p=piece(.2,.3,.1,.2,g=>{put(g,[[-.03,-.05],[.03,-.05],[.03,.07],[-.03,.07]],'#b7392f');put(g,[[-.02,-.07],[.0,-.17],[.025,-.07]],GOLD,{shadow:0});});
  else if(kind==='piedra')p=piece(.24,.2,.12,.1,g=>put(g,[[-.07,-.02],[-.02,-.07],[.06,-.05],[.08,.02],[.02,.07],[-.06,.05]],'#8b8577',{dots:.5,dotScale:.5}));
  else if(kind==='movil')p=piece(.2,.28,.1,.16,g=>{put(g,[[-.045,-.12],[.045,-.12],[.045,.06],[-.045,.06]],INK);put(g,[[-.032,-.1],[.032,-.1],[.032,.03],[-.032,.03]],'#9fc0c4',{shadow:0});});
  else if(kind==='panfleto')p=piece(.36,.3,.18,.15,g=>{for(let i=0;i<3;i++)put(g,[[-.12+i*.03,-.09+i*.02],[.08+i*.03,-.11+i*.02],[.1+i*.03,.06+i*.02],[-.1+i*.03,.08+i*.02]],i===1?GOLD:CREAM,{text:.4,textScale:.35,shadow:1});});
  else if(kind==='flor')p=piece(.3,.5,.15,.38,g=>{put(g,[[-.012,-.2],[.012,-.2],[.012,.08],[-.012,.08]],'#5d7045',{shadow:0});for(let i=0;i<5;i++){const a=i*1.257;put(g,[[Math.cos(a)*.03,-.25+Math.sin(a)*.03],[Math.cos(a-.4)*.11,-.25+Math.sin(a-.4)*.11],[Math.cos(a+.4)*.11,-.25+Math.sin(a+.4)*.11]],'#c9473b',{shadow:1});}put(g,[[-.03,-.28],[.03,-.28],[.03,-.22],[-.03,-.22]],GOLD,{shadow:0});});
  else if(kind==='megafono')p=piece(.5,.4,.12,.2,g=>{put(g,[[-.06,-.05],[.12,-.07],[.34,-.17],[.34,.15],[.12,.06],[-.06,.05]],CREAM,{text:.12});put(g,[[.31,-.18],[.36,-.18],[.36,.17],[.31,.16]],'#b7392f',{shadow:0});});
  else if(kind==='poema')p=piece(.4,.3,.2,.16,g=>{put(g,[[-.15,-.08],[0,-.05],[.0,.09],[-.15,.06]],CREAM,{text:.45,textScale:.3});put(g,[[0,-.05],[.15,-.08],[.15,.06],[0,.09]],'#e2d0a0',{text:.45,textScale:.3});});
  else if(kind==='ovni')p=piece(1.1,.6,.55,.42,g=>{put(g,[[-.2,-.12],[-.12,-.29],[.1,-.31],[.2,-.12]],'#9fc0b4',{dots:.3});put(g,[[-.48,-.03],[-.2,-.15],[.2,-.15],[.49,-.04],[.2,.08],[-.2,.08]],'#b9a77f',{text:.2});for(const x of [-.25,0,.25])put(g,[[x-.04,-.06],[x+.04,-.06],[x+.04,.01],[x-.04,.01]],GOLD,{shadow:0});});
  else if(kind==='escudo')p=piece(.55,.95,.27,.3,g=>{put(g,[[-.2,-.25],[.22,-.23],[.21,.42],[.02,.56],[-.21,.43]],'#5b8da3',{text:.2,textScale:.6});put(g,[[-.12,-.1],[.13,-.09],[.13,.03],[-.12,.02]],'#dfe3cf',{shadow:0});g.fillStyle='#1d3d5b';g.font=sans(.075*RES);g.textAlign='center';g.fillText(tr('POLICÍA'),0,-.015*RES);});
  else if(kind==='baston')p=piece(.2,.75,.1,.05,g=>put(g,[[-.015,0],[.02,0],[.02,.65],[-.015,.65]],'#5a3a28'));
  else if(kind==='grabadora')p=piece(.3,.3,.15,.2,g=>{put(g,[[-.03,-.14],[.03,-.14],[.03,.06],[-.03,.06]],INK);put(g,[[-.05,-.19],[.05,-.19],[.05,-.1],[-.05,-.1]],'#b7392f',{dots:.4,dotScale:.4});});
  propCache.set(key,p);return p;
}
const spr = (c,p) => c.drawImage(p.img,-p.ox,-p.oy,p.w,p.h);
const joint = (c,x,y,a,f) => {c.save();c.translate(x,y);c.rotate(a);f();c.restore();};
export const signFor = id => SIGNS[hash(id)%SIGNS.length];

export function drawPuppet(c,sk,o){
  const {pose='',walk=0,v=0,t=0,item=null,raised=false,id=''}=o,b=sk.look.build||1;
  const q=Math.floor(t*12)/12,ph=Math.floor(walk/(Math.PI*2)*12)/12*Math.PI*2,amp=Math.min(1,v/2.4),run=v>3.7?1.25:1;
  let tN=Math.sin(ph)*.52*amp*run,tF=-tN,sN=Math.max(0,-Math.sin(ph-.9))*.95*amp*run,sF=Math.max(0,-Math.sin(ph+Math.PI-.9))*.95*amp*run;
  let aN=-Math.sin(ph)*.55*amp+.12,aF=Math.sin(ph)*.55*amp-.1,fN=-.35-.2*amp,fF=-.3-.2*amp,lean=.03+.06*amp*run,hip=.86,bob=Math.abs(Math.sin(ph))*.035*amp,nod=0,tilt=0;
  const breath=Math.sin(q*2+id.length)*.012;
  if(!amp){tN=-.13;tF=.15;}
  if(pose==='dance'){const k=Math.sin(q*8.4+id.length);tN=k*.35;tF=-k*.3;sN=Math.max(0,k)*.7;sF=Math.max(0,-k)*.7;aN=-2.1+k*.6;aF=-1.7-k*.7;fN=-.7;fF=-.6;lean=k*.1;bob=Math.abs(k)*.07;nod=-k*.12;}
  if(pose==='chant'){const k=Math.sin(q*6.5+id.length*2);aF=-2.5+k*.28;fF=-.35;nod=-.12;if(!item)aN=-.4;}
  if(pose==='sit'){hip=.2;tN=-2.2;tF=-2.08;sN=1.65;sF=1.45;aN=-.5;aF=-.6;fN=-.8;fF=-.7;lean=-.05;bob=0;}
  if(pose==='music'){nod=Math.sin(q*8)*.09;aN=.15;fN=-.6;}
  if(pose==='record'){aN=-1.45;fN=-.45;}
  if(pose==='paint'){const k=Math.sin(q*9);aN=-2+k*.4;fN=-.3;}
  if(pose==='throw'){aN=-2.8+Math.min(1,o.k||0)*2;fN=-.5;lean=.14;}
  if(pose==='strike'){aN=-1.5;fN=-.05;lean=.22;tN=-.4;tF=.35;}
  if(pose==='speech'){aN=-1.75;fN=-.9;aF=-2.1+Math.sin(q*5)*.3;}
  if(pose==='poem'){aN=-1.1;fN=-.7;aF=-.9+Math.sin(q*2)*.25;nod=.1;}
  if(pose==='ufo'){aN=-2.9;fN=-.1;aF=-2.7;fF=-.1;}
  if(pose==='doubt'){nod=.24;lean=.12;aN=-.75;fN=-1.6;aF=-.65;fF=-1.5;}
  if(pose==='talk'){aN=-.7+Math.sin(q*5)*.25;fN=-.8;nod=Math.sin(q*4)*.05;}
  if(pose==='held'){lean=.35;aN=.7;aF=.6;fN=.1;fF=.1;nod=.2;}
  if(pose==='shield'){aN=-.7;fN=-.75;aF=.1;}
  if(pose==='push'){aN=-1.2;fN=-.35;lean=.2;}
  if(raised&&item){aN=-1.7;fN=-.75;}
  c.save();
  if(pose==='ko'){c.translate(0,-.12);c.rotate(-Math.PI/2+.08);c.translate(0,.9);lean=0;tN=.25;tF=-.15;sN=.5;aN=-.6;aF=.4;hip=.86;}
  c.translate(0,-hip-bob-(o.jump||0));
  c.save();c.scale(b,1);
  joint(c,-.03,0,tF,()=>{spr(c,sk.thighF);joint(c,0,.41,sF,()=>spr(c,sk.shinF));});
  c.restore();
  c.rotate(lean);
  const farArm=()=>joint(c,.05*b,-.52,aF,()=>{spr(c,sk.armF);joint(c,0,.29,fF,()=>spr(c,sk.foreF));});
  if(pose!=='chant'&&pose!=='dance'&&pose!=='speech'&&pose!=='ufo')farArm();
  c.rotate(-lean);c.save();c.scale(b,1);
  joint(c,.02,0,tN,()=>{spr(c,sk.thighN);joint(c,0,.41,sN,()=>spr(c,sk.shinN));});
  c.restore();c.rotate(lean);
  if(['chant','dance','speech','ufo'].includes(pose))farArm();
  spr(c,sk.torso);
  joint(c,0,-.6+breath,nod,()=>spr(c,sk.head));
  joint(c,-.04*b,-.5,aN,()=>{
    spr(c,sk.armN);
    joint(c,0,.29,fN,()=>{
      if(item&&!o.ghost){
        c.save();c.translate(.01,.3);c.rotate(-aN-fN-lean);
        const shake=(item==='pancarta'&&raised)?Math.sin(q*21)*.035:0;
        if(item==='pancarta'){c.rotate((raised?-.05:.62)+shake);c.translate(0,raised?.12:.28);if(o.flip)c.scale(-1,1);spr(c,prop('pancarta',signFor(id)));}
        else if(item==='bandera'){c.rotate((raised?.1+Math.sin(q*4)*.12:.45));c.translate(0,.3);spr(c,prop('bandera',o.flag||''));}
        else if(item==='escudo'){c.translate(.1,0);if(o.flip)c.scale(-1,1);spr(c,prop('escudo'));}
        else if(item==='ovni'){c.translate(pose==='ufo'?.1:0,pose==='ufo'?-.3+Math.sin(q*5)*.08:.05);c.scale(pose==='ufo'?1:.62,pose==='ufo'?1:.62);spr(c,prop('ovni'));}
        else spr(c,prop(item));
        c.restore();
      }
      spr(c,sk.foreN);
    });
  });
  if((sk.look.extra||'').includes('baston')&&pose!=='sit'&&pose!=='ko')joint(c,.27,-.25,-lean,()=>spr(c,prop('baston')));
  c.restore();
}
export function portrait(id,l,w=150,h=170,bg='#c9b98d'){
  const c=canvas(w,h),g=c.getContext('2d'),sk=skin(id,l);
  cut(g,rect(4,4,w-12,h-12,2),bg,{text:.2,textScale:.7,dots:.14,seed:hash(id)});
  g.save();g.beginPath();g.rect(5,2,w-14,h-10);g.clip();
  const k=w*1.32;g.translate(w*.46,h*1.17);g.scale(k,k);
  g.drawImage(sk.torso.img,-sk.torso.ox,-sk.torso.oy,sk.torso.w,sk.torso.h);
  g.translate(0,-.6);g.drawImage(sk.head.img,-sk.head.ox,-sk.head.oy,sk.head.w,sk.head.h);g.restore();
  return c;
}
