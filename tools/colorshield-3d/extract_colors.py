import subprocess,cv2,numpy as np,json,colorsys
P=[("MC1000","Crystal White",5009,6.0,(0.62,0.48,0.95,0.58)),
("MC1001","White",5009,11,(0.62,0.44,0.95,0.50)),
("MC1002","White Metallic",5009,12,(0.38,0.56,0.72,0.65)),
("MC1003","Milk White",5009,16.5,(0.23,0.52,0.70,0.63)),
("MC1004","Starlight White",5009,20,(0.40,0.40,0.72,0.55)),
("MC1010","Champagne",5009,25,(0.20,0.48,0.71,0.60)),
("MC1011","Vanilla Latte",5009,26,(0.17,0.53,0.68,0.72)),
("MC1012","Mango Wood",5009,28,(0.16,0.55,0.67,0.72)),
("MC1013","Ivory Gold",5009,29.7,(0.18,0.51,0.58,0.63)),
("MC1014","Baby Pink",5010,3.5,(0.30,0.20,0.70,0.40)),
("MC1015","Nude Pink",5010,5.5,(0.45,0.52,0.85,0.66)),
("MC1016","Princess Pink",5010,8.5,(0.30,0.53,0.78,0.67)),
("MC1017","Dragonfruit",5010,12,(0.44,0.57,0.78,0.68)),
("MC1018","Coffee Metallic",5010,19,(0.55,0.36,0.85,0.50)),
("MC1020","Dragon Plum",5010,20,(0.30,0.52,0.65,0.66)),
("MC1021","Royal Burgundy",5010,24,(0.20,0.49,0.50,0.64)),
("MC1022","Italian Red",5010,28,(0.10,0.53,0.44,0.68)),
("MC1023","Ruby Metallic",5010,30,(0.25,0.55,0.60,0.67)),
("MC1024","Sinanju Red",5010,32,(0.20,0.45,0.55,0.62)),
("MC1025","Red Coral",5010,37,(0.12,0.50,0.63,0.68)),
("MC1026","Sangria",5010,38,(0.11,0.46,0.65,0.67)),
("MC1030","Tangerine Orange",5010,28,(0.03,0.73,0.35,0.79))]
VF='zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,scale=540:-1,format=rgb24'
res=[];tiles=[]
for code,name,v,t,(a,b,c,d) in P:
    fn=f'rep/{code}.png'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',f'/mnt/user-data/uploads/IMG_{v}.MOV','-frames:v','1','-vf',VF,fn])
    im=cv2.imread(fn);h,w=im.shape[:2]
    x0,y0,x1,y1=int(a*w),int(b*h),int(c*w),int(d*h);pt=im[y0:y1,x0:x1].reshape(-1,3)
    lab=cv2.cvtColor(pt.reshape(-1,1,3),cv2.COLOR_BGR2LAB).reshape(-1,3).astype(float)
    L=lab[:,0];keep=(L>=np.percentile(L,12))&(L<=np.percentile(L,85))
    sel=pt[keep];med=np.median(sel,0)[::-1]
    # table neutrality reference: bottom-right corner
    flat=im.reshape(-1,3).astype(float);mx=flat.max(1);mn=flat.min(1);neu=flat[(mx-mn<9)&(mx>150)]
    tab=float(np.median(neu.mean(1))) if len(neu)>500 else 234.0
    gain=float(np.clip(234.0/tab,0.85,1.25))
    r,g,b_=[int(round(x)) for x in med]
    raw=[r,g,b_];adj=[int(min(255,round(x*gain))) for x in raw]
    res.append(dict(code=code,name=name,video=f'IMG_{v}.MOV',t=t,rgb_raw=raw,hex_raw='#%02X%02X%02X'%tuple(raw),rgb=adj,hex='#%02X%02X%02X'%tuple(adj),table_luma=round(tab,1),gain=round(gain,3),frame=f'{code}.png'))
    vis=im.copy();cv2.rectangle(vis,(x0,y0),(x1,y1),(0,255,0),2);cv2.putText(vis,code,(6,24),0,0.7,(0,0,255),2);tiles.append(vis)
json.dump(res,open('colors_raw.json','w'),indent=1)
for r in res:print(r['code'],r['name'].ljust(18),r['hex_raw'],r['hex'],r['table_luma'],r['gain'])
hh,ww=tiles[0].shape[:2];cols=8;rows=(len(tiles)+cols-1)//cols
M=np.zeros((hh*rows,ww*cols,3),np.uint8)
for i,tl in enumerate(tiles):M[(i//cols)*hh:(i//cols+1)*hh,(i%cols)*ww:(i%cols+1)*ww]=tl
cv2.imwrite('patch.jpg',cv2.resize(M,None,fx=0.45,fy=0.45))
# swatch sheet
S=np.zeros((120*3,150*8,3),np.uint8)
for i,r in enumerate(res):
    S[(i//8)*120:(i//8+1)*120,(i%8)*150:(i%8+1)*150]=r['rgb'][::-1]
    cv2.putText(S,r['code'][2:],((i%8)*150+6,(i//8)*120+20),0,0.55,(0,0,0) if sum(r['rgb'])>400 else (255,255,255),1)
cv2.imwrite('swatch.png',S)
