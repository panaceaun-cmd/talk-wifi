import cv2, numpy as np
from PIL import Image
a=cv2.imread('src/cam.png'); h,w=a.shape[:2]; s=2; b=cv2.resize(a,(w//s,h//s),interpolation=cv2.INTER_AREA); H,W=b.shape[:2]; g=b.min(2)
# грубый силуэт камеры (по картинке 1536x1024)
P=np.array([[130,100],[190,45],[470,5],[585,40],[640,15],[770,10],[830,45],[1060,30],[1120,60],[1160,150],[1200,90],[1290,65],[1400,85],[1480,190],[1470,290],[1390,355],[1310,345],[1345,415],[1515,430],[1530,470],[1480,800],[1440,825],[1240,790],[1200,840],[800,920],[600,865],[500,930],[390,935],[130,880],[30,740],[40,360],[90,335],[420,325],[520,290],[610,285],[610,225],[560,215],[240,272],[160,240]])//s
sil=np.zeros((H,W),np.uint8); cv2.fillPoly(sil,[P],1); big=cv2.dilate(sil,np.ones((9,9))); core=cv2.erode(sil,np.ones((25,25)))
m=np.full((H,W),cv2.GC_PR_FGD,np.uint8); m[big==0]=cv2.GC_BGD; m[(core==1)]=cv2.GC_FGD; m[(sil==1)&(g<110)]=cv2.GC_FGD
hole=np.zeros_like(sil); cv2.fillPoly(hole,[np.array([[840,165],[1005,135],[1010,200],[1080,235],[880,240],[835,255]])//s],1); m[(hole==1)&(g>215)]=cv2.GC_BGD; m[(big==1)&(core==0)&(g>232)]=cv2.GC_PR_BGD
cv2.grabCut(b,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK); al=np.where((m==1)|(m==3),255,0).astype(np.uint8)
al=cv2.morphologyEx(al,cv2.MORPH_OPEN,np.ones((3,3))); n,l,st,_=cv2.connectedComponentsWithStats(al); al=((l==1+np.argmax(st[1:,4]))*255).astype(np.uint8); al=cv2.GaussianBlur(cv2.erode(al,np.ones((3,3))),(3,3),0)
ih=cv2.bitwise_not(al); n2,l2,st2,_=cv2.connectedComponentsWithStats((ih>127).astype(np.uint8))
for q in range(1,n2):
    if st2[q,4]<60: al[l2==q]=255                      # проколы в поролоне
al[(cv2.dilate(hole,np.ones((9,9)))==1)&(g>200)]=0
o=Image.fromarray(np.dstack([b[:,:,::-1],al])); ys,xs=np.where(al>127); o=o.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); o.save('cam_cut.png')
S=Image.new('RGB',(1100,560),(255,0,255)); S.paste(o,(0,0),o); q=o.resize((56,int(56*o.height/o.width)),Image.LANCZOS); S.paste((233,247,255),(800,0,1100,560)); S.paste(q,(830,30),q); q=o.resize((110,int(110*o.height/o.width)),Image.LANCZOS); S.paste(q,(830,130),q); S.save('sheet.png')
