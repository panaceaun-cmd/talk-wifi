import cv2, numpy as np, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from cut import R, cut, mic
FONT=sys.argv[1]
T=dict(chats=(120,161,278,214),contacts=(70,158,330,214),calls=(94,164,292,217),more=(125,168,250,226),neww=(222,64,642,152),refresh=(604,40,1068,114),addc=(76,119,264,191),call=(44,132,258,177),delete=(60,131,226,175),news=(88,120,226,193))
I=dict(call=(74,22,206,134),delete=(84,24,186,130),addc=(116,18,226,120),more=(104,32,250,168))
EN=dict(chats='Chats',contacts='Contacts',calls='Calls',more='More',neww='New group',refresh='Refresh connection',addc='Add\ncontact',call='Call',delete='Delete',news='New\ngroup')
def load(k): return np.array(Image.open(f'src/{k}.png').convert('RGB')).astype(np.float32)
def wipe(a,box,pad=4):
    """Стереть надпись: каждая строка заново закрашивается плавным переходом между краями слева и справа."""
    x0,y0,x1,y1=box; L=a[y0:y1,x0-pad:x0].mean(1); Q=a[y0:y1,x1:x1+pad].mean(1); L=cv2.GaussianBlur(L.reshape(-1,1,3),(1,0) if False else (1,15),3).reshape(-1,3); Q=cv2.GaussianBlur(Q.reshape(-1,1,3),(1,15),3).reshape(-1,3); t=np.linspace(0,1,x1-x0)[None,:,None]
    f=L[:,None]*(1-t)+Q[:,None]*t; o=a.copy(); m=np.zeros(a.shape[:2],np.float32); m[y0:y1,x0:x1]=1; e=np.zeros_like(m); e[y0+2:y1-2,x0:x1]=1; m=np.minimum(cv2.GaussianBlur(e,(5,5),1.2)*1.15,1)*m
    full=a.copy(); full[y0:y1,x0:x1]=f; return o*(1-m[...,None])+full*m[...,None]
def alpha(k):
    m=np.zeros((1,1)); c=Image.open(f'src/{k}.png'); s=4; x0,y0,x1,y1,r=R[k]; m=Image.new('L',(c.width*s,c.height*s),0); ImageDraw.Draw(m).rounded_rectangle((x0*s,y0*s,x1*s,y1*s),r*s,fill=255); return m.resize(c.size,Image.LANCZOS)
def out(a,k):
    i=Image.fromarray(np.clip(a,0,255).astype(np.uint8)); i.putalpha(alpha(k)); x0,y0,x1,y1,_=R[k]; return i.crop((x0,y0,x1+1,y1+1))
def label(a,k,txt):
    """Надпись в том же духе: тёмная со светлым кантом или светлая с тенью."""
    x0,y0,x1,y1=T[k]; dark=k in('chats','contacts','calls','more','neww'); lines=txt.split('\n'); i=Image.fromarray(np.clip(a,0,255).astype(np.uint8)); s=4
    W,H=(x1-x0),(y1-y0); pt=int(H*(0.80 if len(lines)==1 else 0.44)*s)
    while True:
        f=ImageFont.truetype(FONT,pt); f.set_variation_by_axes([100,750] if f.get_variation_axes()[0]['name'] in (b'Width','Width') else [750,100]); w=max(f.getlength(l) for l in lines)
        if w<=(W+(-24 if k=='refresh' else 0 if k=='neww' else 30))*s: break
        pt-=2
    M=Image.new('L',(i.width*s,i.height*s),0); d=ImageDraw.Draw(M); lh=H*s/len(lines)
    cx=(x0+x1)/2*s
    for n,l in enumerate(lines): d.text((cx,y0*s+lh*(n+.5)),l,font=f,fill=255,anchor='mm')
    m=M.resize(i.size,Image.LANCZOS); sh=m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    i.paste(Image.new('RGB',i.size,(235,240,245) if dark else (10,20,40)),(1,1) if False else (0,0),sh.point(lambda v:int(v*.75))); i.paste(Image.new('RGB',i.size,(20,26,36) if dark else (240,244,250)),(0,0),m); return np.array(i).astype(np.float32)
def inner(k,ins=13):
    x0,y0,x1,y1,r=R[k]; h,w=load(k).shape[:2]; s=4; m=Image.new('L',(w*s,h*s),0); ImageDraw.Draw(m).rounded_rectangle(((x0+ins)*s,(y0+ins-1)*s,(x1-ins)*s,(y1-ins-4)*s),(r-ins+2)*s,fill=255); return np.array(m.resize((w,h),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1))).astype(np.float32)/255
def sat(a): return (a.max(2)-a.min(2))/np.maximum(a.max(2),1)
def icon(k,a):
    b=wipe(a,I[k]); d=np.abs(a-b).max(2); m=np.clip((d-28)/40,0,1); return b,m
def gold(a,k):
    v=a.mean(2)/255; g=np.stack([np.interp(v,[0,.35,.72,.9,1],[0,150,250,255,255]),np.interp(v,[0,.35,.72,.9,1],[0,88,178,224,250]),np.interp(v,[0,.35,.72,.9,1],[0,0,4,90,215])],2)
    w=inner(k)*np.clip(1-(sat(a)-.22)/.2,0,1)*np.clip((v-.2)/.18,0,1)
    if k=='more': _,m=icon('more',a); m=cv2.GaussianBlur(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5))),(3,3),0); w=w*(1-m)
    return a*(1-w[...,None])+g*w[...,None]
def silver(a,k):
    hsv=cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_RGB2HSV); h=hsv[...,0].astype(int); y=((h>8)&(h<38)).astype(np.float32); y=cv2.GaussianBlur(y,(3,3),0); v=a.max(2)*.55+a.mean(2)*.45; g=np.stack([v*.93,v*.96,v],2); w=inner(k,11)*y
    return a*(1-w[...,None])+g*w[...,None]
def small(k):
    a=wipe(load(k),T[k]); b,m=icon(k,a); x0,y0,x1,y1=I[k]; m=m[y0:y1,x0:x1]; ys,xs=np.where(m>.5); ic=np.dstack([a[y0:y1,x0:x1],m*255])[ys.min():ys.max()+1,xs.min():xs.max()+1]
    bx=(min(T[k][0],x0),y0,max(T[k][2],x1),T[k][3]); base=out(b,k); ic=Image.fromarray(ic.astype(np.uint8),'RGBA'); s=min(base.height*.66/ic.height,base.width*.62/ic.width); ic=ic.resize((int(ic.width*s),int(ic.height*s)),Image.LANCZOS)
    p=((base.width-ic.width)//2,int((base.height-ic.height)/2)-2); sh=Image.new('RGBA',base.size); sh.paste((0,0,0,150),(p[0]+3,p[1]+4),ic.getchannel('A')); sh=sh.filter(ImageFilter.GaussianBlur(3)); base.alpha_composite(sh); base.alpha_composite(ic,p); return base
def narrow(k,a):
    """Короткая версия длинной кнопки для телефона: убираем пустую зелень по бокам от надписи."""
    i=np.array(out(a,k)).astype(np.float32); seg=[i[:,0:215],i[:,440:1075],i[:,1266:]]; o=seg[0]; n=30
    for s in seg[1:]: t=np.linspace(0,1,n)[None,:,None]; o=np.concatenate([o[:,:-n],o[:,-n:]*(1-t)+s[:,:n]*t,s[:,n:]],1)
    return Image.fromarray(o.astype(np.uint8),'RGBA')
O={}
for k in T:
    a=load(k); O[k+'_ru']=out(a,k); e=label(wipe(a,T[k]),k,EN[k]); O[k+'_en']=out(e,k)
    if k=='refresh': O['refresh_n_ru']=narrow(k,a); O['refresh_n_en']=narrow(k,e)
    if k in('contacts','calls','more'): O[k+'_ru_on']=out(gold(a,k),k); O[k+'_en_on']=out(gold(e,k),k)
    if k=='chats': O['chats_ru_on']=O.pop('chats_ru'); O['chats_en_on']=O.pop('chats_en'); O['chats_ru']=out(silver(a,k),k); O['chats_en']=out(silver(e,k),k)
for k in('call','delete','addc'): O[k+'_s']=small(k)
O['device_ru']=out(load('device'),'device'); T['device']=(44,131,256,177); O['device_en']=out(label(wipe(load('device'),T['device']),'device','Device'),'device')
O['mic']=mic().resize((214,200),Image.LANCZOS); c=Image.open('cam_cut.png'); O['cam']=c.resize((300,int(300*c.height/c.width)),Image.LANCZOS)
for k in list(O):
    if k.split('_')[0] in('chats','contacts','calls','more'): O[k]=O[k].resize((354,236),Image.LANCZOS)      # вкладки одного размера
if __name__=='__main__':
    import os,glob
    os.makedirs('out',exist_ok=True); [os.remove(f) for f in glob.glob('out/*')]
    for k,i in O.items(): i.save(f'out/btn_{k}.webp',quality=92,method=6,exact=False)
    S=Image.new('RGB',(1500,1750),(190,225,245)); x=y=0; rh=0
    for k,i in O.items():
        if 'refresh' in k: i=i.resize((i.width//2,i.height//2),Image.LANCZOS)
        elif i.width>300: i=i.resize((int(i.width*.7),int(i.height*.7)),Image.LANCZOS)
        if x+i.width>1500: x=0;y+=rh+8;rh=0
        S.paste(i,(x,y),i); x+=i.width+8; rh=max(rh,i.height)
    S.save('sheet.png')
