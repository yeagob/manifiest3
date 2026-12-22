// Original small acoustic sketch: a pulse, a soft clave and muted brass.
export function makeSound(){
 let ctx,bus,air,bar=-1,enabled=true,next=0;
 function unlock(){
  if(!enabled)return;
  try{
   if(!ctx){
    ctx=new AudioContext();bus=ctx.createGain();bus.gain.value=.29;bus.connect(ctx.destination);
    air=ctx.createBuffer(1,ctx.sampleRate*.22,ctx.sampleRate);
    const data=air.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  }catch{enabled=false;}
 }
 function pluck(f,at,len,amp,wave='sine',drop=1){
  if(!ctx||!enabled)return;
  const osc=ctx.createOscillator(),v=ctx.createGain();osc.type=wave;
  osc.frequency.setValueAtTime(f,at);osc.frequency.exponentialRampToValueAtTime(f*drop,at+len*.6);
  v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(amp,at+.009);v.gain.exponentialRampToValueAtTime(.0001,at+len);
  osc.connect(v);v.connect(bus);osc.start(at);osc.stop(at+len+.01);
 }
 function brush(at){
  const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),v=ctx.createGain();n.buffer=air;bp.type='bandpass';bp.frequency.value=1700;
  v.gain.setValueAtTime(.09,at);v.gain.exponentialRampToValueAtTime(.0001,at+.135);n.connect(bp);bp.connect(v);v.connect(bus);n.start(at);n.stop(at+.15);
 }
 function cue(type){
  if(!enabled||!ctx)return;let now=ctx.currentTime;
  if(type==='hush'){bus.gain.setTargetAtTime(.14,now,.14);return;}
  if(type==='shock'){
   bus.gain.setTargetAtTime(.29,now,.08);
   pluck(95,now,.54,.42,'sine',.51);brush(now+.07);pluck(180,now+.03,.3,.135,'triangle',.64);return;
  }
  bus.gain.setTargetAtTime(.29,now,.09);
  const scale=type==='win'?[392,493.88,587.33,783.99,880,987.77,1174.66]:type==='join'?[392,523.25]:type==='phone'?[523.25,659.26]:type==='phase'?[440,659.26,880]:[392];
  scale.forEach((v,i)=>pluck(v,now+i*(type==='win'?.135:.07),.46,.18,'triangle'));
 }
 function play(s,paused){
  if(!ctx||!enabled)return;const now=ctx.currentTime;
  if(paused){next=now;return;}
  if(!s.cinematic&&(s.beat||s.rallied||s.dancing)){
   if(next<now-.2)next=now;
   while(next<=now+.08){
    const step=(++bar)%16;
    if(step%4===0||step===11)pluck(141,next,.26,.45,'sine',.37);
    if(step%4===2||step===13)brush(next);
    if(step%2===0)pluck([130.81,164.81,196,164.81,146.83,164.81,196,164.81][step/2],next,.31,.11,'triangle',.99);
    if(s.dancing&&[3,6,9,13,15].includes(step))pluck([659,783,932,880][step%4],next,.15,.13,'sine',.97);
    if([1,4,7,10,12,15].includes(step))pluck(755,next,.065,.09,'triangle',.89);
    if(step%4===0)pluck([392,493.88,440,523.25][step/4],next,.35,.13,'sine');
    next+=.172;
   }
  }else{bar=-1;next=now;}
 }
 function toggle(){enabled=!enabled;if(enabled)unlock();if(bus)bus.gain.setTargetAtTime(enabled?.29:0,ctx.currentTime,.015);return enabled;}
 return {unlock,toggle,cue,play,on:()=>enabled};
}