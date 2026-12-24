import json,subprocess,sys
import numpy as np
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;DURA=112.2;son,salida=sys.argv[1:3]
N=int(DURA*SR)
def lee(f):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).astype(np.float64)
S={}
def s(n):
    if n not in S:S[n]=lee(f'{son}/{n}.wav')
    return S[n]
def pasa(x,f,t):return sosfilt(butter(2,f,t,fs=SR,output='sos'),x,axis=0)
db=lambda v:10**(v/20)
def pon(pista,x,t,g=0,pan=0,entra=0,sale=0,dur=None):
    x=x[:int(dur*SR)].copy() if dur else x.copy()
    if entra:n=min(len(x),int(entra*SR));x[:n]*=np.linspace(0,1,n)[:,None]
    if sale:n=min(len(x),int(sale*SR));x[-n:]*=np.linspace(1,0,n)[:,None]
    i=int(t*SR);x=x[:max(0,N-i)];pista[i:i+len(x)]+=x*db(g)*np.array([1-max(0,pan),1+min(0,pan)])
def cama(pista,n,a,b,g,entra=.5,sale=.5):
    x=s(n);pon(pista,np.tile(x,(int((b-a)*SR/len(x))+1,1)),a,g,0,entra,sale,b-a)
def sala(x,dur,mezcla,semilla=3,corte=5000):
    r=np.random.default_rng(semilla);n=int(dur*SR);h=r.standard_normal((n,2))*np.exp(-6.5*np.arange(n)/n)[:,None];h=pasa(pasa(h,corte,'low'),220,'high');h/=np.sqrt((h**2).sum(0))
    return x+mezcla*np.stack([fftconvolve(x[:,k],h[:,k])[:len(x)] for k in (0,1)],1)
def bombo(g=1):
    t=np.arange(int(2.6*SR))/SR;f=30+70*np.exp(-t*9);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.1);r=np.random.default_rng(5).standard_normal(len(t))*np.exp(-t*16)*.35
    return np.stack([np.tanh(1.8*(x+r))*g]*2,1)
musica=lee('trailer/musica/a2.mp3')[:N];musica=np.pad(musica,((0,N-len(musica)),(0,0)))
musica[:12*SR]=.13*np.tanh(musica[:12*SR]/.13)
voz=np.zeros((N,2));efectos=np.zeros((N,2));cantos=np.zeros((N,2));tambor=np.zeros((N,2))
guion=json.loads(subprocess.run(['node','--input-type=module','-e',"import {VOCES} from './trailer/guion.mjs';console.log(JSON.stringify(VOCES))"],capture_output=True,check=True).stdout)
for n,a,b,t,*g in guion:
    x=lee(f'trailer/narracion/{n}.wav')[int(a*SR):int(b*SR)];x=pasa(x,95,'high');x=x+.5*pasa(x,2600,'high')
    m=uniform_filter1d(np.abs(x[:,0]),1200);x=x*(1/np.maximum(1,(m/.045))**.45)[:,None];x*=.115/np.sqrt((x[np.abs(x[:,0])>.01]**2).mean());pon(voz,x,t,*(g or [0]),0,.015,.05)
voz=sala(voz,.5,.09)
cama(efectos,'golpe-ciudad',0,4,-28,1.2,1);cama(efectos,'murmullo',4,12,-23,.8,.3);cama(efectos,'golpe-palmas',6.2,7.8,-20,.1,.1);pon(efectos,s('golpe-aplauso'),8.4,-15,0,.2,1);cama(efectos,'golpe-ciudad',14.6,20,-25,.3,.3)
cama(efectos,'murmullo',26,32,-27);cama(efectos,'murmullo',32,56,-27);cama(efectos,'golpe-pasos',32,56,-24);cama(efectos,'golpe-pasos',80,104,-13);cama(efectos,'murmullo',80,104,-18)
for t,g in [(4.4,-15),(6.2,-15),(7.8,-15),(12,-7),(12.9,-13),(46.8,-7),(20,-15),(22,-15),(24,-15),(34,-19),(36,-19),(48,-17),(56,-9),(32,-9),(80,-8)]:pon(efectos,s('golpe-papel'),t,g)
for t0 in (20,22,24):
    for d,g in [(.12,-12),(.32,-15),(.65,-15)]:pon(efectos,s('golpe-tecla'),t0+d,g)
for t in (12.9,12.95,13,26.5,26.57,29,32,38,52.5,52.57,52.64,60,62,65):pon(efectos,s('golpe-tecla'),t,-10)
for t0,n in [(34.1,5),(36.1,5),(38.1,9),(42.1,5),(44.1,5),(48.1,17),(90,17),(92,13),(98,18),(108.6,4)]:
    for i in range(n):pon(efectos,s('golpe-tecla'),t0+i*.035,-19,(-.5+i/n))
pon(efectos,s('golpe-brocha'),36.15,-10);pon(efectos,s('golpe-brocha'),36.7,-13)
pon(efectos,s('golpe-megafono'),41.8,-20)
for t,g in [(12,-5),(20,-9),(32,-1),(56,-1),(72,-9),(80,0),(84,-4),(94,-5),(104,0)]:pon(efectos,bombo(),t,g-10)
cama(efectos,'golpe-sirena',56,71.9,-33,3,.5)
for t in np.arange(56,60,1):pon(efectos,s('golpe-escudo'),t,-6)
for t in np.arange(68,72,.5):pon(efectos,s('golpe-escudo'),t,-5)
pon(efectos,s('golpe-silbato'),68,-22,.4);cama(efectos,'golpe-contenedor',67.9,69.25,-9,.05,.1);pon(efectos,s('golpe-cristal'),61.98,-10);pon(efectos,s('golpe-llamarada'),62.05,-7);cama(efectos,'golpe-brasa',62.2,65,-15,.3,.3)
for t,g in [(69.4,-9),(70.1,-10),(70.8,-9),(71.3,-9)]:pon(efectos,s('golpe-golpeSeco'),t,g,.3)
pon(efectos,s('golpe-caida'),70.4,-8)
rev=s('ovacion')[::-1];pon(efectos,rev[-int(2.2*SR):],29.8,-17,0,1.6);pon(efectos,rev[-int(2.4*SR):],77.6,-19,0,2.2)
cama(efectos,'golpe-ciudad',75.3,78.2,-24,.1,.2)
pon(tambor,s('batucada'),32,-5,0,0,1.2,24);pon(tambor,s('batucada'),80,-4.5,0,0,.6,24)
for n,t,g,p in [('imprenta-pocas',32,-11,0),('oye-grupo',38,-11,.2),('imprenta-grupo',42,-8,0),('imprenta-grupo',44,-9.5,-.1),('despido-grupo',46,-9,.1),('imprenta-grupo',50,-9,0),('imprenta-multitud',52,-8,0),('imprenta-multitud',54,-8,0),
  ('imprenta-pocas',56.2,-15,0),('oye-grupo',60,-15,0),('oye-multitud',69,-9,0),('imprenta-grupo',70,-13,0),
  ('imprenta-una',72.45,-4,0),('imprenta-unas',78.1,-13,0),
  ('imprenta-multitud',80,-5,0),('imprenta-multitud',84,-5,0),('imprenta-multitud',86,-6,0),('barrio-multitud',88,-6,0),('barrio-multitud',90,-7,0),('oye-multitud',92,-6,0),
  ('imprenta-multitud',94,-6,0),('imprenta-multitud',96,-5.5,0),('imprenta-multitud',98,-5,0),('imprenta-multitud',100,-4.5,0),('imprenta-multitud',102,-4,0)]:pon(cantos,s('canto-'+n),t,g,p)
for t,g in [(80,-13),(84,-12),(98,-13),(102.2,-12)]:pon(efectos,s('ovacion'),t,g,0,.2,1.5)
pon(efectos,s('ovacion'),103.95,-14,0,0,4);pon(efectos,s('murmullo'),104,-26,0,.5,3,8)
for t,g in [(32,-12),(80,-8),(104,-9)]:
    for k in ('caja','palmas'):pon(efectos,s('golpe-'+k),t,g)
    pon(efectos,s('golpe-cristal')[::-1][-int(.5*SR):],t-.5,g-14,0,.45)
cama(efectos,'golpe-ciudad',103.9,112.1,-29,.3,1)
cantos=sala(pasa(cantos,260,'high'),1.3,.3,8,4200);tambor=sala(tambor,.7,.13,9)
env=uniform_filter1d(np.minimum(1,uniform_filter1d(np.abs(voz[:,0]),int(.22*SR))/.018),int(.16*SR))[:,None]
t=np.arange(N)/SR;sube=np.interp(t,[0,12,16,31.5,32,56,72,75.4,78,79.9,80,104,112],[4,4,1,1,0,0,0,-5,-5,0,0,0,5])
mezcla=musica*(10**(sube/20))[:,None]*(1-.64*env)*db(-3)+voz*db(2)+(cantos*db(-1)+tambor)*(1-.62*env)+efectos*(1-.5*env)
mezcla=pasa(mezcla,34,'high')
golpe=np.zeros((N,2));i0=int(103*SR);i1=int(104.35*SR);golpe[i0:i1]=mezcla[i0:i1]*np.minimum(1,np.linspace(8,0,i1-i0))[:,None]
cola=sala(golpe,4.5,.5,21,3200)-golpe;cola[:int(104*SR)]=0;n=int(.08*SR);cola[int(104*SR):int(104*SR)+n]*=np.linspace(0,1,n)[:,None];mezcla+=cola
mezcla[-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))[:,None]
for a,b in [(.5,12),(12,20),(20,32),(34,56),(57,60),(62,65),(65,69),(75.5,78.2),(78.35,79.9),(80,104),(104.5,107)]:
    q=lambda x:20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)
    print(a,'total %.1f · voz %.1f'%(q(mezcla),q(voz*db(2))))
for n,x in dict(voz=voz,musica=musica,cantos=cantos,tambor=tambor,efectos=efectos).items():print(n,'%.1f'%(20*np.log10(np.sqrt((x**2).mean())+1e-9)),end=' · ')
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',salida+'.tmp.wav'],stdin=subprocess.PIPE);p.communicate(mezcla.astype(np.float32).tobytes())
def mide(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1];q=lambda k:float(e.split(k)[1].split()[0]);return q('I:'),q('LRA:'),q('Peak:')
i=mide(salida+'.tmp.wav')[0]
subprocess.run(['ffmpeg','-v','error','-y','-i',salida+'.tmp.wav','-af',f'volume={-13.6-i}dB,alimiter=limit=0.77:attack=4:release=80:level=false','-ar','48000','-c:a','pcm_s16le',salida],check=True)
print('\nantes',i,'final',mide(salida))
