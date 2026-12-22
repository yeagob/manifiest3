const RITMO=[['x...x...x...x..x','..x.x.x...x.x.xx','x..x..x...x.x...'],['x.......x.......','....x.......x...','x.......x...x...'],['x.x.x.x.x.x.x.x.','xxxxxxxxxxxxxxxx','....x.......x.x.'],['..x...x...x..x..','x..x..x.x..x..x.','x.x...x.x...x...']];
export function makeSound(){
  let horn=0,x=null,master,mus,fx,noise,next=0,beat=0,vol={music:.7,fx:.8};
  function unlock(){
    try{
      if(!x){x=new AudioContext();master=x.createGain();master.gain.value=.5;master.connect(x.destination);mus=x.createGain();fx=x.createGain();mus.connect(master);fx.connect(master);noise=x.createBuffer(1,x.sampleRate,x.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;set(vol);}
      if(x.state==='suspended')x.resume().catch(()=>{});
    }catch{x=null;}
  }
  function set(v){vol={...vol,...v};if(x){mus.gain.setTargetAtTime(vol.music,x.currentTime,.03);fx.gain.setTargetAtTime(vol.fx,x.currentTime,.03);}}
  function tone(out,f,at,len,amp,type='sine',to=1){const o=x.createOscillator(),g=x.createGain();o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(Math.max(20,f*to),at+len*.7);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(amp,at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+len);o.connect(g);g.connect(out);o.start(at);o.stop(at+len+.02);}
  function hiss(out,at,len,amp,f,q=1){const n=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain();n.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(amp,at);g.gain.exponentialRampToValueAtTime(.0001,at+len);n.connect(b);b.connect(g);g.connect(out);n.start(at,Math.random()*.6,len+.02);}
  function cue(k){
    if(!x)return;const t=x.currentTime;
    if(k==='paper'){hiss(fx,t,.12,.2,2600,.6);hiss(fx,t+.05,.09,.13,4100,.7);}
    else if(k==='join'){[392,523.3,659.3].forEach((f,i)=>tone(fx,f,t+i*.07,.34,.13,'triangle'));}
    else if(k==='done'){[523.3,659.3,784,1046.5].forEach((f,i)=>tone(fx,f,t+i*.09,.42,.14,'triangle'));}
    else if(k==='bad'){tone(fx,150,t,.4,.32,'triangle',.5);hiss(fx,t,.16,.16,700);}
    else if(k==='goal'){tone(fx,440,t,.3,.12,'triangle');tone(fx,660,t+.11,.4,.12,'triangle');}
    else if(k==='shield'){for(let i=0;i<4;i++){hiss(fx,t+i*.24,.12,.5,420,1.4);tone(fx,92,t+i*.24,.2,.4,'sine',.6);}}
    else if(k==='talk'){for(let i=0;i<3;i++)tone(fx,210+Math.random()*120,t+i*.085,.07,.07,'triangle');}
  }
  function play(s,on){
    if(!x||!s)return;const t=x.currentTime;if(!on){next=t;return;}
    const eye=s.eye,lejos=x=>Math.max(0,1-Math.abs(x-eye)/34),oye=f=>s.blocks.reduce((m,b)=>b.on&&f(b)?Math.max(m,eye<b.x&&eye>b.x-b.len?1:lejos(eye>b.x?b.x:b.x-b.len)):m,0);
    const chant=Math.round(oye(b=>!!b.chant)*(6+s.uni.share*8)),drum=oye(b=>b.kind==='batucada'&&b.st!=='sienta'),pots=oye(b=>b.noise>0),music=s.people.some(p=>p.pose==='music'),horns=s.cars.some(c=>c.honk>0&&lejos(c.x)>.2);
    if((s.horn||0)!==horn){horn=s.horn||0;if(horn)tone(fx,466,t,.7,.16,'sawtooth',.99);}
    if(next<t-.3)next=t;
    while(next<t+.12){
      const b=beat++%16;
      if(drum>.05){const q=RITMO[s.beat%4];if(q[0][b]==='x')tone(mus,86,next,.3,.55*drum,'sine',.5);if(q[1][b]==='x')hiss(mus,next,.07,.26*drum,2300,.7);if(q[2][b]==='x')tone(mus,b%8?610:820,next,.07,.09*drum,'triangle');}
      if(pots>.05&&b%2===0){tone(mus,1240+b*37,next,.05,.05*pots,'square',.9);hiss(mus,next,.04,.12*pots,5200,2);}
      if(horns&&(b===0||b===3||b===6))tone(fx,b===6?392:440,next,b===6?.3:.12,.05,'sawtooth',1);
      if(music){
        if(b%4===0||b===10)tone(mus,128,next,.26,.5,'sine',.38);if(b%4===2)hiss(mus,next,.12,.2,1700);if([3,7,11,14].includes(b))tone(mus,720,next,.06,.09,'triangle');
        const m=[196,0,246.9,0,293.7,246.9,0,220,196,0,220,246.9,0,293.7,329.6,0][b];if(m)tone(mus,m,next,.24,.13,'triangle');
      }
      if(chant>2){if(b%8===0||b%8===3||b%8===6)hiss(mus,next,.1,.24,900+b*30,.8);const v=[0,2,3,4,8,10,12];if(v.includes(b))for(let i=0;i<Math.min(4,chant/3);i++)tone(mus,(b>7?165:196)*(1+i*.007),next,.17,.05,'sawtooth',.95);}
      if(s.charge){if(b%4===0){tone(fx,76,next,.2,.42,'sine',.6);hiss(fx,next,.08,.25,380,1.5);}if(b%8===0)tone(fx,b?560:740,next,.7,.045,'triangle');}
      next+=.165;
    }
  }
  return {unlock,set,cue,play};
}
