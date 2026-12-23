export async function abrirMicro(x){
  if(!globalThis.navigator?.mediaDevices?.getUserMedia||!globalThis.MediaRecorder)throw Object.assign(Error('sin micrófono'),{name:'SinPermisoDeSitio'});
  const flujo=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}}),trozos=[];let entrada=null;
  const suelta=()=>{for(const t of flujo.getTracks())t.stop();entrada?.disconnect();entrada=null;};
  try{
    const graba=new MediaRecorder(flujo),oye=x.createAnalyser(),d=new Float32Array(1024);oye.fftSize=1024;entrada=x.createMediaStreamSource(flujo);entrada.connect(oye);
    graba.ondataavailable=e=>{if(e.data.size)trozos.push(e.data);};const fin=new Promise(f=>{graba.onstop=f;graba.onerror=f;});graba.start();
    return {
      nivel(){oye.getFloatTimeDomainData(d);let m=0;for(const v of d)m=Math.max(m,Math.abs(v));return Math.min(1,Math.sqrt(m)*1.15);},
      async acaba(){
        if(graba.state!=='inactive')graba.stop();await fin;suelta();if(!trozos.length)return null;
        const b=await x.decodeAudioData(await new Blob(trozos,{type:graba.mimeType}).arrayBuffer()),datos=new Float32Array(b.length);
        for(let c=0;c<b.numberOfChannels;c++){const l=b.getChannelData(c);for(let i=0;i<l.length;i++)datos[i]+=l[i]/b.numberOfChannels;}return {sr:b.sampleRate,datos};
      },
      cancela(){if(graba.state!=='inactive')graba.stop();suelta();}
    };
  }catch(e){suelta();throw e;}
}
