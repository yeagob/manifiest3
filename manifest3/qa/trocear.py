import os,sys
import numpy as np
from PIL import Image
hoja,destino,nombres=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
im=Image.open(hoja).convert('RGB');a=np.asarray(im).min(axis=2)<236
def tramos(v):
    r=[];i=None
    for k,x in enumerate(list(v)+[False]):
        if x and i is None:i=k
        if not x and i is not None:
            if k-i>im.width*.15:r.append((i,k))
            i=None
    return r
xs,ys=tramos(a.mean(axis=0)>.2),tramos(a.mean(axis=1)>.2)
if (len(xs),len(ys))!=(3,3):raise SystemExit(f'No veo una hoja de 3 por 3: {xs} {ys}')
os.makedirs(destino,exist_ok=True)
for k,n in enumerate(nombres):
    if n!='-':
        x,y=xs[k%3],ys[k//3];im.crop((x[0]+5,y[0]+5,x[1]-5,y[1]-5)).save(os.path.join(destino,n+'.jpg'),quality=95)
