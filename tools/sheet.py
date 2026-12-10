import sys,glob,os
from PIL import Image,ImageDraw
fs=sorted(f for f in glob.glob(sys.argv[1]+"/*") if f.rsplit(".",1)[-1].lower() in("jpg","jpeg","png"))
T=300; cols=5; rows=(len(fs)+cols-1)//cols
S=Image.new("RGB",(cols*T,rows*(T+20)),"white"); d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=Image.open(f).convert("RGB"); w,h=im.size; im.thumbnail((T,T)); x,y=(i%cols)*T,(i//cols)*(T+20)
    S.paste(im,(x,y)); d.text((x+3,y+T+3),f"{os.path.basename(f)} {w}x{h}",fill="black")
S.save(sys.argv[2])
