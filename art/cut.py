import cv2, numpy as np
from PIL import Image, ImageDraw
R=dict(neww=(10,17,693,206,94),chats=(11,16,357,249,50),contacts=(8,16,371,250,50),calls=(6,15,360,251,50),more=(6,16,351,251,50),refresh=(10,15,1490,154,69),addc=(11,9,303,208,46),call=(9,9,277,207,46),delete=(7,9,262,207,46),device=(3,9,274,207,46),news=(8,9,304,208,46))
def cut(k):
    i=Image.open(f'src/{k}.png').convert('RGB'); x0,y0,x1,y1,r=R[k]; s=4
    m=Image.new('L',(i.width*s,i.height*s),0); ImageDraw.Draw(m).rounded_rectangle((x0*s,y0*s,x1*s,y1*s),r*s,fill=255); m=m.resize(i.size,Image.LANCZOS)
    i.putalpha(m); return i.crop((x0,y0,x1+1,y1+1))
def mic():
    i=Image.open('src/mic.png').convert('RGB'); s=2; m=Image.new('L',(i.width*s,i.height*s),0); ImageDraw.Draw(m).ellipse((516*s,7*s,1318*s,757*s),fill=255); i.putalpha(m.resize(i.size,Image.LANCZOS)); return i.crop((516,7,1319,758))
def cam():
    a=cv2.imread('src/cam.png'); h,w=a.shape[:2]; g=a.min(axis=2)
    ff=np.zeros((h+2,w+2),np.uint8); b=cv2.GaussianBlur(a,(3,3),0)
    # фон — почти белое/серое без цвета, связанное с краями; тень на полу плавная
    m=np.zeros((h,w),np.uint8)
    for p in [(5,5),(w-5,5),(5,h-5),(w-5,h-5),(900,190),(w//2,h-10),(990,170)]:
        if g[p[1],p[0]]>150: cv2.floodFill(b.copy(),ff,p,0,(6,)*3,(6,)*3,4|(255<<8)|cv2.FLOODFILL_MASK_ONLY)
    m=ff[1:-1,1:-1]; al=255-m; n,l,st,_=cv2.connectedComponentsWithStats((al>127).astype(np.uint8)); k=1+np.argmax(st[1:,4]); al=((l==k)*255).astype(np.uint8)
    al=cv2.GaussianBlur(cv2.erode(al,np.ones((3,3),np.uint8)),(3,3),0); o=np.dstack([a[:,:,::-1],al]); ys,xs=np.where(al>127); return Image.fromarray(o).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
if __name__=='__main__':
    L=[cut(k) for k in R if k!='refresh']+[mic().resize((250,234)),cam().resize((330,220))]
    S=Image.new('RGB',(1500,1000),(255,0,255)); x=y=0; rh=0
    for i in L:
        if x+i.width>1500: x=0;y+=rh+8;rh=0
        S.paste(i,(x,y),i); x+=i.width+8; rh=max(rh,i.height)
    r=cut('refresh'); S.paste(r,(0,y+rh+8),r); S.save('sheet.png')
