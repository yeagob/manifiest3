import base64,glob,os,sys
from PIL import Image,ImageEnhance,ImageStat
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));DESTINO=os.path.join(RAIZ,'recortes')
TIPOS=('muros','carteles','revista','anuncios');LADO={'muros':256,'carteles':200,'revista':150,'anuncios':140};CALIDAD={'muros':14,'carteles':30,'revista':26,'anuncios':24}
def nivelar(im):
    im=ImageEnhance.Color(im).enhance(.6);m=ImageStat.Stat(im.convert('L')).mean[0];k=max(1,min(3.4,196/m));return im.point(lambda v:min(255,int(v*k)))
if len(sys.argv)>1:
    for tipo in TIPOS:
        os.makedirs(os.path.join(DESTINO,tipo),exist_ok=True)
        for f in glob.glob(os.path.join(sys.argv[1],tipo,'*.jpg')):
            im=Image.open(f).convert('RGB')
            if tipo=='muros':im=nivelar(im.resize((LADO[tipo],)*2,Image.LANCZOS))
            else:im.thumbnail((LADO[tipo],LADO[tipo]*1.6),Image.LANCZOS)
            im.save(os.path.join(DESTINO,tipo,os.path.basename(f)[:-4]+'.webp'),quality=CALIDAD[tipo],method=6)
total=0
with open(os.path.join(RAIZ,'src','recortes.js'),'w',encoding='utf8',newline='\n') as s:
    for tipo in TIPOS:
        s.write('export const '+tipo.upper()+'={\n')
        for f in sorted(glob.glob(os.path.join(DESTINO,tipo,'*.webp'))):
            b=open(f,'rb').read();total+=len(b);print(tipo,os.path.basename(f),len(b));s.write("  "+os.path.basename(f)[:-5]+":'data:image/webp;base64,"+base64.b64encode(b).decode()+"',\n")
        s.write('};\n')
print('total',total)
