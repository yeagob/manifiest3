import json,os,subprocess,sys
import numpy as np
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;DURA=80;son,salida=sys.argv[1:3]
aqui=os.path.dirname(os.path.abspath(__file__)).replace('\\','/')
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
def cama(pista,x,a,b,g,entra=.5,sale=.5):
    x=s(x) if isinstance(x,str) else x;pon(pista,np.tile(x,(int((b-a)*SR/len(x))+1,1)),a,g,0,entra,sale,b-a)
def sala(x,dur,mezcla,semilla=3,corte=5000):
    r=np.random.default_rng(semilla);n=int(dur*SR);h=r.standard_normal((n,2))*np.exp(-6.5*np.arange(n)/n)[:,None];h=pasa(pasa(h,corte,'low'),220,'high');h/=np.sqrt((h**2).sum(0))
    return x+mezcla*np.stack([fftconvolve(x[:,k],h[:,k])[:len(x)] for k in (0,1)],1)
def bombo(g=1):
    t=np.arange(int(2.6*SR))/SR;f=30+70*np.exp(-t*9);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.1);r=np.random.default_rng(5).standard_normal(len(t));r=pasa(r,1800,'low')*np.exp(-t*16)*.5
    return np.stack([np.tanh(1.8*(x+r))*g]*2,1)
pista=lee(f'{aqui}/musica/c.mp3');musica=np.zeros((N,2));RETRASO=.055
for desde,hasta,t in [(0,24,0),(28,44,24),(40,79,40)]:
    f=.012;a=desde+RETRASO-(f if desde else 0);x=pista[int(a*SR):int((hasta+RETRASO)*SR)].copy();n=int(f*SR)
    if desde:x[:n]*=np.linspace(0,1,n)[:,None]
    if hasta<79:x[-n:]*=np.linspace(1,0,n)[:,None]
    i=int(max(0,t-f)*SR) if desde else 0;x=x[:N-i];musica[i:i+len(x)]+=x
pon(musica,pista[int((24+RETRASO)*SR):],24,-3,0,.004,.8,1.4)
voz=np.zeros((N,2));efectos=np.zeros((N,2));calle=np.zeros((N,2));cantos=np.zeros((N,2))
guion=[]
if os.path.exists(f'{aqui}/voces.mjs'):
    guion=json.loads(subprocess.run(['node','--input-type=module','-e',"import {VOCES} from './trailer/policia/voces.mjs';console.log(JSON.stringify(VOCES))"],capture_output=True,check=True).stdout)
else:print('SIN VOZ: falta voces.mjs')
tramos=[]
BANDAS=[(120,300,.5,-1.2,3.5),(2000,5000,-11.5,-6,3),(5000,9000,-14.5,-8,3)]
fuentes={n:lee(f"{aqui}/narracion/{n.removesuffix('.wav')}.wav") for n in {q[0] for q in guion}}
def balance(x):
    p=np.abs(np.fft.rfft(x[:,0]))**2;f=np.fft.rfftfreq(len(x),1/SR);e=lambda a,b:10*np.log10(p[(f>=a)&(f<b)].sum()+1e-12);m=e(300,2000)
    return [e(a,b)-m for a,b,*_ in BANDAS]
def percibido(x):
    y=pasa(x,60,'high');y=y+.58*pasa(y,1500,'high');h=SR//50;e=(y[:len(y)//h*h].reshape(-1,h*2)**2).mean(1);return np.sqrt(e[e>e.max()*.003].mean())
def color(x,g):
    f=np.fft.rfftfreq(len(x),1/SR);c=np.interp(np.log2(np.maximum(f,20)),np.log2([20,70,120,290,520,1500,2400,4600,5800,24000]),[0,g[0]*.6,g[0],g[0],0,0,g[1],g[1],g[2],g[2]])
    return np.fft.irfft(np.fft.rfft(x,axis=0)*db(c)[:,None],len(x),axis=0)
for n in fuentes:
    junto=np.concatenate([fuentes[n][int(a*SR):int(b*SR)] for m,a,b,*_ in guion if m==n]);antes=balance(junto)
    g=[float(np.clip(o-v,c,d)) for v,(_,_,o,c,d) in zip(antes,BANDAS)];fuentes[n]=color(fuentes[n],g)
    print(n,'cuerpo/presencia/aire',*('%.1f→%.1f'%(v,v+k) for v,k in zip(antes,g)))
for n,a,b,t,*g in guion:
    x=fuentes[n][int(a*SR):int(b*SR)];x=pasa(x,70,'high');x=x+.4*pasa(x,2600,'high');x*=.05/percibido(x)
    m=uniform_filter1d(np.abs(x[:,0]),1200);x=x*(1/np.maximum(1,(m/.02))**.45)[:,None];x*=.115/percibido(x);pon(voz,x,t,*(g or [0]),0,.015,.05);tramos.append((n,t,t+len(x)/SR))
voz=sala(voz,.5,.07)
r=np.random.default_rng(14)
lejos=pasa(pasa(s('golpe-sirena'),1100,'low'),300,'high')
cama(calle,'golpe-ciudad',0,15,-22,.8,2)
dentro=pasa(pasa(s('batucada'),420,'low'),420,'low');cama(calle,dentro,4.2,9,-14,.25,.12);cama(calle,pasa(s('murmullo'),1500,'low'),4.2,9,-17,.25,.12)
for t,g in [(4.2,-17),(9,-8),(12,-9),(15,-15),(17.2,-18),(19.2,-18),(21.4,-18),(24,-15),(26,-21),(28,-21),(45,-14),(62,-14)]:pon(efectos,pasa(s('golpe-papel'),2600,'low'),t,g)
for t,g in [(9,-8),(12,-10),(15,-12),(17.2,-11),(19.2,-9),(21.4,-7),(24,-1),(30,-6),(32.5,-6),(35,-9),(37.5,-10),(40,-9),(42.5,-3),(45,-4),(48.5,-5),(51.5,-4),(54,-6),(57,-4),(62,1),(70,1)]:pon(efectos,bombo(),t,g-10)
for a,b,g in [(15,17.2,-29),(17.2,19.2,-26),(19.2,21.4,-23),(21.4,24,-20)]:cama(calle,'murmullo',a,b,g,.05,.05);cama(calle,'golpe-pasos',a,b,g+7,.05,.05)
cama(calle,'murmullo',30,45,-25,.4,.4);cama(calle,'golpe-pasos',30,35,-13,.1,.3);cama(calle,'golpe-pasos',40,45,-12,.2,.3)
for t in (32.5,33.5,42.5,43.5):
    for i,p in enumerate((-.5,0,.5)):pon(calle,s('golpe-escudo'),t+i*.018,-15,p)
pon(calle,s('golpe-silbato'),42.3,-21,.2);pon(calle,s('golpe-silbato'),35.1,-25,-.3)
for t,g in [(37.6,-19),(38.25,-21),(38.9,-20)]:pon(calle,pasa(s('golpe-megafono'),350,'high'),t,g,.2)
for t,p in [(43.1,-.3),(43.6,.4),(44.2,0)]:pon(calle,s('golpe-golpeSeco'),t,-16,p)
cama(calle,lejos,44.6,48.5,-21,.6,.5);cama(calle,lejos,48.5,57,-31,.3,2)
puerta=pasa(s('golpe-contenedor'),900,'low')
for t,p in [(46.05,-.4),(46.3,.1),(47.05,.5),(47.3,.2)]:pon(calle,puerta,t,-9,p,0,.2,.35);pon(calle,s('golpe-golpeSeco'),t,-15,p)
cama(calle,'golpe-contenedor',48.6,51.3,-13,.15,.3);cama(calle,'murmullo',45,57,-23,.4,.3)
pon(calle,s('golpe-cristal'),51.5,-13,.2);pon(calle,s('golpe-cristal'),52.3,-18,-.4);pon(calle,s('golpe-llamarada'),51.9,-10);cama(calle,'golpe-brasa',52.2,54.6,-20,.3,.6)
for t in np.sort(r.uniform(54.05,56.85,8)):
    p=float(r.uniform(-.7,.7));g=float(r.uniform(-15,-9));pon(calle,s('golpe-escudo'),t,g,p);pon(calle,s('golpe-golpeSeco'),t,g-7,p)
pon(calle,s('golpe-caida'),57.05,-7);pon(calle,s('golpe-escudo'),57.25,-11,.2);cama(calle,'golpe-ciudad',57.5,61.9,-33,1,.1)
cama(calle,'murmullo',62,70,-18,.05,.25);cama(calle,'golpe-pasos',62,70,-13,.1,.2);cama(calle,'golpe-ciudad',70.5,80,-34,2,2)
pon(calle,s('ovacion'),62,-19,0,.05,2)
for t in (67,68):
    for i,p in enumerate((-.6,-.2,.2,.6)):pon(calle,s('golpe-escudo'),t+i*.012,-13,p)
for n,t,g,p,d in [('imprenta-pocas',15,-19,-.2,2.2),('imprenta-grupo',17.2,-18,.1,2),('imprenta-grupo',19.2,-15,0,2.2),('imprenta-multitud',21.4,-13,0,2.6),
  ('imprenta-grupo',30.5,-21,.1,3.9),('verguenza-grupo',36,-20,-.1,3.9),('verguenza-multitud',42.5,-17,0,2.5),
  ('verguenza-grupo',48.5,-20,.2,3),('verguenza-multitud',53.5,-18,0,3.4),
  ('imprenta-multitud',62,-11,0,3.9),('oye-multitud',64,-15,.2,3.9),('imprenta-multitud',66,-11,0,3.9)]:pon(cantos,s('canto-'+n),t,g,p,.05,.15,d)
cantos=sala(pasa(pasa(cantos,260,'high'),3800,'low'),1.3,.4,8,3800)
calle=sala(pasa(calle,3200,'low'),.9,.35,17,3200)
CALLE=np.interp(np.arange(N)/SR,[0,9,15,24,45,57,58,61.9,62,70,80],[0,0,3,5,6,5,1,0,4,3,0]);calle*=db(CALLE)[:,None];cantos*=db(np.minimum(5,CALLE+1))[:,None]
env=uniform_filter1d(np.minimum(1,uniform_filter1d(np.abs(voz[:,0]),int(.22*SR))/.018),int(.16*SR))[:,None]
t=np.arange(N)/SR;sube=np.interp(t,[0,4,4.4,8.8,9,14.5,15,23.8,24,44.9,45.2,57,59.5,61.9,61.98,70.3,71,80],[-3,-3,-6,-6,-2,-2,-1,0,0,0,-1,-2,-4,-4,.5,1,-5,-5])
mezcla=musica*(10**(sube/20))[:,None]*(1-.77*env)*db(-3)+voz*db(2)+cantos*(1-.75*env)+(efectos+calle)*(1-.78*env)
mezcla=pasa(mezcla,34,'high')
golpe=np.zeros((N,2));i0=int(69*SR);i1=int(71*SR);golpe[i0:i1]=(musica+efectos+calle)[i0:i1]*np.minimum(1,np.linspace(8,0,i1-i0))[:,None]
cola=sala(golpe,9,.45,21,2600)-golpe;cola[:int(70*SR)]=0;n=int(.3*SR);cola[int(70*SR):int(70*SR)+n]*=np.linspace(0,1,n)[:,None];mezcla+=cola*(1-.75*env)*np.interp(t,[70,73,75,77,79],[1,1.5,4,7,10])[:,None]
mezcla[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))[:,None]
q=lambda x,a,b:20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)
for a,b in [(0,4.2),(4.2,9),(9,15),(15,17.2),(17.2,19.2),(19.2,21.4),(21.4,24),(24,30),(30,45),(45,48.5),(48.5,51.5),(51.5,54),(54,57),(57,59.5),(59.5,62),(62,70),(70,75),(75,80)]:print(a,b,'total %.1f · música %.1f · calle %.1f · cánticos %.1f'%(q(mezcla,a,b),q(musica*(10**(sube/20))[:,None]*db(-3),a,b),q(calle,a,b),q(cantos,a,b)))
banda=lambda x:pasa(pasa(x,300,'high'),4000,'low')
if tramos:
    v=banda(voz*db(2));o=banda(mezcla-pasa(voz*db(2),34,'high'))
    h=int(.05*SR);trozos=lambda x:np.sqrt((x[:N//h*h,:].reshape(N//h,h*2)**2).mean(1))
    tv,to=trozos(v),trozos(o)
    for n,a,b in tramos:
        k=slice(int(a/.05),int(b/.05));habla=tv[k]>.02;d=20*np.log10(tv[k][habla]/to[k][habla])
        print(n,'%.2f-%.2f'%(a,b),'margen de la voz (300-4000 Hz) medio %.1f · decil bajo %.1f'%(20*np.log10(np.sqrt((tv[k][habla]**2).mean()/(to[k][habla]**2).mean())),np.percentile(d,10)))
os.makedirs(os.path.dirname(salida) or '.',exist_ok=True);tmp=salida+'.tmp.wav'
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',tmp],stdin=subprocess.PIPE);p.communicate(mezcla.astype(np.float32).tobytes())
def mide(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1];q=lambda k:float(e.split(k)[1].split()[0]);return q('I:'),q('LRA:'),q('Peak:')
i=mide(tmp)[0];sube=-13.6-i
for _ in range(3):
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af',f'volume={sube}dB,alimiter=limit=0.77:attack=4:release=80:level=false','-ar','48000','-c:a','pcm_s16le',salida],check=True)
    f=mide(salida)
    if abs(f[0]+13.6)<.15:break
    sube+=-13.6-f[0]
os.remove(tmp);print('antes',i,'ganancia %.1f'%sube,'final (LUFS, LRA, pico)',f)
